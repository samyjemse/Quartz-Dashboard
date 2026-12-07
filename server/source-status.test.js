// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { getSourceStatuses } from './source-status.js'

test('reports configuration readiness without exposing secret values', () => {
  const statuses = getSourceStatuses({
    GITHUB_TOKEN: 'test-secret',
    GITHUB_ORG: 'QuartzDS',
    GITHUB_REPOSITORIES: 'core,core-react',
    GITHUB_ADOPTION_REPOSITORIES: 'quartzds/core-foundations,quartzds/brand-se',
    GA4_PROPERTY_ID: '123456789',
    GOOGLE_AUTH_MODE: 'adc',
    JFROG_BASE_URL: 'https://artifactory.example.test',
    JFROG_ACCESS_TOKEN: 'jfrog-secret',
    JFROG_REPOSITORIES: 'quartzds-local',
    JSM_BASE_URL: 'https://jira.se.com',
    JSM_EMAIL: 'dashboard@example.test',
    JSM_API_TOKEN: 'jira-secret',
  })

  assert.equal(statuses.sources.find(({ id }) => id === 'github')?.state, 'configured')
  assert.equal(statuses.sources.find(({ id }) => id === 'githubAdoption')?.state, 'configured')
  assert.equal(statuses.sources.find(({ id }) => id === 'chromatic')?.state, 'configured')
  assert.equal(statuses.sources.find(({ id }) => id === 'ga4')?.state, 'configured')
  assert.equal(statuses.sources.find(({ id }) => id === 'jfrog')?.state, 'configured')
  assert.equal(statuses.sources.find(({ id }) => id === 'jiraServiceManagement')?.state, 'configured')
  assert.equal(statuses.sources.find(({ id }) => id === 'scorecard')?.state, 'manual-import')
  assert.equal(JSON.stringify(statuses).includes('test-secret'), false)
  assert.equal(JSON.stringify(statuses).includes('jfrog-secret'), false)
  assert.equal(JSON.stringify(statuses).includes('jira-secret'), false)
})

test('requires a valid GA4 auth mode or credentials path', () => {
  const statuses = getSourceStatuses({ GA4_PROPERTY_ID: '123456789' })
  const ga4 = statuses.sources.find(({ id }) => id === 'ga4')

  assert.equal(ga4?.state, 'needs-configuration')
  assert.deepEqual(ga4?.missing, ['GOOGLE_APPLICATION_CREDENTIALS', 'GOOGLE_AUTH_MODE'])

  const invalidMode = getSourceStatuses({
    GA4_PROPERTY_ID: '123456789',
    GOOGLE_AUTH_MODE: 'unknown',
  }).sources.find(({ id }) => id === 'ga4')
  assert.equal(invalidMode?.state, 'needs-configuration')
})