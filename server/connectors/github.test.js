// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import {
  getGithubAdoptionInventory,
  getGithubProjectItems,
  getGithubReleases,
  getGithubWorkflowFailures,
  getGithubWorkflowRuns,
} from './github.js'

test('loads releases from configured repositories and sorts newest first', async () => {
  const requestedUrls = []
  const fetchImpl = async (url) => {
    requestedUrls.push(url)
    const repository = url.includes('/core/releases') ? 'core' : 'core-react'
    return {
      ok: true,
      headers: new Headers(),
      json: async () => [
        {
          tag_name: 'v1.0.0',
          name: null,
          published_at: repository === 'core' ? '2026-09-10T00:00:00Z' : '2026-10-10T00:00:00Z',
          prerelease: false,
          draft: false,
          html_url: `https://github.com/QuartzDS/${repository}/releases/tag/v1.0.0`,
        },
      ],
    }
  }

  const releases = await getGithubReleases({
    organization: 'QuartzDS',
    repositories: ['core', 'core-react', 'core'],
    token: 'test-secret',
    fetchImpl,
  })

  assert.equal(requestedUrls.length, 2)
  assert.deepEqual(releases.map(({ repository }) => repository), ['core-react', 'core'])
  assert.equal(releases[0].name, 'v1.0.0')
  assert.equal(releases[0].isPrerelease, false)
})

test('follows release pagination and rejects non-HTTPS API URLs', async () => {
  let requestCount = 0
  const fetchImpl = async () => {
    requestCount += 1
    return {
      ok: true,
      headers: new Headers(
        requestCount === 1
          ? { link: '<https://api.github.com/next>; rel="next"' }
          : {},
      ),
      json: async () => [],
    }
  }

  await getGithubReleases({
    organization: 'QuartzDS',
    repositories: ['core'],
    token: 'test-secret',
    fetchImpl,
  })
  assert.equal(requestCount, 2)

  await assert.rejects(
    getGithubReleases({
      organization: 'QuartzDS',
      repositories: ['core'],
      token: 'test-secret',
      apiUrl: 'http://api.github.com',
      fetchImpl,
    }),
    /must use HTTPS/,
  )
})

test('loads paginated workflow runs and separates Chromatic failures', async () => {
  let requestCount = 0
  const fetchImpl = async (url, options) => {
    requestCount += 1
    assert.match(url, /created=2026-08-01\.\.2026-11-03/)
    assert.equal(options.headers.authorization, 'Bearer test-secret')
    return {
      ok: true,
      headers: new Headers(requestCount === 1
        ? { link: '<https://api.github.com/repos/QuartzDS/core/actions/runs?per_page=100&created=2026-08-01..2026-11-03&page=2>; rel="next"' }
        : {}),
      json: async () => requestCount === 1
        ? {
            total_count: 2,
            workflow_runs: [
              {
                name: 'Chromatic',
                path: '.github/workflows/chromatic.yml',
                head_branch: 'main',
                status: 'completed',
                conclusion: 'failure',
                event: 'push',
                created_at: '2026-10-10T00:00:00Z',
                updated_at: '2026-10-10T00:05:00Z',
                html_url: 'https://github.com/QuartzDS/core/actions/runs/10',
              },
            ],
          }
        : {
            total_count: 2,
            workflow_runs: [
              {
                name: 'CI',
                path: '.github/workflows/ci.yml',
                head_branch: 'main',
                status: 'completed',
                conclusion: 'success',
                event: 'push',
                created_at: '2026-10-09T00:00:00Z',
                updated_at: '2026-10-09T00:05:00Z',
                html_url: 'https://github.com/QuartzDS/core/actions/runs/9',
              },
            ],
          },
    }
  }

  const report = await getGithubWorkflowRuns({
    organization: 'QuartzDS',
    repositories: ['core', 'core'],
    token: 'test-secret',
    months: 3,
    now: new Date('2026-11-03T10:00:00Z'),
    fetchImpl,
  })

  assert.equal(requestCount, 2)
  assert.deepEqual(report.summary, {
    success: 1,
    failure: 1,
    inProgress: 0,
    chromaticRuns: 1,
    chromaticFailures: 1,
  })
  assert.equal(report.runs[0].isChromatic, true)
  assert.equal(report.totalCount, 2)
})

test('filters workflow runs by branch when asked', async () => {
  const urls = []
  const fetchImpl = async (url) => {
    urls.push(url)
    return { ok: true, headers: new Headers(), json: async () => ({ total_count: 0, workflow_runs: [] }) }
  }

  await getGithubWorkflowRuns({ organization: 'QuartzDS', repositories: ['core'], token: 'test-secret', branch: 'main', fetchImpl })

  assert.equal(new URL(urls[0]).searchParams.get('branch'), 'main')
})

