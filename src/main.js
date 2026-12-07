// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import '@quartzds/core-next/styles/core.css'
import '@quartzds/se-tokens/core/theme/light.css'
import '@quartzds/se-tokens/core/platform/desktop.css'
import './icons.js'

import Chart from 'chart.js/auto'
import {
  defineCustomElementQdsAccordion,
  defineCustomElementQdsAccordionItem,
  defineCustomElementQdsButton,
  defineCustomElementQdsSelect,
  defineCustomElementQdsTable,
  defineCustomElementQdsTableCell,
  defineCustomElementQdsTableHeadCell,
  defineCustomElementQdsTableRow,
  defineCustomElementQdsStandaloneLink,
  defineCustomElementQdsTitle,
} from '@quartzds/core-next'

import { demoDownloadRecords } from './demo-data.js'
import { initTableSorting } from './components/table-sorting.js'
import { buildJfrogMetrics, buildJfrogSnapshot } from './jfrog/download-metrics.js'
import { pickLatestScorecard } from './scorecard/history.js'
import { decodeCsv, parseScorecardCsv, parseScorecardWorkbook } from './scorecard/import.js'
import { getScorecardReport, initStoryViews, setScorecardReport, showStoryView, storyViewsMarkup } from './story/views.js'
import { initNavigation, navigationMarkup, resolveNavigation } from './navigation.js'
import { installStaticApi } from './static-api.js'
import './styles.css'

if (import.meta.env.VITE_STATIC_API === 'true') installStaticApi(import.meta.env.BASE_URL)

defineCustomElementQdsAccordion()
defineCustomElementQdsAccordionItem()
defineCustomElementQdsSelect()
defineCustomElementQdsButton()
defineCustomElementQdsTable()
defineCustomElementQdsTableCell()
defineCustomElementQdsTableHeadCell()
defineCustomElementQdsTableRow()
defineCustomElementQdsStandaloneLink()
defineCustomElementQdsTitle()

const numberFormat = new Intl.NumberFormat('en-GB')
const percentFormat = new Intl.NumberFormat('en-GB', {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
})
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' })
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' })
const packageCharts = []
const ga4Charts = []
const jsmCharts = []
const githubActionsCharts = []
const figmaCharts = []
const adoptionCharts = []
const scorecardCharts = []
let contentRows = []
let trendRows = []
let visitorsReport = null
const loadedGa4Reports = new Set()
let jfrogLive = false
let loadedGithubActions = false

const token = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

const getPeriodLabel = (period) => {
  const [year, month] = period.split('-').map(Number)
  return monthFormat.format(new Date(year, month - 1, 1))
}

const getDateLabel = (date) => {
  const [year, month, day] = date.split('-').map(Number)
  return dayFormat.format(new Date(year, month - 1, day))
}

const createCell = (tagName, text, attributes = {}) => {
  const cell = document.createElement(tagName)
  cell.textContent = text

  for (const [name, value] of Object.entries(attributes)) cell.setAttribute(name, value)

  return cell
}

const renderTable = (current) => {
  const table = document.querySelector('#package-table')
  for (const row of table.querySelectorAll('[data-package-row]')) row.remove()

  const sortedItems = [...current.items].sort((left, right) => right.downloads - left.downloads)

  for (const item of sortedItems) {
    const row = document.createElement('qds-table-row')
    row.setAttribute('data-package-row', '')
    row.append(
      createCell('qds-table-head-cell', item.packageName, { scope: 'row' }),
      createCell('qds-table-cell', item.version),
      createCell('qds-table-cell', numberFormat.format(item.downloads)),
      createCell('qds-table-cell', item.quartile),
    )
    table.append(row)
  }
}

const renderCharts = (history) => {
  for (const chart of packageCharts) chart.destroy()
  packageCharts.length = 0

  const labels = history.map(({ period }) => getPeriodLabel(period))
  const createOptions = () => ({
    responsive: true,
    maintainAspectRatio: true,
    interaction: { intersect: false, mode: 'index' },
    plugins: {
      legend: { position: 'bottom', labels: { color: token('--qds-theme-text-subdued') } },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: token('--qds-theme-text-subdued') },
      },
      y: {
        beginAtZero: true,
        grid: { color: token('--qds-theme-border-default') },
        ticks: { color: token('--qds-theme-text-subdued') },
      },
    },
  })

  packageCharts.push(
    new Chart(document.querySelector('#downloads-chart'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Downloads',
            data: history.map(({ totalDownloads }) => totalDownloads),
            borderColor: token('--qds-theme-signature-color-default'),
            backgroundColor: token('--qds-theme-signature-color-default'),
            borderWidth: 2,
            pointRadius: 3,
            tension: 0.25,
          },
        ],
      },
      options: createOptions(),
    }),
    new Chart(document.querySelector('#quartiles-chart'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Q1',
            data: history.map(({ thresholds }) => thresholds.q1),
            borderColor: token('--qds-theme-text-subdued'),
            borderDash: [4, 4],
            borderWidth: 2,
            pointRadius: 2,
            tension: 0.25,
          },
          {
            label: 'Médiane',
            data: history.map(({ thresholds }) => thresholds.median),
            borderColor: token('--qds-theme-interactive-background-hover'),
            borderWidth: 2,
            pointRadius: 2,
            tension: 0.25,
          },
          {
            label: 'Q3',
            data: history.map(({ thresholds }) => thresholds.q3),
            borderColor: token('--qds-theme-signature-color-default'),
            borderWidth: 2,
            pointRadius: 2,
            tension: 0.25,
          },
        ],
      },
      options: createOptions(),
    }),
  )
}

const renderSnapshotCharts = (snapshot) => {
  for (const chart of packageCharts) chart.destroy()
  packageCharts.length = 0
  if (snapshot.items.length === 0) return

  const topItems = [...snapshot.items].sort((left, right) => right.downloads - left.downloads).slice(0, 10)
  const colors = [
    token('--qds-theme-text-subdued'),
    token('--qds-theme-interactive-background-hover'),
    token('--qds-theme-signature-color-default'),
  ]
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: token('--qds-theme-text-subdued') } },
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: { color: token('--qds-theme-border-default') },
        ticks: { color: token('--qds-theme-text-subdued') },
      },
      y: {
        grid: { display: false },
        ticks: { color: token('--qds-theme-text-subdued') },
      },
    },
  }

  packageCharts.push(
    new Chart(document.querySelector('#downloads-chart'), {
      type: 'bar',
      data: {
        labels: topItems.map(({ packageName, version }) => `${packageName}@${version}`),
        datasets: [
          {
            label: 'Cumulative downloads',
            data: topItems.map(({ downloads }) => downloads),
            backgroundColor: token('--qds-theme-signature-color-default'),
          },
        ],
      },
      options: { ...chartOptions, indexAxis: 'y' },
    }),
    new Chart(document.querySelector('#quartiles-chart'), {
      type: 'bar',
      data: {
        labels: ['Q1', 'Median', 'Q3'],
        datasets: [
          {
            label: 'Lifetime downloads per version',
            data: [snapshot.thresholds.q1, snapshot.thresholds.median, snapshot.thresholds.q3],
            backgroundColor: colors,
          },
        ],
      },
      options: { ...chartOptions, plugins: { legend: { display: false } } },
    }),
  )
}

const renderGa4Content = () => {
  const table = document.querySelector('#ga4-content-table')
  for (const row of table.querySelectorAll('[data-ga4-row]')) row.remove()

  const rows = [...contentRows].sort((left, right) =>
    right.date.localeCompare(left.date) || left.pageTitle.localeCompare(right.pageTitle),
  )

  for (const item of rows) {
    const row = document.createElement('qds-table-row')
    row.setAttribute('data-ga4-row', '')
    row.append(
      createCell('qds-table-cell', getDateLabel(item.date), { 'data-sort-value': item.date }),
      createCell('qds-table-head-cell', item.pageTitle, { scope: 'row' }),
      createCell('qds-table-cell', numberFormat.format(item.views)),
      createCell('qds-table-cell', numberFormat.format(item.activeUsers)),
      createCell('qds-table-cell', numberFormat.format(item.engagedSessions)),
    )
    table.append(row)
  }

  document.querySelector('#ga4-content-empty').hidden = rows.length > 0
  document.querySelector('#ga4-content-table-wrap').hidden = rows.length === 0
}

const renderGa4Trend = () => {
  for (const chart of ga4Charts) chart.destroy()
  ga4Charts.length = 0

  const rows = [...trendRows].sort((left, right) => left.date.localeCompare(right.date))
  const emptyState = document.querySelector('#ga4-trend-empty')
  const chartGrid = document.querySelector('#ga4-trend-charts')
  emptyState.hidden = rows.length > 0
  chartGrid.hidden = rows.length === 0
  if (rows.length === 0) return

  const labels = rows.map(({ date }) => getDateLabel(date))
  const chartOptions = () => ({
    responsive: true,
    maintainAspectRatio: true,
    interaction: { intersect: false, mode: 'index' },
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: token('--qds-theme-text-subdued') } },
      y: {
        beginAtZero: true,
        grid: { color: token('--qds-theme-border-default') },
        ticks: { color: token('--qds-theme-text-subdued') },
      },
    },
  })

  for (const [canvasId, label, metric] of [
    ['ga4-sessions-chart', 'Sessions', 'sessions'],
    ['ga4-active-users-chart', 'Active users', 'activeUsers'],
  ]) {
    ga4Charts.push(
      new Chart(document.querySelector(`#${canvasId}`), {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label,
              data: rows.map((row) => row[metric]),
              borderColor: token('--qds-theme-signature-color-default'),
              backgroundColor: token('--qds-theme-signature-color-default'),
              borderWidth: 2,
              pointRadius: 2,
              tension: 0.2,
            },
          ],
        },
        options: chartOptions(),
      }),
    )
  }

  document.querySelector('#ga4-trend-period').textContent =
    `${getDateLabel(rows[0].date)} - ${getDateLabel(rows.at(-1).date)}`
}

