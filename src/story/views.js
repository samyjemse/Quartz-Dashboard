// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import Chart from 'chart.js/auto'
import { metricTile } from '../components/dashboard-metric.js'

import {
  buildFailureCauses,
  buildLibraryMetrics,
  buildMainBranchMetrics,
  buildPackageAdoption,
  buildReleaseMetrics,
  buildSbomConsumerMetrics,
  buildScorecardStory,
  buildSupportMetrics,
  buildTopPages,
  buildTrafficMetrics,
  buildVelocityMetrics,
} from './metrics.js'
import { decodeCsv, parseScorecardCsv, parseScorecardWorkbook } from '../scorecard/import.js'

const FOCUS_PACKAGE = '@quartzds/core'
const TRACKED_PACKAGES = [FOCUS_PACKAGE, '@quartzds/core-angular', '@quartzds/core-react', '@quartzds/core-vue', '@quartzds/se-tokens']
const numberFormat = new Intl.NumberFormat('en-GB')
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' })
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const dateTimeFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
const charts = new Map()
const requests = new Map()
const loadedViews = new Set()
let scorecardReport = null

const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

const formatPercent = (ratio) => {
  if (ratio === null || ratio === undefined) return '—'
  const digits = Math.abs(ratio) < 0.1 ? 1 : 0
  return new Intl.NumberFormat('en-GB', { style: 'percent', maximumFractionDigits: digits }).format(ratio)
}

const formatSignedPercent = (ratio) => (ratio === null ? '—' : `${ratio >= 0 ? '+' : ''}${formatPercent(ratio)}`)

const getPeriodLabel = (period) => {
  const [year, month] = period.split('-').map(Number)
  return monthFormat.format(new Date(year, month - 1, 1))
}

const getJson = (path) => {
  if (!requests.has(path)) {
    const request = fetch(path, { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error ?? `${path} could not be loaded.`)
      return payload
    })
    request.catch(() => requests.delete(path))
    requests.set(path, request)
  }
  return requests.get(path)
}

const loadAdoption = () => getJson('/api/jfrog/downloads')
  .then((payload) => new Map(TRACKED_PACKAGES.map((name) => [name, buildPackageAdoption(payload.items, name)])))
const loadTraffic = () => getJson('/api/ga4/trend?months=12').then((payload) => buildTrafficMetrics(payload.rows))
const loadTopPages = () => getJson('/api/ga4/content?months=3').then((payload) => buildTopPages(payload.rows))
const loadSupport = () => getJson('/api/jira/service-management').then((payload) => buildSupportMetrics(payload.issues))
const loadLibrary = () => getJson('/api/figma/components').then((payload) => buildLibraryMetrics(payload.components))
const loadReleases = () => getJson('/api/github/releases').then((payload) => buildReleaseMetrics(payload.releases, FOCUS_PACKAGE))
const loadMainBranch = () => getJson('/api/github/actions?months=12&branch=main').then((payload) => buildMainBranchMetrics(payload.runs))
const loadVelocity = () => getJson('/api/github/project').then((payload) => buildVelocityMetrics(payload))
const loadSbom = () => getJson('/api/github/adoption').then((payload) => buildSbomConsumerMetrics(payload, TRACKED_PACKAGES))

const formatDuration = (hours) => {
  if (hours === null || hours === undefined) return '—'
  return hours < 48 ? `${Math.round(hours)} h` : `${Math.round(hours / 24)} days`
}
const daysAgo = (days) => (days === 0 ? 'today' : `${numberFormat.format(days)} days ago`)

const setText = (selector, text) => {
  document.querySelector(selector).textContent = text
}

const setStatus = (selector, state, text) => {
  const status = document.querySelector(selector)
  status.dataset.state = state
  status.textContent = text
}

const axisOptions = (indexAxis = 'x') => {
  const valueAxis = {
    beginAtZero: true,
    grid: { color: token('--qds-theme-divider-subdued') },
    ticks: { color: token('--qds-theme-text-subdued'), precision: 0 },
  }
  const categoryAxis = { grid: { display: false }, ticks: { color: token('--qds-theme-text-subdued') } }
  return indexAxis === 'y' ? { x: valueAxis, y: categoryAxis } : { x: categoryAxis, y: valueAxis }
}

const drawChart = (canvasId, config) => {
  charts.get(canvasId)?.destroy()
  charts.set(canvasId, new Chart(document.querySelector(`#${canvasId}`), config))
}

const drawBarChart = (canvasId, { labels, datasets, indexAxis = 'x', stacked = false, legend = false, max }) => {
  const scales = axisOptions(indexAxis)
  if (stacked) {
    scales.x.stacked = true
    scales.y.stacked = true
  }
  if (max !== undefined) scales[indexAxis === 'y' ? 'x' : 'y'].max = max
  drawChart(canvasId, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: legend, position: 'bottom', labels: { color: token('--qds-theme-text-subdued') } },
      },
      scales,
    },
  })
}

const emphasis = () => token('--qds-theme-signature-color-default')
const strong = () => token('--qds-theme-divider-emphasized')
const muted = () => token('--qds-theme-divider-standard')

const shortName = (packageName) => packageName.replace('@quartzds/', '')

const describeAdoption = (adoption) => {
  const { latestStable, mostUsedStable, nextPrerelease, packageName, latestStableShare } = adoption
  if (!latestStable) return `${packageName} has no stable release yet.`
  const lag = mostUsedStable && mostUsedStable.version !== latestStable.version
    ? `; ${mostUsedStable.version} is still the most used`
    : ''
  const next = nextPrerelease ? ` Next in line: ${nextPrerelease.version}.` : ''
  return `${formatPercent(latestStableShare)} of stable ${packageName} downloads are on the latest release, ${latestStable.version}${lag}.${next}`
}

const renderAdoptionTable = (packages) => {
  const table = document.querySelector('#consumers-adoption-table')
  for (const row of table.querySelectorAll('[data-adoption-row]')) row.remove()
  for (const adoption of packages) {
    const row = document.createElement('qds-table-row')
    row.setAttribute('data-adoption-row', '')
    const cells = [
      shortName(adoption.packageName),
      adoption.latestStable?.version ?? '—',
      formatPercent(adoption.latestStableShare),
      adoption.mostUsedStable?.version ?? '—',
      formatPercent(adoption.recentStableShare),
      adoption.nextPrerelease?.version ?? '—',
    ]
    cells.forEach((text, index) => {
      const cell = document.createElement(index === 0 ? 'qds-table-head-cell' : 'qds-table-cell')
      if (index === 0) cell.setAttribute('scope', 'row')
      cell.textContent = text
      row.append(cell)
    })
    table.append(row)
  }
}

const renderVersionChart = (adoption) => {
  if (!adoption) return
  setText('#consumers-version-caption', `${adoption.packageName} · versions published in the last 6 months`)
  drawBarChart('consumers-version-chart', {
    labels: adoption.recentVersions.map(({ version }) => version),
    datasets: [{
      label: 'Downloads',
      data: adoption.recentVersions.map(({ downloads }) => downloads),
      backgroundColor: adoption.recentVersions.map(({ isStable, isLatestStable }) => {
        if (isLatestStable) return emphasis()
        return isStable ? strong() : muted()
      }),
    }],
  })
}

const chartPanel = (canvasId, title, caption, ariaLabel, wide = false) => `
  <article class="qds-main-subsection qds-related chart-panel${wide ? ' story-wide' : ''}">
    <div class="chart-heading"><qds-title tag="h3" level="subsection">${title}</qds-title><span>${caption}</span></div>
    <div class="chart-frame story-chart-frame"><canvas id="${canvasId}" aria-label="${ariaLabel}" role="img"></canvas></div>
  </article>`

