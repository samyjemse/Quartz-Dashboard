// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import { createServer } from 'node:http'
import 'dotenv/config'
import { GoogleAuth } from 'google-auth-library'

import { GA4_READONLY_SCOPE, getGa4Report, getGa4Visitors } from './connectors/ga4.js'
import {
  getGithubAdoptionInventory,
  getGithubProjectItems,
  getGithubReleases,
  getGithubWorkflowFailures,
  getGithubWorkflowRuns,
} from './connectors/github.js'
import { getFigmaTeamComponents } from './connectors/figma.js'
import { getFigmaLibraryUsage } from './connectors/figma-library-analytics.js'
import { getJfrogPackageDownloads } from './connectors/jfrog.js'
import { getJiraServiceManagementIssues } from './connectors/jira-service-management.js'
import { getSourceStatuses } from './source-status.js'

const host = '127.0.0.1'
const port = Number(process.env.DASHBOARD_API_PORT ?? 4179)
// Loading every Figma component takes over a minute, so share one result per hour.
const FIGMA_CACHE_MS = 60 * 60 * 1000
let figmaCache = null

const sendJson = (response, statusCode, data) => {
  response.writeHead(statusCode, {
    'cache-control': 'no-store',
    'content-type': 'application/json; charset=utf-8',
  })
  response.end(JSON.stringify(data))
}

