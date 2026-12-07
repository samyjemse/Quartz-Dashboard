// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

// Starts the dashboard API, captures every endpoint the UI reads and writes the
// successful responses to <output>/api for the static GitHub Pages site.
// Files already in <output>/api are kept when an endpoint fails, so the site
// keeps showing the last good data until a newer capture replaces it.
//
// Usage: node scripts/snapshot-api.js [output-dir] [--survey <file.csv|file.xlsx>]
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { decodeCsv, parseScorecardCsv, parseScorecardWorkbook } from '../src/scorecard/import.js'
import { SCORECARD_REQUEST, SNAPSHOT_REQUESTS, snapshotFilePath } from '../src/static-api.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: { survey: { type: 'string' } },
})
const outputDir = resolve(root, positionals[0] ?? 'dist')
const manifestPath = join(outputDir, 'api', 'snapshot.json')
const port = process.env.DASHBOARD_API_PORT ?? '4179'
const apiOrigin = `http://127.0.0.1:${port}`
const REQUEST_TIMEOUT_MS = 10 * 60 * 1000

const readManifest = async () => {
  try {
    const { endpoints = {} } = JSON.parse(await readFile(manifestPath, 'utf8'))
    return endpoints
  } catch {
    return {}
  }
}

const writeSnapshotFile = async (request, body) => {
  const file = join(outputDir, snapshotFilePath(request))
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, body)
}

const waitForServer = async () => {
  for (let attempt = 0; attempt < 150; attempt += 1) {
    try {
      if ((await fetch(`${apiOrigin}/api/health`)).ok) return
    } catch {
      // Server is still starting.
    }
    await new Promise((done) => setTimeout(done, 200))
  }
  throw new Error('Dashboard API did not start.')
}

const capture = async (request) => {
  try {
    const response = await fetch(`${apiOrigin}${request}`, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
    const body = await response.text()
    if (!response.ok) return { request, ok: false, detail: `${response.status} ${body}` }
    await writeSnapshotFile(request, body)
    return { request, ok: true }
  } catch (error) {
    return { request, ok: false, detail: error.message }
  }
}

const publishSurvey = async (file) => {
  const buffer = await readFile(file)
  const report = /\.csv$/i.test(file)
    ? parseScorecardCsv(decodeCsv(buffer))
    : await parseScorecardWorkbook(buffer)
  // Only aggregated scores are published; the raw responses never leave this machine.
  await writeSnapshotFile(SCORECARD_REQUEST, JSON.stringify({ ...report, publishedAt: new Date().toISOString() }))
  console.log(`✔ Survey ${basename(file)}: ${report.includedRows} responses across ${report.waves.length} waves.`)
}

const endpoints = await readManifest()
const now = new Date().toISOString()

if (options.survey) {
  await publishSurvey(resolve(options.survey))
  endpoints[SCORECARD_REQUEST] = { capturedAt: now }
}

const server = spawn(process.execPath, ['server/index.js'], {
  cwd: root,
  env: { ...process.env, DASHBOARD_API_PORT: port },
  stdio: 'inherit',
})

try {
  await waitForServer()
  const results = await Promise.all(SNAPSHOT_REQUESTS.map(capture))
  for (const { request, ok, detail } of results) {
    const kept = existsSync(join(outputDir, snapshotFilePath(request)))
    if (ok) endpoints[request] = { capturedAt: now }
    else if (!kept) delete endpoints[request]
    const age = !ok && kept ? ` (keeping data from ${endpoints[request]?.capturedAt ?? 'an earlier capture'})` : ''
    console.log(`${ok ? '✔' : '✘'} ${request}${detail ? ` — ${detail.slice(0, 120)}` : ''}${age}`)
  }
  await mkdir(dirname(manifestPath), { recursive: true })
  await writeFile(manifestPath, JSON.stringify({ generatedAt: now, endpoints }, null, 2))
  console.log(`Captured ${results.filter(({ ok }) => ok).length}/${results.length} endpoints.`)
} finally {
  server.kill()
}
