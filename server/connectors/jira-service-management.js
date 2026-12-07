// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const MAX_ISSUES = 1000
const PAGE_SIZE = 100
// QSGSD workflow statuses that end a request without being in Jira's "done" category.
const CLOSED_STATUSES = new Set(['not applicable', 'support'])

const isClosed = (issue) => issue.statusCategory === 'done' || CLOSED_STATUSES.has(issue.status.toLowerCase())

const getBaseUrl = (baseUrl) => {
  const parsedUrl = new URL(baseUrl)
  if (parsedUrl.protocol !== 'https:' || parsedUrl.username || parsedUrl.password) {
    throw new TypeError('Jira base URL must use HTTPS and must not contain credentials.')
  }
  if (parsedUrl.search || parsedUrl.hash) throw new TypeError('Jira base URL must not contain a query or fragment.')

  return parsedUrl.toString().replace(/\/$/, '')
}

const normalizeProjectKeys = (projectKeys) => {
  if (!Array.isArray(projectKeys) || projectKeys.length === 0) {
    throw new TypeError('At least one Jira project key is required.')
  }

  const keys = [...new Set(projectKeys.map((key) => key.trim().toUpperCase()))]
  if (keys.some((key) => !/^[A-Z][A-Z0-9_]{1,39}$/.test(key))) {
    throw new TypeError('Jira project keys must contain only letters, numbers, or underscores.')
  }
  return keys
}

const getIssue = (issue, baseUrl) => {
  const fields = issue.fields ?? {}
  return {
    key: issue.key,
    issueType: fields.issuetype?.name ?? null,
    status: fields.status?.name ?? 'Unknown',
    statusCategory: fields.status?.statusCategory?.key ?? null,
    priority: fields.priority?.name ?? null,
    created: fields.created ?? null,
    updated: fields.updated ?? null,
    url: `${baseUrl}/browse/${encodeURIComponent(issue.key)}`,
  }
}

export const getJiraServiceManagementIssues = async ({
  baseUrl,
  email,
  apiToken,
  projectKeys,
  fetchImpl = fetch,
}) => {
  if (!baseUrl || !apiToken) {
    throw new TypeError('Jira base URL and API token are required.')
  }

  const normalizedBaseUrl = getBaseUrl(baseUrl)
  const keys = normalizeProjectKeys(projectKeys)
  // An email selects Jira Cloud (API token); without it, Jira Data Center (personal access token).
  const isCloud = Boolean(email)
  const endpoint = isCloud ? `${normalizedBaseUrl}/rest/api/3/search/jql` : `${normalizedBaseUrl}/rest/api/2/search`
  const authorization = isCloud
    ? `Basic ${Buffer.from(`${email}:${apiToken}`).toString('base64')}`
    : `Bearer ${apiToken}`
  const issues = []
  let nextPageToken = null
  let total = 0
  let hasMore = false

  do {
    const url = new URL(endpoint)
    url.searchParams.set('jql', `project in (${keys.join(',')}) ORDER BY created DESC`)
    url.searchParams.set('maxResults', String(Math.min(PAGE_SIZE, MAX_ISSUES - issues.length)))
    url.searchParams.set('fields', 'issuetype,status,priority,created,updated')
    if (isCloud && nextPageToken) url.searchParams.set('nextPageToken', nextPageToken)
    if (!isCloud) url.searchParams.set('startAt', String(issues.length))

    const response = await fetchImpl(url, {
      headers: {
        accept: 'application/json',
        authorization,
      },
    })
    if (!response.ok) throw new Error(`Jira request failed (${response.status}).`)

    const payload = await response.json()
    if (!Array.isArray(payload.issues)) throw new TypeError('Unexpected Jira search response.')
    total = Number.isFinite(payload.total) ? payload.total : total + payload.issues.length
    issues.push(...payload.issues.map((issue) => {
      const normalizedIssue = getIssue(issue, normalizedBaseUrl)
      return { ...normalizedIssue, closed: isClosed(normalizedIssue) }
    }))
    if (isCloud) {
      nextPageToken = payload.isLast === true ? null : payload.nextPageToken ?? null
      hasMore = Boolean(nextPageToken)
    } else {
      hasMore = payload.issues.length > 0 && issues.length < total
    }
  } while (hasMore && issues.length < MAX_ISSUES)

  const statusCounts = new Map()
  const priorityCounts = new Map()
  let openCount = 0
  for (const issue of issues) {
    statusCounts.set(issue.status, (statusCounts.get(issue.status) ?? 0) + 1)
    if (issue.priority) priorityCounts.set(issue.priority, (priorityCounts.get(issue.priority) ?? 0) + 1)
    if (!issue.closed) openCount += 1
  }

  return {
    projectKeys: keys,
    total,
    loadedCount: issues.length,
    truncated: total > issues.length,
    openCount,
    statusCounts: Object.fromEntries([...statusCounts].sort(([left], [right]) => left.localeCompare(right))),
    priorityCounts: Object.fromEntries([...priorityCounts].sort(([left], [right]) => left.localeCompare(right))),
    issues,
  }
}
