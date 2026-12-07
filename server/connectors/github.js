// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import { classifyFailure } from '../failure-categories.js'

const getNextPage = (linkHeader) => {
  const nextLink = linkHeader
    ?.split(',')
    .map((link) => link.trim())
    .find((link) => /;\s*rel="next"/.test(link))
  const match = /<([^>]+)>/.exec(nextLink ?? '')
  return match?.[1] ?? null
}

const getJson = async (url, token, fetchImpl) => {
  const response = await fetchImpl(url, {
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${token}`,
      'x-github-api-version': '2022-11-28',
    },
  })

  if (!response.ok) throw new Error(`GitHub request failed (${response.status}).`)
  return { data: await response.json(), next: getNextPage(response.headers.get('link')) }
}

const getRepositoryReleases = async ({ organization, repository, token, apiUrl, fetchImpl }) => {
  const releases = []
  let url = `${apiUrl}/repos/${encodeURIComponent(organization)}/${encodeURIComponent(repository)}/releases?per_page=100`

  while (url) {
    const page = await getJson(url, token, fetchImpl)
    if (!Array.isArray(page.data)) throw new TypeError('Unexpected GitHub releases response.')

    releases.push(
      ...page.data.map((release) => ({
        repository,
        tagName: release.tag_name,
        name: release.name || release.tag_name,
        publishedAt: release.published_at,
        isPrerelease: Boolean(release.prerelease),
        isDraft: Boolean(release.draft),
        url: release.html_url,
      })),
    )
    url = page.next
  }

  return releases
}

export const getGithubReleases = async ({
  organization,
  repositories,
  token,
  apiUrl = 'https://api.github.com',
  fetchImpl = fetch,
}) => {
  if (!organization || !token || !Array.isArray(repositories) || repositories.length === 0) {
    throw new TypeError('GitHub organization, token, and repositories are required.')
  }

  const parsedApiUrl = new URL(apiUrl)
  if (parsedApiUrl.protocol !== 'https:') {
    throw new TypeError('GitHub API URL must use HTTPS.')
  }

  const normalizedApiUrl = parsedApiUrl.toString().replace(/\/$/, '')
  const uniqueRepositories = [...new Set(repositories.map((name) => name.trim()).filter(Boolean))]
  const releasesByRepository = await Promise.all(
    uniqueRepositories.map((repository) =>
      getRepositoryReleases({
        organization,
        repository,
        token,
        apiUrl: normalizedApiUrl,
        fetchImpl,
      }),
    ),
  )

  return releasesByRepository
    .flat()
    .sort((left, right) => (right.publishedAt ?? '').localeCompare(left.publishedAt ?? ''))
}

const getWorkflowDateRange = (months, now) => {
  if (![3, 6, 12].includes(months)) throw new TypeError('Period must be 3, 6, or 12 months.')

  const endDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  const startDate = new Date(Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth() - months, 1))
  return {
    startDate: startDate.toISOString().slice(0, 10),
    endDate: endDate.toISOString().slice(0, 10),
  }
}

const getRepositoryWorkflowRuns = async ({ organization, repository, token, apiUrl, created, branch, fetchImpl }) => {
  const runs = []
  let url = new URL(
    `${apiUrl}/repos/${encodeURIComponent(organization)}/${encodeURIComponent(repository)}/actions/runs`,
  )
  url.searchParams.set('per_page', '100')
  url.searchParams.set('created', `${created.startDate}..${created.endDate}`)
  if (branch) url.searchParams.set('branch', branch)
  let totalCount = 0

  while (url && runs.length < 1000) {
    const page = await getJson(url.toString(), token, fetchImpl)
    if (!Array.isArray(page.data.workflow_runs)) throw new TypeError('Unexpected GitHub Actions response.')
    totalCount = Number.isFinite(page.data.total_count) ? page.data.total_count : totalCount
    runs.push(
      ...page.data.workflow_runs.map((run) => {
        const workflow = run.name || run.path?.split('/').at(-1) || 'Workflow'
        return {
          id: run.id ?? null,
          repository,
          workflow,
          branch: run.head_branch ?? null,
          status: run.status ?? 'unknown',
          conclusion: run.conclusion ?? null,
          event: run.event ?? null,
          createdAt: run.created_at ?? null,
          updatedAt: run.updated_at ?? null,
          isChromatic: /chromatic/i.test(`${workflow} ${run.path ?? ''}`),
          url: run.html_url,
        }
      }),
    )
    url = runs.length >= 1000 ? null : page.next
  }

  return { runs, totalCount }
}

export const getGithubWorkflowRuns = async ({
  organization,
  repositories,
  token,
  months = 6,
  branch = null,
  apiUrl = 'https://api.github.com',
  fetchImpl = fetch,
  now = new Date(),
}) => {
  if (!organization || !token || !Array.isArray(repositories) || repositories.length === 0) {
    throw new TypeError('GitHub organization, token, and repositories are required.')
  }

  const parsedApiUrl = new URL(apiUrl)
  if (parsedApiUrl.protocol !== 'https:') {
    throw new TypeError('GitHub API URL must use HTTPS.')
  }

  const normalizedApiUrl = parsedApiUrl.toString().replace(/\/$/, '')
  const uniqueRepositories = [...new Set(repositories.map((name) => name.trim()).filter(Boolean))]
  if (uniqueRepositories.length === 0) throw new TypeError('At least one GitHub repository is required.')

  const created = getWorkflowDateRange(months, now)
  const repositoryResults = await Promise.all(
    uniqueRepositories.map((repository) =>
      getRepositoryWorkflowRuns({
        organization,
        repository,
        token,
        apiUrl: normalizedApiUrl,
        created,
        branch,
        fetchImpl,
      }),
    ),
  )
  const runs = repositoryResults.flatMap(({ runs: repositoryRuns }) => repositoryRuns)
    .sort((left, right) => (right.createdAt ?? '').localeCompare(left.createdAt ?? ''))
  const totalCount = repositoryResults.reduce((total, result) => total + result.totalCount, 0)
  const chromaticRuns = runs.filter(({ isChromatic }) => isChromatic)

  return {
    ...created,
    totalCount,
    loadedCount: runs.length,
    truncated: totalCount > runs.length,
    summary: {
      success: runs.filter(({ conclusion }) => conclusion === 'success').length,
      failure: runs.filter(({ conclusion }) => ['failure', 'timed_out', 'action_required'].includes(conclusion)).length,
      inProgress: runs.filter(({ status }) => status !== 'completed').length,
      chromaticRuns: chromaticRuns.length,
      chromaticFailures: chromaticRuns.filter(({ conclusion }) => ['failure', 'timed_out', 'action_required'].includes(conclusion)).length,
    },
    runs,
  }
}

const FAILED_RUN_CONCLUSIONS = new Set(['failure', 'timed_out', 'startup_failure'])
// Each failed run costs one jobs request plus one annotations request per failed job, so cap the work.
const MAX_FAILURE_RUNS = 60

// Logs are far heavier than the other calls, so only the most recent failures get their log read.
const MAX_LOG_RUNS = 20
const MAX_LOG_BYTES = 5 * 1024 * 1024

// Keeps the first error lines of a job log with the few lines before them, which usually say what broke.
const cleanLogLines = (log) => log.split(/\r?\n/).map((line) => line
  // eslint-disable-next-line no-control-regex
  .replace(/\u001b\[[0-9;]*m/g, '')
  .replace(/^\d{4}-\d{2}-\d{2}T[\d:.]+Z\s?/, '')
  .trimEnd())

export const extractLogExcerpt = (log) => {
  const lines = cleanLogLines(log)
  const first = lines.findIndex((line) => line.startsWith('##[error]'))
  if (first === -1) return []
  const context = lines.slice(Math.max(0, first - 4), first).filter((line) => line && !line.startsWith('##['))
  const errors = lines.filter((line) => line.startsWith('##[error]')).slice(0, 3).map((line) => line.replace('##[error]', 'Error: '))
  return [...context, ...errors].slice(0, 8).map((line) => line.slice(0, 200))
}

// The text the category rules read: the output leading up to the first error, not the whole log, so
// unrelated lines of earlier steps cannot trigger a rule. Without an error marker, the end of the log.
export const extractLogEvidence = (log) => {
  const lines = cleanLogLines(log)
  const first = lines.findIndex((line) => line.startsWith('##[error]'))
  const window = first === -1 ? lines.slice(-100) : lines.slice(Math.max(0, first - 80), first + 6)
  return window.join('\n').slice(0, 20000)
}

const getJobLogExcerpt = async ({ base, jobId, token, fetchImpl }) => {
  const none = { excerpt: [], evidence: '' }
  try {
    // GitHub answers with a redirect to a plain-text download; fetch follows it without the token.
    const response = await fetchImpl(`${base}/actions/jobs/${encodeURIComponent(jobId)}/logs`, {
      headers: { accept: 'application/vnd.github+json', authorization: `Bearer ${token}`, 'x-github-api-version': '2022-11-28' },
    })
    if (!response.ok) return none
    if (Number(response.headers.get('content-length') ?? 0) > MAX_LOG_BYTES) return none
    const log = await response.text()
    return { excerpt: extractLogExcerpt(log), evidence: extractLogEvidence(log) }
  } catch {
    return none
  }
}

const getFailedJobs = async ({ organization, repository, runId, token, apiUrl, fetchImpl, readLogs }) => {
  const base = `${apiUrl}/repos/${encodeURIComponent(organization)}/${encodeURIComponent(repository)}`
  const jobsUrl = `${base}/actions/runs/${encodeURIComponent(runId)}/jobs?filter=latest&per_page=100`
  const { data } = await getJson(jobsUrl, token, fetchImpl)
  if (!Array.isArray(data.jobs)) throw new TypeError('Unexpected GitHub Actions jobs response.')

  const failedJobs = data.jobs.filter(({ conclusion }) => FAILED_RUN_CONCLUSIONS.has(conclusion))
  return Promise.all(failedJobs.map(async (job) => {
    const steps = (job.steps ?? []).filter(({ conclusion }) => conclusion === 'failure').map(({ name }) => name)
    let reasons = []
    try {
      // A job id is also its check run id; annotations carry the error messages GitHub shows on the job page.
      const annotations = await getJson(`${base}/check-runs/${encodeURIComponent(job.id)}/annotations?per_page=50`, token, fetchImpl)
      if (Array.isArray(annotations.data)) {
        reasons = [...new Set(annotations.data
          .filter(({ annotation_level: level }) => level === 'failure')
          .map(({ message }) => String(message ?? '').split('\n')[0].slice(0, 200))
          .filter(Boolean))].slice(0, 3)
      }
    } catch {
      // Annotations are a nice-to-have: keep the job and steps even when they cannot be read.
    }
    const { excerpt, evidence } = readLogs ? await getJobLogExcerpt({ base, jobId: job.id, token, fetchImpl }) : { excerpt: [], evidence: '' }
    const timedOut = job.conclusion === 'timed_out'
    return {
      job: job.name ?? 'Job',
      steps,
      reasons,
      excerpt,
      timedOut,
      category: classifyFailure({ steps, reasons, evidence, timedOut, conclusion: job.conclusion }),
    }
  }))
}

export const getGithubWorkflowFailures = async ({
  organization,
  repositories,
  token,
  months = 3,
  branch = 'main',
  apiUrl = 'https://api.github.com',
  fetchImpl = fetch,
  now = new Date(),
}) => {
  const { runs, totalCount, ...range } = await getGithubWorkflowRuns({ organization, repositories, token, months, branch, apiUrl, fetchImpl, now })
  const failedRuns = runs
    .filter(({ event, status, conclusion, id }) => event === 'push' && status === 'completed' && FAILED_RUN_CONCLUSIONS.has(conclusion) && id)
  const analysed = failedRuns.slice(0, MAX_FAILURE_RUNS)
  const normalizedApiUrl = new URL(apiUrl).toString().replace(/\/$/, '')

  const failures = await Promise.all(analysed.map(async (run, index) => {
    try {
      const jobs = await getFailedJobs({ organization, repository: run.repository, runId: run.id, token, apiUrl: normalizedApiUrl, fetchImpl, readLogs: index < MAX_LOG_RUNS })
      return { repository: run.repository, workflow: run.workflow, createdAt: run.createdAt, conclusion: run.conclusion, url: run.url, jobs }
    } catch {
      return { repository: run.repository, workflow: run.workflow, createdAt: run.createdAt, conclusion: run.conclusion, url: run.url, jobs: [] }
    }
  }))

  return { ...range, branch, failedRunCount: failedRuns.length, analysedCount: analysed.length, failures }
}

const getRepositoryIdentifier = (repository) => {
  const [owner, name, ...extra] = repository.split('/')
  if (!owner || !name || extra.length || name.endsWith('.git')) {
    throw new TypeError('Adoption repositories must use owner/repository format.')
  }
  return { owner, name }
}

const getFigmaPackageName = (packageInfo) => {
  const packageUrl = packageInfo.externalRefs?.find(
    ({ referenceType }) => referenceType?.toLowerCase() === 'purl',
  )?.referenceLocator
  if (!packageUrl) return null

  let decodedPackageUrl
  try {
    decodedPackageUrl = decodeURIComponent(packageUrl)
  } catch {
    return null
  }

  const match = /^pkg:npm\/@quartzds\/([^/@?#]+)(?:@([^?#]+))?/.exec(decodedPackageUrl)
  if (!match) return null
  return {
    name: `@quartzds/${match[1]}`,
    version: packageInfo.versionInfo || match[2] || 'unknown',
  }
}

const getSbomDependencies = (sbom) => {
  const packages = Array.isArray(sbom.packages) ? sbom.packages : []
  const relationships = Array.isArray(sbom.relationships) ? sbom.relationships : []
  const documentId = sbom.SPDXID ?? 'SPDXRef-DOCUMENT'
  const rootIds = relationships
    .filter(({ relationshipType, spdxElementId }) =>
      relationshipType === 'DESCRIBES' && (spdxElementId === documentId || spdxElementId === 'SPDXRef-DOCUMENT'),
    )
    .map(({ relatedSpdxElement }) => relatedSpdxElement)
  const directIds = new Set(
    relationships
      .filter(({ relationshipType, spdxElementId }) =>
        relationshipType === 'DEPENDS_ON' && rootIds.includes(spdxElementId),
      )
      .map(({ relatedSpdxElement }) => relatedSpdxElement),
  )

  return packages.flatMap((packageInfo) => {
    const dependency = getFigmaPackageName(packageInfo)
    if (!dependency) return []
    return [{
      ...dependency,
      dependencyType: directIds.size === 0
        ? 'unknown'
        : directIds.has(packageInfo.SPDXID)
          ? 'direct'
          : 'transitive',
    }]
  })
}

const createAuthorizationHeaders = (token) => ({
  accept: 'application/vnd.github+json',
  authorization: `Bearer ${token}`,
  'x-github-api-version': '2022-11-28',
})

const getRepositorySbom = async ({ repository, token, apiUrl, fetchImpl, waitImpl }) => {
  const { owner, name } = getRepositoryIdentifier(repository)
  const repositoryPath = `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(name)}/dependency-graph/sbom`
  const requestUrl = `${apiUrl}${repositoryPath}/generate-report`
  const generated = await fetchImpl(requestUrl, { headers: createAuthorizationHeaders(token) })
  if (!generated.ok) throw new Error(`GitHub SBOM request failed for ${repository} (${generated.status}).`)

  const generation = await generated.json()
  if (typeof generation.sbom_url !== 'string') {
    throw new TypeError(`GitHub did not return an SBOM URL for ${repository}.`)
  }

  const sbomUrl = new URL(generation.sbom_url)
  if (sbomUrl.protocol !== 'https:' || sbomUrl.origin !== new URL(apiUrl).origin) {
    throw new TypeError('GitHub returned an SBOM URL outside the configured API origin.')
  }

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const response = await fetchImpl(sbomUrl, { headers: createAuthorizationHeaders(token) })
    if (response.status === 202) {
      if (attempt < 9) await waitImpl(1000)
      continue
    }
    if (!response.ok) throw new Error(`GitHub SBOM download failed for ${repository} (${response.status}).`)

    const payload = await response.json()
    const sbom = payload.sbom ?? payload
    if (!Array.isArray(sbom.packages)) throw new TypeError(`Unexpected GitHub SBOM response for ${repository}.`)
    return { repository, dependencies: getSbomDependencies(sbom) }
  }

  throw new Error(`GitHub SBOM generation is still in progress for ${repository}.`)
}

export const getGithubAdoptionInventory = async ({
  repositories,
  token,
  apiUrl = 'https://api.github.com',
  fetchImpl = fetch,
  waitImpl = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds)),
}) => {
  if (!token || !Array.isArray(repositories) || repositories.length === 0) {
    throw new TypeError('GitHub token and adoption repositories are required.')
  }

  const parsedApiUrl = new URL(apiUrl)
  if (parsedApiUrl.protocol !== 'https:') throw new TypeError('GitHub API URL must use HTTPS.')

  const normalizedApiUrl = parsedApiUrl.toString().replace(/\/$/, '')
  const uniqueRepositories = [...new Set(repositories.map((name) => name.trim()).filter(Boolean))]
  if (uniqueRepositories.length === 0) throw new TypeError('At least one adoption repository is required.')
  uniqueRepositories.forEach(getRepositoryIdentifier)

  const repoResults = await Promise.all(
    uniqueRepositories.map((repository) =>
      getRepositorySbom({ repository, token, apiUrl: normalizedApiUrl, fetchImpl, waitImpl }),
    ),
  )
  const dependencies = repoResults.flatMap(({ repository, dependencies: repoDependencies }) =>
    repoDependencies.map((dependency) => ({ repository, ...dependency })),
  )
  const uniquePackages = [...new Set(dependencies.map(({ name }) => name))].sort()

  return {
    checkedAt: new Date().toISOString(),
    repositories: repoResults.map(({ repository, dependencies: repoDependencies }) => ({
      repository,
      packageCount: new Set(repoDependencies.map(({ name }) => name)).size,
      directCount: repoDependencies.filter(({ dependencyType }) => dependencyType === 'direct').length,
      transitiveCount: repoDependencies.filter(({ dependencyType }) => dependencyType === 'transitive').length,
      unknownCount: repoDependencies.filter(({ dependencyType }) => dependencyType === 'unknown').length,
    })),
    packages: uniquePackages,
    dependencyCount: dependencies.length,
    directCount: dependencies.filter(({ dependencyType }) => dependencyType === 'direct').length,
    transitiveCount: dependencies.filter(({ dependencyType }) => dependencyType === 'transitive').length,
    unknownCount: dependencies.filter(({ dependencyType }) => dependencyType === 'unknown').length,
    dependencies: dependencies.sort((left, right) =>
      left.repository.localeCompare(right.repository) || left.name.localeCompare(right.name) || left.version.localeCompare(right.version),
    ),
  }
}

const projectItemsQuery = `
  query($owner: String!, $number: Int!, $after: String) {
    organization(login: $owner) {
      projectV2(number: $number) {
        title
        fields(first: 50) {
          nodes {
            ... on ProjectV2IterationField {
              name
              configuration {
                iterations { title startDate duration }
                completedIterations { title startDate duration }
              }
            }
          }
        }
        items(first: 100, after: $after) {
          nodes {
            content {
              ... on Issue {
                title
                url
                number
                state
                createdAt
                closedAt
                repository { nameWithOwner }
                issueType { name }
                labels(first: 20) { nodes { name } }
              }
              ... on PullRequest {
                title
                url
                number
                state
                createdAt
                closedAt
                repository { nameWithOwner }
                labels(first: 20) { nodes { name } }
              }
            }
            fieldValues(first: 30) {
              nodes {
                ... on ProjectV2ItemFieldSingleSelectValue {
                  name
                  field { ... on ProjectV2SingleSelectField { name } }
                }
                ... on ProjectV2ItemFieldIterationValue {
                  title
                  startDate
                  duration
                  field { ... on ProjectV2IterationField { name } }
                }
              }
            }
          }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }
`

export const getGithubProjectItems = async ({
  owner,
  projectNumber,
  token,
  apiUrl = 'https://api.github.com',
  fetchImpl = fetch,
}) => {
  if (!owner || !Number.isInteger(projectNumber) || projectNumber < 1 || !token) {
    throw new TypeError('GitHub Project owner, number, and token are required.')
  }

  const parsedApiUrl = new URL(apiUrl)
  if (parsedApiUrl.protocol !== 'https:') {
    throw new TypeError('GitHub API URL must use HTTPS.')
  }

  const endpoint = `${parsedApiUrl.toString().replace(/\/$/, '')}/graphql`
  const items = []
  let cursor = null
  let projectTitle = ''
  let iterations = []

  do {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
        'x-github-api-version': '2022-11-28',
      },
      body: JSON.stringify({ query: projectItemsQuery, variables: { owner, number: projectNumber, after: cursor } }),
    })
    if (!response.ok) throw new Error(`GitHub Project request failed (${response.status}).`)

    const payload = await response.json()
    if (payload.errors?.length) throw new Error('GitHub Project query failed.')
    const project = payload.data?.organization?.projectV2
    if (!project) throw new Error('GitHub Project was not found.')

    projectTitle = project.title
    const iterationField = (project.fields?.nodes ?? []).find((field) => field?.configuration)
    if (iterationField && iterations.length === 0) {
      const { iterations: upcoming = [], completedIterations = [] } = iterationField.configuration
      iterations = [
        ...completedIterations.map((iteration) => ({ ...iteration, completed: true })),
        ...upcoming.map((iteration) => ({ ...iteration, completed: false })),
      ].sort((left, right) => left.startDate.localeCompare(right.startDate))
    }
    const connection = project.items
    for (const item of connection.nodes ?? []) {
      if (!item.content?.url) continue
      const fieldValues = item.fieldValues?.nodes ?? []
      const selectValue = (name) => fieldValues.find((value) => value.field?.name === name)?.name ?? null
      const iteration = fieldValues.find((value) => value.startDate !== undefined && value.title !== undefined)
      items.push({
        title: item.content.title,
        number: item.content.number,
        state: item.content.state,
        repository: item.content.repository?.nameWithOwner ?? null,
        url: item.content.url,
        createdAt: item.content.createdAt,
        closedAt: item.content.closedAt,
        issueType: item.content.issueType?.name ?? null,
        labels: (item.content.labels?.nodes ?? []).map(({ name }) => name),
        status: selectValue('Status'),
        taskEstimate: selectValue('Task estimate'),
        epicEstimate: selectValue('Epic estimate'),
        iteration: iteration?.title ?? null,
        iterationStartDate: iteration?.startDate ?? null,
      })
    }

    cursor = connection.pageInfo?.hasNextPage ? connection.pageInfo.endCursor : null
  } while (cursor)

  return { title: projectTitle, iterations, items }
}