const visitorPeriodLabel = (granularity, period) => {
  if (period === 'all') return 'Whole period'
  if (granularity === 'day') return getDateLabel(period)
  if (granularity === 'week') {
    const [year, week] = period.split('-W')
    return `Week ${Number(week)}, ${year}`
  }
  return getPeriodLabel(period)
}

const replaceDataRows = (table, attribute, cellGroups) => {
  for (const row of table.querySelectorAll(`[${attribute}]`)) row.remove()

  for (const cells of cellGroups) {
    const row = document.createElement('qds-table-row')
    row.setAttribute(attribute, '')
    row.append(...cells)
    table.append(row)
  }
}

const renderVisitors = () => {
  const hasData = (visitorsReport?.granularities.period.total[0]?.activeUsers ?? 0) > 0
  document.querySelector('#ga4-visitors-empty').hidden = hasData
  document.querySelector('#ga4-visitors-content').hidden = !hasData
  if (!hasData) return

  const granularity = document.querySelector('#visitors-granularity').value
  const { total, pages } = visitorsReport.granularities[granularity]

  document.querySelector('#visitors-total').textContent = numberFormat.format(
    visitorsReport.granularities.period.total[0].activeUsers,
  )

  const bestPage = visitorsReport.monthOverMonth.ranking[0]
  document.querySelector('#visitors-best-page').textContent = bestPage ? bestPage.pageTitle : '—'
  document.querySelector('#visitors-best-change').textContent = bestPage
    ? `${percentFormat.format(bestPage.change)} · ${numberFormat.format(bestPage.current)} visitors in the latest month`
    : ''

  replaceDataRows(
    document.querySelector('#visitors-total-table'),
    'data-visitors-total-row',
    [...total]
      .sort((left, right) => left.period.localeCompare(right.period))
      .map((item) => [
        createCell('qds-table-head-cell', visitorPeriodLabel(granularity, item.period), { scope: 'row', 'data-sort-value': item.period }),
        createCell('qds-table-cell', numberFormat.format(item.activeUsers)),
      ]),
  )

  replaceDataRows(
    document.querySelector('#visitors-pages-table'),
    'data-visitors-page-row',
    [...pages]
      .sort(
        (left, right) =>
          right.period.localeCompare(left.period) ||
          right.activeUsers - left.activeUsers ||
          left.pageTitle.localeCompare(right.pageTitle),
      )
      .map((item) => [
        createCell('qds-table-cell', visitorPeriodLabel(granularity, item.period), { 'data-sort-value': item.period }),
        createCell('qds-table-head-cell', item.pageTitle, { scope: 'row' }),
        createCell('qds-table-cell', numberFormat.format(item.activeUsers)),
      ]),
  )

  const { fromPeriod, toPeriod, ranking } = visitorsReport.monthOverMonth
  document.querySelector('#visitors-mom-help').textContent = fromPeriod
    ? `Compares ${getPeriodLabel(fromPeriod)} with ${getPeriodLabel(toPeriod)}. Only pages with visitors in the earlier month are listed.`
    : 'Needs two complete months in the selected period.'

  replaceDataRows(
    document.querySelector('#visitors-mom-table'),
    'data-visitors-mom-row',
    ranking.slice(0, 10).map((item) => [
      createCell('qds-table-head-cell', item.pageTitle, { scope: 'row' }),
      createCell('qds-table-cell', numberFormat.format(item.previous)),
      createCell('qds-table-cell', numberFormat.format(item.current)),
      createCell('qds-table-cell', percentFormat.format(item.change)),
    ]),
  )

  renderVisitorsPivot(visitorsReport.granularities.month.pages)
}

const renderVisitorsPivot = (pages) => {
  const periods = [...new Set(pages.map(({ period }) => period))].sort()
  const totals = new Map()
  const values = new Map()
  for (const { period, pageTitle, activeUsers } of pages) {
    totals.set(pageTitle, (totals.get(pageTitle) ?? 0) + activeUsers)
    values.set(`${pageTitle}\u0000${period}`, activeUsers)
  }
  const titles = [...totals.keys()].sort(
    (left, right) => totals.get(right) - totals.get(left) || left.localeCompare(right),
  )

  replaceDataRows(
    document.querySelector('#visitors-pivot-table'),
    'data-visitors-pivot-row',
    [
      [
        createCell('qds-table-head-cell', 'Page title', { scope: 'col' }),
        ...periods.map((period) => createCell('qds-table-head-cell', getPeriodLabel(period), { scope: 'col' })),
      ],
      ...titles.map((title) => [
        createCell('qds-table-head-cell', title, { scope: 'row' }),
        ...periods.map((period) => {
          const value = values.get(`${title}\u0000${period}`)
          return createCell('qds-table-cell', value === undefined ? '—' : numberFormat.format(value))
        }),
      ]),
    ],
  )
}

// qds-select has no value until it upgrades, which happens after a deep link loads a panel.
const DEFAULT_PERIOD_COUNT = 6
const getPeriodCount = () => Number(document.querySelector('#period-select').value) || DEFAULT_PERIOD_COUNT

