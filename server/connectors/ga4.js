// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const GA4_API_URL = 'https://analyticsdata.googleapis.com/v1beta'
const GA4_READONLY_SCOPE = 'https://www.googleapis.com/auth/analytics.readonly'
const ALLOWED_PERIODS = new Set([3, 6, 12])

const getDateRange = (months, now) => {
  if (!ALLOWED_PERIODS.has(months)) throw new TypeError('Period must be 3, 6, or 12 months.')

  const endDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1))
  const startDate = new Date(Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth() - months, 1))
  const toIsoDate = (date) => date.toISOString().slice(0, 10)

  return { startDate: toIsoDate(startDate), endDate: toIsoDate(endDate) }
}

const formatGa4Date = (value) => {
  if (!/^\d{8}$/.test(value)) throw new TypeError('GA4 returned an invalid date.')
  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`
}

export const getGa4Report = async ({
  propertyId,
  reportType,
  months = 6,
  hostname = 'quartz.se.com',
  accessToken,
  fetchImpl = fetch,
  now = new Date(),
}) => {
  if (!/^\d+$/.test(propertyId ?? '')) throw new TypeError('A numeric GA4 property ID is required.')
  if (!accessToken) throw new TypeError('Google Application Default Credentials are required.')
  if (reportType !== 'content' && reportType !== 'trend') {
    throw new TypeError('GA4 report type must be "content" or "trend".')
  }

  const dateRange = getDateRange(months, now)
  const dimensions =
    reportType === 'content' ? [{ name: 'date' }, { name: 'pageTitle' }] : [{ name: 'date' }]
  const metrics =
    reportType === 'content'
      ? [
          { name: 'screenPageViews' },
          { name: 'activeUsers' },
          { name: 'engagedSessions' },
        ]
      : [{ name: 'sessions' }, { name: 'activeUsers' }]
  const request = {
    dateRanges: [dateRange],
    dimensions,
    metrics,
    limit: '10000',
    dimensionFilter: {
      filter: {
        fieldName: 'hostName',
        stringFilter: { matchType: 'EXACT', value: hostname },
      },
    },
    orderBys: [{ dimension: { dimensionName: 'date' } }],
  }
  const response = await fetchImpl(
    `${GA4_API_URL}/properties/${encodeURIComponent(propertyId)}:runReport`,
    {
      method: 'POST',
      headers: {
        authorization: `Bearer ${accessToken}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(request),
    },
  )

  if (!response.ok) throw new Error(`GA4 request failed (${response.status}).`)
  const report = await response.json()
  const rows = (report.rows ?? []).map((row) => {
    const date = formatGa4Date(row.dimensionValues?.[0]?.value ?? '')
    const values = row.metricValues?.map(({ value }) => Number(value)) ?? []
    if (values.some((value) => !Number.isFinite(value) || value < 0)) {
      throw new TypeError('GA4 returned an invalid metric value.')
    }

    if (reportType === 'trend') {
      return { date, sessions: values[0] ?? 0, activeUsers: values[1] ?? 0 }
    }

    return {
      date,
      pageTitle: row.dimensionValues?.[1]?.value ?? '(not set)',
      views: values[0] ?? 0,
      activeUsers: values[1] ?? 0,
      engagedSessions: values[2] ?? 0,
    }
  })

  return { reportType, hostname, ...dateRange, rows }
}

const identity = (value) => value

const toIsoMonthKey = (value) => {
  if (!/^\d{4}(0[1-9]|1[0-2])$/.test(value)) throw new TypeError('GA4 returned an invalid month.')
  return `${value.slice(0, 4)}-${value.slice(4, 6)}`
}

const toIsoWeekKey = (value) => {
  if (!/^\d{4}(0[1-9]|[1-5]\d)$/.test(value)) throw new TypeError('GA4 returned an invalid week.')
  return `${value.slice(0, 4)}-W${value.slice(4, 6)}`
}

