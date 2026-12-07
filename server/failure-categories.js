// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

// Deterministic classification of a failed CI job. Rules are plain regular expressions checked in order,
// the first match wins, so every category is explainable and can be fixed or extended by editing this file.
// `step` rules look at the names of the failed steps, `text` rules at the evidence read from the job
// (error messages, log lines around the first error).

const CATEGORIES = {
  workflow: { label: 'Workflow configuration', fix: 'The workflow file itself is invalid or references an action that cannot be resolved. Check the YAML syntax and the action names and versions.' },
  resources: { label: 'Runner resources', fix: 'The runner ran out of memory or disk. Reduce parallelism, raise NODE_OPTIONS=--max-old-space-size, or free space before the build.' },
  timeout: { label: 'Timeout', fix: 'The job or a test exceeded its time limit. Look for a hanging step; if the job is legitimately slow, raise timeout-minutes or split it.' },
  lockfile: { label: 'Lockfile out of date', fix: 'package.json and the lockfile disagree. Run `yarn install` locally and commit the updated yarn.lock.' },
  resolution: { label: 'Dependency conflict', fix: 'A dependency range or peer dependency cannot be satisfied. Align the versions, or add a resolution, then reinstall.' },
  audit: { label: 'Vulnerable dependency', fix: 'The security audit found a vulnerable package. Upgrade it, or add a resolution to a patched version.' },
  'missing-module': { label: 'Missing module or import', fix: 'A module cannot be found. Check the import path and that the package is declared in package.json (and built first, in a monorepo).' },
  network: { label: 'Network or runner flake', fix: 'The failure looks transient (network, registry or runner). Re-run the job; if it recurs, add retries or caching around that step.' },
  auth: { label: 'Authentication or permissions', fix: 'A token or permission was refused. Check that the secret exists and has not expired, and that the workflow has the permissions it needs.' },
  release: { label: 'Release or publish conflict', fix: 'The tag or version already exists, or the push was rejected. Check the version bump and the state of the branch and registry.' },
  visual: { label: 'Visual or snapshot changes', fix: 'Snapshots or visual baselines differ. Review the changes (Chromatic or the snapshot diff): accept them if intended, otherwise fix the regression.' },
  types: { label: 'TypeScript errors', fix: 'Fix the reported type errors; the first one in the log is usually the root cause of the others.' },
  lint: { label: 'Lint or formatting', fix: 'Run the linter or formatter locally with the fix option and commit the result, or fix the reported rule violations.' },
  tests: { label: 'Failing tests', fix: 'Reproduce the failing test locally. If it fails only on CI, suspect timing, environment or ordering rather than the code.' },
  build: { label: 'Build error', fix: 'The build step failed. Read the first error in the log and reproduce it with the same build command locally.' },
  unknown: { label: 'Uncategorised', fix: 'No rule matches. Open the run, read the log excerpt, and consider adding a rule in server/failure-categories.js.' },
}

const RULES = [
  { id: 'workflow', text: /Invalid workflow file|Unable to resolve action|Unexpected value '|workflow is not valid|Error: Unable to process file command|Can't find 'action\.yml'/i },
  { id: 'resources', text: /JavaScript heap out of memory|ENOMEM|No space left on device|ENOSPC|exit code 137|\bKilled\b|runner has received a shutdown signal/i },
  { id: 'timeout', text: /has exceeded the maximum execution time|timed? ?out after|Timeout of \d+ ?ms exceeded|Exceeded timeout of|Test timeout of|The operation was canceled/i },
  { id: 'lockfile', text: /YN0028|lockfile would have been modified|frozen-lockfile|`npm ci` can only install packages when your package\.json and package-lock\.json|lockfile.*(out of date|not up to date|needs to be updated)/i },
  { id: 'resolution', text: /ERESOLVE|YN0002|YN0060|YN0001.*(Resolution|resolution)|peer dependenc|unable to resolve dependency tree|No matching version found|Could not resolve dependency/i },
  { id: 'audit', text: /yarn npm audit|npm audit|\d+ (critical|high) severity|vulnerabilit(y|ies) found|found \d+ vulnerabilit/i },
  { id: 'missing-module', text: /Cannot find module|Module not found|ERR_MODULE_NOT_FOUND|Could not resolve ['"]|Failed to resolve import|Cannot find package/i },
  { id: 'network', text: /ETIMEDOUT|ECONNRESET|ECONNREFUSED|EAI_AGAIN|ENOTFOUND|socket hang up|Service Unavailable|Bad Gateway|Gateway Time-?out|RPC failed|rate limit exceeded|npm ERR! network|YN0001.*(ETIMEDOUT|ECONNRESET|EAI_AGAIN)|lost communication with the server/i },
  { id: 'auth', text: /Bad credentials|Resource not accessible by integration|\bUnauthorized\b|\bForbidden\b|authentication (failed|required)|requires authentication|Permission denied|token (is )?(expired|invalid)|\bE401\b|\bE403\b/i },
  { id: 'release', text: /non-fast-forward|failed to push some refs|tag '?[\w./-]+'? already exists|cannot publish over the previously published|You cannot publish over/i },
  { id: 'visual', text: /Chromatic|visual (changes|diffs?|regression)|snapshots? (mismatch|differ|obsolete|failed|do(es)? not match)|toMatchSnapshot|toHaveScreenshot|screenshot.*(differ|mismatch)|Found \d+ (visual )?changes?|build has \d+ changes?/i, step: /chromatic|snapshot|visual/i },
  { id: 'types', text: /error TS\d+|Type error:|tsc.*(exited|failed)|vue-tsc|Found \d+ errors?\./i, step: /type-?check|tsc\b/i },
  { id: 'lint', text: /✖ \d+ problems?|\d+ errors?, \d+ warnings?|Code style issues found|stylelint|eslint|prettier.*(--check|--write)/i, step: /lint|prettier|format|stylelint/i },
  { id: 'tests', text: /Tests?:\s+\d+ failed|Test Suites?:\s+\d+ failed|\d+ failing|\d+ failed,|AssertionError|● .+ › |not ok \d+|expect\(.+\)\.to/i, step: /\btests?\b|jest|vitest|playwright|e2e|karma/i },
  { id: 'build', text: /Build failed|Rollup failed|Module build failed|Failed to compile|Compilation failed|vite build|webpack.*(error|failed)/i, step: /\bbuild\b|compile|bundle/i },
]

/**
 * @param {{ steps?: string[], reasons?: string[], evidence?: string, timedOut?: boolean, conclusion?: string }} failure
 * @returns {{ id: string, label: string, fix: string }}
 */
export const classifyFailure = ({ steps = [], reasons = [], evidence = '', timedOut = false, conclusion = null } = {}) => {
  if (conclusion === 'startup_failure') return { id: 'workflow', ...CATEGORIES.workflow }
  if (timedOut) return { id: 'timeout', ...CATEGORIES.timeout }

  // Error text decides first; a step name alone only counts when no rule matched the text.
  const text = [...reasons, evidence].join('\n')
  const rule = RULES.find((candidate) => candidate.text.test(text))
    ?? RULES.find((candidate) => candidate.step && steps.some((step) => candidate.step.test(step)))
  const id = rule?.id ?? 'unknown'
  return { id, ...CATEGORIES[id] }
}
