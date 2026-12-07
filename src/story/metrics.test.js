// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import {
  buildLibraryMetrics,
  buildFailureCauses,
  buildMainBranchMetrics,
  buildPackageAdoption,
  buildReleaseMetrics,
  buildSbomConsumerMetrics,
  buildScorecardStory,
  buildSupportMetrics,
  buildTopPages,
  buildTrafficMetrics,
  buildVelocityMetrics,
  compareVersions,
} from './metrics.js'

test('orders prerelease versions numerically and before the stable release', () => {
  const versions = ['1.0.0', '1.0.0-beta.10', '1.0.0-beta.9', '0.9.0', '1.0.0-alpha.2']
  assert.deepEqual(versions.sort(compareVersions), ['0.9.0', '1.0.0-alpha.2', '1.0.0-beta.9', '1.0.0-beta.10', '1.0.0'])
})

test('separates stable releases from prereleases and measures recent adoption', () => {
  const adoption = buildPackageAdoption([
    { packageName: '@quartzds/core', version: '1.0.0-beta.60', downloads: 900, publishedAt: '2026-01-01T00:00:00Z' },
    { packageName: '@quartzds/core', version: '1.0.4', downloads: 60, publishedAt: '2026-09-10T00:00:00Z' },
    { packageName: '@quartzds/core', version: '1.0.5', downloads: 20, publishedAt: '2026-09-23T00:00:00Z' },
    { packageName: '@quartzds/core', version: '1.1.0-beta.1', downloads: 20, publishedAt: '2026-10-20T00:00:00Z' },
    { packageName: '@quartzds/se-tokens', version: '1.1.2', downloads: 500, publishedAt: '2026-10-01T00:00:00Z' },
  ], '@quartzds/core', new Date('2026-11-04T00:00:00Z'))

  assert.equal(adoption.latestStable.version, '1.0.5')
  assert.equal(adoption.mostUsedStable.version, '1.0.4')
  assert.equal(adoption.nextPrerelease.version, '1.1.0-beta.1')
  assert.equal(adoption.stableDownloads, 80)
  assert.equal(adoption.latestStableShare, 0.25)
  assert.equal(adoption.olderStableDownloads, 60)
  assert.equal(adoption.recentPrereleaseDownloads, 20)
  assert.equal(adoption.recentStableShare, 0.8)
  assert.deepEqual(adoption.recentVersions.map(({ version }) => version), ['1.0.4', '1.0.5', '1.1.0-beta.1'])
  assert.deepEqual(adoption.recentVersions.map(({ isLatestStable }) => isLatestStable), [false, true, false])
})

test('filters SBOM to tracked Quartz packages and removes exact duplicates only', () => {
  const inventory = buildSbomConsumerMetrics({
    checkedAt: '2026-11-05T09:00:00Z',
    dependencies: [
      { repository: 'quartzds/brand-se', name: '@quartzds/core', version: '1.0.5', dependencyType: 'direct' },
      { repository: 'quartzds/brand-se', name: '@quartzds/core', version: '1.0.5', dependencyType: 'direct' },
      { repository: 'quartzds/brand-se', name: '@quartzds/core', version: '^1.0.2', dependencyType: 'direct' },
      { repository: 'quartzds/ai-skills', name: '@quartzds/core', version: '1.0.0-beta.125', dependencyType: 'direct' },
      { repository: 'quartzds/core-foundations', name: '@quartzds/other-package', version: '2.0.0', dependencyType: 'direct' },
    ],
  }, ['@quartzds/core', '@quartzds/se-tokens'])

  assert.equal(inventory.checkedAt, '2026-11-05T09:00:00Z')
  assert.deepEqual(inventory.repositories, ['quartzds/ai-skills', 'quartzds/brand-se'])
  assert.deepEqual(inventory.packages, ['@quartzds/core'])
  assert.deepEqual(inventory.dependencies.map(({ repository, version }) => [repository, version]), [
    ['quartzds/ai-skills', '1.0.0-beta.125'],
    ['quartzds/brand-se', '^1.0.2'],
    ['quartzds/brand-se', '1.0.5'],
  ])
})