export const storyViewsMarkup = `
  <section id="view-health" class="qds-main-section story-view" role="tabpanel">
    <qds-title tag="h2" subtitle="Is Quartz doing well this month?">Health</qds-title>
    <p id="health-headline" class="qds-main-subsection qds-emphasized story-headline" role="status" aria-live="polite">Loading the latest figures…</p>
    <div class="metric-grid story-metric-grid">
      ${metricTile('health-traffic', 'Documentation reach', 'Sessions last full month')}
      ${metricTile('health-upgrade', 'Upgrade adoption', `Stable ${FOCUS_PACKAGE} downloads on the latest release`)}
      ${metricTile('health-support', 'Support backlog', 'Open tickets')}
      ${metricTile('health-library', 'Library freshness', 'Figma components updated in 90 days')}
      ${metricTile('health-nps', 'NPS', 'Likelihood to recommend, latest survey wave')}
      ${metricTile('health-delivery', 'Delivery', 'Main branch pass rate, last 12 months')}
    </div>
    <footer class="health-sources" aria-label="Indicator sources">
      <span class="health-sources-label">Sources</span>
      <ul>
        <li>GA4</li>
        <li>JFrog</li>
        <li>Jira Service Management</li>
        <li>Figma</li>
        <li>Scorecard</li>
        <li>GitHub</li>
      </ul>
    </footer>
  </section>

  <section id="view-velocity" class="qds-main-section story-view" role="tabpanel" hidden>
    <qds-title tag="h2" subtitle="Is the team keeping its pace?">Velocity</qds-title>
    <p id="velocity-headline" class="story-headline" role="status" aria-live="polite">Loading GitHub Project 8, this can take a few seconds…</p>
    <div class="metric-grid story-metric-grid">
      ${metricTile('velocity-last', 'Done last sprint', 'Items closed during the last completed sprint')}
      ${metricTile('velocity-median', 'Usual pace', 'Median items done per sprint, last 12 sprints')}
      ${metricTile('velocity-planned', 'Planned work', 'Share of done items that carried the sprint they closed in')}
      ${metricTile('velocity-bugs', 'Bug fixing', 'Share of done items that are bugs, last 12 sprints')}
      ${metricTile('velocity-current', 'Current sprint', 'Items done out of items planned')}
      ${metricTile('velocity-wip', 'Work in progress', 'Open items being drafted, built or reviewed')}
    </div>
    <div class="chart-grid">
      ${chartPanel('velocity-throughput-chart', 'Items done per sprint', 'Signature: planned in that sprint · grey: not planned · line: average of the 6 previous sprints', 'Items done per sprint, split by planned and not planned, with the running average', true)}
      ${chartPanel('velocity-bugs-chart', 'Bugs versus other work', 'Done items per sprint', 'Bugs and other items done per sprint')}
      ${chartPanel('velocity-wip-chart', 'Work in progress by status', 'Open items now', 'Open items by active status')}
    </div>
    <p class="import-help">Source: GitHub Project 8. An item counts as done in a sprint when it was closed during the sprint dates with the status Done / Ready to release, whatever its Sprint field says: many items are closed without a sprint, so the Sprint field alone would undercount the work. Epics and pull requests are left out because their tasks already carry the work. Carry-over is not shown: GitHub only keeps the latest sprint of each item, not the sprints it went through.</p>
  </section>

  <section id="view-delivery" class="qds-main-section story-view" role="tabpanel" hidden>
    <qds-title tag="h2" subtitle="Is what we ship reliable and regular?">Delivery</qds-title>
    <p id="delivery-headline" class="story-headline" role="status" aria-live="polite">Loading GitHub releases and Actions…</p>
    <div class="metric-grid story-metric-grid">
      ${metricTile('delivery-stable', 'Stable releases', 'All packages, last 12 full months')}
      ${metricTile('delivery-prerelease', 'Prereleases', 'All packages, last 12 full months')}
      ${metricTile('delivery-last-core', 'Last stable core', FOCUS_PACKAGE)}
      ${metricTile('delivery-cadence', 'Stable core cadence', `Median gap between stable ${FOCUS_PACKAGE} releases`)}
      ${metricTile('delivery-main', 'Main branch pass rate', 'Runs triggered by a push to main, last 12 months')}
      ${metricTile('delivery-repair', 'Time to repair', 'Median time from a red main to the next green run')}
    </div>
    <div class="chart-grid">
      ${chartPanel('delivery-releases-chart', 'Releases per month', 'Signature: stable · grey: prerelease · wrappers count with their core package', 'Stable and prerelease versions published per month', true)}
      ${chartPanel('delivery-main-chart', 'Main branch runs per month', 'Signature: failed · grey: passed', 'Passed and failed runs on main per month')}
      ${chartPanel('delivery-workflow-chart', 'Failure rate by workflow', 'Share of failed push runs on main, number of runs in brackets · signature: last run failed', 'Failure rate of each workflow running on main')}
      <article class="qds-panel qds-related table-panel story-wide">
        <div class="chart-heading"><h3>Why main goes red</h3><span>Failed push runs on main, last 3 months · most frequent cause first</span></div>
        <p id="delivery-failures-status" class="import-status" role="status" aria-live="polite">Loading failure causes…</p>
        <div class="table-scroll">
          <qds-table id="delivery-categories-table" aria-label="Failed jobs on main by category, with the suggested fix"></qds-table>
        </div>
        <div class="table-scroll">
          <qds-table id="delivery-failures-table" aria-label="Recurring causes of failed runs on main"></qds-table>
        </div>
      </article>
      <article class="qds-panel qds-related table-panel story-wide">
        <div class="chart-heading"><h3>Each failed run</h3><span>Failed jobs, with the steps and reasons inside them · most recent first</span></div>
        <div class="table-scroll">
          <qds-table id="delivery-failed-runs-table" aria-label="Failed runs on main with their failed jobs and steps"></qds-table>
        </div>
      </article>
      <article class="qds-panel qds-related table-panel story-wide">
        <div class="chart-heading"><h3>Packages released in the last 12 months</h3><span>Most recent first</span></div>
        <div class="table-scroll">
          <qds-table id="delivery-packages-table" aria-label="Releases by package"></qds-table>
        </div>
      </article>
    </div>
    <p class="import-help">Releases come from GitHub releases of core-foundations, brand-se and documentation-website. Angular, React and Vue wrappers ship with their core package, so one version counts once. Main branch figures only use runs triggered by a push: snapshot updates requested from pull request comments and dependency checks also report main as their branch but do not reflect its state. Cancelled and skipped runs are left out. Time to repair runs from the first failed run of a workflow to the end of its next successful run. Failure causes are read from the jobs of the 60 most recent failed push runs: the failed step is the one GitHub marks as failed, and the reason is the error message GitHub attaches to the job, which is often only an exit code, so the log excerpt (error lines with the lines just before them) is read for the 20 most recent failed runs. Causes are grouped when repository, workflow, job, step and reason are identical. Categories come from fixed rules (regular expressions on the error text and the failed step names, in server/failure-categories.js), not from AI: the same log always gets the same category, and a rule can be added or corrected in that file.</p>
  </section>

  <section id="view-consumers" class="qds-main-section story-view" role="tabpanel" hidden>
    <qds-title tag="h2" subtitle="Who uses Quartz, and on which version?">Consumers</qds-title>
    <p id="consumers-headline" class="story-headline" role="status" aria-live="polite">Loading JFrog and Google Analytics…</p>
    <div class="metric-grid story-metric-grid">
      ${metricTile('consumers-latest', 'Latest stable', FOCUS_PACKAGE)}
      ${metricTile('consumers-latest-share', 'On the latest stable', `Share of stable ${FOCUS_PACKAGE} downloads`)}
      ${metricTile('consumers-most-used', 'Most used stable', FOCUS_PACKAGE)}
      ${metricTile('consumers-stable-share', 'Stable vs prerelease', 'Stable share of versions published in the last 6 months')}
      ${metricTile('consumers-next', 'Next prerelease', `Highest ${FOCUS_PACKAGE} version`)}
      ${metricTile('consumers-sessions', 'Documentation sessions', 'Last full month')}
    </div>
    <div class="chart-grid">
      ${chartPanel('consumers-adoption-chart', 'Stable adoption by package', 'Core, framework wrappers and SE tokens', 'Downloads on the latest stable, older stable releases and recent prereleases by package', true)}
      <article class="qds-panel qds-related table-panel story-wide">
        <div class="chart-heading"><h3>Package comparison</h3><span>Stable releases only, except the last column</span></div>
        <div class="table-scroll">
          <qds-table id="consumers-adoption-table" aria-label="Stable release adoption by package">
            <qds-table-row>
              <qds-table-head-cell scope="col">Package</qds-table-head-cell>
              <qds-table-head-cell scope="col">Latest stable</qds-table-head-cell>
              <qds-table-head-cell scope="col">On latest stable</qds-table-head-cell>
              <qds-table-head-cell scope="col">Most used stable</qds-table-head-cell>
              <qds-table-head-cell scope="col">Stable share, last 6 months</qds-table-head-cell>
              <qds-table-head-cell scope="col">Next prerelease</qds-table-head-cell>
            </qds-table-row>
          </qds-table>
        </div>
      </article>
      <article class="qds-panel qds-related table-panel story-wide">
        <div class="chart-heading"><h3>Quartz packages by consuming repository</h3><span id="consumers-sbom-status" class="metric-caption" role="status" aria-live="polite">Loading GitHub SBOM…</span></div>
        <div class="table-scroll">
          <qds-table id="consumers-sbom-table" aria-label="Quartz package versions found in consuming repositories">
            <qds-table-row>
              <qds-table-head-cell scope="col">Repository</qds-table-head-cell>
              <qds-table-head-cell scope="col">Package</qds-table-head-cell>
              <qds-table-head-cell scope="col">SBOM version</qds-table-head-cell>
              <qds-table-head-cell scope="col">Dependency</qds-table-head-cell>
            </qds-table-row>
          </qds-table>
        </div>
      </article>
      <article class="qds-panel qds-related chart-panel">
        <div class="chart-heading">
          <h3>Downloads by version</h3>
          <qds-select id="consumers-package-select" aria-label="Package">
            ${TRACKED_PACKAGES.map((name) => `<option value="${name}"${name === FOCUS_PACKAGE ? ' selected' : ''}>${shortName(name)}</option>`).join('')}
          </qds-select>
        </div>
        <span id="consumers-version-caption" class="metric-caption">Versions published in the last 6 months</span>
        <div class="chart-frame story-chart-frame"><canvas id="consumers-version-chart" aria-label="Downloads by version for the selected package" role="img"></canvas></div>
      </article>
      ${chartPanel('consumers-traffic-chart', 'Documentation sessions', 'Per month, last 12 full months', 'Documentation sessions per month')}
    </div>
    <p class="import-help">Downloads come from the Quartz Artifactory repository and its npmjs cache. Counts are cumulative since each version was published and include CI installs. The SBOM lists the package versions reported by GitHub for each configured consuming repository; version ranges are shown as reported.</p>
  </section>

  <section id="view-support" class="qds-main-section story-view" role="tabpanel" hidden>
    <qds-title tag="h2" subtitle="Where do consuming teams get stuck?">Support</qds-title>
    <p id="support-headline" class="story-headline" role="status" aria-live="polite">Loading Jira Service Management…</p>
    <div class="metric-grid">
      ${metricTile('support-open', 'Open tickets', 'Across QSGSD')}
      ${metricTile('support-open-share', 'Still open', 'Share of all tickets')}
      ${metricTile('support-age', 'Median age', 'Of open tickets, in days')}
      ${metricTile('support-problems', 'Problems', 'Share of tickets typed Problem')}
    </div>
    <div class="chart-grid">
      ${chartPanel('support-monthly-chart', 'Tickets by creation month', 'Current state of each ticket', 'Support tickets created per month, split by open and closed', true)}
      ${chartPanel('support-aging-chart', 'Age of open tickets', 'Since creation', 'Open support tickets by age')}
    </div>
    <p class="import-help">Closed means Jira's Done category, plus the Not applicable and Support statuses.</p>
  </section>

  <section id="view-experience" class="qds-main-section story-view" role="tabpanel" hidden>
    <qds-title tag="h2" subtitle="Do people find Quartz useful?">Experience</qds-title>
    <p id="experience-headline" class="story-headline" role="status" aria-live="polite">Loading Google Analytics and Figma…</p>
    <div class="metric-grid">
      ${metricTile('experience-nps', 'NPS', 'Likelihood to recommend, latest survey wave')}
      ${metricTile('experience-global', 'CSAT', 'Mean of the three Quartz pillars, latest survey wave, out of 10')}
      ${metricTile('experience-components', 'Figma components', 'Published in the team libraries')}
      ${metricTile('experience-fresh', 'Updated in 90 days', 'Share of Figma components')}
    </div>
    <div class="chart-grid">
      ${chartPanel('experience-pages-chart', 'Most viewed documentation pages', 'Last 3 months', 'Most viewed documentation pages')}
      ${chartPanel('experience-nps-chart', 'NPS by survey wave', 'Survey details in Scorecard', 'NPS by survey wave')}
    </div>
  </section>

  <section id="view-scorecard" class="qds-main-section story-view" role="tabpanel" hidden>
    <div class="section-heading">
      <qds-title tag="h2" subtitle="How do users rate Quartz, and which audiences are moving?">Scorecard</qds-title>
      <label class="upload-control">Import the survey (Forms CSV export or report XLSX)
        <input id="story-scorecard-file" type="file" accept=".csv,text/csv,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
      </label>
    </div>
    <p id="scorecard-story-status" class="import-status" role="status" aria-live="polite">Import the survey export to build the scorecard. Only aggregated scores are kept, never names or comments.</p>
    <div id="scorecard-story" class="story-stack" hidden>
      <p id="scorecard-headline" class="story-headline"></p>
      <div class="metric-grid story-metric-grid">
        ${metricTile('scorecard-nps', 'NPS', 'Promoters minus detractors')}
        ${metricTile('scorecard-consistency', 'Consistency', 'Usage of Quartz, out of 10')}
        ${metricTile('scorecard-quality', 'Quality', 'Self-rated quality and bugs, out of 10')}
        ${metricTile('scorecard-efficiency', 'Efficiency', 'Ease, time saved and reuse, out of 10')}
        ${metricTile('scorecard-global', 'CSAT', 'Mean of consistency, quality and efficiency, out of 10')}
        ${metricTile('scorecard-responses', 'Responses', 'Per survey wave')}
      </div>
      <div class="chart-grid">
        ${chartPanel('scorecard-audience-chart', 'NPS by audience', 'Light: first wave · signature: latest wave · * base under 10', 'NPS by audience and survey wave', true)}
        ${chartPanel('scorecard-pillars-chart', 'The three pillars', 'Out of 10, by survey wave', 'Consistency, quality, efficiency and CSAT by survey wave')}
        <article class="qds-panel qds-related table-panel story-wide">
          <div class="chart-heading"><h3>What each pillar is made of</h3><span>Average of all answers per wave</span></div>
          <div class="table-scroll">
            <qds-table id="scorecard-breakdown-table" aria-label="Scorecard pillar components by survey wave"></qds-table>
          </div>
        </article>
        ${chartPanel('scorecard-mix-chart', 'NPS mix', 'Share of respondents, audiences with 10+ answers', 'Share of detractors, passives and promoters by audience and wave')}
        <article class="qds-panel qds-related table-panel story-wide">
          <div class="chart-heading"><h3>Audiences side by side</h3><span id="scorecard-table-caption">First wave → latest wave</span></div>
          <div class="table-scroll">
            <qds-table id="scorecard-audience-table" aria-label="Scorecard by audience">
              <qds-table-row>
                <qds-table-head-cell scope="col">Audience</qds-table-head-cell>
                <qds-table-head-cell scope="col">Responses</qds-table-head-cell>
                <qds-table-head-cell scope="col">NPS</qds-table-head-cell>
                <qds-table-head-cell scope="col">NPS change</qds-table-head-cell>
                <qds-table-head-cell scope="col">Consistency</qds-table-head-cell>
                <qds-table-head-cell scope="col">Quality</qds-table-head-cell>
                <qds-table-head-cell scope="col">Efficiency</qds-table-head-cell>
                <qds-table-head-cell scope="col">Reading</qds-table-head-cell>
              </qds-table-row>
            </qds-table>
          </div>
        </article>
      </div>
      <article class="qds-panel qds-related">
        <div class="chart-heading"><h3>What to notice</h3></div>
        <ul id="scorecard-notes" class="story-list"></ul>
      </article>
      <p class="import-help">A change is flagged above threshold from 20 NPS points or 0.5 point on a score, the thresholds of the April vs September report; smaller moves are within the noise of these sample sizes. The report also requires a significant Welch test before calling a change notable, which this view does not run. Audiences under 10 answers in a wave only show a direction. Blank bug counts score as no bugs (10) and blank recommendations as detractors. Forms imports exclude responses with all three identification fields set to “a”, the unrecognized team / business-unit combination, and other responses with at least two incomplete or placeholder identity/comment signals. The all-a record is excluded for invalid identifiers; the current CSV contains non-empty free-text fields for it. CSAT here is the global score: the mean of the three pillars out of 10. NPS separately measures the likelihood to recommend.</p>
    </div>
  </section>`

