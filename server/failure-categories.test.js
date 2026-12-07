// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { extractLogEvidence } from './connectors/github.js'
import { classifyFailure } from './failure-categories.js'

const idOf = (failure) => classifyFailure(failure).id

test('recognises dependency problems from the install output', () => {
  assert.equal(idOf({ steps: ['Install'], evidence: '➤ YN0028: The lockfile would have been modified by this install, which is explicitly forbidden.' }), 'lockfile')
  assert.equal(idOf({ steps: ['Install'], evidence: 'npm ERR! code ERESOLVE\nnpm ERR! Could not resolve dependency' }), 'resolution')
  assert.equal(idOf({ steps: ['Audit'], evidence: '12 vulnerabilities found\n2 critical severity' }), 'audit')
  assert.equal(idOf({ steps: ['Test'], evidence: "Error: Cannot find module '@quartzds/core'" }), 'missing-module')
})

test('recognises build, quality and test failures', () => {
  assert.equal(idOf({ steps: ['Build'], evidence: 'src/a.ts(3,1): error TS2304: Cannot find name x.' }), 'types')
  assert.equal(idOf({ steps: ['Lint'], evidence: '✖ 4 problems (4 errors, 0 warnings)' }), 'lint')
  assert.equal(idOf({ steps: ['Unit tests'], evidence: 'Tests: 2 failed, 40 passed' }), 'tests')
  assert.equal(idOf({ steps: ['Publish to Chromatic'], evidence: 'Found 3 visual changes that need review.' }), 'visual')
  assert.equal(idOf({ steps: ['Build packages'], evidence: 'Rollup failed to resolve entry' }), 'build')
})

test('separates transient and environment failures from code failures', () => {
  assert.equal(idOf({ steps: ['Install'], evidence: 'request to https://registry.npmjs.org failed, reason: ETIMEDOUT' }), 'network')
  assert.equal(idOf({ steps: ['Publish'], evidence: 'npm ERR! 401 Unauthorized - PUT' }), 'auth')
  assert.equal(idOf({ steps: ['Build'], evidence: 'FATAL ERROR: JavaScript heap out of memory' }), 'resources')
  assert.equal(idOf({ steps: ['Test'], timedOut: true }), 'timeout')
  assert.equal(idOf({ conclusion: 'startup_failure' }), 'workflow')
})

test('falls back to the step name, then to uncategorised', () => {
  assert.equal(idOf({ steps: ['Run lint'], reasons: ['Process completed with exit code 1.'] }), 'lint')
  assert.equal(idOf({ steps: ['Notify team'], reasons: ['Process completed with exit code 1.'] }), 'unknown')
  assert.equal(idOf(), 'unknown')
  assert.ok(classifyFailure({ steps: ['Notify team'] }).fix.includes('failure-categories.js'))
})

test('reads the error text before the step name, and only the output around the first error', () => {
  assert.equal(idOf({ steps: ['Run lint'], evidence: 'ETIMEDOUT while downloading' }), 'network')

  const log = ['2026-10-10T00:00:00Z Cannot find module earlier-and-unrelated', ...Array.from({ length: 200 }, (_, index) => `line ${index}`), '2026-10-10T00:01:00Z \u001b[31mTests: 1 failed\u001b[0m', '2026-10-10T00:01:01Z ##[error]Process completed with exit code 1.'].join('\n')
  const evidence = extractLogEvidence(log)
  assert.ok(!evidence.includes('earlier-and-unrelated'))
  assert.ok(evidence.includes('Tests: 1 failed') && !evidence.includes('\u001b'))
})
