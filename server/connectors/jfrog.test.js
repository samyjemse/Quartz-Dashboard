// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { getJfrogPackageDownloads } from './jfrog.js'

test('queries configured repositories and aggregates cumulative downloads by npm package version', async () => {
  let request
  const result = await getJfrogPackageDownloads({
    baseUrl: 'https://artifactory.example.test',
    repositories: ['npm-local', 'npm-local'],
    token: 'test-token',
    fetchImpl: async (url, options) => {
      request = { url, options }
      return {
        ok: true,
        json: async () => ({
          results: [
            {
              repo: 'npm-local',
              path: '@quartzds/core/-',
              name: 'core-1.2.3.tgz',
              created: '2026-08-11T12:15:53.037Z',
              stats: [{ downloads: 12 }],
            },
            {
              repo: 'npm-local',
              path: '@quartzds/se-tokens',
              name: 'se-tokens-2.0.0-beta.1.tgz',
              stats: [{ downloads: 8 }],
            },
            {
              repo: 'npm-local',
              path: '@quartzds/core-angular/-/@quartzds',
              name: 'core-angular-1.0.0.tgz',
              stats: [{ downloads: 7 }],
            },
            {
              repo: 'npm-local',
              path: '@quartzds/core-react/-',
              name: 'core-react-1.0.0.tgz',
              stats: [{ downloads: 6 }],
            },
            {
              repo: 'npm-local',
              path: '@quartzds/core-vue/-',
              name: 'core-vue-1.0.0.tgz',
              stats: [{ downloads: 5 }],
            },
            {
              repo: 'npm-local',
              path: '@quartzds/se-fonts/-',
              name: 'se-fonts-1.0.0.tgz',
              stats: [{ downloads: 100 }],
            },
            {
              repo: 'npm-local',
              path: '@another-scope/core/-',
              name: 'core-1.2.3.tgz',
              stats: [{ downloads: 100 }],
            },
          ],
        }),
      }
    },
  })

  assert.equal(request.url, 'https://artifactory.example.test/artifactory/api/search/aql')
  assert.equal(request.options.headers.authorization, 'Bearer test-token')
  assert.equal(request.options.body.includes('"$or":[{"repo":"npm-local"}]'), true)
  assert.equal(request.options.body.includes('"@quartzds/*"'), true)
  assert.equal(result.totalDownloads, 138)
  assert.equal(result.items.find(({ packageName }) => packageName === '@quartzds/core').publishedAt, '2026-08-11T12:15:53.037Z')
  assert.deepEqual(result.items.map(({ publishedAt, ...item }) => item), [
    {
      packageName: '@quartzds/se-fonts',
      version: '1.0.0',
      downloads: 100,
      repositories: ['npm-local'],
    },
    {
      packageName: '@quartzds/core',
      version: '1.2.3',
      downloads: 12,
      repositories: ['npm-local'],
    },
    {
      packageName: '@quartzds/se-tokens',
      version: '2.0.0-beta.1',
      downloads: 8,
      repositories: ['npm-local'],
    },
    {
      packageName: '@quartzds/core-angular',
      version: '1.0.0',
      downloads: 7,
      repositories: ['npm-local'],
    },
    {
      packageName: '@quartzds/core-react',
      version: '1.0.0',
      downloads: 6,
      repositories: ['npm-local'],
    },
    {
      packageName: '@quartzds/core-vue',
      version: '1.0.0',
      downloads: 5,
      repositories: ['npm-local'],
    },
  ])
})

test('accepts a base URL ending in the Artifactory context path', async () => {
  let requestUrl
  await getJfrogPackageDownloads({
    baseUrl: 'https://artifactory.example.test/artifactory/',
    repositories: ['npm-local'],
    token: 'test-token',
    fetchImpl: async (url) => {
      requestUrl = url
      return { ok: true, json: async () => ({ results: [] }) }
    },
  })

  assert.equal(requestUrl, 'https://artifactory.example.test/artifactory/api/search/aql')
})

test('rejects insecure URLs, empty repository lists and failed responses', async () => {
  await assert.rejects(
    getJfrogPackageDownloads({
      baseUrl: 'http://artifactory.example.test',
      repositories: ['npm-local'],
      token: 'test-token',
    }),
    TypeError,
  )
  await assert.rejects(
    getJfrogPackageDownloads({
      baseUrl: 'https://artifactory.example.test',
      repositories: [' '],
      token: 'test-token',
    }),
    TypeError,
  )
  await assert.rejects(
    getJfrogPackageDownloads({
      baseUrl: 'https://artifactory.example.test',
      repositories: ['npm-local'],
      token: 'test-token',
      fetchImpl: async () => ({ ok: false, status: 403 }),
    }),
    /JFrog request failed \(403\)/,
  )
})
