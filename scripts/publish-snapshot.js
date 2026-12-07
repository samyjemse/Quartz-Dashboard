// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

// Captures every data source from this machine (including sources only reachable
// on the company network) and pushes the JSON snapshot to the published site.
//
// Usage: node scripts/publish-snapshot.js [--survey <file.csv|file.xlsx>]
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BRANCH = 'gh-pages'
const git = (...args) => execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim()

const worktree = mkdtempSync(join(tmpdir(), 'quartz-dashboard-pages-'))
rmSync(worktree, { recursive: true })

git('fetch', '--quiet', 'origin', BRANCH)
git('worktree', 'add', '--quiet', '--detach', worktree, `origin/${BRANCH}`)

try {
  const capture = spawnSync(process.execPath, ['scripts/snapshot-api.js', worktree, ...process.argv.slice(2)], {
    cwd: root,
    // A separate port lets the capture run while `yarn dev` is open.
    env: { ...process.env, DASHBOARD_API_PORT: process.env.SNAPSHOT_API_PORT ?? '4189' },
    stdio: 'inherit',
  })
  if (capture.status !== 0) throw new Error('Snapshot capture failed.')

  const inWorktree = (...args) => execFileSync('git', ['-C', worktree, ...args], { stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim()
  inWorktree('add', 'api')
  if (!inWorktree('status', '--porcelain', 'api')) {
    console.log('Published data is already up to date.')
  } else {
    inWorktree('commit', '--quiet', '-m', 'Update dashboard data snapshot')
    for (let attempt = 1; ; attempt += 1) {
      const push = spawnSync('git', ['-C', worktree, 'push', '--quiet', 'origin', `HEAD:${BRANCH}`], { stdio: 'inherit' })
      if (push.status === 0) break
      if (attempt === 3) throw new Error('Could not push the snapshot.')
      inWorktree('pull', '--quiet', '--rebase', 'origin', BRANCH)
    }
    console.log('Snapshot published. GitHub Pages updates within a few minutes.')
  }
} finally {
  git('worktree', 'remove', '--force', worktree)
}