test('reads the failed job, step and reason of failed push runs', async () => {
  const urls = []
  const fetchImpl = async (url) => {
    urls.push(url)
    const json = (data) => ({ ok: true, headers: new Headers(), json: async () => data })
    if (url.includes('/logs')) {
      return {
        ok: true,
        headers: new Headers(),
        text: async () => [
          '2026-10-10T00:00:01.0000000Z ##[group]Run yarn lint',
          '2026-10-10T00:00:02.0000000Z src/button.ts',
          '2026-10-10T00:00:03.0000000Z   4:7  error  Unexpected any  no-explicit-any',
          '2026-10-10T00:00:04.0000000Z ##[error]Process completed with exit code 1.',
        ].join('\n'),
      }
    }
    if (url.includes('/annotations')) return json([{ annotation_level: 'failure', message: 'Process completed with exit code 1.\nMore detail' }])
    if (url.includes('/jobs')) {
      return json({
        jobs: [
          { id: 77, name: 'build', conclusion: 'failure', steps: [{ name: 'Install', conclusion: 'success' }, { name: 'Run lint', conclusion: 'failure' }] },
          { id: 78, name: 'docs', conclusion: 'success', steps: [] },
        ],
      })
    }
    return json({
      total_count: 3,
      workflow_runs: [
        { id: 1, name: 'CI', head_branch: 'main', status: 'completed', conclusion: 'failure', event: 'push', created_at: '2026-10-10T00:00:00Z', html_url: 'https://github.com/QuartzDS/core/actions/runs/1' },
        { id: 2, name: 'CI', head_branch: 'main', status: 'completed', conclusion: 'success', event: 'push', created_at: '2026-10-09T00:00:00Z', html_url: 'https://github.com/QuartzDS/core/actions/runs/2' },
        { id: 3, name: 'Update Snapshots', head_branch: 'main', status: 'completed', conclusion: 'failure', event: 'issue_comment', created_at: '2026-10-08T00:00:00Z', html_url: 'https://github.com/QuartzDS/core/actions/runs/3' },
      ],
    })
  }

  const report = await getGithubWorkflowFailures({
    organization: 'QuartzDS',
    repositories: ['core'],
    token: 'test-secret',
    now: new Date('2026-11-03T10:00:00Z'),
    fetchImpl,
  })

  assert.equal(report.failedRunCount, 1)
  assert.equal(new URL(urls[0]).searchParams.get('branch'), 'main')
  const [{ category, ...job }] = report.failures[0].jobs
  assert.equal(category.id, 'lint')
  assert.ok(category.fix)
  assert.deepEqual([job], [{
    job: 'build',
    steps: ['Run lint'],
    reasons: ['Process completed with exit code 1.'],
    excerpt: ['src/button.ts', '  4:7  error  Unexpected any  no-explicit-any', 'Error: Process completed with exit code 1.'],
    timedOut: false,
  }])
  assert.equal(urls.filter((url) => url.includes('/annotations')).length, 1)
})

test('rejects invalid workflow periods and non-HTTPS API URLs', async () => {
  await assert.rejects(
    getGithubWorkflowRuns({
      organization: 'QuartzDS',
      repositories: ['core'],
      token: 'test-secret',
      months: 5,
    }),
    /Period must be 3, 6, or 12 months/,
  )
  await assert.rejects(
    getGithubWorkflowRuns({
      organization: 'QuartzDS',
      repositories: ['core'],
      token: 'test-secret',
      apiUrl: 'http://api.github.com',
    }),
    /must use HTTPS/,
  )
})

test('aggregates direct and transitive @quartzds dependencies from asynchronous SBOM exports', async () => {
  const requests = []
  const sbom = {
    SPDXID: 'SPDXRef-DOCUMENT',
    packages: [
      {
        SPDXID: 'SPDXRef-App',
        name: 'core-foundations',
        externalRefs: [],
      },
      {
        SPDXID: 'SPDXRef-Core',
        name: '@quartzds/core',
        versionInfo: '1.2.3',
        externalRefs: [{ referenceType: 'purl', referenceLocator: 'pkg:npm/%40quartzds/core@1.2.3' }],
      },
      {
        SPDXID: 'SPDXRef-React',
        name: '@quartzds/core-react',
        versionInfo: '1.2.3',
        externalRefs: [{ referenceType: 'purl', referenceLocator: 'pkg:npm/%40quartzds/core-react@1.2.3' }],
      },
      {
        SPDXID: 'SPDXRef-Other',
        name: '@other/core',
        versionInfo: '9.9.9',
        externalRefs: [{ referenceType: 'purl', referenceLocator: 'pkg:npm/%40other/core@9.9.9' }],
      },
    ],
    relationships: [
      { spdxElementId: 'SPDXRef-DOCUMENT', relationshipType: 'DESCRIBES', relatedSpdxElement: 'SPDXRef-App' },
      { spdxElementId: 'SPDXRef-App', relationshipType: 'DEPENDS_ON', relatedSpdxElement: 'SPDXRef-Core' },
      { spdxElementId: 'SPDXRef-Core', relationshipType: 'DEPENDS_ON', relatedSpdxElement: 'SPDXRef-React' },
    ],
  }

  const inventory = await getGithubAdoptionInventory({
    repositories: ['quartzds/core-foundations', 'quartzds/core-foundations'],
    token: 'test-secret',
    waitImpl: async () => {},
    fetchImpl: async (url, options) => {
      requests.push({ url: String(url), options })
      return {
        ok: true,
        status: requests.length === 1 ? 201 : 200,
        headers: new Headers(),
        json: async () => requests.length === 1
          ? { sbom_url: 'https://api.github.com/repos/quartzds/core-foundations/dependency-graph/sbom/fetch-report/job-1' }
          : sbom,
      }
    },
  })

  assert.equal(requests.length, 2)
  assert.match(requests[0].url, /dependency-graph\/sbom\/generate-report$/)
  assert.equal(requests[0].options.headers.authorization, 'Bearer test-secret')
  assert.deepEqual(inventory.packages, ['@quartzds/core', '@quartzds/core-react'])
  assert.equal(inventory.directCount, 1)
  assert.equal(inventory.transitiveCount, 1)
  assert.equal(inventory.unknownCount, 0)
  assert.deepEqual(inventory.dependencies.map(({ dependencyType }) => dependencyType), ['direct', 'transitive'])
  assert.equal(inventory.repositories[0].repository, 'quartzds/core-foundations')
  assert.equal(JSON.stringify(inventory).includes('test-secret'), false)
})