test('sums sessions by month and excludes the partial current month', () => {
  const metrics = buildTrafficMetrics([
    { date: '2025-11-01', sessions: 100 },
    { date: '2025-11-02', sessions: 100 },
    { date: '2026-10-31', sessions: 300 },
    { date: '2026-11-01', sessions: 50 },
  ], new Date('2026-11-04T12:00:00Z'))

  assert.deepEqual(metrics.months, [{ period: '2025-11', sessions: 200 }, { period: '2026-10', sessions: 300 }])
  assert.equal(metrics.change, 0.5)
})

test('groups page views by title without the site suffix', () => {
  const pages = buildTopPages([
    { pageTitle: 'Button | Quartz Design System', views: 3 },
    { pageTitle: 'Button | Quartz Design System', views: 2 },
    { pageTitle: 'Home | Quartz Design System', views: 4 },
  ])
  assert.deepEqual(pages, [{ title: 'Button', views: 5 }, { title: 'Home', views: 4 }])
})

test('splits support tickets by creation month and ages open tickets', () => {
  const metrics = buildSupportMetrics([
    { issueType: 'Problem', closed: false, created: '2026-11-01T00:00:00.000+0000' },
    { issueType: 'Problem', closed: false, created: '2026-06-01T00:00:00.000+0000' },
    { issueType: 'Task', closed: true, created: '2026-06-10T00:00:00.000+0000' },
    { issueType: 'Service Request', closed: false, created: '2026-03-01T00:00:00.000+0000' },
  ], new Date('2026-11-04T00:00:00Z'))

  assert.equal(metrics.open, 3)
  assert.equal(metrics.openShare, 0.75)
  assert.equal(metrics.problemShare, 0.5)
  assert.equal(metrics.medianOpenAgeDays, 156)
  assert.deepEqual(metrics.monthly, [
    { period: '2026-03', open: 1, closed: 0 },
    { period: '2026-06', open: 1, closed: 1 },
    { period: '2026-11', open: 1, closed: 0 },
  ])
  assert.deepEqual(metrics.aging.map(({ count }) => count), [1, 0, 1, 1])
})

test('measures library freshness over the last 90 days', () => {
  const metrics = buildLibraryMetrics([
    { fileKey: 'a', updatedAt: '2026-10-01T00:00:00Z' },
    { fileKey: 'a', updatedAt: '2026-01-01T00:00:00Z' },
    { fileKey: 'b', updatedAt: null },
    { fileKey: 'b', updatedAt: '2026-09-01T00:00:00Z' },
  ], new Date('2026-11-04T00:00:00Z'))

  assert.deepEqual(metrics, { count: 4, fileCount: 2, updatedRecently: 2, recentShare: 0.5 })
})

test('counts one release per package family and version, over full months', () => {
  const release = (repository, tagName, publishedAt) => ({ repository, tagName, publishedAt, isDraft: false })
  const metrics = buildReleaseMetrics([
    release('core-foundations', '@quartzds/core@1.0.0', '2026-08-10T10:00:00Z'),
    release('core-foundations', '@quartzds/core-react@1.0.0', '2026-08-10T10:01:00Z'),
    release('core-foundations', '@quartzds/core@1.0.1', '2026-09-09T10:00:00Z'),
    release('core-foundations', '@quartzds/core-vue@1.1.0-beta.1', '2026-10-27T10:00:00Z'),
    release('core-foundations', '@quartzds/core@1.1.0-beta.2', '2026-11-02T10:00:00Z'),
    release('brand-se', '@quartzds/se-tokens@2.0.0-beta.1', '2026-09-21T10:00:00Z'),
    release('brand-se', '2026-Rebranding-Phase-1', '2026-10-30T10:00:00Z'),
    release('documentation-website', 'v1.1.0', '2026-10-04T10:00:00Z'),
  ], '@quartzds/core', new Date('2026-11-05T00:00:00Z'), 3)

  assert.deepEqual(metrics.months, [
    { period: '2026-08', stable: 1, prerelease: 0 },
    { period: '2026-09', stable: 1, prerelease: 1 },
    { period: '2026-10', stable: 1, prerelease: 1 },
  ])
  assert.equal(metrics.stableCount, 3)
  assert.equal(metrics.prereleaseCount, 2)
  assert.equal(metrics.focus.latestStable.version, '1.0.1')
  assert.equal(metrics.focus.daysSinceStable, 56)
  assert.equal(metrics.focus.medianGapDays, 30)
  assert.deepEqual(metrics.families.map(({ family }) => family), ['@quartzds/core', 'documentation-website', '@quartzds/se-tokens'])
})

