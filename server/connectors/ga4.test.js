// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { getGa4Report, getGa4Visitors, rankMonthOverMonth } from './ga4.js'

const gaRow = (dimensionValues, value) => ({
  dimensionValues: dimensionValues.map((item) => ({ value: item })),
  metricValues: [{ value: String(value) }],
})

const visitorResponses = {
  date: [gaRow(['20261101'], 40)],
  yearWeek: [gaRow(['202644'], 80)],
  yearMonth: [gaRow(['202609'], 150), gaRow(['202610'], 210), gaRow(['202611'], 20)],
  '': [gaRow([], 380)],
  'date,pageTitle': [gaRow(['20261101', 'Button'], 40)],
  'yearWeek,pageTitle': [gaRow(['202644', 'Button'], 80)],
  'yearMonth,pageTitle': [
    gaRow(['202609', 'Button'], 100),
    gaRow(['202610', 'Button'], 150),
    gaRow(['202609', 'Tokens'], 50),
    gaRow(['202610', 'Tokens'], 60),
    gaRow(['202610', 'New page'], 10),
    gaRow(['202611', 'Button'], 20),
  ],
  pageTitle: [gaRow(['Button'], 250), gaRow(['Tokens'], 110)],
}

test('builds visitor totals and page counts per day, week, month and period', async () => {
  const requests = []
  const result = await getGa4Visitors({
    propertyId: '123456789',
    months: 3,
    accessToken: 'test-secret',
    now: new Date('2026-11-02T12:00:00Z'),
    fetchImpl: async (_url, options) => {
      const body = JSON.parse(options.body)
      const key = body.dimensions.map(({ name }) => name).join(',')
      requests.push({ key, metrics: body.metrics.map(({ name }) => name), filter: body.dimensionFilter })
      return { ok: true, json: async () => ({ rows: visitorResponses[key] ?? [], rowCount: 0 }) }
    },
  })

  assert.equal(requests.length, 8)
  assert.ok(requests.every(({ metrics }) => metrics.join() === 'activeUsers'))
  assert.ok(requests.every(({ filter }) => filter.filter.stringFilter.value === 'quartz.se.com'))
  assert.equal(result.startDate, '2026-08-01')
  assert.equal(result.endDate, '2026-11-01')
  assert.equal(result.truncated, false)

  assert.deepEqual(result.granularities.day.total, [{ period: '2026-11-01', activeUsers: 40 }])
  assert.deepEqual(result.granularities.week.total, [{ period: '2026-W44', activeUsers: 80 }])
  assert.deepEqual(result.granularities.month.total, [
    { period: '2026-09', activeUsers: 150 },
    { period: '2026-10', activeUsers: 210 },
    { period: '2026-11', activeUsers: 20 },
  ])
  assert.deepEqual(result.granularities.period.total, [{ period: 'all', activeUsers: 380 }])
  assert.deepEqual(result.granularities.period.pages, [
    { period: 'all', pageTitle: 'Button', activeUsers: 250 },
    { period: 'all', pageTitle: 'Tokens', activeUsers: 110 },
  ])
  assert.deepEqual(result.granularities.month.pages[0], {
    period: '2026-09',
    pageTitle: 'Button',
    activeUsers: 100,
  })
})

test('ranks the best month-over-month page on the latest complete months only', async () => {
  const result = await getGa4Visitors({
    propertyId: '123456789',
    months: 3,
    accessToken: 'test-secret',
    now: new Date('2026-11-02T12:00:00Z'),
    fetchImpl: async (_url, options) => {
      const body = JSON.parse(options.body)
      const key = body.dimensions.map(({ name }) => name).join(',')
      return { ok: true, json: async () => ({ rows: visitorResponses[key] ?? [], rowCount: 0 }) }
    },
  })

  assert.equal(result.monthOverMonth.fromPeriod, '2026-09')
  assert.equal(result.monthOverMonth.toPeriod, '2026-10')
  assert.deepEqual(
    result.monthOverMonth.ranking.map(({ pageTitle, change }) => [pageTitle, change]),
    [
      ['Button', 0.5],
      ['Tokens', 0.2],
    ],
  )
})