const loadGa4Report = async (reportType) => {
  const status = document.querySelector(`#${reportType}-import-status`)
  const periodCount = getPeriodCount()
  status.dataset.state = 'loading'
  status.textContent = 'Loading report from Google Analytics…'

  try {
    const response = await fetch(`/api/ga4/${reportType}?months=${periodCount}`, { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'Google Analytics report could not be loaded.')

    if (reportType === 'visitors') {
      visitorsReport = payload
      renderVisitors()
      loadedGa4Reports.add(reportType)
      status.dataset.state = payload.truncated ? 'error' : 'success'
      status.textContent = `${getDateLabel(payload.startDate)} - ${getDateLabel(payload.endDate)}${payload.truncated ? ' · Some GA4 rows were truncated; figures may be incomplete.' : ''}`
      return
    }

    const rows = payload.rows
    if (reportType === 'content') {
      contentRows = rows
      renderGa4Content()
    } else {
      trendRows = rows
      renderGa4Trend()
    }

    loadedGa4Reports.add(reportType)
    status.dataset.state = 'success'
    status.textContent = `${numberFormat.format(rows.length)} rows · ${getDateLabel(payload.startDate)} - ${getDateLabel(payload.endDate)}`
  } catch (error) {
    status.dataset.state = 'error'
    status.textContent = error instanceof Error ? error.message : 'Google Analytics report could not be loaded.'
  }
}

const renderPackages = (periodCount) => {
  const periods = [...new Set(demoDownloadRecords.map(({ period }) => period))].sort()
  const visiblePeriods = new Set(periods.slice(-periodCount))
  const metrics = buildJfrogMetrics(
    demoDownloadRecords.filter(({ period }) => visiblePeriods.has(period)),
  )
  const current = metrics.current
  const previousTotal = metrics.history.at(-2)?.totalDownloads
  const change = previousTotal
    ? ((current.totalDownloads - previousTotal) / previousTotal) * 100
    : null

  document.querySelector('#selected-period').textContent =
    `${getPeriodLabel(metrics.periods[0])} - ${getPeriodLabel(current.period)}`
  document.querySelector('#downloads-label').textContent = 'Downloads · demo month'
  document.querySelector('#total-downloads').textContent = numberFormat.format(current.totalDownloads)
  document.querySelector('#period-change').textContent =
    change === null ? '—' : `${change >= 0 ? '+' : ''}${change.toFixed(1)} %`
  document.querySelector('#period-change-caption').textContent = 'vs previous demo month'
  document.querySelector('#package-count').textContent = numberFormat.format(current.items.length)
  document.querySelector('#q1-value').textContent = numberFormat.format(current.thresholds.q1)
  document.querySelector('#median-value').textContent = numberFormat.format(current.thresholds.median)
  document.querySelector('#q3-value').textContent = numberFormat.format(current.thresholds.q3)
  document.querySelector('#package-period').textContent = current.period
  document.querySelector('#package-source-label').textContent = 'JFrog Global Artifactory · demo data'
  document.querySelector('#jfrog-status').textContent = 'Illustrative data only. Connect JFrog to load cumulative counts.'
  document.querySelector('#package-chart-title').textContent = 'Download volume'
  document.querySelector('#package-chart-period').textContent = 'Monthly · demo data'
  document.querySelector('#quartile-chart-title').textContent = 'Version distribution'
  document.querySelector('#quartile-chart-period').textContent = 'Monthly · demo data'
  document.querySelector('#package-table-caption').textContent = 'Illustrative package versions'
  document.querySelector('#package-empty').hidden = true
  document.querySelector('#package-table-wrap').hidden = false

  renderTable(current)
  renderCharts(metrics.history)
}

const loadJfrogDownloads = async () => {
  const status = document.querySelector('#jfrog-status')
  status.textContent = 'Loading cumulative downloads from JFrog…'

  try {
    const response = await fetch('/api/jfrog/downloads', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'JFrog package downloads could not be loaded.')

    const snapshot = buildJfrogSnapshot(payload.items)
    jfrogLive = true
    document.querySelector('.data-mode').textContent = 'Live + demo data'
    document.querySelector('#package-source-label').textContent = 'JFrog Global Artifactory · cumulative counts'
    document.querySelector('#downloads-label').textContent = 'Downloads · cumulative'
    document.querySelector('#total-downloads').textContent = numberFormat.format(snapshot.totalDownloads)
    document.querySelector('#package-count').textContent = numberFormat.format(snapshot.items.length)
    document.querySelector('#q1-value').textContent = numberFormat.format(snapshot.thresholds.q1)
    document.querySelector('#median-value').textContent = numberFormat.format(snapshot.thresholds.median)
    document.querySelector('#q3-value').textContent = numberFormat.format(snapshot.thresholds.q3)
    document.querySelector('#package-period').textContent = 'Lifetime'
    document.querySelector('#package-chart-title').textContent = 'Top package versions'
    document.querySelector('#package-chart-period').textContent = 'Cumulative downloads'
    document.querySelector('#quartile-chart-title').textContent = 'Download distribution'
    document.querySelector('#quartile-chart-period').textContent = 'Current quartiles'
    document.querySelector('#package-table-caption').textContent = 'Cumulative downloads by package version'
    document.querySelector('#period-change').textContent = '—'
    document.querySelector('#period-change-caption').textContent = 'No historical snapshot available'
    document.querySelector('#selected-period').textContent =
      `GA4: ${getPeriodCount()} months · JFrog: cumulative`
    document.querySelector('#package-empty').hidden = snapshot.items.length > 0
    document.querySelector('#package-table-wrap').hidden = snapshot.items.length === 0
    renderTable(snapshot)
    renderSnapshotCharts(snapshot)

    const checkedAt = new Date(payload.checkedAt)
    status.textContent = Number.isNaN(checkedAt.getTime())
      ? `${numberFormat.format(snapshot.items.length)} package versions loaded.`
      : `${numberFormat.format(snapshot.items.length)} package versions loaded · refreshed ${checkedAt.toLocaleString('en-GB')}`
  } catch (error) {
    const visibleData = jfrogLive ? 'Previously loaded counts remain visible.' : 'Demo data remains visible.'
    status.textContent = `${error instanceof Error ? error.message : 'JFrog package downloads could not be loaded.'} ${visibleData}`
  }
}

const renderScorecard = (report) => {
  for (const chart of scorecardCharts) chart.destroy()
  scorecardCharts.length = 0

  const table = document.querySelector('#scorecard-summary-table')
  for (const row of table.querySelectorAll('[data-scorecard-row]')) row.remove()

  for (const wave of report.waves) {
    const row = document.createElement('qds-table-row')
    row.setAttribute('data-scorecard-row', '')
    row.append(
      createCell('qds-table-head-cell', wave.wave, { scope: 'row' }),
      createCell('qds-table-cell', numberFormat.format(wave.responseCount)),
      createCell('qds-table-cell', wave.pillars.global?.toFixed(1) ?? '—'),
      createCell('qds-table-cell', wave.pillars.coherence?.toFixed(1) ?? '—'),
      createCell('qds-table-cell', wave.pillars.quality?.toFixed(1) ?? '—'),
      createCell('qds-table-cell', wave.pillars.efficiency?.toFixed(1) ?? '—'),
      createCell('qds-table-cell', wave.nps.score === null ? '—' : wave.nps.score.toFixed(1)),
    )
    table.append(row)
  }

  document.querySelector('#scorecard-id-overlap').textContent =
    `IDs present in every wave: ${numberFormat.format(report.matchedIdCount)}. ID overlap alone does not confirm repeat respondents.`
  document.querySelector('#scorecard-import-status').textContent =
    `${numberFormat.format(report.includedRows)} responses across ${numberFormat.format(report.waves.length)} waves. Verbatim fields were not imported.`
  document.querySelector('#scorecard-empty').hidden = true
  document.querySelector('#scorecard-results').hidden = false

  const waveColors = [
    token('--qds-theme-signature-color-default'),
    token('--qds-theme-interactive-background-hover'),
  ]
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: token('--qds-theme-text-subdued') } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: token('--qds-theme-text-subdued') } },
      y: {
        beginAtZero: true,
        grid: { color: token('--qds-theme-border-default') },
        ticks: { color: token('--qds-theme-text-subdued') },
      },
    },
  }

  scorecardCharts.push(
    new Chart(document.querySelector('#scorecard-pillars-chart'), {
      type: 'bar',
      data: {
        labels: ['Global', 'Coherence', 'Quality', 'Efficiency'],
        datasets: report.waves.map((wave, index) => ({
          label: wave.wave,
          data: [
            wave.pillars.global,
            wave.pillars.coherence,
            wave.pillars.quality,
            wave.pillars.efficiency,
          ],
          backgroundColor: waveColors[index % waveColors.length],
        })),
      },
      options: {
        ...commonOptions,
        scales: {
          ...commonOptions.scales,
          y: { ...commonOptions.scales.y, max: 10 },
        },
      },
    }),
    new Chart(document.querySelector('#scorecard-nps-chart'), {
      type: 'bar',
      data: {
        labels: report.waves.map(({ wave }) => wave),
        datasets: [
          {
            label: 'Promoters',
            data: report.waves.map(({ nps }) => nps.Promoter),
            backgroundColor: token('--qds-theme-signature-color-default'),
          },
          {
            label: 'Passives',
            data: report.waves.map(({ nps }) => nps.Passive),
            backgroundColor: token('--qds-theme-interactive-background-hover'),
          },
          {
            label: 'Detractors',
            data: report.waves.map(({ nps }) => nps.Detractor),
            backgroundColor: token('--qds-theme-feedback-action-destructive-default'),
          },
        ],
      },
      options: {
        ...commonOptions,
        scales: {
          x: { ...commonOptions.scales.x, stacked: true },
          y: { ...commonOptions.scales.y, stacked: true },
        },
      },
    }),
  )

  const themeNames = [...new Set(report.waves.flatMap(({ themes }) => themes.map(({ name }) => name)))]
    .map((name) => ({
      name,
      count: report.waves.reduce(
        (total, wave) => total + (wave.themes.find((theme) => theme.name === name)?.count ?? 0),
        0,
      ),
    }))
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name))
    .slice(0, 6)

  scorecardCharts.push(
    new Chart(document.querySelector('#scorecard-themes-chart'), {
      type: 'bar',
      data: {
        labels: themeNames.map(({ name }) => name),
        datasets: report.waves.map((wave, index) => ({
          label: wave.wave,
          data: themeNames.map(
            ({ name }) => wave.themes.find((theme) => theme.name === name)?.count ?? 0,
          ),
          backgroundColor: waveColors[index % waveColors.length],
        })),
      },
      options: { ...commonOptions, indexAxis: 'y' },
    }),
  )
}

const refreshSourceStatuses = async () => {
  const statusElements = new Map(
    [...document.querySelectorAll('[data-source-id]')].map((element) => [
      element.dataset.sourceId,
      element.querySelector('[data-source-status]'),
    ]),
  )

  for (const status of statusElements.values()) {
    if (status) status.textContent = 'Checking configuration…'
  }

  try {
    const response = await fetch('/api/sources', { cache: 'no-store' })
    if (!response.ok) throw new Error('Source status unavailable')

    const { sources } = await response.json()
    for (const source of sources) {
      const status = statusElements.get(source.id)
      if (!status) continue

      const messages = {
        configured: 'Configuration ready · connection not tested',
        'needs-configuration': source.missing.length
          ? `Setup required · ${source.missing.join(', ')}`
          : 'Setup required',
        'manual-import': 'Manual import',
      }
      status.textContent = messages[source.state] ?? 'Status unavailable'
      status.closest('[data-source-id]').dataset.state = source.state
    }
  } catch {
    for (const status of statusElements.values()) {
      if (status) status.textContent = 'Local API unavailable'
    }
  }
}

const loadGithubReleases = async () => {
  const status = document.querySelector('#github-release-status')
  const emptyState = document.querySelector('#github-release-empty')
  const tableWrap = document.querySelector('#github-release-table-wrap')
  status.textContent = 'Loading releases…'

  try {
    const response = await fetch('/api/github/releases', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'GitHub releases could not be loaded.')

    const table = document.querySelector('#github-release-table')
    for (const row of table.querySelectorAll('[data-release-row]')) row.remove()

    for (const release of payload.releases) {
      const row = document.createElement('qds-table-row')
      row.setAttribute('data-release-row', '')
      row.append(
        createCell('qds-table-head-cell', release.repository, { scope: 'row' }),
        createCell('qds-table-cell', release.name),
        createCell('qds-table-cell', release.tagName),
        createCell('qds-table-cell', release.publishedAt ? getDateLabel(release.publishedAt.slice(0, 10)) : '—', { 'data-sort-value': release.publishedAt ?? '' }),
        createCell('qds-table-cell', release.isDraft ? 'Draft' : release.isPrerelease ? 'Pre-release' : 'Stable'),
      )
      const linkCell = createCell('qds-table-cell', '')
      const link = document.createElement('qds-standalone-link')
      link.href = release.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'View release'
      linkCell.append(link)
      row.append(linkCell)
      table.append(row)
    }

    status.textContent = `${numberFormat.format(payload.releases.length)} releases loaded. Connection checked just now.`
    emptyState.hidden = payload.releases.length > 0
    tableWrap.hidden = payload.releases.length === 0
  } catch (error) {
    emptyState.hidden = false
    tableWrap.hidden = true
    status.textContent = error instanceof Error ? error.message : 'GitHub releases could not be loaded.'
  }
}

const loadGithubProject = async () => {
  const status = document.querySelector('#github-project-status')
  const emptyState = document.querySelector('#github-project-empty')
  const tableWrap = document.querySelector('#github-project-table-wrap')
  status.textContent = 'Loading GitHub Project…'

  try {
    const response = await fetch('/api/github/project', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'GitHub Project could not be loaded.')

    const table = document.querySelector('#github-project-table')
    for (const row of table.querySelectorAll('[data-project-item]')) row.remove()

    for (const item of payload.items) {
      const row = document.createElement('qds-table-row')
      row.setAttribute('data-project-item', '')
      row.append(
        createCell('qds-table-head-cell', item.repository ?? '—', { scope: 'row' }),
        createCell('qds-table-cell', `#${item.number} · ${item.title}`),
        createCell('qds-table-cell', item.status ?? item.state ?? '—'),
        createCell('qds-table-cell', item.iteration ?? '—'),
        createCell('qds-table-cell', item.createdAt ? getDateLabel(item.createdAt.slice(0, 10)) : '—', { 'data-sort-value': item.createdAt ?? '' }),
      )
      const linkCell = createCell('qds-table-cell', '')
      const link = document.createElement('qds-standalone-link')
      link.href = item.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Open ticket'
      linkCell.append(link)
      row.append(linkCell)
      table.append(row)
    }

    document.querySelector('#github-project-title').textContent = payload.title
    status.textContent = `${numberFormat.format(payload.items.length)} project items loaded. Connection checked just now.`
    emptyState.hidden = payload.items.length > 0
    tableWrap.hidden = payload.items.length === 0
  } catch (error) {
    emptyState.hidden = false
    tableWrap.hidden = true
    status.textContent = error instanceof Error ? error.message : 'GitHub Project could not be loaded.'
  }
}

