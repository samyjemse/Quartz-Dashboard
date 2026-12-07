// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { installStaticApi } from './static-api.js'

test('serves API requests from snapshot files and reports missing ones as JSON errors', async () => {
  const requested = []
  globalThis.window = {
    fetch: async (url) => {
      requested.push(url)
      return url.endsWith('releases.json') ? new Response('{"releases":[]}') : new Response('<html>', { status: 404 })
    },
  }
  installStaticApi('/Quartz-Dashboard/pr-preview/pr-1/')

  const releases = await window.fetch('/api/github/releases', { cache: 'no-store' })
  const missing = await window.fetch('/api/github/actions?months=12&branch=main')
  const asset = await window.fetch('/assets/app.js')

  assert.deepEqual(await releases.json(), { releases: [] })
  assert.equal(missing.status, 503)
  assert.match((await missing.json()).error, /snapshot/)
  assert.equal(asset.status, 404)
  assert.deepEqual(requested, [
    '/Quartz-Dashboard/pr-preview/pr-1/api/github/releases.json',
    '/Quartz-Dashboard/pr-preview/pr-1/api/github/actions__months_12_branch_main.json',
    '/assets/app.js',
  ])
  delete globalThis.window
})