test('flags truncated GA4 responses and rejects invalid visitor requests', async () => {
  const result = await getGa4Visitors({
    propertyId: '123456789',
    accessToken: 'test-secret',
    fetchImpl: async () => ({ ok: true, json: async () => ({ rows: [], rowCount: 250001 }) }),
  })
  assert.equal(result.truncated, true)

  await assert.rejects(
    getGa4Visitors({ propertyId: 'not-an-id', accessToken: 'test-secret' }),
    /numeric GA4 property ID/,
  )
  await assert.rejects(
    getGa4Visitors({ propertyId: '123456789', accessToken: 'test-secret', months: 9 }),
    /Period must be 3, 6, or 12 months/,
  )
})

test('ranks pages with a previous-month baseline and handles missing months', () => {
  const ranking = rankMonthOverMonth(
    [
      { period: '2026-09', pageTitle: 'A', activeUsers: 10 },
      { period: '2026-10', pageTitle: 'A', activeUsers: 5 },
      { period: '2026-10', pageTitle: 'B', activeUsers: 30 },
    ],
    ['2026-09', '2026-10'],
  )
  assert.deepEqual(ranking.ranking, [{ pageTitle: 'A', previous: 10, current: 5, change: -0.5 }])
  assert.deepEqual(rankMonthOverMonth([], ['2026-10']), {
    fromPeriod: null,
    toPeriod: null,
    ranking: [],
  })
})

test('requests read-only content metrics for the selected hostname and period', async () => {
  let requestBody
  const result = await getGa4Report({
    propertyId: '123456789',
    reportType: 'content',
    months: 3,
    accessToken: 'test-secret',
    now: new Date('2026-11-02T12:00:00Z'),
    fetchImpl: async (_url, options) => {
      requestBody = JSON.parse(options.body)
      return {
        ok: true,
        json: async () => ({
          rows: [
            {
              dimensionValues: [{ value: '20261012' }, { value: 'Button' }],
              metricValues: [{ value: '125' }, { value: '90' }, { value: '72' }],
            },
          ],
        }),
      }
    },
  })

  assert.deepEqual(result.rows, [
    { date: '2026-10-12', pageTitle: 'Button', views: 125, activeUsers: 90, engagedSessions: 72 },
  ])
  assert.deepEqual(requestBody.metrics.map(({ name }) => name), [
    'screenPageViews',
    'activeUsers',
    'engagedSessions',
  ])
  assert.deepEqual(requestBody.dimensionFilter.filter.stringFilter, {
    matchType: 'EXACT',
    value: 'quartz.se.com',
  })
  assert.equal(requestBody.dateRanges[0].startDate, '2026-08-01')
  assert.equal(requestBody.dateRanges[0].endDate, '2026-11-01')
})

test('requests daily traffic metrics and rejects invalid periods or property IDs', async () => {
  let requestBody
  const result = await getGa4Report({
    propertyId: '123456789',
    reportType: 'trend',
    accessToken: 'test-secret',
    fetchImpl: async (_url, options) => {
      requestBody = JSON.parse(options.body)
      return {
        ok: true,
        json: async () => ({
          rows: [{ dimensionValues: [{ value: '20261101' }], metricValues: [{ value: '42' }, { value: '35' }] }],
        }),
      }
    },
  })

  assert.deepEqual(result.rows, [{ date: '2026-11-01', sessions: 42, activeUsers: 35 }])
  assert.deepEqual(requestBody.metrics.map(({ name }) => name), ['sessions', 'activeUsers'])
  await assert.rejects(
    getGa4Report({ propertyId: 'not-an-id', reportType: 'trend', accessToken: 'test-secret' }),
    /numeric GA4 property ID/,
  )
  await assert.rejects(
    getGa4Report({ propertyId: '123456789', reportType: 'trend', months: 9, accessToken: 'test-secret' }),
    /Period must be 3, 6, or 12 months/,
  )
})