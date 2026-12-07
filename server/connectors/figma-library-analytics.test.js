// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { getFigmaLibraryUsage, summarizeLibraryTeamRows } from './figma-library-analytics.js'

test('follows cursor pages and aggregates by workspace, team and week', async () => {
  const pages = [
    {
      rows: [
        { team_name: 'HMI • Bluebird', workspace_name: 'Energy Management', week: '2026-11-01', insertions: 10, detachments: 2 },
        { team_name: 'Digital Power', workspace_name: 'Energy Management', week: '2026-10-25', insertions: 5, detachments: 0 },
      ],
      cursor: 'MTAwMA==',
      next_page: true,
    },
    {
      rows: [
        { team_name: 'Orphan team', week: '2026-11-01', insertions: 4, detachments: 1 },
      ],
      cursor: null,
      next_page: false,
    },
  ]
  const requests = []

  const result = await getFigmaLibraryUsage({
    libraryKey: 'LIB',
    token: 'test-secret',
    fetchImpl: async (url) => {
      requests.push(new URL(url))
      return { ok: true, json: async () => pages[requests.length - 1] }
    },
  })

  assert.equal(requests.length, 2)
  assert.equal(requests[0].searchParams.get('group_by'), 'team')
  assert.equal(requests[1].searchParams.get('cursor'), 'MTAwMA==')
  assert.equal(result.rowCount, 3)
  assert.equal(result.unassignedRowCount, 1)
  assert.equal(result.truncated, false)
  assert.deepEqual(result.totals, { insertions: 19, detachments: 3, detachRate: 3 / 19 })
  assert.deepEqual(result.workspaces.map(({ name, insertions }) => [name, insertions]), [
    ['Energy Management', 15],
    ['Sans workspace', 4],
  ])
  assert.deepEqual(result.weeks, [
    { week: '2026-10-25', insertions: 5, detachments: 0, detachRate: 0 },
    { week: '2026-11-01', insertions: 14, detachments: 3, detachRate: 3 / 14 },
  ])
  assert.equal(result.teams[0].name, 'HMI • Bluebird')
})

test('adds month totals and per-month counts for workspaces and teams', () => {
  const summary = summarizeLibraryTeamRows([
    { team_name: 'Alpha', workspace_name: 'Energy', week: '2026-10-25', insertions: 5, detachments: 1 },
    { team_name: 'Alpha', workspace_name: 'Energy', week: '2026-11-01', insertions: 10, detachments: 0 },
    { team_name: 'Beta', week: '2026-10-04', insertions: 2, detachments: 1 },
  ])

  assert.deepEqual(summary.monthTotals, [
    { month: '2026-10', insertions: 7, detachments: 2, detachRate: 2 / 7 },
    { month: '2026-11', insertions: 10, detachments: 0, detachRate: 0 },
  ])
  const energy = summary.workspaces.find(({ name }) => name === 'Energy')
  assert.deepEqual(energy.months, {
    '2026-10': { insertions: 5, detachments: 1, detachRate: 1 / 5 },
    '2026-11': { insertions: 10, detachments: 0, detachRate: 0 },
  })
  const beta = summary.teams.find(({ name }) => name === 'Beta')
  assert.deepEqual(beta.months, {
    '2026-10': { insertions: 2, detachments: 1, detachRate: 0.5 },
  })
})

test('returns a null detach rate when there are no insertions', () => {
  const summary = summarizeLibraryTeamRows([
    { team_name: 'Idle', workspace_name: 'Quartz', week: '2026-11-01', insertions: 0, detachments: 3 },
  ])

  assert.equal(summary.totals.detachRate, null)
  assert.equal(summary.workspaces[0].detachRate, null)
})

test('rejects failed Figma responses without exposing the token', async () => {
  await assert.rejects(
    getFigmaLibraryUsage({
      libraryKey: 'LIB',
      token: 'test-secret',
      fetchImpl: async () => ({ ok: false, status: 403, json: async () => ({}) }),
    }),
    (error) => error.message === 'Figma library analytics request failed (403).' && !error.message.includes('test-secret'),
  )
})