test('measures main branch pass rate and time to repair from pushes only', () => {
  const run = (workflow, conclusion, createdAt, updatedAt = createdAt, event = 'push') => ({ repository: 'core', workflow, event, status: 'completed', conclusion, createdAt, updatedAt })
  const metrics = buildMainBranchMetrics([
    run('CI', 'success', '2026-09-01T10:00:00Z'),
    run('CI', 'failure', '2026-09-02T10:00:00Z'),
    run('CI', 'failure', '2026-09-02T12:00:00Z'),
    run('CI', 'success', '2026-09-02T15:00:00Z', '2026-09-02T16:00:00Z'),
    run('CI', 'cancelled', '2026-09-03T10:00:00Z'),
    run('Deploy', 'failure', '2026-10-01T10:00:00Z'),
    run('Update Snapshots', 'failure', '2026-10-02T10:00:00Z', undefined, 'issue_comment'),
  ], new Date('2026-11-05T00:00:00Z'), 2)

  assert.equal(metrics.runs, 5)
  assert.equal(metrics.failures, 3)
  assert.equal(metrics.successRate, 0.4)
  assert.deepEqual(metrics.months, [
    { period: '2026-09', passed: 2, failed: 2 },
    { period: '2026-10', passed: 0, failed: 1 },
  ])
  assert.equal(metrics.medianRepairHours, 6)
  assert.deepEqual(metrics.workflows.map(({ workflow, isBroken }) => [workflow, isBroken]), [['Deploy', true], ['CI', false]])
})

test('groups failed runs by job, step and reason to show recurring causes', () => {
  const failure = (createdAt, jobs) => ({ repository: 'core', workflow: 'CI', createdAt, url: `https://github.com/q/core/actions/runs/${createdAt}`, jobs })
  const lint = { job: 'build', steps: ['Run lint'], reasons: ['Process completed with exit code 1.'], excerpt: ['no-explicit-any'], timedOut: false, category: { id: 'lint', label: 'Lint or formatting', fix: 'Run the linter.' } }
  const { total, causes, recurring, runs, categories } = buildFailureCauses([
    failure('2026-10-01T10:00:00Z', [{ ...lint, excerpt: [] }]),
    failure('2026-10-05T10:00:00Z', [{ job: 'e2e', steps: ['Install', 'Run tests'], reasons: [], timedOut: true }]),
    failure('2026-10-09T10:00:00Z', [lint]),
    failure('2026-10-10T10:00:00Z', []),
  ])

  assert.equal(total, 4)
  assert.equal(recurring, 1)
  assert.deepEqual(causes.map(({ job, step, count }) => [job, step, count]), [['build', 'Run lint', 2], [null, null, 1], ['e2e', 'Install + Run tests', 1]])
  assert.equal(runs[0].createdAt, '2026-10-10T10:00:00Z')
  assert.deepEqual(causes[0].excerpt, ['no-explicit-any'])
  assert.deepEqual(categories.map(({ id, count }) => [id, count]), [['lint', 2], ['unknown', 2]])
  assert.deepEqual(categories[0].jobs, ['core · CI · build'])
  assert.equal(causes[0].category.id, 'lint')
  assert.equal(causes[0].firstSeen, '2026-10-01T10:00:00Z')
  assert.equal(causes[0].lastUrl, 'https://github.com/q/core/actions/runs/2026-10-09T10:00:00Z')
})

