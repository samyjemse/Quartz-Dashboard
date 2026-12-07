// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { getJiraServiceManagementIssues } from './jira-service-management.js'

test('loads configured JSM projects with pagination and excludes issue descriptions', async () => {
  const requests = []
  const result = await getJiraServiceManagementIssues({
    baseUrl: 'https://quartz.atlassian.net/',
    email: 'dashboard@example.test',
    apiToken: 'test-token',
    projectKeys: ['qds', 'SERV', 'QDS'],
    fetchImpl: async (url, options) => {
      requests.push({ url: new URL(url), options })
      const page = requests.length
      return {
        ok: true,
        json: async () => page === 1
          ? {
              total: 2,
              isLast: false,
              nextPageToken: 'next-page',
              issues: [
                {
                  key: 'QDS-12',
                  fields: {
                    issuetype: { name: 'Service request' },
                    status: { name: 'Open', statusCategory: { key: 'new' } },
                    priority: { name: 'High' },
                    created: '2026-10-10T10:00:00.000+0000',
                    updated: '2026-10-11T10:00:00.000+0000',
                    description: 'Private request details',
                  },
                },
              ],
            }
          : {
              total: 2,
              isLast: true,
              issues: [
                {
                  key: 'SERV-3',
                  fields: {
                    issuetype: { name: 'Incident' },
                    status: { name: 'Resolved', statusCategory: { key: 'done' } },
                    priority: { name: 'Medium' },
                    created: '2026-10-09T10:00:00.000+0000',
                    updated: '2026-10-10T10:00:00.000+0000',
                  },
                },
              ],
            },
      }
    },
  })

  assert.equal(requests.length, 2)
  assert.equal(requests[0].url.pathname, '/rest/api/3/search/jql')
  assert.equal(requests[0].url.searchParams.get('jql'), 'project in (QDS,SERV) ORDER BY created DESC')
  assert.equal(requests[1].url.searchParams.get('nextPageToken'), 'next-page')
  assert.equal(requests[0].options.headers.authorization, `Basic ${Buffer.from('dashboard@example.test:test-token').toString('base64')}`)
  assert.equal(result.total, 2)
  assert.equal(result.openCount, 1)
  assert.deepEqual(result.statusCounts, { Open: 1, Resolved: 1 })
  assert.deepEqual(result.priorityCounts, { High: 1, Medium: 1 })
  assert.equal(result.issues[0].url, 'https://quartz.atlassian.net/browse/QDS-12')
  assert.equal(JSON.stringify(result).includes('Private request details'), false)
})

test('uses a Data Center personal access token and offset pagination when no email is set', async () => {
  const requests = []
  const issue = (key) => ({
    key,
    fields: { status: { name: 'Open', statusCategory: { key: 'new' } } },
  })
  const result = await getJiraServiceManagementIssues({
    baseUrl: 'https://jira.example.test',
    apiToken: 'pat-token',
    projectKeys: ['QSGSD'],
    fetchImpl: async (url, options) => {
      requests.push({ url: new URL(url), options })
      return {
        ok: true,
        json: async () => requests.length === 1
          ? { total: 2, startAt: 0, issues: [issue('QSGSD-2')] }
          : { total: 2, startAt: 1, issues: [issue('QSGSD-1')] },
      }
    },
  })

  assert.equal(requests.length, 2)
  assert.equal(requests[0].url.pathname, '/rest/api/2/search')
  assert.equal(requests[0].url.searchParams.get('startAt'), '0')
  assert.equal(requests[1].url.searchParams.get('startAt'), '1')
  assert.equal(requests[0].options.headers.authorization, 'Bearer pat-token')
  assert.equal(result.loadedCount, 2)
  assert.equal(result.truncated, false)
})

test('counts Not applicable and Support statuses as closed', async () => {
  const issue = (key, name) => ({ key, fields: { status: { name, statusCategory: { key: 'indeterminate' } } } })
  const result = await getJiraServiceManagementIssues({
    baseUrl: 'https://jira.example.test',
    apiToken: 'pat-token',
    projectKeys: ['QSGSD'],
    fetchImpl: async () => ({
      ok: true,
      json: async () => ({
        total: 3,
        issues: [issue('QSGSD-3', 'Not applicable'), issue('QSGSD-2', 'Support'), issue('QSGSD-1', 'In Triage')],
      }),
    }),
  })

  assert.equal(result.openCount, 1)
  assert.deepEqual(result.issues.map(({ closed }) => closed), [true, true, false])
})

test('rejects insecure URLs, invalid project keys and failed requests', async () => {
  const getIssues = (options) => getJiraServiceManagementIssues({
    baseUrl: 'https://quartz.atlassian.net',
    email: 'dashboard@example.test',
    apiToken: 'test-token',
    projectKeys: ['QDS'],
    ...options,
  })

  await assert.rejects(getIssues({ baseUrl: 'http://quartz.atlassian.net' }), TypeError)
  await assert.rejects(getIssues({ projectKeys: ['QDS) OR project = OTHER'] }), TypeError)
  await assert.rejects(
    getIssues({ fetchImpl: async () => ({ ok: false, status: 401 }) }),
    /Jira request failed \(401\)/,
  )
})