const loadJiraServiceManagement = async () => {
  const status = document.querySelector('#jsm-status')
  const emptyState = document.querySelector('#jsm-empty')
  const tableWrap = document.querySelector('#jsm-table-wrap')
  status.dataset.state = 'loading'
  status.textContent = 'Loading Jira Service Management tickets…'

  try {
    const response = await fetch('/api/jira/service-management', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'Jira Service Management tickets could not be loaded.')

    const table = document.querySelector('#jsm-table')
    for (const row of table.querySelectorAll('[data-jsm-row]')) row.remove()

    for (const issue of payload.issues) {
      const row = document.createElement('qds-table-row')
      row.setAttribute('data-jsm-row', '')
      row.append(
        createCell('qds-table-head-cell', issue.key, { scope: 'row' }),
        createCell('qds-table-cell', issue.issueType ?? '—'),
        createCell('qds-table-cell', issue.status),
        createCell('qds-table-cell', issue.priority ?? '—'),
        createCell('qds-table-cell', issue.created ? getDateLabel(issue.created.slice(0, 10)) : '—', { 'data-sort-value': issue.created ?? '' }),
        createCell('qds-table-cell', issue.updated ? getDateLabel(issue.updated.slice(0, 10)) : '—', { 'data-sort-value': issue.updated ?? '' }),
      )
      const linkCell = createCell('qds-table-cell', '')
      const link = document.createElement('qds-standalone-link')
      link.href = issue.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Open ticket'
      linkCell.append(link)
      row.append(linkCell)
      table.append(row)
    }

    document.querySelector('#jsm-total').textContent = numberFormat.format(payload.total)
    document.querySelector('#jsm-open').textContent = numberFormat.format(payload.openCount)
    document.querySelector('#jsm-loaded').textContent = numberFormat.format(payload.loadedCount)
    for (const chart of jsmCharts) chart.destroy()
    jsmCharts.length = 0
    const statusEntries = Object.entries(payload.statusCounts)
    const statusChartPanel = document.querySelector('#jsm-status-chart-panel')
    statusChartPanel.hidden = statusEntries.length === 0
    if (statusEntries.length > 0) {
      jsmCharts.push(
        new Chart(document.querySelector('#jsm-status-chart'), {
          type: 'bar',
          data: {
            labels: statusEntries.map(([name]) => name),
            datasets: [
              {
                label: 'Tickets',
                data: statusEntries.map(([, count]) => count),
                backgroundColor: token('--qds-theme-signature-color-default'),
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
              x: {
                beginAtZero: true,
                grid: { color: token('--qds-theme-border-default') },
                ticks: { color: token('--qds-theme-text-subdued'), precision: 0 },
              },
              y: {
                grid: { display: false },
                ticks: { color: token('--qds-theme-text-subdued') },
              },
            },
          },
        }),
      )
    }
    emptyState.hidden = payload.issues.length > 0
    tableWrap.hidden = payload.issues.length === 0
    status.dataset.state = 'success'
    status.textContent = payload.truncated
      ? `Loaded ${numberFormat.format(payload.loadedCount)} of ${numberFormat.format(payload.total)} tickets. Refine the project list to see fewer results.`
      : `${numberFormat.format(payload.total)} tickets loaded from ${payload.projectKeys.join(', ')}.`
  } catch (error) {
    status.dataset.state = 'error'
    emptyState.hidden = false
    tableWrap.hidden = true
    status.textContent = error instanceof Error ? error.message : 'Jira Service Management tickets could not be loaded.'
  }
}

const loadGithubActions = async () => {
  const status = document.querySelector('#github-actions-status')
  const emptyState = document.querySelector('#github-actions-empty')
  const tableWrap = document.querySelector('#github-actions-table-wrap')
  const periodCount = getPeriodCount()
  status.dataset.state = 'loading'
  status.textContent = 'Loading GitHub Actions and Chromatic runs…'

  try {
    const response = await fetch(`/api/github/actions?months=${periodCount}`, { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'GitHub Actions runs could not be loaded.')

    const table = document.querySelector('#github-actions-table')
    for (const row of table.querySelectorAll('[data-workflow-run]')) row.remove()

    for (const run of payload.runs) {
      const row = document.createElement('qds-table-row')
      row.setAttribute('data-workflow-run', '')
      row.append(
        createCell('qds-table-head-cell', run.repository, { scope: 'row' }),
        createCell('qds-table-cell', run.isChromatic ? `${run.workflow} · Chromatic` : run.workflow),
        createCell('qds-table-cell', run.branch ?? '—'),
        createCell('qds-table-cell', run.conclusion ?? run.status),
        createCell('qds-table-cell', run.createdAt ? getDateLabel(run.createdAt.slice(0, 10)) : '—', { 'data-sort-value': run.createdAt ?? '' }),
      )
      const linkCell = createCell('qds-table-cell', '')
      const link = document.createElement('qds-standalone-link')
      link.href = run.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'View run'
      linkCell.append(link)
      row.append(linkCell)
      table.append(row)
    }

    document.querySelector('#actions-total-runs').textContent = numberFormat.format(payload.totalCount)
    document.querySelector('#actions-success-runs').textContent = numberFormat.format(payload.summary.success)
    document.querySelector('#actions-failed-runs').textContent = numberFormat.format(payload.summary.failure)
    document.querySelector('#chromatic-failed-runs').textContent = numberFormat.format(payload.summary.chromaticFailures)

    for (const chart of githubActionsCharts) chart.destroy()
    githubActionsCharts.length = 0
    const chartData = [
      { label: 'Success', count: payload.summary.success, color: token('--qds-theme-signature-color-default') },
      { label: 'Failure', count: payload.summary.failure, color: token('--qds-theme-feedback-action-destructive-default') },
      { label: 'In progress', count: payload.summary.inProgress, color: token('--qds-theme-interactive-background-hover') },
    ]
    document.querySelector('#github-actions-chart-panel').hidden = payload.loadedCount === 0
    if (payload.loadedCount > 0) {
      githubActionsCharts.push(
        new Chart(document.querySelector('#github-actions-chart'), {
          type: 'bar',
          data: {
            labels: chartData.map(({ label }) => label),
            datasets: [{
              label: 'Workflow runs',
              data: chartData.map(({ count }) => count),
              backgroundColor: chartData.map(({ color }) => color),
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: token('--qds-theme-text-subdued') } },
              y: {
                beginAtZero: true,
                grid: { color: token('--qds-theme-border-default') },
                ticks: { color: token('--qds-theme-text-subdued'), precision: 0 },
              },
            },
          },
        }),
      )
    }

    emptyState.hidden = payload.loadedCount > 0
    tableWrap.hidden = payload.loadedCount === 0
    loadedGithubActions = true
    status.dataset.state = 'success'
    status.textContent = payload.truncated
      ? `Loaded ${numberFormat.format(payload.loadedCount)} of ${numberFormat.format(payload.totalCount)} runs from ${getDateLabel(payload.startDate)}. Results are capped at 1,000 per repository.`
      : `${numberFormat.format(payload.loadedCount)} runs loaded · ${getDateLabel(payload.startDate)} - ${getDateLabel(payload.endDate)}`
  } catch (error) {
    status.dataset.state = 'error'
    emptyState.hidden = false
    tableWrap.hidden = true
    status.textContent = error instanceof Error ? error.message : 'GitHub Actions runs could not be loaded.'
  }
}

const loadFigmaComponents = async () => {
  const status = document.querySelector('#figma-status')
  const emptyState = document.querySelector('#figma-empty')
  const tableWrap = document.querySelector('#figma-table-wrap')
  status.dataset.state = 'loading'
  status.textContent = 'Loading team components from Figma…'

  try {
    const response = await fetch('/api/figma/components', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'Figma components could not be loaded.')

    const table = document.querySelector('#figma-table')
    for (const row of table.querySelectorAll('[data-figma-component]')) row.remove()

    for (const component of payload.components) {
      const row = document.createElement('qds-table-row')
      row.setAttribute('data-figma-component', '')
      row.append(
        createCell('qds-table-head-cell', component.name, { scope: 'row' }),
        createCell('qds-table-cell', component.fileName ?? component.fileKey),
        createCell('qds-table-cell', component.page ?? '—'),
        createCell('qds-table-cell', component.updatedAt ? getDateLabel(component.updatedAt.slice(0, 10)) : '—', { 'data-sort-value': component.updatedAt ?? '' }),
      )
      const linkCell = createCell('qds-table-cell', '')
      const link = document.createElement('qds-standalone-link')
      link.href = component.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Open component'
      linkCell.append(link)
      row.append(linkCell)
      table.append(row)
    }

    document.querySelector('#figma-component-count').textContent = numberFormat.format(payload.total)
    document.querySelector('#figma-file-count').textContent = numberFormat.format(new Set(payload.components.map(({ fileKey }) => fileKey)).size)
    const mostRecent = payload.components.find(({ updatedAt }) => updatedAt)?.updatedAt
    document.querySelector('#figma-last-updated').textContent = mostRecent
      ? getDateLabel(mostRecent.slice(0, 10))
      : '—'

    for (const chart of figmaCharts) chart.destroy()
    figmaCharts.length = 0
    const componentCounts = [...payload.components.reduce((counts, component) => {
      const library = component.fileName ?? component.fileKey
      counts.set(library, (counts.get(library) ?? 0) + 1)
      return counts
    }, new Map())]
      .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
      .slice(0, 10)
    const chartPanel = document.querySelector('#figma-chart-panel')
    chartPanel.hidden = componentCounts.length === 0
    if (componentCounts.length > 0) {
      figmaCharts.push(
        new Chart(document.querySelector('#figma-file-chart'), {
          type: 'bar',
          data: {
            labels: componentCounts.map(([library]) => library),
            datasets: [{
              label: 'Components',
              data: componentCounts.map(([, count]) => count),
              backgroundColor: token('--qds-theme-signature-color-default'),
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
              x: {
                beginAtZero: true,
                grid: { color: token('--qds-theme-border-default') },
                ticks: { color: token('--qds-theme-text-subdued'), precision: 0 },
              },
              y: { grid: { display: false }, ticks: { color: token('--qds-theme-text-subdued') } },
            },
          },
        }),
      )
    }

    emptyState.hidden = payload.components.length > 0
    tableWrap.hidden = payload.components.length === 0
    status.dataset.state = 'success'
    status.textContent = payload.truncated
      ? `Loaded ${numberFormat.format(payload.loadedCount)} of ${numberFormat.format(payload.total)} components. The result is capped at 1,000.`
      : `${numberFormat.format(payload.loadedCount)} components loaded from Figma.`
  } catch (error) {
    status.dataset.state = 'error'
    emptyState.hidden = false
    tableWrap.hidden = true
    status.textContent = error instanceof Error ? error.message : 'Figma components could not be loaded.'
  }
}

const renderFigmaPivot = (table, attribute, { leadingHeaders, entities, months, metric }) => {
  const valueLabel = (value) => (value === undefined ? '—' : numberFormat.format(value))

  replaceDataRows(table, attribute, [
    [
      ...leadingHeaders.map((label) => createCell('qds-table-head-cell', label, { scope: 'col' })),
      ...months.map((month) => createCell('qds-table-head-cell', getPeriodLabel(month), { scope: 'col' })),
      createCell('qds-table-head-cell', 'Total', { scope: 'col' }),
    ],
    ...entities.map((entity) => [
      ...entity.labels.map((label, index) =>
        index === 0
          ? createCell('qds-table-head-cell', label, { scope: 'row' })
          : createCell('qds-table-cell', label),
      ),
      ...months.map((month) => createCell('qds-table-cell', valueLabel(entity.months[month]?.[metric]))),
      createCell('qds-table-cell', numberFormat.format(entity[metric])),
    ]),
  ])
}

const loadFigmaUsage = async () => {
  const status = document.querySelector('#figma-usage-status')
  const emptyState = document.querySelector('#figma-usage-empty')
  const content = document.querySelector('#figma-usage-content')
  status.dataset.state = 'loading'
  status.textContent = 'Loading Figma library analytics…'

  try {
    const response = await fetch('/api/figma/library-usage', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'Figma library usage could not be loaded.')

    const hasData = payload.rowCount > 0
    emptyState.hidden = hasData
    content.hidden = !hasData
    if (hasData) {
      const rateLabel = (rate) => (rate === null ? '—' : percentFormat.format(rate))
      document.querySelector('#figma-usage-insertions').textContent = numberFormat.format(payload.totals.insertions)
      document.querySelector('#figma-usage-detachments').textContent = numberFormat.format(payload.totals.detachments)
      document.querySelector('#figma-usage-rate').textContent = rateLabel(payload.totals.detachRate)
      document.querySelector('#figma-usage-workspace-count').textContent = numberFormat.format(payload.workspaces.length)

      const months = payload.monthTotals.map(({ month }) => month)

      renderFigmaPivot(document.querySelector('#figma-usage-workspaces-table'), 'data-figma-usage-workspace-row', {
        leadingHeaders: ['Workspace'],
        entities: payload.workspaces.map((item) => ({ ...item, labels: [item.name] })),
        months,
        metric: 'insertions',
      })

      renderFigmaPivot(document.querySelector('#figma-usage-detachments-table'), 'data-figma-usage-detachment-row', {
        leadingHeaders: ['Workspace'],
        entities: payload.workspaces.map((item) => ({ ...item, labels: [item.name] })),
        months,
        metric: 'detachments',
      })

      renderFigmaPivot(document.querySelector('#figma-usage-teams-table'), 'data-figma-usage-team-row', {
        leadingHeaders: ['Team', 'Workspace'],
        entities: payload.teams.slice(0, 20).map((item) => ({ ...item, labels: [item.name, item.workspace] })),
        months,
        metric: 'insertions',
      })

      const monthMetricRow = (label, valueOf, totalValue) => [
        createCell('qds-table-head-cell', label, { scope: 'row' }),
        ...payload.monthTotals.map((item) => createCell('qds-table-cell', valueOf(item))),
        createCell('qds-table-cell', totalValue),
      ]

      replaceDataRows(document.querySelector('#figma-usage-months-table'), 'data-figma-usage-month-row', [
        [
          createCell('qds-table-head-cell', 'Metric', { scope: 'col' }),
          ...months.map((month) => createCell('qds-table-head-cell', getPeriodLabel(month), { scope: 'col' })),
          createCell('qds-table-head-cell', 'Total', { scope: 'col' }),
        ],
        monthMetricRow('Insertions', (item) => numberFormat.format(item.insertions), numberFormat.format(payload.totals.insertions)),
        monthMetricRow('Detachments', (item) => numberFormat.format(item.detachments), numberFormat.format(payload.totals.detachments)),
        monthMetricRow('Detach rate', (item) => rateLabel(item.detachRate), rateLabel(payload.totals.detachRate)),
      ])
    }

    status.dataset.state = payload.truncated ? 'error' : 'success'
    status.textContent = payload.truncated
      ? 'Figma returned more pages than the server reads. Figures may be incomplete.'
      : `${numberFormat.format(payload.rowCount)} rows loaded from Figma. ${numberFormat.format(payload.unassignedRowCount)} rows have no workspace and are grouped under Sans workspace.`
  } catch (error) {
    status.dataset.state = 'error'
    emptyState.hidden = false
    content.hidden = true
    status.textContent = error instanceof Error ? error.message : 'Figma library usage could not be loaded.'
  }
}

const loadGithubAdoption = async () => {
  const status = document.querySelector('#adoption-status')
  const emptyState = document.querySelector('#adoption-empty')
  const tableWrap = document.querySelector('#adoption-table-wrap')
  status.dataset.state = 'loading'
  status.textContent = 'Generating dependency inventories for configured repositories…'

  try {
    const response = await fetch('/api/github/adoption', { cache: 'no-store' })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error ?? 'GitHub dependency inventory could not be loaded.')

    const table = document.querySelector('#adoption-table')
    for (const row of table.querySelectorAll('[data-adoption-row]')) row.remove()

    for (const dependency of payload.dependencies) {
      const row = document.createElement('qds-table-row')
      row.setAttribute('data-adoption-row', '')
      row.append(
        createCell('qds-table-head-cell', dependency.repository, { scope: 'row' }),
        createCell('qds-table-cell', dependency.name),
        createCell('qds-table-cell', dependency.version),
        createCell('qds-table-cell', dependency.dependencyType),
      )
      table.append(row)
    }

    document.querySelector('#adoption-repository-count').textContent = numberFormat.format(payload.repositories.length)
    document.querySelector('#adoption-package-count').textContent = numberFormat.format(payload.packages.length)
    document.querySelector('#adoption-direct-count').textContent = numberFormat.format(payload.directCount)
    document.querySelector('#adoption-transitive-count').textContent = numberFormat.format(payload.transitiveCount)
    document.querySelector('#adoption-unknown-count').textContent = numberFormat.format(payload.unknownCount)

    const repoCountsByPackage = new Map()
    for (const dependency of payload.dependencies) {
      const repositories = repoCountsByPackage.get(dependency.name) ?? new Set()
      repositories.add(dependency.repository)
      repoCountsByPackage.set(dependency.name, repositories)
    }
    const topPackages = [...repoCountsByPackage]
      .map(([name, repositories]) => ({ name, count: repositories.size }))
      .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name))
      .slice(0, 10)

    for (const chart of adoptionCharts) chart.destroy()
    adoptionCharts.length = 0
    const chartPanel = document.querySelector('#adoption-chart-panel')
    chartPanel.hidden = topPackages.length === 0
    if (topPackages.length > 0) {
      adoptionCharts.push(
        new Chart(document.querySelector('#adoption-chart'), {
          type: 'bar',
          data: {
            labels: topPackages.map(({ name }) => name),
            datasets: [{
              label: 'Repositories',
              data: topPackages.map(({ count }) => count),
              backgroundColor: token('--qds-theme-signature-color-default'),
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
              x: {
                beginAtZero: true,
                grid: { color: token('--qds-theme-border-default') },
                ticks: { color: token('--qds-theme-text-subdued'), precision: 0 },
              },
              y: { grid: { display: false }, ticks: { color: token('--qds-theme-text-subdued') } },
            },
          },
        }),
      )
    }

    emptyState.hidden = payload.dependencies.length > 0
    tableWrap.hidden = payload.dependencies.length === 0
    status.dataset.state = 'success'
    const unknownNote = payload.unknownCount > 0
      ? ` ${numberFormat.format(payload.unknownCount)} dependencies have no direct/transitive relationship in the SBOM.`
      : ''
    status.textContent = `${numberFormat.format(payload.dependencyCount)} dependency entries across ${numberFormat.format(payload.repositories.length)} repositories · refreshed ${new Date(payload.checkedAt).toLocaleString('en-GB')}.${unknownNote}`
  } catch (error) {
    status.dataset.state = 'error'
    emptyState.hidden = false
    tableWrap.hidden = true
    status.textContent = error instanceof Error ? error.message : 'GitHub dependency inventory could not be loaded.'
  }
}

