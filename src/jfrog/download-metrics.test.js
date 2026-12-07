// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { buildJfrogMetrics, buildJfrogSnapshot } from './download-metrics.js'

test('aggregates package-version downloads and calculates inclusive quartiles', () => {
  const metrics = buildJfrogMetrics([
    { packageName: 'quartzds/core', version: '1.0.0', period: '2026-09', downloads: 10 },
    { packageName: 'quartzds/core', version: '1.0.0', period: '2026-09', downloads: 5 },
    { packageName: 'quartzds/core', version: '1.1.0', period: '2026-09', downloads: 20 },
    { packageName: 'quartzds/react', version: '1.0.0', period: '2026-09', downloads: 30 },
    { packageName: 'quartzds/vue', version: '1.0.0', period: '2026-09', downloads: 40 },
  ])

  assert.deepEqual(metrics.current.thresholds, { q1: 18.75, median: 25, q3: 32.5 })
  assert.equal(metrics.current.totalDownloads, 105)
  assert.equal(metrics.current.items[0].downloads, 15)
  assert.equal(metrics.current.items[0].quartile, 'Q1')
})

test('sorts periods and reports quartile transitions for matching package versions', () => {
  const metrics = buildJfrogMetrics([
    { packageName: 'quartzds/core', version: '1.0.0', period: '2026-08', downloads: 10 },
    { packageName: 'quartzds/react', version: '1.0.0', period: '2026-08', downloads: 40 },
    { packageName: 'quartzds/core', version: '1.0.0', period: '2026-09', downloads: 100 },
    { packageName: 'quartzds/react', version: '1.0.0', period: '2026-09', downloads: 20 },
  ])

  assert.deepEqual(metrics.periods, ['2026-08', '2026-09'])
  assert.equal(metrics.current.items[0].previousQuartile, 'Q1')
  assert.equal(metrics.current.items[0].quartile, 'Q4')
  assert.deepEqual(metrics.trend, [
    { period: '2026-08', totalDownloads: 50 },
    { period: '2026-09', totalDownloads: 120 },
  ])
})

test('rejects invalid counts and periods', () => {
  assert.throws(
    () => buildJfrogMetrics([{ packageName: 'quartzds/core', version: '1.0.0', period: '2026-09', downloads: -1 }]),
    TypeError,
  )
  assert.throws(
    () => buildJfrogMetrics([{ packageName: 'quartzds/core', version: '1.0.0', period: 'Sep-2026', downloads: 1 }]),
    TypeError,
  )
})

test('accepts package paths under quartzds/ and rejects paths outside the namespace', () => {
  const metrics = buildJfrogMetrics([
    { packageName: 'quartzds/core/nested-package', version: '1.0.0', period: '2026-09', downloads: 7 },
  ])

  assert.equal(metrics.current.items[0].packageName, 'quartzds/core/nested-package')
  assert.throws(
    () => buildJfrogMetrics([{ packageName: 'other/core', version: '1.0.0', period: '2026-09', downloads: 7 }]),
    TypeError,
  )
  assert.throws(
    () => buildJfrogMetrics([{ packageName: 'quartzds/', version: '1.0.0', period: '2026-09', downloads: 7 }]),
    TypeError,
  )
})

test('builds a cumulative snapshot for scoped npm packages', () => {
  const snapshot = buildJfrogSnapshot([
    { packageName: '@quartzds/core', version: '1.0.0', downloads: 10 },
    { packageName: '@quartzds/core', version: '1.0.0', downloads: 5 },
    { packageName: '@quartzds/se-tokens', version: '2.0.0', downloads: 20 },
    { packageName: '@quartzds/se-fonts', version: '1.5.0', downloads: 30 },
    { packageName: '@quartzds/se-icons-core', version: '3.0.0', downloads: 40 },
  ])

  assert.equal(snapshot.totalDownloads, 105)
  assert.deepEqual(snapshot.thresholds, { q1: 18.75, median: 25, q3: 32.5 })
  assert.equal(snapshot.items[0].downloads, 15)
  assert.equal(snapshot.items[0].quartile, 'Q1')
})

test('returns an empty cumulative snapshot and rejects packages outside the Quartz scope', () => {
  assert.deepEqual(buildJfrogSnapshot([]), {
    totalDownloads: 0,
    thresholds: { q1: 0, median: 0, q3: 0 },
    items: [],
  })
  assert.throws(
    () => buildJfrogSnapshot([{ packageName: '@other/core', version: '1.0.0', downloads: 1 }]),
    TypeError,
  )
})