const renderHealthHeadline = (traffic, core) => {
  const direction = traffic.change >= 0 ? 'up' : 'down'
  setText(
    '#health-headline',
    `Documentation sessions are ${direction} ${formatPercent(Math.abs(traffic.change))} since ${getPeriodLabel(traffic.first.period)}. `
      + describeAdoption(core),
  )
}

const renderScorecardTiles = () => {
  const latestWave = scorecardReport?.waves.at(-1)
  for (const id of ['#health-nps', '#experience-nps']) {
    setText(id, latestWave?.nps.score === null || !latestWave ? '—' : numberFormat.format(Math.round(latestWave.nps.score)))
    setText(`${id}-caption`, latestWave ? `Wave ${latestWave.wave} · ${numberFormat.format(latestWave.responseCount)} responses` : 'No survey imported in Scorecard')
  }
  setText('#experience-global', latestWave?.pillars.global === null || !latestWave ? '—' : latestWave.pillars.global.toFixed(1))
  setText('#experience-global-caption', latestWave ? `Wave ${latestWave.wave} · mean of the three pillars` : 'No survey imported in Scorecard')
  if (!scorecardReport || !document.querySelector('#experience-nps-chart')) return
  drawBarChart('experience-nps-chart', {
    labels: scorecardReport.waves.map(({ wave }) => wave),
    datasets: [{ label: 'NPS', data: scorecardReport.waves.map(({ nps }) => nps.score), backgroundColor: emphasis() }],
  })
}