const app = document.querySelector('#app')
initTableSorting(app)

app.innerHTML = `
  <div class="dashboard-shell">
    <header class="topbar">
      <qds-button id="navigation-toggle" class="navigation-toggle" role="button" aria-label="Navigation" text="Navigation" icon-name="dropdown" icon-library="core" aria-controls="dashboard-navigation" aria-expanded="false"></qds-button>
      <a class="wordmark" href="#view-health" aria-label="Quartz health">
        <span class="wordmark-symbol" aria-hidden="true">Q</span>
        <span>Quartz</span>
      </a>
      <div class="topbar-context">
        <span class="topbar-divider" aria-hidden="true"></span>
        <span id="navigation-context">Health</span>
      </div>
      <div class="topbar-actions">
        <span class="data-mode">Demo data</span>
      </div>
    </header>

    <div class="dashboard-workspace">
      ${navigationMarkup}
    <main class="qds-main qds-unrelated dashboard-main" tabindex="-1" id="dashboard-content">
      <section class="page-heading">
        <qds-title tag="h1" level="root" subtitle="Releases, delivery and design system adoption">
          Quartz performance
        </qds-title>
        <span id="selected-period" hidden>—</span>
      </section>

      <section id="period-controls" class="qds-main-section" aria-label="Report filters" hidden>
        <label class="period-control" for="period-select">Reporting period
          <qds-select id="period-select" aria-label="Reporting period">
            <option value="3">3 months</option>
            <option value="6" selected>6 months</option>
          </qds-select>
        </label>
      </section>

      ${storyViewsMarkup}

      <section id="view-details" class="qds-main-section story-view" hidden>

      <section id="overview-panel" class="dashboard-panel" role="tabpanel" hidden>
        <qds-title tag="h2" subtitle="Connection status">Sources</qds-title>
        <div class="source-grid">
          <article class="qds-panel qds-related source-item" data-source-id="github"><h3>GitHub organization</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="githubProject"><h3>GitHub Project</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="githubAdoption"><h3>GitHub package adoption</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="ga4"><h3>Google Analytics 4</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="jfrog"><h3>JFrog Global Artifactory</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="jiraServiceManagement"><h3>Jira Service Management</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="figma"><h3>Figma</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="chromatic"><h3>CI and Chromatic</h3><span data-source-status>Loading…</span></article>
          <article class="qds-panel qds-related source-item" data-source-id="scorecard"><h3>Scorecard survey</h3><span data-source-status>Loading…</span></article>
        </div>
      </section>

      <section id="releases-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Read-only releases from configured repositories">Releases</qds-title>
        </div>
        <p id="github-release-status" class="import-status" role="status" aria-live="polite">Open this section to check GitHub.</p>
        <article id="github-release-empty" class="qds-panel qds-related empty-state">
          <h3>No releases loaded</h3>
          <p>Configure a GitHub read token and repository list in the server environment.</p>
        </article>
        <article id="github-release-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="github-release-table" aria-label="GitHub releases">
              <qds-table-row>
                <qds-table-head-cell scope="col">Repository</qds-table-head-cell>
                <qds-table-head-cell scope="col">Release</qds-table-head-cell>
                <qds-table-head-cell scope="col">Tag</qds-table-head-cell>
                <qds-table-head-cell scope="col">Published</qds-table-head-cell>
                <qds-table-head-cell scope="col">Status</qds-table-head-cell>
                <qds-table-head-cell scope="col">Link</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>
      <section id="ci-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Workflow outcomes and Chromatic checks from configured repositories">CI & Chromatic</qds-title>
          <qds-button id="github-actions-refresh" text="Refresh CI results"></qds-button>
        </div>
        <p id="github-actions-status" class="import-status" role="status" aria-live="polite">Open this section to load GitHub Actions runs.</p>
        <div class="metric-grid">
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Workflow runs</span>
            <strong id="actions-total-runs" class="metric-value">—</strong>
            <span class="metric-caption">In selected period</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Successful</span>
            <strong id="actions-success-runs" class="metric-value">—</strong>
            <span class="metric-caption">Completed successfully</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Failed</span>
            <strong id="actions-failed-runs" class="metric-value">—</strong>
            <span class="metric-caption">Failed, timed out or action required</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Chromatic failures</span>
            <strong id="chromatic-failed-runs" class="metric-value">—</strong>
            <span class="metric-caption">Workflow names containing Chromatic</span>
          </article>
        </div>
        <article id="github-actions-chart-panel" class="qds-panel qds-related chart-panel" hidden>
          <div class="chart-heading"><h3>Workflow outcomes</h3><span>Configured repositories</span></div>
          <div class="chart-frame"><canvas id="github-actions-chart" aria-label="GitHub Actions run outcomes" role="img"></canvas></div>
        </article>
        <article id="github-actions-empty" class="qds-panel qds-related empty-state">
          <h3>No workflow runs loaded</h3>
          <p>Configure a GitHub read token and repository list with Actions read access.</p>
        </article>
        <article id="github-actions-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="github-actions-table" aria-label="GitHub Actions workflow runs">
              <qds-table-row>
                <qds-table-head-cell scope="col">Repository</qds-table-head-cell>
                <qds-table-head-cell scope="col">Workflow</qds-table-head-cell>
                <qds-table-head-cell scope="col">Branch</qds-table-head-cell>
                <qds-table-head-cell scope="col">Result</qds-table-head-cell>
                <qds-table-head-cell scope="col">Created</qds-table-head-cell>
                <qds-table-head-cell scope="col">Link</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>
      <section id="figma-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Component inventory across the configured Figma team">Libraries</qds-title>
          <qds-button id="figma-refresh" text="Refresh components"></qds-button>
        </div>
        <p id="figma-status" class="import-status" role="status" aria-live="polite">Open this section to load Figma team components.</p>
        <div class="metric-grid">
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Components</span>
            <strong id="figma-component-count" class="metric-value">—</strong>
            <span class="metric-caption">In the configured team</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Libraries</span>
            <strong id="figma-file-count" class="metric-value">—</strong>
            <span class="metric-caption">Figma files with published components</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Most recent update</span>
            <strong id="figma-last-updated" class="metric-value">—</strong>
            <span class="metric-caption">Component library update</span>
          </article>
        </div>
        <article id="figma-chart-panel" class="qds-panel qds-related chart-panel" hidden>
          <div class="chart-heading"><h3>Components by library</h3><span>Top 10 libraries</span></div>
          <div class="chart-frame"><canvas id="figma-file-chart" aria-label="Figma component counts by library" role="img"></canvas></div>
        </article>
        <article id="figma-empty" class="qds-panel qds-related empty-state">
          <h3>No components loaded</h3>
          <p>Configure a Figma team ID and a token with access to its component libraries.</p>
        </article>
        <article id="figma-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="figma-table" aria-label="Figma team components">
              <qds-table-row>
                <qds-table-head-cell scope="col">Component</qds-table-head-cell>
                <qds-table-head-cell scope="col">Library</qds-table-head-cell>
                <qds-table-head-cell scope="col">Page</qds-table-head-cell>
                <qds-table-head-cell scope="col">Updated</qds-table-head-cell>
                <qds-table-head-cell scope="col">Link</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>
      <section id="figma-usage-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Component insertions and detachments in the Figma library, grouped by workspace">Figma usage</qds-title>
          <qds-button id="figma-usage-refresh" text="Refresh from Figma" icon-name="refresh"></qds-button>
        </div>
        <p id="figma-usage-help" class="import-help">Detach rate is detachments divided by insertions. Months come from the weeks returned by Figma; the latest month may be incomplete. Rows without a workspace are grouped under Sans workspace.</p>
        <p id="figma-usage-status" class="import-status" role="status" aria-live="polite">Open this section to load Figma library analytics.</p>
        <article id="figma-usage-empty" class="qds-panel qds-related empty-state">
          <h3>No library analytics</h3>
          <p>Check the Figma token, its Enterprise analytics access, and the library key.</p>
        </article>
        <div id="figma-usage-content" class="dashboard-stack" hidden>
          <div class="metric-grid">
            <article class="qds-panel qds-related metric-tile">
              <span class="metric-label">Insertions</span>
              <strong id="figma-usage-insertions" class="metric-value">—</strong>
              <span class="metric-caption">Component instances inserted</span>
            </article>
            <article class="qds-panel qds-related metric-tile">
              <span class="metric-label">Detachments</span>
              <strong id="figma-usage-detachments" class="metric-value">—</strong>
              <span class="metric-caption">Component instances detached</span>
            </article>
            <article class="qds-panel qds-related metric-tile">
              <span class="metric-label">Detach rate</span>
              <strong id="figma-usage-rate" class="metric-value">—</strong>
              <span class="metric-caption">Detachments per insertion</span>
            </article>
            <article class="qds-panel qds-related metric-tile">
              <span class="metric-label">Workspaces</span>
              <strong id="figma-usage-workspace-count" class="metric-value">—</strong>
              <span class="metric-caption">Including Sans workspace</span>
            </article>
          </div>
          <article class="qds-panel qds-related table-panel">
            <h3>Insertions by workspace and month</h3>
            <div class="table-scroll">
              <qds-table id="figma-usage-workspaces-table" aria-label="Insertions by workspace and month"></qds-table>
            </div>
          </article>
          <article class="qds-panel qds-related table-panel">
            <h3>Detachments by workspace and month</h3>
            <div class="table-scroll">
              <qds-table id="figma-usage-detachments-table" aria-label="Detachments by workspace and month"></qds-table>
            </div>
          </article>
          <article class="qds-panel qds-related table-panel">
            <h3>Insertions by team and month, top 20</h3>
            <div class="table-scroll">
              <qds-table id="figma-usage-teams-table" aria-label="Insertions by team and month"></qds-table>
            </div>
          </article>
          <article class="qds-panel qds-related table-panel">
            <h3>Totals by month</h3>
            <div class="table-scroll">
              <qds-table id="figma-usage-months-table" aria-label="Figma usage totals by month"></qds-table>
            </div>
          </article>
        </div>
      </section>
      <section id="adoption-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Quartz package dependencies found in the configured repositories">Adoption</qds-title>
          <qds-button id="adoption-refresh" text="Refresh inventory"></qds-button>
        </div>
        <p id="adoption-status" class="import-status" role="status" aria-live="polite">Open this section to generate the dependency inventory.</p>
        <div class="metric-grid">
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Repositories</span>
            <strong id="adoption-repository-count" class="metric-value">—</strong>
            <span class="metric-caption">In the configured allowlist</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Quartz packages</span>
            <strong id="adoption-package-count" class="metric-value">—</strong>
            <span class="metric-caption">Unique package names found</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Direct dependencies</span>
            <strong id="adoption-direct-count" class="metric-value">—</strong>
            <span class="metric-caption">From SBOM relationships</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Transitive dependencies</span>
            <strong id="adoption-transitive-count" class="metric-value">—</strong>
            <span class="metric-caption">From SBOM relationships</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Unclassified</span>
            <strong id="adoption-unknown-count" class="metric-value">—</strong>
            <span class="metric-caption">No root relationship in SBOM</span>
          </article>
        </div>
        <article id="adoption-chart-panel" class="qds-panel qds-related chart-panel" hidden>
          <div class="chart-heading"><h3>Packages by consumer repository</h3><span>Top 10 packages</span></div>
          <div class="chart-frame"><canvas id="adoption-chart" aria-label="Repositories containing Quartz packages" role="img"></canvas></div>
        </article>
        <article id="adoption-empty" class="qds-panel qds-related empty-state">
          <h3>No Quartz dependencies found</h3>
          <p>Check repository access and whether GitHub dependency graph/SBOM is available for each repository.</p>
        </article>
        <article id="adoption-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="adoption-table" aria-label="Quartz dependencies found by repository">
              <qds-table-row>
                <qds-table-head-cell scope="col">Repository</qds-table-head-cell>
                <qds-table-head-cell scope="col">Package</qds-table-head-cell>
                <qds-table-head-cell scope="col">Resolved version</qds-table-head-cell>
                <qds-table-head-cell scope="col">Dependency type</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>
      <section id="delivery-panel" class="qds-panel qds-related dashboard-panel empty-panel" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Read-only issues, status and iteration fields">Sprints</qds-title>
          <qds-button id="github-project-refresh" text="Refresh project"></qds-button>
        </div>
        <p id="github-project-title" class="import-help">Quartz delivery</p>
        <p id="github-project-status" class="import-status" role="status" aria-live="polite">Open this section to check GitHub Project.</p>
        <article id="github-project-empty" class="qds-panel qds-related empty-state">
          <h3>No project items loaded</h3>
          <p>Configure a GitHub read token, project owner and project number on the server.</p>
        </article>
        <article id="github-project-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="github-project-table" aria-label="GitHub Project work items">
              <qds-table-row>
                <qds-table-head-cell scope="col">Repository</qds-table-head-cell>
                <qds-table-head-cell scope="col">Work item</qds-table-head-cell>
                <qds-table-head-cell scope="col">Status</qds-table-head-cell>
                <qds-table-head-cell scope="col">Iteration</qds-table-head-cell>
                <qds-table-head-cell scope="col">Created</qds-table-head-cell>
                <qds-table-head-cell scope="col">Link</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>
      <section id="support-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Ticket volume and status across configured JSM projects">Support</qds-title>
          <qds-button id="jsm-refresh" text="Refresh tickets"></qds-button>
        </div>
        <p id="jsm-status" class="import-status" role="status" aria-live="polite">Open this section to load Jira Service Management tickets.</p>
        <div class="metric-grid">
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Total tickets</span>
            <strong id="jsm-total" class="metric-value">—</strong>
            <span class="metric-caption">Across configured projects</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Open tickets</span>
            <strong id="jsm-open" class="metric-value">—</strong>
            <span class="metric-caption">Not in a completed status category</span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Tickets loaded</span>
            <strong id="jsm-loaded" class="metric-value">—</strong>
            <span class="metric-caption">Maximum 1,000 per refresh</span>
          </article>
        </div>
        <article id="jsm-status-chart-panel" class="qds-panel qds-related chart-panel" hidden>
          <div class="chart-heading"><h3>Tickets by status</h3><span>Current project state</span></div>
          <div class="chart-frame"><canvas id="jsm-status-chart" aria-label="Jira Service Management ticket counts by status" role="img"></canvas></div>
        </article>
        <article id="jsm-empty" class="qds-panel qds-related empty-state">
          <h3>No tickets loaded</h3>
          <p>Configure Jira Service Management access and project keys on the server.</p>
        </article>
        <article id="jsm-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="jsm-table" aria-label="Jira Service Management tickets">
              <qds-table-row>
                <qds-table-head-cell scope="col">Key</qds-table-head-cell>
                <qds-table-head-cell scope="col">Type</qds-table-head-cell>
                <qds-table-head-cell scope="col">Status</qds-table-head-cell>
                <qds-table-head-cell scope="col">Priority</qds-table-head-cell>
                <qds-table-head-cell scope="col">Created</qds-table-head-cell>
                <qds-table-head-cell scope="col">Updated</qds-table-head-cell>
                <qds-table-head-cell scope="col">Link</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>
      <section id="content-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Views, active users and engaged sessions by page">Content</qds-title>
          <qds-button id="ga4-content-refresh" text="Refresh from GA4" icon-name="refresh"></qds-button>
        </div>
        <p id="content-import-help" class="import-help">Date range follows the global period selector. Rows are grouped by page title and date.</p>
        <p id="content-import-status" class="import-status" role="status" aria-live="polite">Open this section to load the GA4 report.</p>
        <article id="ga4-content-empty" class="qds-panel qds-related empty-state">
          <h3>No content data</h3>
          <p>Check the GA4 property and read-only server credentials.</p>
        </article>
        <article id="ga4-content-table-wrap" class="qds-panel qds-related table-panel" hidden>
          <div class="table-scroll">
            <qds-table id="ga4-content-table" aria-label="Content performance by date">
              <qds-table-row>
                <qds-table-head-cell scope="col">Date</qds-table-head-cell>
                <qds-table-head-cell scope="col">Page title</qds-table-head-cell>
                <qds-table-head-cell scope="col">Views</qds-table-head-cell>
                <qds-table-head-cell scope="col">Active users</qds-table-head-cell>
                <qds-table-head-cell scope="col">Engaged sessions</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </section>

      <section id="traffic-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Daily sessions and active users">Traffic</qds-title>
          <qds-button id="ga4-trend-refresh" text="Refresh from GA4" icon-name="refresh"></qds-button>
        </div>
        <p id="trend-import-help" class="import-help">Date range follows the global period selector. Each metric has its own scale.</p>
        <p id="trend-import-status" class="import-status" role="status" aria-live="polite">Open this section to load the GA4 report.</p>
        <article id="ga4-trend-empty" class="qds-panel qds-related empty-state">
          <h3>No traffic data</h3>
          <p>Check the GA4 property and read-only server credentials.</p>
        </article>
        <div id="ga4-trend-charts" class="chart-grid" hidden>
          <article class="qds-panel qds-related chart-panel">
            <div class="chart-heading"><h3>Sessions</h3><span id="ga4-trend-period">—</span></div>
            <div class="chart-frame"><canvas id="ga4-sessions-chart" aria-label="Daily sessions trend" role="img"></canvas></div>
          </article>
          <article class="qds-panel qds-related chart-panel">
            <div class="chart-heading"><h3>Active users</h3><span id="ga4-trend-period-copy">Daily</span></div>
            <div class="chart-frame"><canvas id="ga4-active-users-chart" aria-label="Daily active users trend" role="img"></canvas></div>
          </article>
        </div>
      </section>

      <section id="visitors-panel" class="dashboard-panel qds-related" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Visitors in total, by page and by page month over month">Visitors</qds-title>
          <qds-button id="ga4-visitors-refresh" text="Refresh from GA4" icon-name="refresh"></qds-button>
        </div>
        <p id="visitors-import-help" class="import-help">Date range follows the global period selector. Weeks use GA4 week groupings. Month over month compares the two latest complete months.</p>
        <p id="visitors-import-status" class="import-status" role="status" aria-live="polite">Open this section to load the GA4 report.</p>
        <article id="ga4-visitors-empty" class="qds-panel qds-related empty-state">
          <h3>No visitor data</h3>
          <p>Check the GA4 property and read-only server credentials.</p>
        </article>
        <div id="ga4-visitors-content" class="dashboard-stack" hidden>
          <div class="chart-grid">
            <article class="qds-panel qds-related table-panel">
              <h3>Visitors in period</h3>
              <p id="visitors-total" class="import-status">—</p>
            </article>
            <article class="qds-panel qds-related table-panel">
              <h3>Best page, month over month</h3>
              <p id="visitors-best-page" class="import-status">—</p>
              <p id="visitors-best-change" class="import-help"></p>
            </article>
          </div>
          <div class="section-heading">
            <qds-select id="visitors-granularity" aria-label="Group visitors by">
              <option value="day">Day</option>
              <option value="week">Week</option>
              <option value="month" selected>Month</option>
              <option value="period">Whole period</option>
            </qds-select>
          </div>
          <article class="qds-panel qds-related table-panel">
            <h3>Total visitors</h3>
            <div class="table-scroll">
              <qds-table id="visitors-total-table" aria-label="Total visitors by period">
                <qds-table-row>
                  <qds-table-head-cell scope="col">Period</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Visitors</qds-table-head-cell>
                </qds-table-row>
              </qds-table>
            </div>
          </article>
          <article class="qds-panel qds-related table-panel">
            <h3>Visitors by page and month</h3>
            <div class="table-scroll">
              <qds-table id="visitors-pivot-table" aria-label="Visitors by page title and month"></qds-table>
            </div>
          </article>
          <article class="qds-panel qds-related table-panel">
            <h3>Visitors by page</h3>
            <div class="table-scroll">
              <qds-table id="visitors-pages-table" aria-label="Visitors by page and period">
                <qds-table-row>
                  <qds-table-head-cell scope="col">Period</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Page title</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Visitors</qds-table-head-cell>
                </qds-table-row>
              </qds-table>
            </div>
          </article>
          <article class="qds-panel qds-related table-panel">
            <h3>Month over month, top 10 pages</h3>
            <p id="visitors-mom-help" class="import-help"></p>
            <div class="table-scroll">
              <qds-table id="visitors-mom-table" aria-label="Visitors month over month by page">
                <qds-table-row>
                  <qds-table-head-cell scope="col">Page title</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Previous month</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Latest month</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Change</qds-table-head-cell>
                </qds-table-row>
              </qds-table>
            </div>
          </article>
        </div>
      </section>

      <section id="packages-panel" class="dashboard-panel qds-related" role="tabpanel">
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Downloads by package and version">Packages</qds-title>
          <div class="package-actions">
            <span id="package-source-label" class="source-label">JFrog Global Artifactory · demo data</span>
            <qds-button id="jfrog-refresh" text="Refresh from JFrog"></qds-button>
          </div>
        </div>
        <p id="jfrog-status" class="import-status" role="status" aria-live="polite">Illustrative data only. Connect JFrog to load cumulative counts.</p>

        <div class="metric-grid">
          <article class="qds-panel qds-related metric-tile">
            <span id="downloads-label" class="metric-label">Downloads · demo month</span>
            <strong id="total-downloads" class="metric-value">—</strong>
            <span class="metric-caption"><span id="period-change">—</span> <span id="period-change-caption">vs previous demo month</span></span>
          </article>
          <article class="qds-panel qds-related metric-tile">
            <span class="metric-label">Packages · versions</span>
            <strong id="package-count" class="metric-value">—</strong>
            <span class="metric-caption">Observed in <span id="package-period">—</span></span>
          </article>
          <article class="qds-panel qds-related metric-tile quartile-metric">
            <span class="metric-label">First quartile · Q1</span>
            <strong id="q1-value" class="metric-value">—</strong>
            <span class="metric-caption">Downloads per version</span>
          </article>
          <article class="qds-panel qds-related metric-tile quartile-metric">
            <span class="metric-label">Median</span>
            <strong id="median-value" class="metric-value">—</strong>
            <span class="metric-caption">Downloads per version</span>
          </article>
          <article class="qds-panel qds-related metric-tile quartile-metric">
            <span class="metric-label">Third quartile · Q3</span>
            <strong id="q3-value" class="metric-value">—</strong>
            <span class="metric-caption">Downloads per version</span>
          </article>
        </div>

        <div class="chart-grid">
          <article class="qds-panel qds-related chart-panel">
            <div class="chart-heading">
              <h3 id="package-chart-title">Download volume</h3>
              <span id="package-chart-period">Monthly · demo data</span>
            </div>
            <div class="chart-frame"><canvas id="downloads-chart" aria-label="Monthly download trend" role="img"></canvas></div>
          </article>
          <article class="qds-panel qds-related chart-panel">
            <div class="chart-heading">
              <h3 id="quartile-chart-title">Version distribution</h3>
              <span id="quartile-chart-period">Monthly · demo data</span>
            </div>
            <div class="chart-frame"><canvas id="quartiles-chart" aria-label="Monthly Q1, median and Q3 thresholds" role="img"></canvas></div>
          </article>
        </div>

        <article id="package-table-wrap" class="qds-panel qds-related table-panel">
          <div class="chart-heading">
            <h3>Packages and quartile position</h3>
            <span id="package-table-caption">Illustrative package versions</span>
          </div>
          <div class="table-scroll">
            <qds-table id="package-table" aria-label="Downloads and quartiles by package and version">
              <qds-table-row>
                <qds-table-head-cell scope="col">Package</qds-table-head-cell>
                <qds-table-head-cell scope="col">Version</qds-table-head-cell>
                <qds-table-head-cell scope="col">Downloads</qds-table-head-cell>
                <qds-table-head-cell scope="col">Quartile</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
        <article id="package-empty" class="qds-panel qds-related empty-state" hidden>
          <h3>No Quartz packages found</h3>
          <p>Check the configured JFrog repositories and the @quartzds package scope.</p>
        </article>
      </section>

      <section id="scorecard-panel" class="dashboard-panel qds-unrelated" role="tabpanel" hidden>
        <div class="section-heading">
          <qds-title tag="h2" subtitle="Compare survey scorecards by wave">Scorecard</qds-title>
          <label class="upload-control">Import CSV or XLSX
            <input id="scorecard-file" type="file" accept=".csv,text/csv,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
          </label>
        </div>
        <p id="scorecard-import-status" class="import-status" role="status" aria-live="polite">Choose a survey CSV or workbook containing the Data sheet columns.</p>
        <article id="scorecard-empty" class="qds-panel qds-related empty-state">
          <h3>No scorecard imported</h3>
          <p>Import the survey workbook to compare its waves. Free-text responses are excluded.</p>
        </article>
        <div id="scorecard-results" class="dashboard-panel" hidden>
          <article class="qds-panel qds-related table-panel">
            <div class="table-scroll">
              <qds-table id="scorecard-summary-table" aria-label="Scorecard results by survey wave">
                <qds-table-row>
                  <qds-table-head-cell scope="col">Wave</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Responses</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Global /10</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Coherence /10</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Quality /10</qds-table-head-cell>
                  <qds-table-head-cell scope="col">Efficiency /10</qds-table-head-cell>
                  <qds-table-head-cell scope="col">NPS</qds-table-head-cell>
                </qds-table-row>
              </qds-table>
            </div>
          </article>
          <div class="chart-grid">
            <article class="qds-panel qds-related chart-panel">
              <div class="chart-heading"><h3>Scorecard pillars</h3><span>Scale 0–10</span></div>
              <div class="chart-frame"><canvas id="scorecard-pillars-chart" aria-label="Scorecard pillar comparison by wave" role="img"></canvas></div>
            </article>
            <article class="qds-panel qds-related chart-panel">
              <div class="chart-heading"><h3>NPS distribution</h3><span>Response count</span></div>
              <div class="chart-frame"><canvas id="scorecard-nps-chart" aria-label="Promoters, passives and detractors by wave" role="img"></canvas></div>
            </article>
            <article class="qds-panel qds-related chart-panel">
              <div class="chart-heading"><h3>Most selected themes</h3><span>Multiple selections allowed</span></div>
              <div class="chart-frame"><canvas id="scorecard-themes-chart" aria-label="Top survey themes by wave" role="img"></canvas></div>
            </article>
          </div>
          <p id="scorecard-id-overlap" class="import-help"></p>
          <p class="import-help">Blank bug responses score 10, and blank recommendations count as detractors, matching the workbook formulas. Themes allow multiple selections, so their counts do not sum to the response total.</p>
        </div>
      </section>
      </section>
    </main>
    </div>
  </div>
`

