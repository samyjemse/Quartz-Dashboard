// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const DAY_MS = 24 * 60 * 60 * 1000
const PAGE_TITLE_SUFFIX = / \| Quartz Design System$/

const toPeriod = (date) => date.toISOString().slice(0, 7)

const parseVersion = (version) => {
  const [release, prerelease = ''] = version.split('-', 2)
  return {
    numbers: release.split('.').map(Number),
    prerelease: prerelease.split('.').map((part) => (/^\d+$/.test(part) ? Number(part) : part)),
    isPrerelease: Boolean(prerelease),
  }
}

export const compareVersions = (left, right) => {
  const a = parseVersion(left)
  const b = parseVersion(right)
  for (let index = 0; index < Math.max(a.numbers.length, b.numbers.length); index += 1) {
    const difference = (a.numbers[index] ?? 0) - (b.numbers[index] ?? 0)
    if (difference !== 0) return difference
  }
  if (a.isPrerelease !== b.isPrerelease) return a.isPrerelease ? -1 : 1
  for (let index = 0; index < Math.max(a.prerelease.length, b.prerelease.length); index += 1) {
    const x = a.prerelease[index]
    const y = b.prerelease[index]
    if (x === undefined) return -1
    if (y === undefined) return 1
    if (x === y) continue
    if (typeof x === 'number' && typeof y === 'number') return x - y
    return String(x).localeCompare(String(y))
  }
  return 0
}

const median = (values) => {
  if (values.length === 0) return null
  const sorted = [...values].sort((left, right) => left - right)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2
}

const isStable = (version) => !version.includes('-')

export const buildPackageAdoption = (items, packageName, today = new Date(), recentDays = 183) => {
  const versions = items
    .filter((item) => item.packageName === packageName)
    .sort((left, right) => compareVersions(left.version, right.version))
  const stable = versions.filter(({ version }) => isStable(version))
  const latestStable = stable.at(-1) ?? null
  const highest = versions.at(-1) ?? null
  const stableDownloads = stable.reduce((total, item) => total + item.downloads, 0)
  const threshold = today.getTime() - recentDays * DAY_MS
  const recent = versions.filter(({ publishedAt }) => publishedAt && Date.parse(publishedAt) >= threshold)
  const recentDownloads = recent.reduce((total, item) => total + item.downloads, 0)
  const mostUsedStable = stable.reduce((best, item) => (!best || item.downloads > best.downloads ? item : best), null)
  const pick = (item) => (item ? { version: item.version, downloads: item.downloads, publishedAt: item.publishedAt ?? null } : null)

  return {
    packageName,
    latestStable: pick(latestStable),
    mostUsedStable: pick(mostUsedStable),
    nextPrerelease: highest && !isStable(highest.version) ? pick(highest) : null,
    stableDownloads,
    latestStableShare: latestStable && stableDownloads ? latestStable.downloads / stableDownloads : null,
    olderStableDownloads: stableDownloads - (latestStable?.downloads ?? 0),
    recentPrereleaseDownloads: recent.filter(({ version }) => !isStable(version)).reduce((total, item) => total + item.downloads, 0),
    recentStableShare: recentDownloads ? recent.filter(({ version }) => isStable(version)).reduce((total, item) => total + item.downloads, 0) / recentDownloads : null,
    recentVersions: recent.map((item) => ({
      version: item.version,
      downloads: item.downloads,
      isStable: isStable(item.version),
      isLatestStable: item === latestStable,
    })),
  }
}