const renderSbomTable = (inventory) => {
  const table = document.querySelector('#consumers-sbom-table')
  for (const row of table.querySelectorAll('[data-sbom-row]')) row.remove()
  for (const dependency of inventory.dependencies) {
    const row = document.createElement('qds-table-row')
    row.setAttribute('data-sbom-row', '')
    const cells = [dependency.repository, shortName(dependency.name), dependency.version, dependency.dependencyType]
    cells.forEach((text, index) => {
      const cell = document.createElement(index === 0 ? 'qds-table-head-cell' : 'qds-table-cell')
      if (index === 0) cell.setAttribute('scope', 'row')
      cell.textContent = text
      row.append(cell)
    })
    table.append(row)
  }
  const checkedAt = inventory.checkedAt ? dateTimeFormat.format(new Date(inventory.checkedAt)) : 'unknown'
  const countText = inventory.dependencies.length
    ? `${numberFormat.format(inventory.dependencies.length)} package entries · ${numberFormat.format(inventory.repositories.length)} repositories · ${numberFormat.format(inventory.packages.length)} package families`
    : 'No tracked Quartz packages found in the configured repositories'
  setStatus('#consumers-sbom-status', 'success', `${countText} · checked ${checkedAt}`)
}

const SCORECARD_STORAGE_KEY = 'quartz-dashboard:scorecard'
const EXCLUSION_REASON_LABELS = {
  'invalid-identifiers': 'invalid identification fields',
  'unrecognized-team-unit': 'unrecognized team / business-unit values',
  'incomplete-response': 'incomplete identity or comment fields',
}
const READINGS = {
  up: 'Up, above threshold',
  down: 'Down, above threshold',
  'within-noise': 'Within noise',
  'small-base': 'Base under 10',
  unknown: '—',
}

const formatScore = (value) => (value === null || value === undefined ? '—' : value.toFixed(1))
const formatNps = (value) => (value === null || value === undefined ? '—' : `${value > 0 ? '+' : ''}${Math.round(value)}`)
const formatDelta = (value, digits) => (value === null ? '—' : `${value >= 0 ? '+' : ''}${value.toFixed(digits)}`)
const fromTo = (from, to, format) => `${format(from)} → ${format(to)}`
const waveColor = (index, count) => {
  if (index === count - 1) return emphasis()
  return index === 0 ? muted() : strong()
}

const describeScorecard = (story) => {
  const metrics = Object.fromEntries(story.metrics.map((metric) => [metric.key, metric]))
  const { nps } = metrics
  if (story.firstWave === story.lastWave) {
    return `Wave ${story.lastWave}: NPS ${formatNps(nps.to)}, CSAT ${formatScore(metrics.global.to)} out of 10.`
  }
  const npsReading = { up: 'a gain above the 20-point threshold', down: 'a drop above the 20-point threshold', 'within-noise': 'within the noise' }[nps.reading] ?? 'not comparable'
  const pillars = ['consistency', 'quality', 'efficiency'].map((key) => metrics[key])
  const notable = pillars.filter(({ reading }) => reading === 'up' || reading === 'down')
  const pillarText = notable.length === 0
    ? 'Consistency, quality and efficiency barely move.'
    : `${notable.map(({ label, change, from, to }) => `${label} ${change > 0 ? 'rises' : 'falls'} from ${formatScore(from)} to ${formatScore(to)}`).join(', ')}${notable.length < pillars.length ? '; the other pillars barely move' : ''}.`
  const audienceMove = (audience, verb) => {
    const [from, to] = [audience.waves[0], audience.waves.at(-1)]
    return `${audience.name} NPS ${verb} from ${formatNps(from.nps.score)} to ${formatNps(to.nps.score)}`
  }
  const moves = [
    story.biggestGain && audienceMove(story.biggestGain, 'rises'),
    story.biggestDrop && audienceMove(story.biggestDrop, 'falls'),
  ].filter(Boolean)
  return `NPS goes from ${formatNps(nps.from)} to ${formatNps(nps.to)} between ${story.firstWave} and ${story.lastWave}, ${npsReading}. ${pillarText}`
    + (moves.length ? ` Behind the average, audiences diverge: ${moves.join(', while ')}.` : '')
}