test('rejects invalid adoption repositories, forbidden SBOM access and reports that never finish', async () => {
  await assert.rejects(
    getGithubAdoptionInventory({ repositories: ['not-a-repository'], token: 'test-secret' }),
    /owner\/repository format/,
  )
  await assert.rejects(
    getGithubAdoptionInventory({
      repositories: ['quartzds/core-foundations'],
      token: 'test-secret',
      fetchImpl: async () => ({ ok: false, status: 403 }),
    }),
    /SBOM request failed.*403/,
  )

  let requestCount = 0
  await assert.rejects(
    getGithubAdoptionInventory({
      repositories: ['quartzds/core-foundations'],
      token: 'test-secret',
      waitImpl: async () => {},
      fetchImpl: async () => {
        requestCount += 1
        return requestCount === 1
          ? {
              ok: true,
              status: 201,
              headers: new Headers(),
              json: async () => ({ sbom_url: 'https://api.github.com/report/1' }),
            }
          : { ok: true, status: 202 }
      },
    }),
    /still in progress/,
  )
})

test('loads project issues and iteration fields across pages', async () => {
  let requestCount = 0
  const fetchImpl = async (_url, options) => {
    requestCount += 1
    const { variables } = JSON.parse(options.body)
    return {
      ok: true,
      json: async () => ({
        data: {
          organization: {
            projectV2: {
              title: 'Quartz delivery',
              fields: {
                nodes: [
                  {},
                  {
                    name: 'Sprint',
                    configuration: {
                      iterations: [{ title: 'Sprint 5', startDate: '2026-10-15', duration: 14 }],
                      completedIterations: [{ title: 'Sprint 4', startDate: '2026-10-01', duration: 14 }],
                    },
                  },
                ],
              },
              items: {
                nodes: [
                  {
                    content: {
                      title: `Issue ${requestCount}`,
                      number: requestCount,
                      state: 'OPEN',
                      repository: { nameWithOwner: 'QuartzDS/core' },
                      url: 'https://github.com/QuartzDS/core/issues/1',
                      createdAt: '2026-10-01T00:00:00Z',
                      closedAt: null,
                      issueType: { name: 'Bug' },
                      labels: { nodes: [{ name: 'a11y' }] },
                    },
                    fieldValues: {
                      nodes: [
                        { name: 'In progress', field: { name: 'Status' } },
                        { name: 'M - Medium', field: { name: 'Task estimate' } },
                        { title: 'Sprint 4', startDate: '2026-10-01', duration: 14, field: { name: 'Sprint' } },
                      ],
                    },
                  },
                  { content: {}, fieldValues: { nodes: [] } },
                ],
                pageInfo: {
                  hasNextPage: requestCount === 1,
                  endCursor: requestCount === 1 ? 'cursor-2' : null,
                },
              },
            },
          },
        },
      }),
    }
  }

  const project = await getGithubProjectItems({
    owner: 'QuartzDS',
    projectNumber: 8,
    token: 'test-secret',
    fetchImpl,
  })

  assert.equal(requestCount, 2)
  assert.equal(project.title, 'Quartz delivery')
  assert.equal(project.items.length, 2)
  assert.equal(project.items[0].status, 'In progress')
  assert.equal(project.items[0].iteration, 'Sprint 4')
  assert.equal(project.items[0].issueType, 'Bug')
  assert.deepEqual(project.items[0].labels, ['a11y'])
  assert.equal(project.items[0].taskEstimate, 'M - Medium')
  assert.deepEqual(project.iterations.map(({ title, completed }) => [title, completed]), [['Sprint 4', true], ['Sprint 5', false]])
})
