// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

// Starts the dashboard API, captures every endpoint the UI reads and writes the
// successful responses next to the static build for GitHub Pages.
import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { SNAPSHOT_REQUESTS, snapshotFilePath } from '../src/static-api.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputDir = resolve(root, process.argv[2] ?? 'dist')
const port = process.env.DASHBOARD_API_PORT ?? '4179'
const apiOrigin = `http://127.0.0.1:${port}`
const REQUEST_TIMEOUT_MS = 10 * 60 * 1000

const server = spawn(process.execPath, ['server/index.js'], {
  cwd: root,
  env: { ...process.env, DASHBOARD_API_PORT: port },
  stdio: 'inherit',
})

const waitForServer = async () => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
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
    if (!response.ok) return { request, status: response.status, detail: body }
    const file = join(outputDir, snapshotFilePath(request))
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, body)
    return { request, status: response.status }
  } catch (error) {
    return { request, status: 'error', detail: error.message }
  }
}

try {
  await waitForServer()
  const results = await Promise.all(SNAPSHOT_REQUESTS.map(capture))
  await mkdir(join(outputDir, 'api'), { recursive: true })
  await writeFile(
    join(outputDir, 'api', 'snapshot.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), results: results.map(({ request, status }) => ({ request, status })) }),
  )
  for (const { request, status, detail } of results) {
    console.log(`${status === 200 ? '✔' : '✘'} ${status} ${request}${detail ? ` — ${detail}` : ''}`)
  }
  console.log(`Captured ${results.filter(({ status }) => status === 200).length}/${results.length} endpoints.`)
} finally {
  server.kill()
}