const scorecardNotes = (story, report) => {
  const notes = []
  const [first, last] = [report.waves[0], report.waves.at(-1)]
  const excluded = (report.exclusionReasons ?? []).filter(({ count }) => count > 0)
  if (excluded.length) {
    notes.push(`Filtered Forms responses: ${excluded.map(({ wave, reason, count }) => `${count} in ${wave} for ${EXCLUSION_REASON_LABELS[reason] ?? 'data quality'}`).join('; ')}.`)
    if (excluded.some(({ reason }) => reason === 'invalid-identifiers')) {
      notes.push('The all-a identification response is excluded as invalid identifiers; its free-text fields are populated in this CSV, so it is not classified as a no-comment response.')
    }
  }
  notes.push(`${numberFormat.format(first.responseCount)} answers in ${first.wave}, ${numberFormat.format(last.responseCount)} in ${last.wave}. Average recommendation score: ${fromTo(first.recommendationAverage, last.recommendationAverage, formatScore)} out of 10.`)
  for (const audience of story.audiences.filter(({ smallBase }) => !smallBase)) {
    const [from, to] = [audience.waves[0], audience.waves.at(-1)]
    const share = (wave) => (wave.responseCount ? wave.nps.Detractor / wave.responseCount : null)
    notes.push(`${audience.name}: detractors go from ${from.nps.Detractor} of ${from.responseCount} to ${to.nps.Detractor} of ${to.responseCount} (${fromTo(share(from), share(to), formatPercent)}); quality ${fromTo(from.pillars.quality, to.pillars.quality, formatScore)}, efficiency ${fromTo(from.pillars.efficiency, to.pillars.efficiency, formatScore)}.`)
  }
  const small = story.audiences.filter(({ smallBase }) => smallBase).map(({ name }) => name)
  if (small.length) notes.push(`${small.join(', ')}: under 10 answers in at least one wave, so read their figures as a direction only.`)
  if (report.waves.length > 1) {
    const weight = (name, wave, index) => {
      const audienceWave = report.audiences.find((audience) => audience.name === name)?.waves[index]
      return wave.responseCount && audienceWave ? audienceWave.responseCount / wave.responseCount : null
    }
    const [largest] = story.audiences
    if (largest) notes.push(`The sample mix changes too: ${largest.name} answers weigh ${fromTo(weight(largest.name, first, 0), weight(largest.name, last, report.waves.length - 1), formatPercent)} of the total, which moves the overall NPS on its own.`)
  }
  return notes
}

const appendTableRow = (table, cells, isHeader = false) => {
  const row = document.createElement('qds-table-row')
  row.setAttribute('data-story-row', '')
  cells.forEach((text, index) => {
    const cell = document.createElement(isHeader || index === 0 ? 'qds-table-head-cell' : 'qds-table-cell')
    if (isHeader || index === 0) cell.setAttribute('scope', isHeader ? 'col' : 'row')
    cell.textContent = text
    row.append(cell)
  })
  table.append(row)
}

const renderScorecardStory = () => {
  const container = document.querySelector('#scorecard-story')
  if (!scorecardReport || !container) return
  const story = buildScorecardStory(scorecardReport)
  const metrics = Object.fromEntries(story.metrics.map((metric) => [metric.key, metric]))
  const waves = scorecardReport.waves
  container.hidden = false

  setText('#scorecard-headline', describeScorecard(story))
  const tile = (id, metric, format, digits) => {
    setText(id, fromTo(metric.from, metric.to, format))
    setText(`${id}-caption`, `${formatDelta(metric.change, digits)} · ${READINGS[metric.reading]}`)
  }
  tile('#scorecard-nps', metrics.nps, formatNps, 0)
  tile('#scorecard-consistency', metrics.consistency, formatScore, 2)
  tile('#scorecard-quality', metrics.quality, formatScore, 2)
  tile('#scorecard-efficiency', metrics.efficiency, formatScore, 2)
  tile('#scorecard-global', metrics.global, formatScore, 2)
  setText('#scorecard-responses', fromTo(story.responses.from, story.responses.to, (value) => numberFormat.format(value)))
  setText('#scorecard-responses-caption', `${story.firstWave} → ${story.lastWave}`)
  setText('#scorecard-table-caption', `${story.firstWave} → ${story.lastWave}`)

  drawBarChart('scorecard-audience-chart', {
    legend: true,
    labels: story.audiences.map(({ name, smallBase }) => (smallBase ? `${name} *` : name)),
    datasets: waves.map(({ wave }, index) => ({
      label: wave,
      data: story.audiences.map((audience) => audience.waves[index].nps.score),
      backgroundColor: waveColor(index, waves.length),
    })),
  })
  drawBarChart('scorecard-pillars-chart', {
    legend: true,
    max: 10,
    labels: ['Consistency', 'Quality', 'Efficiency', 'CSAT'],
    datasets: waves.map(({ wave, pillars }, index) => ({
      label: wave,
      data: [pillars.coherence, pillars.quality, pillars.efficiency, pillars.global],
      backgroundColor: waveColor(index, waves.length),
    })),
  })

  const mixGroups = [
    { name: 'All respondents', waves },
    ...story.audiences.filter(({ smallBase }) => !smallBase),
  ].flatMap(({ name, waves: groupWaves }) => groupWaves.map((wave) => ({ label: `${name} · ${wave.wave}`, wave })))
  const share = (wave, category) => (wave.responseCount ? (wave.nps[category] / wave.responseCount) * 100 : 0)
  drawBarChart('scorecard-mix-chart', {
    indexAxis: 'y',
    stacked: true,
    legend: true,
    max: 100,
    labels: mixGroups.map(({ label }) => label),
    datasets: [
      { label: 'Detractors %', data: mixGroups.map(({ wave }) => share(wave, 'Detractor')), backgroundColor: strong() },
      { label: 'Passives %', data: mixGroups.map(({ wave }) => share(wave, 'Passive')), backgroundColor: muted() },
      { label: 'Promoters %', data: mixGroups.map(({ wave }) => share(wave, 'Promoter')), backgroundColor: emphasis() },
    ],
  })

  const breakdownTable = document.querySelector('#scorecard-breakdown-table')
  breakdownTable.replaceChildren()
  appendTableRow(breakdownTable, ['Pillar', 'Component', ...waves.map(({ wave }) => wave), 'Change', 'Reading'], true)
  for (const { pillar, metrics: components } of story.breakdown) {
    components.forEach(({ label, values, change, reading }, index) => {
      appendTableRow(breakdownTable, [index === 0 ? pillar : '', label, ...values.map(formatScore), formatDelta(change, 2), READINGS[reading]])
    })
  }

  const table = document.querySelector('#scorecard-audience-table')
  for (const row of table.querySelectorAll('[data-story-row]')) row.remove()
  const rowFor = (name, groupWaves, change, reading) => {
    const [from, to] = [groupWaves[0], groupWaves.at(-1)]
    appendTableRow(table, [
      name,
      fromTo(from.responseCount, to.responseCount, (value) => numberFormat.format(value)),
      fromTo(from.nps.score, to.nps.score, formatNps),
      formatDelta(change, 0),
      fromTo(from.pillars.coherence, to.pillars.coherence, formatScore),
      fromTo(from.pillars.quality, to.pillars.quality, formatScore),
      fromTo(from.pillars.efficiency, to.pillars.efficiency, formatScore),
      READINGS[reading],
    ])
  }
  rowFor('All respondents', waves, metrics.nps.change, metrics.nps.reading)
  for (const audience of story.audiences) rowFor(audience.name, audience.waves, audience.npsChange, audience.reading)

  const notes = document.querySelector('#scorecard-notes')
  notes.replaceChildren(...scorecardNotes(story, scorecardReport).map((text) => {
    const item = document.createElement('li')
    item.textContent = text
    return item
  }))
}