const panels = [...document.querySelectorAll('#view-details > .dashboard-panel')]

const showPanel = (selector) => {
  for (const panel of panels) panel.hidden = `#${panel.id}` !== selector
}

const detailLoaders = {
  '#releases-panel': loadGithubReleases,
  '#ci-panel': loadGithubActions,
  '#figma-panel': loadFigmaComponents,
  '#figma-usage-panel': loadFigmaUsage,
  '#adoption-panel': loadGithubAdoption,
  '#delivery-panel': loadGithubProject,
  '#content-panel': () => loadGa4Report('content'),
  '#traffic-panel': () => loadGa4Report('trend'),
  '#visitors-panel': () => loadGa4Report('visitors'),
  '#support-panel': loadJiraServiceManagement,
}

document.querySelector('#period-select').addEventListener('qdsChange', (event) => {
  const periodCount = Number(event.target.value)
  if (!Number.isInteger(periodCount)) return

  const route = resolveNavigation(location.hash).id
  if (route === 'ci-panel') void loadGithubActions()
  if (route === 'content-panel') void loadGa4Report('content')
  if (route === 'traffic-panel') void loadGa4Report('trend')
  if (route === 'visitors-panel') void loadGa4Report('visitors')
})

document.querySelector('#ga4-content-refresh').addEventListener('click', () => {
  void loadGa4Report('content')
})