const server = createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/api/health') {
    sendJson(response, 200, { status: 'ok' })
    return
  }

  if (request.method === 'GET' && request.url === '/api/sources') {
    sendJson(response, 200, getSourceStatuses())
    return
  }

  if (request.method === 'GET' && request.url === '/api/github/releases') {
    const github = getSourceStatuses().sources.find(({ id }) => id === 'github')
    if (github.state !== 'configured') {
      sendJson(response, 503, { error: 'GitHub source needs configuration.' })
      return
    }

    void getGithubReleases({
      organization: process.env.GITHUB_ORG,
      repositories: process.env.GITHUB_REPOSITORIES.split(',').map((name) => name.trim()).filter(Boolean),
      token: process.env.GITHUB_TOKEN,
      apiUrl: process.env.GITHUB_API_URL,
    }).then(
      (releases) => sendJson(response, 200, { releases }),
      () => sendJson(response, 502, { error: 'GitHub releases could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url === '/api/github/project') {
    const project = getSourceStatuses().sources.find(({ id }) => id === 'githubProject')
    if (project.state !== 'configured') {
      sendJson(response, 503, { error: 'GitHub Project needs configuration.' })
      return
    }

    void getGithubProjectItems({
      owner: process.env.GITHUB_PROJECT_OWNER,
      projectNumber: Number(process.env.GITHUB_PROJECT_NUMBER),
      token: process.env.GITHUB_PROJECT_TOKEN || process.env.GITHUB_TOKEN,
      apiUrl: process.env.GITHUB_API_URL,
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'GitHub Project could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url?.startsWith('/api/github/failures')) {
    const url = new URL(request.url, `http://${host}:${port}`)
    const period = Number(url.searchParams.get('months') ?? 3)
    if (![3, 6, 12].includes(period)) {
      sendJson(response, 400, { error: 'Period must be 3, 6, or 12 months.' })
      return
    }

    const chromatic = getSourceStatuses().sources.find(({ id }) => id === 'chromatic')
    if (chromatic.state !== 'configured') {
      sendJson(response, 503, { error: 'GitHub Actions source needs configuration.' })
      return
    }

    void getGithubWorkflowFailures({
      organization: process.env.GITHUB_ORG,
      repositories: process.env.GITHUB_REPOSITORIES.split(',').map((name) => name.trim()).filter(Boolean),
      token: process.env.GITHUB_TOKEN,
      months: period,
      apiUrl: process.env.GITHUB_API_URL,
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'GitHub Actions failures could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url?.startsWith('/api/github/actions')) {
    const url = new URL(request.url, `http://${host}:${port}`)
    const period = Number(url.searchParams.get('months') ?? 6)
    if (![3, 6, 12].includes(period)) {
      sendJson(response, 400, { error: 'Period must be 3, 6, or 12 months.' })
      return
    }
    const branch = url.searchParams.get('branch')
    if (branch !== null && !/^[\w./-]{1,100}$/.test(branch)) {
      sendJson(response, 400, { error: 'Branch name is not valid.' })
      return
    }

    const chromatic = getSourceStatuses().sources.find(({ id }) => id === 'chromatic')
    if (chromatic.state !== 'configured') {
      sendJson(response, 503, { error: 'GitHub Actions source needs configuration.' })
      return
    }

    void getGithubWorkflowRuns({
      organization: process.env.GITHUB_ORG,
      repositories: process.env.GITHUB_REPOSITORIES.split(',').map((name) => name.trim()).filter(Boolean),
      token: process.env.GITHUB_TOKEN,
      months: period,
      branch,
      apiUrl: process.env.GITHUB_API_URL,
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'GitHub Actions runs could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url === '/api/github/adoption') {
    const adoption = getSourceStatuses().sources.find(({ id }) => id === 'githubAdoption')
    if (adoption.state !== 'configured') {
      sendJson(response, 503, { error: 'GitHub adoption source needs configuration.' })
      return
    }

    void getGithubAdoptionInventory({
      repositories: process.env.GITHUB_ADOPTION_REPOSITORIES.split(',').map((name) => name.trim()).filter(Boolean),
      token: process.env.GITHUB_TOKEN,
      apiUrl: process.env.GITHUB_API_URL,
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'GitHub dependency inventory could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url === '/api/jfrog/downloads') {
    const jfrog = getSourceStatuses().sources.find(({ id }) => id === 'jfrog')
    if (jfrog.state !== 'configured') {
      sendJson(response, 503, { error: 'JFrog source needs configuration.' })
      return
    }

    void getJfrogPackageDownloads({
      baseUrl: process.env.JFROG_BASE_URL,
      token: process.env.JFROG_ACCESS_TOKEN,
      repositories: process.env.JFROG_REPOSITORIES.split(',').map((name) => name.trim()).filter(Boolean),
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'JFrog package downloads could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url === '/api/jira/service-management') {
    const jira = getSourceStatuses().sources.find(({ id }) => id === 'jiraServiceManagement')
    if (jira.state !== 'configured') {
      sendJson(response, 503, { error: 'Jira Service Management needs configuration.' })
      return
    }

    void getJiraServiceManagementIssues({
      baseUrl: process.env.JSM_BASE_URL,
      email: process.env.JSM_EMAIL,
      apiToken: process.env.JSM_API_TOKEN,
      projectKeys: ['QSGSD'],
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'Jira Service Management issues could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url === '/api/figma/components') {
    const figma = getSourceStatuses().sources.find(({ id }) => id === 'figma')
    if (figma.state !== 'configured') {
      sendJson(response, 503, { error: 'Figma source needs configuration.' })
      return
    }

    if (!figmaCache || figmaCache.expiresAt < Date.now()) {
      const promise = getFigmaTeamComponents({
        teamId: process.env.FIGMA_TEAM_ID,
        token: process.env.FIGMA_ACCESS_TOKEN,
      })
      figmaCache = { expiresAt: Date.now() + FIGMA_CACHE_MS, promise }
      promise.catch(() => {
        if (figmaCache?.promise === promise) figmaCache = null
      })
    }

    void figmaCache.promise.then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'Figma components could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url === '/api/figma/library-usage') {
    const figma = getSourceStatuses().sources.find(({ id }) => id === 'figma')
    if (figma.state !== 'configured') {
      sendJson(response, 503, { error: 'Figma source needs configuration.' })
      return
    }

    void getFigmaLibraryUsage({
      libraryKey: process.env.FIGMA_LIBRARY_KEY ?? 'OP90NilP7NXNvaUt0v7E9T',
      token: process.env.FIGMA_ACCESS_TOKEN,
    }).then(
      (data) => sendJson(response, 200, data),
      () => sendJson(response, 502, { error: 'Figma library usage could not be loaded.' }),
    )
    return
  }

  if (request.method === 'GET' && request.url?.startsWith('/api/ga4/')) {
    const url = new URL(request.url, `http://${host}:${port}`)
    const reportType = url.pathname.slice('/api/ga4/'.length)
    if (reportType !== 'content' && reportType !== 'trend' && reportType !== 'visitors') {
      sendJson(response, 404, { error: 'Not found' })
      return
    }

    const ga4 = getSourceStatuses().sources.find(({ id }) => id === 'ga4')
    if (ga4.state !== 'configured') {
      sendJson(response, 503, { error: 'Google Analytics needs configuration.' })
      return
    }

    const months = Number(url.searchParams.get('months') ?? 6)
    if (![3, 6, 12].includes(months)) {
      sendJson(response, 400, { error: 'Period must be 3, 6, or 12 months.' })
      return
    }

    void (async () => {
      try {
        const googleAuth = new GoogleAuth({ scopes: [GA4_READONLY_SCOPE] })
        const authClient = await googleAuth.getClient()
        const { token } = await authClient.getAccessToken()
        const options = {
          propertyId: process.env.GA4_PROPERTY_ID,
          months,
          hostname: process.env.GA4_HOSTNAME ?? 'quartz.se.com',
          accessToken: token,
        }
        const report =
          reportType === 'visitors'
            ? await getGa4Visitors(options)
            : await getGa4Report({ ...options, reportType })
        sendJson(response, 200, report)
      } catch {
        sendJson(response, 502, { error: 'Google Analytics report could not be loaded.' })
      }
    })()
    return
  }

  sendJson(response, 404, { error: 'Not found' })
})

server.listen(port, host, () => {
  console.log(`Quartz dashboard API listening on http://${host}:${port}`)
})