// Runs one GA4 query on activeUsers. activeUsers is unique within its grouping,
// so callers must not sum values across groupings.
const fetchGa4Rows = async ({ propertyId, accessToken, fetchImpl, hostname, dateRange, dimensions }) => {
  const request = {
    dateRanges: [dateRange],
    dimensions: dimensions.map((name) => ({ name })),
    metrics: [{ name: 'activeUsers' }],
    limit: '250000',
    dimensionFilter: {
      filter: {
        fieldName: 'hostName',
        stringFilter: { matchType: 'EXACT', value: hostname },
      },
    },
  }
  const response = await fetchImpl(
    `${GA4_API_URL}/properties/${encodeURIComponent(propertyId)}:runReport`,
    {
      method: 'POST',
      headers: {
        authorization: `Bearer ${accessToken}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(request),
    },
  )

  if (!response.ok) throw new Error(`GA4 request failed (${response.status}).`)
  const report = await response.json()
  const rows = (report.rows ?? []).map((row) => {
    const dimensionValues = (row.dimensionValues ?? []).map(({ value }) => value ?? '')
    const metricValues = (row.metricValues ?? []).map(({ value }) => Number(value))
    if (metricValues.some((value) => !Number.isFinite(value) || value < 0)) {
      throw new TypeError('GA4 returned an invalid metric value.')
    }
    return { dimensions: dimensionValues, metrics: metricValues }
  })

  return { rows, truncated: Number(report.rowCount ?? rows.length) > rows.length }
}

// Totals: dimensions is [] (whole period) or [period].
const shapeTotalRows = (rows, toPeriod) =>
  rows.map(({ dimensions, metrics }) => ({
    period: dimensions.length > 0 ? toPeriod(dimensions[0]) : 'all',
    activeUsers: metrics[0] ?? 0,
  }))

// Pages: dimensions is [pageTitle] (whole period) or [period, pageTitle].
const shapePageRows = (rows, toPeriod) =>
  rows.map(({ dimensions, metrics }) => ({
    period: dimensions.length > 1 ? toPeriod(dimensions[0]) : 'all',
    pageTitle: dimensions.at(-1) || '(not set)',
    activeUsers: metrics[0] ?? 0,
  }))

// Months before the one containing endDate, plus the endDate month only when it is complete.
const getCompleteMonths = (monthKeys, endDate) => {
  const [year, month, day] = endDate.split('-').map(Number)
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const partialMonth = day < lastDay ? `${year}-${String(month).padStart(2, '0')}` : null
  return monthKeys.filter((key) => key !== partialMonth).sort()
}

// Compares the two latest complete months. Pages absent from the previous month are excluded.
export const rankMonthOverMonth = (pageMonthRows, completeMonths) => {
  const [fromPeriod, toPeriod] = [...completeMonths].sort().slice(-2)
  if (!fromPeriod || !toPeriod) return { fromPeriod: null, toPeriod: null, ranking: [] }

  const byPage = new Map()
  for (const { period, pageTitle, activeUsers } of pageMonthRows) {
    if (period !== fromPeriod && period !== toPeriod) continue
    const entry = byPage.get(pageTitle) ?? { pageTitle, previous: 0, current: 0 }
    if (period === fromPeriod) entry.previous += activeUsers
    else entry.current += activeUsers
    byPage.set(pageTitle, entry)
  }

  const ranking = [...byPage.values()]
    .filter(({ previous }) => previous > 0)
    .map((entry) => ({ ...entry, change: (entry.current - entry.previous) / entry.previous }))
    .sort((left, right) => right.change - left.change || right.current - left.current)

  return { fromPeriod, toPeriod, ranking }
}

export const getGa4Visitors = async ({
  propertyId,
  months = 6,
  hostname = 'quartz.se.com',
  accessToken,
  fetchImpl = fetch,
  now = new Date(),
}) => {
  if (!/^\d+$/.test(propertyId ?? '')) throw new TypeError('A numeric GA4 property ID is required.')
  if (!accessToken) throw new TypeError('Google Application Default Credentials are required.')

  const dateRange = getDateRange(months, now)
  const query = (dimensions) =>
    fetchGa4Rows({ propertyId, accessToken, fetchImpl, hostname, dateRange, dimensions })

  const [day, week, month, period, dayPages, weekPages, monthPages, periodPages] = await Promise.all([
    query(['date']),
    query(['yearWeek']),
    query(['yearMonth']),
    query([]),
    query(['date', 'pageTitle']),
    query(['yearWeek', 'pageTitle']),
    query(['yearMonth', 'pageTitle']),
    query(['pageTitle']),
  ])

  const shapedMonthPages = shapePageRows(monthPages.rows, toIsoMonthKey)
  const monthKeys = shapeTotalRows(month.rows, toIsoMonthKey).map((row) => row.period)

  return {
    reportType: 'visitors',
    hostname,
    ...dateRange,
    truncated: [day, week, month, period, dayPages, weekPages, monthPages, periodPages].some(
      ({ truncated }) => truncated,
    ),
    granularities: {
      day: {
        total: shapeTotalRows(day.rows, formatGa4Date),
        pages: shapePageRows(dayPages.rows, formatGa4Date),
      },
      week: {
        total: shapeTotalRows(week.rows, toIsoWeekKey),
        pages: shapePageRows(weekPages.rows, toIsoWeekKey),
      },
      month: {
        total: shapeTotalRows(month.rows, toIsoMonthKey),
        pages: shapedMonthPages,
      },
      period: {
        total: shapeTotalRows(period.rows, identity),
        pages: shapePageRows(periodPages.rows, identity),
      },
    },
    monthOverMonth: rankMonthOverMonth(shapedMonthPages, getCompleteMonths(monthKeys, dateRange.endDate)),
  }
}

export { GA4_READONLY_SCOPE }