test('measures sprint throughput from closing dates, planned share, bugs and work in progress', () => {
  const item = (overrides) => ({ url: 'https://github.com/q/core/issues/1', labels: [], issueType: 'Task', status: 'Done / Ready to release', iteration: null, createdAt: '2026-01-01T00:00:00Z', closedAt: null, ...overrides })
  const iterations = [
    { title: 'Sprint 1', startDate: '2026-10-07', duration: 14, completed: true },
    { title: 'Sprint 2', startDate: '2026-10-21', duration: 14, completed: true },
    { title: 'Sprint 3', startDate: '2026-11-04', duration: 14, completed: false },
  ]
  const metrics = buildVelocityMetrics({
    iterations,
    items: [
      item({ closedAt: '2026-10-08T10:00:00Z', iteration: 'Sprint 1' }),
      item({ closedAt: '2026-10-09T10:00:00Z', issueType: 'Bug' }),
      item({ closedAt: '2026-10-22T10:00:00Z', iteration: 'Sprint 2', labels: ['type: bug'] }),
      item({ closedAt: '2026-10-22T11:00:00Z', status: 'Task backlog' }),
      item({ closedAt: '2026-10-23T10:00:00Z', issueType: 'Epic' }),
      item({ closedAt: '2026-10-23T10:00:00Z', url: 'https://github.com/q/core/pull/2' }),
      item({ iteration: 'Sprint 3', status: 'Implementing' }),
      item({ iteration: 'Sprint 3', status: 'Task backlog' }),
      item({ status: 'Final review' }),
      item({ status: 'Needs triage 🕵️‍♀️', createdAt: '2026-11-01T00:00:00Z' }),
    ],
  }, new Date('2026-11-05T12:00:00Z'))

  assert.deepEqual(metrics.sprints.map(({ title, done, planned, bugs, runningAverage }) => [title, done, planned, bugs, runningAverage]), [
    ['Sprint 1', 2, 1, 1, null],
    ['Sprint 2', 1, 1, 1, 2],
  ])
  assert.equal(metrics.plannedShare, 2 / 3)
  assert.equal(metrics.bugShare, 2 / 3)
  assert.deepEqual(metrics.current, { title: 'Sprint 3', daysLeft: 13, total: 2, done: 0, active: 1 })
  assert.deepEqual(metrics.wip.map(({ count }) => count), [0, 0, 1, 1])
  assert.deepEqual(metrics.triage, { count: 1, medianAgeDays: 4 })
})

test('reads scorecard changes against noise thresholds and flags small audiences', () => {
  const wave = (name, n, nps, quality) => ({
    wave: name,
    responseCount: n,
    nps: { score: nps },
    pillars: { coherence: 7.6, quality, efficiency: 5.5, global: 6.6 },
  })
  const story = buildScorecardStory({
    waves: [wave('Apr', 74, -4, 6.6), wave('Sep', 56, 0, 7.2)],
    audiences: [
      { name: 'Designer', waves: [wave('Apr', 30, 47, 7.7), wave('Sep', 26, 31, 7.8)] },
      { name: 'Developer', waves: [wave('Apr', 30, -53, 5.9), wave('Sep', 19, -21, 6.7)] },
      { name: 'Architect', waves: [wave('Apr', 3, -33, 5.7), wave('Sep', 4, -75, 5.5)] },
    ],
  })

  const byKey = Object.fromEntries(story.metrics.map((metric) => [metric.key, metric]))
  assert.equal(story.firstWave, 'Apr')
  assert.equal(byKey.nps.change, 4)
  assert.equal(byKey.nps.reading, 'within-noise')
  assert.equal(byKey.quality.reading, 'up')
  assert.equal(byKey.consistency.reading, 'within-noise')
  assert.deepEqual(story.audiences.map(({ reading }) => reading), ['within-noise', 'up', 'small-base'])
  assert.equal(story.biggestGain.name, 'Developer')
  assert.equal(story.biggestDrop.name, 'Designer')
  assert.deepEqual(story.breakdown.map(({ pillar }) => pillar), ['Consistency', 'Quality', 'Efficiency'])
  assert.deepEqual(story.breakdown[1].metrics.map(({ reading }) => reading), ['unknown', 'unknown', 'unknown'])
})

test('reads each pillar component against the 0.5 point threshold', () => {
  const wave = (name, details) => ({ wave: name, responseCount: 50, nps: { score: 0 }, pillars: {}, details })
  const story = buildScorecardStory({
    waves: [
      wave('Apr', { usage: 3.8, qualitySelfRated: 5.85, bugScore: 7.42, reuse: 5.6 }),
      wave('Sep', { usage: 3.97, qualitySelfRated: 6.25, bugScore: 7.93, reuse: 5.09 }),
    ],
  })
  const metrics = Object.fromEntries(story.breakdown.flatMap(({ metrics: items }) => items).map((item) => [item.key, item]))

  assert.deepEqual(metrics.usage.values, [3.8, 3.97])
  assert.equal(metrics.usage.reading, 'within-noise')
  assert.equal(metrics.bugScore.reading, 'up')
  assert.equal(metrics.reuse.reading, 'down')
  assert.equal(metrics.ease.reading, 'unknown')
})