document.querySelector('#ga4-trend-refresh').addEventListener('click', () => {
  void loadGa4Report('trend')
})

document.querySelector('#ga4-visitors-refresh').addEventListener('click', () => {
  void loadGa4Report('visitors')
})

document.querySelector('#visitors-granularity').addEventListener('qdsChange', () => {
  if (visitorsReport) renderVisitors()
})

document.querySelector('#github-project-refresh').addEventListener('click', () => {
  void loadGithubProject()
})

document.querySelector('#github-actions-refresh').addEventListener('click', () => {
  void loadGithubActions()
})

document.querySelector('#figma-refresh').addEventListener('click', () => {
  void loadFigmaComponents()
})

document.querySelector('#figma-usage-refresh').addEventListener('click', () => {
  void loadFigmaUsage()
})

document.querySelector('#adoption-refresh').addEventListener('click', () => {
  void loadGithubAdoption()
})

document.querySelector('#jsm-refresh').addEventListener('click', () => {
  void loadJiraServiceManagement()
})

document.querySelector('#jfrog-refresh').addEventListener('click', () => {
  void loadJfrogDownloads()
})

document.querySelector('#scorecard-file').addEventListener('change', async (event) => {
  const [file] = event.target.files ?? []
  if (!file) return

  const status = document.querySelector('#scorecard-import-status')
  status.dataset.state = 'loading'
  status.textContent = `Reading ${file.name}…`

  try {
    const isCsv = file.type === 'text/csv' || /\.csv$/i.test(file.name)
    const report = {
      ...(isCsv
        ? parseScorecardCsv(decodeCsv(await file.arrayBuffer()))
        : await parseScorecardWorkbook(await file.arrayBuffer())),
      importedAt: new Date().toISOString(),
    }
    renderScorecard(report)
    setScorecardReport(report)
    status.dataset.state = 'success'
    status.textContent = `${numberFormat.format(report.includedRows)} responses loaded from ${file.name}. Free-text responses were excluded.`
  } catch (error) {
    status.dataset.state = 'error'
    status.textContent = error instanceof Error ? error.message : 'Scorecard workbook could not be imported.'
  } finally {
    event.target.value = ''
  }
})

renderPackages(6)
void loadJfrogDownloads()
void refreshSourceStatuses()
initStoryViews()
void (async () => {
  let published = null
  try {
    const response = await fetch('/api/scorecard', { cache: 'no-store' })
    if (response.ok) published = await response.json()
  } catch {
    // No published survey: keep the one imported in this browser.
  }
  const report = pickLatestScorecard(getScorecardReport(), published)
  if (!report) return
  if (report !== getScorecardReport()) setScorecardReport(report)
  renderScorecard(report)
})()
initNavigation(app, (selector) => {
  if (selector.startsWith('#view-')) {
    showPanel(null)
    showStoryView(selector)
  } else {
    showStoryView('#view-details')
    showPanel(selector)
    void detailLoaders[selector]?.()
  }
})