export const buildSbomConsumerMetrics = (inventory, trackedPackages) => {
  const tracked = new Set(trackedPackages)
  const seen = new Set()
  const dependencies = (inventory.dependencies ?? [])
    .filter(({ name }) => tracked.has(name))
    .filter((dependency) => {
      const key = `${dependency.repository}|${dependency.name}|${dependency.version}|${dependency.dependencyType}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((left, right) => left.repository.localeCompare(right.repository)
      || left.name.localeCompare(right.name)
      || left.version.localeCompare(right.version, 'en', { numeric: true })
      || left.dependencyType.localeCompare(right.dependencyType))

  return {
    checkedAt: inventory.checkedAt,
    dependencies,
    repositories: [...new Set(dependencies.map(({ repository }) => repository))].sort(),
    packages: [...new Set(dependencies.map(({ name }) => name))].sort(),
  }
}

export const buildTrafficMetrics = (rows, today = new Date()) => {
  const currentPeriod = toPeriod(today)
  const sessionsByMonth = new Map()
  for (const row of rows) {
    const period = row.date.slice(0, 7)
    // The current month is partial and would distort any comparison.
    if (period === currentPeriod) continue
    sessionsByMonth.set(period, (sessionsByMonth.get(period) ?? 0) + row.sessions)
  }

  const months = [...sessionsByMonth]
    .map(([period, sessions]) => ({ period, sessions }))
    .sort((left, right) => left.period.localeCompare(right.period))
  const first = months[0] ?? null
  const last = months.at(-1) ?? null

  return {
    months,
    first,
    last,
    change: first && last && first !== last && first.sessions ? (last.sessions - first.sessions) / first.sessions : null,
  }
}

export const buildTopPages = (rows, limit = 10) => {
  const views = new Map()
  for (const row of rows) {
    const title = row.pageTitle.replace(PAGE_TITLE_SUFFIX, '') || '(untitled)'
    views.set(title, (views.get(title) ?? 0) + row.views)
  }
  return [...views]
    .map(([title, count]) => ({ title, views: count }))
    .sort((left, right) => right.views - left.views || left.title.localeCompare(right.title))
    .slice(0, limit)
}

const AGE_BUCKETS = [
  { label: '< 30 days', maxDays: 30 },
  { label: '30–90 days', maxDays: 90 },
  { label: '90–180 days', maxDays: 180 },
  { label: '> 180 days', maxDays: Infinity },
]

export const buildSupportMetrics = (issues, today = new Date()) => {
  const openIssues = issues.filter((issue) => !issue.closed)
  const ages = openIssues
    .filter((issue) => issue.created)
    .map((issue) => Math.max(0, Math.floor((today.getTime() - Date.parse(issue.created)) / DAY_MS)))

  const monthly = new Map()
  for (const issue of issues) {
    if (!issue.created) continue
    const period = issue.created.slice(0, 7)
    const month = monthly.get(period) ?? { period, open: 0, closed: 0 }
    month[issue.closed ? 'closed' : 'open'] += 1
    monthly.set(period, month)
  }

  const problemCount = issues.filter((issue) => issue.issueType === 'Problem').length

  return {
    total: issues.length,
    open: openIssues.length,
    openShare: issues.length ? openIssues.length / issues.length : null,
    problemShare: issues.length ? problemCount / issues.length : null,
    medianOpenAgeDays: median(ages),
    monthly: [...monthly.values()].sort((left, right) => left.period.localeCompare(right.period)),
    aging: AGE_BUCKETS.map(({ label, maxDays }, index) => {
      const minDays = index === 0 ? 0 : AGE_BUCKETS[index - 1].maxDays
      return { label, count: ages.filter((age) => age >= minDays && age < maxDays).length }
    }),
  }
}

export const buildLibraryMetrics = (components, today = new Date(), recentDays = 90) => {
  const threshold = today.getTime() - recentDays * DAY_MS
  const updatedRecently = components.filter((component) => component.updatedAt && Date.parse(component.updatedAt) >= threshold).length
  return {
    count: components.length,
    fileCount: new Set(components.map((component) => component.fileKey)).size,
    updatedRecently,
    recentShare: components.length ? updatedRecently / components.length : null,
  }
}

const lastFullMonths = (today, count) => Array.from({ length: count }, (_, index) => {
  const date = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - count + index, 1))
  return toPeriod(date)
})

const parseReleaseTag = (repository, tagName) => {
  const scoped = /^(.+)@v?(\d+\.\d+\.\d+\S*)$/.exec(tagName)
  if (scoped) return { name: scoped[1], version: scoped[2] }
  const plain = /^v?(\d+\.\d+\.\d+\S*)$/.exec(tagName)
  return plain ? { name: repository, version: plain[1] } : null
}

// Framework wrappers ship with their core package, so one version counts as one release.
const releaseFamily = (name) => name.replace(/-(angular|react|vue)$/, '')

export const buildReleaseMetrics = (releases, focusFamily, today = new Date(), months = 12) => {
  const unique = new Map()
  for (const release of releases) {
    if (release.isDraft || !release.publishedAt) continue
    const parsed = parseReleaseTag(release.repository, release.tagName)
    if (!parsed) continue
    const family = releaseFamily(parsed.name)
    const key = `${release.repository}|${family}|${parsed.version}`
    const existing = unique.get(key)
    if (!existing || release.publishedAt < existing.publishedAt) {
      unique.set(key, { repository: release.repository, family, version: parsed.version, publishedAt: release.publishedAt, isStable: isStable(parsed.version) })
    }
  }
  const all = [...unique.values()].sort((left, right) => left.publishedAt.localeCompare(right.publishedAt))
  const periods = lastFullMonths(today, months)
  const inWindow = all.filter(({ publishedAt }) => periods.includes(publishedAt.slice(0, 7)))

  const families = new Map()
  for (const release of all) {
    const entry = families.get(release.family) ?? { repository: release.repository, family: release.family, latestStable: null, latestPrerelease: null, stableCount: 0, prereleaseCount: 0, lastPublishedAt: null }
    if (release.isStable) entry.latestStable = release
    else entry.latestPrerelease = release
    entry.lastPublishedAt = release.publishedAt
    if (inWindow.includes(release)) entry[release.isStable ? 'stableCount' : 'prereleaseCount'] += 1
    families.set(release.family, entry)
  }

  const focusStable = all.filter(({ family, isStable: stable }) => family === focusFamily && stable)
  const latestFocus = focusStable.at(-1) ?? null
  const windowFocus = focusStable.filter((release) => inWindow.includes(release))
  const gaps = windowFocus.slice(1).map((release, index) => (Date.parse(release.publishedAt) - Date.parse(windowFocus[index].publishedAt)) / DAY_MS)

  return {
    months: periods.map((period) => {
      const monthReleases = inWindow.filter(({ publishedAt }) => publishedAt.startsWith(period))
      return { period, stable: monthReleases.filter(({ isStable: stable }) => stable).length, prerelease: monthReleases.filter(({ isStable: stable }) => !stable).length }
    }),
    stableCount: inWindow.filter(({ isStable: stable }) => stable).length,
    prereleaseCount: inWindow.filter(({ isStable: stable }) => !stable).length,
    families: [...families.values()]
      .filter(({ stableCount, prereleaseCount }) => stableCount + prereleaseCount > 0)
      .sort((left, right) => right.lastPublishedAt.localeCompare(left.lastPublishedAt)),
    focus: {
      family: focusFamily,
      latestStable: latestFocus,
      daysSinceStable: latestFocus ? Math.floor((today.getTime() - Date.parse(latestFocus.publishedAt)) / DAY_MS) : null,
      stableCount: windowFocus.length,
      medianGapDays: median(gaps),
    },
  }
}

const FAILED_CONCLUSIONS = new Set(['failure', 'timed_out', 'startup_failure'])

export const buildMainBranchMetrics = (runs, today = new Date(), months = 12) => {
  // Only pushes reflect the state of main; comment-triggered and dependency runs only report main as their branch.
  const conclusive = runs
    .filter(({ event, status, conclusion }) => event === 'push' && status === 'completed' && (conclusion === 'success' || FAILED_CONCLUSIONS.has(conclusion)))
    .map((run) => ({ ...run, failed: run.conclusion !== 'success' }))
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt))

  const workflows = new Map()
  const repairs = []
  for (const run of conclusive) {
    const key = `${run.repository}|${run.workflow}`
    const entry = workflows.get(key) ?? { repository: run.repository, workflow: run.workflow, runs: 0, failures: 0, brokenSince: null, lastFailed: false }
    entry.runs += 1
    if (run.failed) {
      entry.failures += 1
      entry.brokenSince ??= run.createdAt
    } else if (entry.brokenSince) {
      repairs.push({ repository: run.repository, workflow: run.workflow, hours: (Date.parse(run.updatedAt ?? run.createdAt) - Date.parse(entry.brokenSince)) / (60 * 60 * 1000) })
      entry.brokenSince = null
    }
    entry.lastFailed = run.failed
    workflows.set(key, entry)
  }

  const failures = conclusive.filter(({ failed }) => failed).length
  return {
    runs: conclusive.length,
    failures,
    successRate: conclusive.length ? (conclusive.length - failures) / conclusive.length : null,
    months: lastFullMonths(today, months).map((period) => {
      const monthRuns = conclusive.filter(({ createdAt }) => createdAt.startsWith(period))
      return { period, passed: monthRuns.filter(({ failed }) => !failed).length, failed: monthRuns.filter(({ failed }) => failed).length }
    }),
    workflows: [...workflows.values()]
      .map(({ brokenSince, lastFailed, ...entry }) => ({ ...entry, failureRate: entry.failures / entry.runs, isBroken: lastFailed, brokenSince: lastFailed ? brokenSince : null }))
      .sort((left, right) => right.failureRate - left.failureRate || right.runs - left.runs),
    repairs,
    medianRepairHours: median(repairs.map(({ hours }) => hours)),
  }
}

// Groups failed runs by where and why they broke, so a recurring cause stands out from one-off noise.
const UNKNOWN_CATEGORY = { id: 'unknown', label: 'Uncategorised', fix: 'No category was computed for this failure. Open the run and read its log.' }

export const buildFailureCauses = (failures) => {
  const causes = new Map()
  const categories = new Map()
  for (const { repository, workflow, createdAt, url, jobs } of failures) {
    // A run whose jobs could not be read still counts, under an unknown cause.
    const failedJobs = jobs.length ? jobs : [{ job: null, steps: [], reasons: [], timedOut: false }]
    for (const { job, steps = [], reasons = [], excerpt = [], timedOut, category = UNKNOWN_CATEGORY } of failedJobs) {
      const step = steps.join(' + ') || null
      const reason = reasons.join(' · ') || null
      const key = [repository, workflow, job, step, reason].join('|')
      const byCategory = categories.get(category.id) ?? { ...category, count: 0, jobs: new Set() }
      byCategory.count += 1
      byCategory.jobs.add(`${repository} · ${workflow} · ${job ?? 'unknown job'}`)
      categories.set(category.id, byCategory)
      const entry = causes.get(key) ?? { repository, workflow, job, step, reason, timedOut, category, count: 0, firstSeen: createdAt, lastSeen: createdAt, lastUrl: url, excerpt }
      entry.count += 1
      if (createdAt < entry.firstSeen) entry.firstSeen = createdAt
      if (createdAt >= entry.lastSeen) {
        entry.lastSeen = createdAt
        entry.lastUrl = url
        // Older failures beyond the log limit have no excerpt: keep the latest one that has it.
        if (excerpt.length) entry.excerpt = excerpt
      }
      causes.set(key, entry)
    }
  }
  const sorted = [...causes.values()].sort((left, right) => right.count - left.count || right.lastSeen.localeCompare(left.lastSeen))
  const runs = [...failures].sort((left, right) => right.createdAt.localeCompare(left.createdAt))
  const byCategory = [...categories.values()]
    .map(({ jobs, ...category }) => ({ ...category, jobs: [...jobs].sort() }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label))
  return { total: failures.length, causes: sorted, recurring: sorted.filter(({ count }) => count > 1).length, runs, categories: byCategory }
}

const EPIC_STATUSES = new Set(['Epic backlog', 'Define', 'Prototype', 'Build', 'Validate', 'Release', 'Epic complete'])
export const ACTIVE_STATUSES = ['Drafting', 'Peer review', 'Implementing', 'Final review']

const isEpic = ({ issueType, labels = [], status }) => issueType === 'Epic' || labels.includes('type: epic') || EPIC_STATUSES.has(status)
const isBug = ({ issueType, labels = [] }) => issueType === 'Bug' || labels.includes('type: bug')
const isDone = ({ closedAt, status }) => Boolean(closedAt) && /^done/i.test(status ?? '')

export const buildVelocityMetrics = ({ items, iterations }, today = new Date(), sprintCount = 12, averageWindow = 6) => {
  // Epics and pull requests would double count the work their tasks already represent.
  const work = items.filter((item) => !item.url?.includes('/pull/') && !isEpic(item))
  const sprintEnd = ({ startDate, duration }) => Date.parse(startDate) + duration * DAY_MS
  const completed = iterations.filter(({ completed: isCompleted }) => isCompleted).slice(-sprintCount)

  const sprints = completed.map((sprint) => {
    const start = Date.parse(sprint.startDate)
    const end = sprintEnd(sprint)
    const done = work.filter((item) => isDone(item) && Date.parse(item.closedAt) >= start && Date.parse(item.closedAt) < end)
    return {
      title: sprint.title,
      startDate: sprint.startDate,
      done: done.length,
      planned: done.filter(({ iteration }) => iteration === sprint.title).length,
      bugs: done.filter(isBug).length,
    }
  })
  sprints.forEach((sprint, index) => {
    const previous = sprints.slice(Math.max(0, index - averageWindow), index)
    sprint.runningAverage = previous.length ? previous.reduce((total, { done }) => total + done, 0) / previous.length : null
  })

  const totalDone = sprints.reduce((total, { done }) => total + done, 0)
  const now = today.getTime()
  const current = iterations.find((sprint) => Date.parse(sprint.startDate) <= now && now < sprintEnd(sprint)) ?? null
  const currentItems = current ? work.filter(({ iteration }) => iteration === current.title) : []
  const open = work.filter(({ closedAt }) => !closedAt)
  const triage = open.filter(({ status }) => /^needs triage/i.test(status ?? ''))

  return {
    sprints,
    last: sprints.at(-1) ?? null,
    medianDone: median(sprints.map(({ done }) => done)),
    plannedShare: totalDone ? sprints.reduce((total, { planned }) => total + planned, 0) / totalDone : null,
    bugShare: totalDone ? sprints.reduce((total, { bugs }) => total + bugs, 0) / totalDone : null,
    current: current && {
      title: current.title,
      daysLeft: Math.max(0, Math.ceil((sprintEnd(current) - now) / DAY_MS)),
      total: currentItems.length,
      done: currentItems.filter(({ closedAt }) => closedAt).length,
      active: currentItems.filter(({ closedAt, status }) => !closedAt && ACTIVE_STATUSES.includes(status)).length,
    },
    wip: ACTIVE_STATUSES.map((status) => ({ status, count: open.filter((item) => item.status === status).length })),
    triage: {
      count: triage.length,
      medianAgeDays: median(triage.map(({ createdAt }) => Math.floor((now - Date.parse(createdAt)) / DAY_MS))),
    },
  }
}

// Noise thresholds and minimum base follow the method of the April vs September survey report.
const NPS_NOISE = 20
const SCORE_NOISE = 0.5
const SMALL_BASE = 10

const readChange = (change, noise) => {
  if (change === null) return 'unknown'
  if (Math.abs(change) < noise) return 'within-noise'
  return change > 0 ? 'up' : 'down'
}

const difference = (from, to) => (from === null || to === null ? null : to - from)

const PILLAR_BREAKDOWN = [
  { pillar: 'Consistency', metrics: [['usage', 'Usage of Quartz /5'], ['consistency', 'Consistency /10 (usage x 2)']] },
  {
    pillar: 'Quality',
    metrics: [['qualitySelfRated', 'Self-rated quality improvement /10'], ['bugScore', 'Bug score /10 (blank = 10)'], ['quality', 'Quality /10']],
  },
  {
    pillar: 'Efficiency',
    metrics: [['ease', 'Ease of use /10'], ['timeSaved', 'Time saved /10'], ['reuse', 'Reuse /10'], ['efficiency', 'Efficiency /10']],
  },
]

const buildBreakdown = (waves) => PILLAR_BREAKDOWN.map(({ pillar, metrics }) => ({
  pillar,
  metrics: metrics.map(([key, label]) => {
    const values = waves.map((wave) => wave.details?.[key] ?? null)
    const change = difference(values[0], values.at(-1))
    return { key, label, values, change, reading: readChange(change, SCORE_NOISE) }
  }),
}))

export const buildScorecardStory = (report) => {
  const first = report.waves[0]
  const last = report.waves.at(-1)
  const metric = (key, label, pick, noise) => {
    const from = pick(first)
    const to = pick(last)
    const change = difference(from, to)
    return { key, label, from, to, change, reading: readChange(change, noise) }
  }

  const audiences = (report.audiences ?? []).map(({ name, waves }) => {
    const from = waves[0]
    const to = waves.at(-1)
    const smallBase = waves.some(({ responseCount }) => responseCount < SMALL_BASE)
    const npsChange = difference(from.nps.score, to.nps.score)
    return {
      name,
      smallBase,
      waves,
      npsChange,
      reading: smallBase ? 'small-base' : readChange(npsChange, NPS_NOISE),
    }
  })
  const comparable = audiences.filter(({ smallBase, npsChange }) => !smallBase && npsChange !== null)
  const byChange = [...comparable].sort((left, right) => right.npsChange - left.npsChange)

  return {
    firstWave: first.wave,
    lastWave: last.wave,
    responses: { from: first.responseCount, to: last.responseCount },
    metrics: [
      metric('nps', 'NPS', (wave) => wave.nps.score, NPS_NOISE),
      metric('consistency', 'Consistency', (wave) => wave.pillars.coherence, SCORE_NOISE),
      metric('quality', 'Quality', (wave) => wave.pillars.quality, SCORE_NOISE),
      metric('efficiency', 'Efficiency', (wave) => wave.pillars.efficiency, SCORE_NOISE),
      metric('global', 'Global score', (wave) => wave.pillars.global, SCORE_NOISE),
    ],
    audiences,
    breakdown: buildBreakdown(report.waves),
    biggestGain: byChange[0]?.npsChange > 0 ? byChange[0] : null,
    biggestDrop: byChange.at(-1)?.npsChange < 0 ? byChange.at(-1) : null,
  }
}