const loadStoredScorecard = () => {
  try {
    const stored = localStorage.getItem(SCORECARD_STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

const importScorecardFile = async (event) => {
  const [file] = event.target.files ?? []
  if (!file) return
  try {
    setStatus('#scorecard-story-status', 'loading', `Reading ${file.name}…`)
    const isCsv = file.type === 'text/csv' || /\.csv$/i.test(file.name)
    const report = {
      ...(isCsv
        ? parseScorecardCsv(decodeCsv(await file.arrayBuffer()))
        : await parseScorecardWorkbook(await file.arrayBuffer())),
      importedAt: new Date().toISOString(),
    }
    setScorecardReport(report)
    const reasons = report.exclusionReasons ?? []
    const excludedCount = reasons.reduce((total, { count }) => total + count, 0)
    const excludedText = excludedCount
      ? ` ${numberFormat.format(excludedCount)} responses excluded: ${reasons.map(({ count, reason }) => `${numberFormat.format(count)} ${EXCLUSION_REASON_LABELS[reason] ?? 'data quality'}`).join('; ')}.`
      : ''
    setStatus('#scorecard-story-status', 'success', `${numberFormat.format(report.includedRows)} answers loaded from ${file.name}.${excludedText} Only aggregated scores are kept in this browser.`)
  } catch (error) {
    setStatus('#scorecard-story-status', 'error', error instanceof Error ? error.message : 'The survey could not be imported.')
  } finally {
    event.target.value = ''
  }
}

const loadHealth = async () => {
  let traffic = null
  let core = null
  renderScorecardTiles()
  setText('#health-library-caption', 'Loading Figma, this can take over a minute the first time…')
  void loadLibrary().then((metrics) => {
    setText('#health-library', formatPercent(metrics.recentShare))
    setText('#health-library-caption', `${numberFormat.format(metrics.updatedRecently)} of ${numberFormat.format(metrics.count)} components updated in 90 days`)
  }, () => setText('#health-library-caption', 'Figma unavailable'))
  void Promise.allSettled([loadMainBranch(), loadReleases()]).then(([main, releases]) => {
    if (main.status === 'fulfilled') setText('#health-delivery', formatPercent(main.value.successRate))
    const latest = releases.status === 'fulfilled' ? releases.value.focus : null
    setText('#health-delivery-caption', latest?.latestStable
      ? `Main branch pass rate · last stable core ${latest.latestStable.version}, ${daysAgo(latest.daysSinceStable)}`
      : 'GitHub unavailable')
  })

  await Promise.allSettled([
    loadTraffic().then((metrics) => {
      traffic = metrics
      setText('#health-traffic', metrics.last ? numberFormat.format(metrics.last.sessions) : '—')
      setText('#health-traffic-caption', metrics.change === null ? 'Sessions last full month' : `${formatSignedPercent(metrics.change)} vs ${getPeriodLabel(metrics.first.period)}`)
    }, () => setText('#health-traffic-caption', 'Google Analytics unavailable')),
    loadAdoption().then((adoption) => {
      core = adoption.get(FOCUS_PACKAGE)
      setText('#health-upgrade', formatPercent(core.latestStableShare))
      setText('#health-upgrade-caption', core.latestStable
        ? `Stable ${FOCUS_PACKAGE} downloads on ${core.latestStable.version} · most used: ${core.mostUsedStable.version}`
        : `No stable ${FOCUS_PACKAGE} release yet`)
    }, () => setText('#health-upgrade-caption', 'JFrog unavailable')),
    loadSupport().then((metrics) => {
      setText('#health-support', numberFormat.format(metrics.open))
      setText('#health-support-caption', `${formatPercent(metrics.openShare)} of ${numberFormat.format(metrics.total)} tickets still open`)
    }, () => setText('#health-support-caption', 'Jira unavailable')),
  ])

  const canSummarize = traffic && traffic.change !== null && core
  if (canSummarize) renderHealthHeadline(traffic, core)
  else setText('#health-headline', 'Some sources could not be loaded. Connection status is available in Sources.')
}

const loadConsumersView = async () => {
  const select = document.querySelector('#consumers-package-select')
  select.addEventListener('qdsChange', (event) => {
    void loadAdoption().then((adoption) => renderVersionChart(adoption.get(event.target.value)))
  })

  const [adoptionResult, trafficResult, sbomResult] = await Promise.allSettled([loadAdoption(), loadTraffic(), loadSbom()])

  if (adoptionResult.status === 'fulfilled') {
    const adoption = adoptionResult.value
    const core = adoption.get(FOCUS_PACKAGE)
    setText('#consumers-latest', core.latestStable?.version ?? '—')
    setText('#consumers-latest-caption', core.latestStable?.publishedAt ? `Published ${dayFormat.format(new Date(core.latestStable.publishedAt))}` : 'Latest stable release')
    setText('#consumers-latest-share', formatPercent(core.latestStableShare))
    setText('#consumers-most-used', core.mostUsedStable?.version ?? '—')
    setText('#consumers-most-used-caption', core.mostUsedStable ? `${numberFormat.format(core.mostUsedStable.downloads)} downloads` : 'No stable release yet')
    setText('#consumers-stable-share', formatPercent(core.recentStableShare))
    setText('#consumers-next', core.nextPrerelease?.version ?? '—')
    setText('#consumers-headline', describeAdoption(core))

    const packages = [...adoption.values()]
    drawBarChart('consumers-adoption-chart', {
      indexAxis: 'y',
      stacked: true,
      legend: true,
      labels: packages.map(({ packageName }) => packageName.replace('@quartzds/', '')),
      datasets: [
        { label: 'Latest stable', data: packages.map(({ latestStable }) => latestStable?.downloads ?? 0), backgroundColor: emphasis() },
        { label: 'Older stable', data: packages.map(({ olderStableDownloads }) => olderStableDownloads), backgroundColor: strong() },
        { label: 'Prereleases, last 6 months', data: packages.map(({ recentPrereleaseDownloads }) => recentPrereleaseDownloads), backgroundColor: muted() },
      ],
    })
    renderAdoptionTable(packages)
    renderVersionChart(adoption.get(select.value) ?? core)
  } else {
    setStatus('#consumers-headline', 'error', adoptionResult.reason?.message ?? 'JFrog downloads could not be loaded.')
  }

  if (trafficResult.status === 'fulfilled') {
    const traffic = trafficResult.value
    setText('#consumers-sessions', traffic.last ? numberFormat.format(traffic.last.sessions) : '—')
    setText('#consumers-sessions-caption', traffic.change === null ? 'Last full month' : `${formatSignedPercent(traffic.change)} vs ${getPeriodLabel(traffic.first.period)}`)
    drawBarChart('consumers-traffic-chart', {
      labels: traffic.months.map(({ period }) => getPeriodLabel(period)),
      datasets: [{ label: 'Sessions', data: traffic.months.map(({ sessions }) => sessions), backgroundColor: emphasis() }],
    })
  }

  if (sbomResult.status === 'fulfilled') {
    renderSbomTable(sbomResult.value)
  } else {
    setStatus('#consumers-sbom-status', 'error', sbomResult.reason?.message ?? 'GitHub SBOM could not be loaded.')
  }
}

const describeDelivery = (releases, main) => {
  const parts = []
  if (releases) {
    const firstStableMonth = releases.months.find(({ stable }) => stable > 0)
    const launch = releases.months[0].stable === 0 && firstStableMonth
      ? `; the first stable ones came in ${getPeriodLabel(firstStableMonth.period)}`
      : ''
    parts.push(`Quartz shipped ${numberFormat.format(releases.stableCount)} stable and ${numberFormat.format(releases.prereleaseCount)} prerelease versions over the last 12 months${launch}.`)
    const { latestStable, daysSinceStable, medianGapDays } = releases.focus
    if (latestStable) {
      const cadence = medianGapDays === null ? '' : `, after a median gap of ${numberFormat.format(Math.round(medianGapDays))} days between stable releases`
      parts.push(`The last stable ${FOCUS_PACKAGE}, ${latestStable.version}, came out ${daysAgo(daysSinceStable)}${cadence}.`)
    }
  }
  if (main?.successRate !== null && main) {
    const [worst] = main.workflows.filter(({ runs }) => runs >= 10)
    const worstText = worst ? ` ${worst.repository} · ${worst.workflow} fails most often (${formatPercent(worst.failureRate)} of its runs).` : ''
    parts.push(`On main, ${formatPercent(main.successRate)} of push runs pass and a red build takes ${formatDuration(main.medianRepairHours)} to fix (median).${worstText}`)
  }
  return parts.join(' ')
}

const renderDeliveryPackages = (families) => {
  const table = document.querySelector('#delivery-packages-table')
  table.replaceChildren()
  appendTableRow(table, ['Package', 'Repository', 'Latest stable', 'Released', 'Stable releases', 'Prereleases', 'Newer prerelease'], true)
  for (const { family, repository, latestStable, latestPrerelease, stableCount, prereleaseCount } of families) {
    const newerPrerelease = latestPrerelease && (!latestStable || latestPrerelease.publishedAt > latestStable.publishedAt)
    appendTableRow(table, [
      shortName(family),
      repository,
      latestStable?.version ?? '—',
      latestStable ? dayFormat.format(new Date(latestStable.publishedAt)) : '—',
      numberFormat.format(stableCount),
      numberFormat.format(prereleaseCount),
      newerPrerelease ? latestPrerelease.version : '—',
    ])
  }
}

const appendRunLink = (table, url) => {
  if (!/^https:\/\/github\.com\//.test(url ?? '')) return
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.textContent = 'Open run'
  table.lastElementChild.lastElementChild.append(link)
}

// Adds the log lines under the reason, collapsed so the table stays readable.
const appendExcerpt = (table, cellIndex, excerpt = []) => {
  if (!excerpt.length) return
  const details = document.createElement('details')
  const summary = document.createElement('summary')
  summary.textContent = 'Log excerpt'
  const pre = document.createElement('pre')
  pre.textContent = excerpt.join('\n')
  details.append(summary, pre)
  table.lastElementChild.children[cellIndex].append(details)
}

const renderFailedRuns = (runs) => {
  const table = document.querySelector('#delivery-failed-runs-table')
  table.replaceChildren()
  if (!runs.length) return
  appendTableRow(table, ['Date', 'Workflow', 'Category', 'Failed job', 'Failed steps', 'Reason', 'Run'], true)
  for (const { repository, workflow, createdAt, conclusion, url, jobs } of runs) {
    const failedJobs = jobs.length ? jobs : [{ job: null, steps: [], reasons: [], timedOut: false }]
    failedJobs.forEach(({ job, steps = [], reasons = [], excerpt = [], timedOut, category }, index) => {
      appendTableRow(table, [
        dateTimeFormat.format(new Date(createdAt)),
        `${repository} · ${workflow}`,
        category?.label ?? 'Uncategorised',
        job ?? 'Unknown (jobs not readable)',
        steps.join(' + ') || '—',
        reasons.join(' · ') || (timedOut || conclusion === 'timed_out' ? 'Timed out' : 'No message from GitHub'),
        '',
      ])
      appendExcerpt(table, 5, excerpt)
      if (index === 0) appendRunLink(table, url)
    })
  }
}

const renderFailureCategories = (categories, failedJobs) => {
  const table = document.querySelector('#delivery-categories-table')
  table.replaceChildren()
  if (!categories.length) return
  appendTableRow(table, ['Category', 'Failed jobs', 'Share', 'Where', 'Suggested fix'], true)
  for (const { label, count, jobs, fix } of categories) {
    appendTableRow(table, [label, numberFormat.format(count), formatPercent(count / failedJobs), jobs.slice(0, 3).join(', ') + (jobs.length > 3 ? ` +${jobs.length - 3}` : ''), fix])
  }
}

const renderDeliveryFailures = ({ total, causes, recurring, runs, categories }, { failedRunCount, analysedCount }) => {
  const table = document.querySelector('#delivery-failures-table')
  table.replaceChildren()
  renderFailedRuns(runs)
  renderFailureCategories(categories, categories.reduce((sum, { count }) => sum + count, 0))
  if (!causes.length) {
    setStatus('#delivery-failures-status', 'success', 'No failed push run on main in the last 3 months.')
    return
  }
  const scope = failedRunCount > analysedCount ? `the ${numberFormat.format(analysedCount)} most recent of ${numberFormat.format(failedRunCount)} failed runs` : `${numberFormat.format(total)} failed runs`
  setStatus('#delivery-failures-status', 'success', `${numberFormat.format(recurring)} of ${numberFormat.format(causes.length)} causes happened more than once, across ${scope}.`)
  appendTableRow(table, ['Workflow', 'Category', 'Failed job', 'Failed step', 'Reason', 'Times', 'Last seen', 'Last run'], true)
  for (const { repository, workflow, job, step, reason, timedOut, count, lastSeen, lastUrl, excerpt, category } of causes) {
    appendTableRow(table, [
      `${repository} · ${workflow}`,
      category.label,
      job ?? 'Unknown',
      step ?? '—',
      reason ?? (timedOut ? 'Timed out' : 'No message from GitHub'),
      numberFormat.format(count),
      dayFormat.format(new Date(lastSeen)),
      '',
    ])
    appendExcerpt(table, 4, excerpt)
    appendRunLink(table, lastUrl)
  }
}

const loadDeliveryFailures = async () => {
  try {
    const payload = await getJson('/api/github/failures?months=3')
    renderDeliveryFailures(buildFailureCauses(payload.failures), payload)
  } catch (error) {
    setStatus('#delivery-failures-status', 'error', error instanceof Error ? error.message : 'Failure causes could not be loaded.')
  }
}

const describeVelocity = ({ last, medianDone, plannedShare, bugShare, triage }) => {
  const parts = []
  if (last) {
    const average = last.runningAverage
    const comparison = average === null || average === 0
      ? ''
      : Math.abs(last.done - average) <= average * 0.2
        ? `, in line with the ${numberFormat.format(Math.round(average))} of the previous sprints`
        : `, ${last.done > average ? 'above' : 'below'} the ${numberFormat.format(Math.round(average))} of the previous sprints`
    parts.push(`The team closed ${numberFormat.format(last.done)} items in ${last.title}${comparison}.`)
  }
  if (medianDone !== null) {
    parts.push(`Over 12 sprints it closes a median of ${numberFormat.format(Math.round(medianDone))} items, but only ${formatPercent(plannedShare)} of them were planned in the sprint they closed in, and ${formatPercent(bugShare)} are bug fixes.`)
  }
  if (triage.count) {
    parts.push(`${numberFormat.format(triage.count)} items wait for triage; half of them for more than ${numberFormat.format(triage.medianAgeDays)} days.`)
  }
  return parts.join(' ')
}

const loadVelocityView = async () => {
  try {
    const metrics = await loadVelocity()
    const { last, sprints, current, wip } = metrics
    setText('#velocity-headline', describeVelocity(metrics))
    setText('#velocity-last', last ? numberFormat.format(last.done) : '—')
    setText('#velocity-last-caption', last
      ? `${last.title}${last.runningAverage === null ? '' : ` · average of the 6 before: ${numberFormat.format(Math.round(last.runningAverage))}`}`
      : 'No completed sprint yet')
    setText('#velocity-median', metrics.medianDone === null ? '—' : numberFormat.format(Math.round(metrics.medianDone)))
    setText('#velocity-planned', formatPercent(metrics.plannedShare))
    setText('#velocity-bugs', formatPercent(metrics.bugShare))
    setText('#velocity-current', current ? `${numberFormat.format(current.done)} / ${numberFormat.format(current.total)}` : '—')
    setText('#velocity-current-caption', current
      ? `${current.title} · ${numberFormat.format(current.active)} in progress · ${numberFormat.format(current.daysLeft)} days left`
      : 'No sprint running today')
    setText('#velocity-wip', numberFormat.format(wip.reduce((total, { count }) => total + count, 0)))

    const labels = sprints.map(({ title }) => title.replace('Sprint ', 'S'))
    drawBarChart('velocity-throughput-chart', {
      stacked: true,
      legend: true,
      labels,
      datasets: [
        { label: 'Planned', data: sprints.map(({ planned }) => planned), backgroundColor: emphasis() },
        { label: 'Not planned', data: sprints.map(({ done, planned }) => done - planned), backgroundColor: muted() },
        { type: 'line', label: 'Average of the 6 previous', stack: 'average', data: sprints.map(({ runningAverage }) => runningAverage), borderColor: strong(), backgroundColor: strong(), pointRadius: 2, spanGaps: true },
      ],
    })
    drawBarChart('velocity-bugs-chart', {
      stacked: true,
      legend: true,
      labels,
      datasets: [
        { label: 'Bugs', data: sprints.map(({ bugs }) => bugs), backgroundColor: emphasis() },
        { label: 'Other work', data: sprints.map(({ done, bugs }) => done - bugs), backgroundColor: muted() },
      ],
    })
    drawBarChart('velocity-wip-chart', {
      indexAxis: 'y',
      labels: wip.map(({ status }) => status),
      datasets: [{ label: 'Open items', data: wip.map(({ count }) => count), backgroundColor: emphasis() }],
    })
  } catch (error) {
    setStatus('#velocity-headline', 'error', error instanceof Error ? error.message : 'GitHub Project could not be loaded.')
  }
}

const loadDeliveryView = async () => {
  void loadDeliveryFailures()
  const [releaseResult, mainResult] = await Promise.allSettled([loadReleases(), loadMainBranch()])
  const releases = releaseResult.status === 'fulfilled' ? releaseResult.value : null
  const main = mainResult.status === 'fulfilled' ? mainResult.value : null

  if (releases) {
    const { latestStable, daysSinceStable, medianGapDays, stableCount } = releases.focus
    setText('#delivery-stable', numberFormat.format(releases.stableCount))
    setText('#delivery-prerelease', numberFormat.format(releases.prereleaseCount))
    setText('#delivery-last-core', latestStable?.version ?? '—')
    setText('#delivery-last-core-caption', latestStable ? `${dayFormat.format(new Date(latestStable.publishedAt))} · ${daysAgo(daysSinceStable)}` : `No stable ${FOCUS_PACKAGE} release yet`)
    setText('#delivery-cadence', medianGapDays === null ? '—' : `${numberFormat.format(Math.round(medianGapDays))} days`)
    setText('#delivery-cadence-caption', `Across ${numberFormat.format(stableCount)} stable ${FOCUS_PACKAGE} releases in the last 12 full months`)
    drawBarChart('delivery-releases-chart', {
      stacked: true,
      legend: true,
      labels: releases.months.map(({ period }) => getPeriodLabel(period)),
      datasets: [
        { label: 'Stable', data: releases.months.map(({ stable }) => stable), backgroundColor: emphasis() },
        { label: 'Prerelease', data: releases.months.map(({ prerelease }) => prerelease), backgroundColor: muted() },
      ],
    })
    renderDeliveryPackages(releases.families)
  }

  if (main) {
    const longest = main.repairs.reduce((max, { hours }) => Math.max(max, hours), 0)
    setText('#delivery-main', formatPercent(main.successRate))
    setText('#delivery-main-caption', `${numberFormat.format(main.runs - main.failures)} of ${numberFormat.format(main.runs)} push runs on main, last 12 months`)
    setText('#delivery-repair', formatDuration(main.medianRepairHours))
    setText('#delivery-repair-caption', main.repairs.length
      ? `${numberFormat.format(main.repairs.length)} red builds fixed · longest: ${formatDuration(longest)}`
      : 'No red build on main in the last 12 months')
    drawBarChart('delivery-main-chart', {
      stacked: true,
      legend: true,
      labels: main.months.map(({ period }) => getPeriodLabel(period)),
      datasets: [
        { label: 'Failed', data: main.months.map(({ failed }) => failed), backgroundColor: emphasis() },
        { label: 'Passed', data: main.months.map(({ passed }) => passed), backgroundColor: muted() },
      ],
    })
    drawBarChart('delivery-workflow-chart', {
      indexAxis: 'y',
      max: 100,
      labels: main.workflows.map(({ repository, workflow, runs }) => `${repository} · ${workflow} (${runs})`),
      datasets: [{
        label: 'Failed runs %',
        data: main.workflows.map(({ failureRate }) => Math.round(failureRate * 100)),
        backgroundColor: main.workflows.map(({ isBroken }) => (isBroken ? emphasis() : strong())),
      }],
    })
  }

  if (releases || main) setText('#delivery-headline', describeDelivery(releases, main))
  else setStatus('#delivery-headline', 'error', releaseResult.reason?.message ?? 'GitHub data could not be loaded.')
}

const loadSupportView = async () => {
  try {
    const metrics = await loadSupport()
    setText('#support-open', numberFormat.format(metrics.open))
    setText('#support-open-share', formatPercent(metrics.openShare))
    setText('#support-age', metrics.medianOpenAgeDays === null ? '—' : numberFormat.format(metrics.medianOpenAgeDays))
    setText('#support-problems', formatPercent(metrics.problemShare))
    setText(
      '#support-headline',
      `${numberFormat.format(metrics.open)} of ${numberFormat.format(metrics.total)} tickets are still open (${formatPercent(metrics.openShare)}), `
        + `half of them for more than ${numberFormat.format(metrics.medianOpenAgeDays ?? 0)} days.`,
    )
    drawBarChart('support-monthly-chart', {
      stacked: true,
      legend: true,
      labels: metrics.monthly.map(({ period }) => getPeriodLabel(period)),
      datasets: [
        { label: 'Still open', data: metrics.monthly.map(({ open }) => open), backgroundColor: emphasis() },
        { label: 'Closed', data: metrics.monthly.map(({ closed }) => closed), backgroundColor: muted() },
      ],
    })
    drawBarChart('support-aging-chart', {
      labels: metrics.aging.map(({ label }) => label),
      datasets: [{ label: 'Open tickets', data: metrics.aging.map(({ count }) => count), backgroundColor: emphasis() }],
    })
  } catch (error) {
    setStatus('#support-headline', 'error', error instanceof Error ? error.message : 'Support tickets could not be loaded.')
  }
}

const loadExperienceView = async () => {
  renderScorecardTiles()
  setText('#experience-components-caption', 'Loading Figma, this can take over a minute the first time…')
  void loadLibrary().then((library) => {
    setText('#experience-components', numberFormat.format(library.count))
    setText('#experience-components-caption', `Across ${numberFormat.format(library.fileCount)} files`)
    setText('#experience-fresh', formatPercent(library.recentShare))
  }, () => setText('#experience-components-caption', 'Figma unavailable'))

  try {
    const pages = await loadTopPages()
    drawBarChart('experience-pages-chart', {
      indexAxis: 'y',
      labels: pages.map(({ title }) => title),
      datasets: [{ label: 'Views', data: pages.map(({ views }) => views), backgroundColor: emphasis() }],
    })
    const [topPage] = pages
    setText(
      '#experience-headline',
      topPage
        ? `“${topPage.title}” is the most viewed documentation page over the last 3 months (${numberFormat.format(topPage.views)} views).`
        : 'No documentation views in the last 3 months.',
    )
  } catch (error) {
    setStatus('#experience-headline', 'error', error instanceof Error ? error.message : 'Documentation views could not be loaded.')
  }
}

const viewLoaders = {
  '#view-health': loadHealth,
  '#view-consumers': loadConsumersView,
  '#view-velocity': loadVelocityView,
  '#view-delivery': loadDeliveryView,
  '#view-support': loadSupportView,
  '#view-experience': loadExperienceView,
  '#view-scorecard': async () => renderScorecardStory(),
}

export const getScorecardReport = () => scorecardReport

export const setScorecardReport = (report) => {
  scorecardReport = report
  try {
    localStorage.setItem(SCORECARD_STORAGE_KEY, JSON.stringify(report))
  } catch {
    // Storage can be full or disabled; the scorecard still renders for this session.
  }
  renderScorecardTiles()
  renderScorecardStory()
}

export const showStoryView = (selector) => {
  const views = [...document.querySelectorAll('.story-view')]
  for (const view of views) view.hidden = `#${view.id}` !== selector
  if (!loadedViews.has(selector) && viewLoaders[selector]) {
    loadedViews.add(selector)
    void viewLoaders[selector]()
  }
}

export const initStoryViews = () => {
  document.querySelector('#story-scorecard-file').addEventListener('change', (event) => void importScorecardFile(event))
  scorecardReport = loadStoredScorecard()
  if (scorecardReport) {
    renderScorecardStory()
    setStatus('#scorecard-story-status', 'success', 'Showing the last imported survey. Import a new export to refresh it.')
  }
}
