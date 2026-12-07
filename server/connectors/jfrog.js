// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const getApiUrl = (baseUrl) => {
  const parsedUrl = new URL(baseUrl)
  if (parsedUrl.protocol !== 'https:') throw new TypeError('JFrog base URL must use HTTPS.')

  const basePath = parsedUrl.pathname.replace(/\/$/, '')
  const artifactoryPath = basePath.endsWith('/artifactory') ? basePath : `${basePath}/artifactory`
  return `${parsedUrl.origin}${artifactoryPath}/api/search/aql`
}

const parsePackageArtifact = (artifact) => {
  // Paths seen in Artifactory: @quartzds/<pkg>, @quartzds/<pkg>/- and @quartzds/<pkg>/-/@quartzds.
  const packagePath = /^@quartzds\/([^/]+)(?:\/-(?:\/@quartzds)?)?$/.exec(artifact.path ?? '')
  if (!packagePath || typeof artifact.name !== 'string' || !artifact.name.endsWith('.tgz')) return null

  const packageSlug = packagePath[1]
  const packageName = `@quartzds/${packageSlug}`
  const filenamePrefix = `${packageSlug}-`
  if (!artifact.name.startsWith(filenamePrefix)) return null

  const version = artifact.name.slice(filenamePrefix.length, -'.tgz'.length)
  if (!version) return null

  const downloads = Number(artifact.stats?.[0]?.downloads ?? artifact.stats?.downloads ?? 0)
  if (!Number.isFinite(downloads) || downloads < 0) {
    throw new TypeError('JFrog returned an invalid package download count.')
  }

  return {
    packageName,
    version,
    downloads,
    repository: artifact.repo,
    createdAt: typeof artifact.created === 'string' ? artifact.created : null,
  }
}

export const getJfrogPackageDownloads = async ({
  baseUrl,
  repositories,
  token,
  fetchImpl = fetch,
}) => {
  if (!baseUrl || !token || !Array.isArray(repositories) || repositories.length === 0) {
    throw new TypeError('JFrog base URL, access token, and repositories are required.')
  }

  const endpoint = getApiUrl(baseUrl)
  const uniqueRepositories = [...new Set(repositories.map((name) => name.trim()).filter(Boolean))]
  if (uniqueRepositories.length === 0) throw new TypeError('At least one JFrog repository is required.')

  // AQL has no $in operator.
  const repositoryFilter = JSON.stringify(uniqueRepositories.map((repo) => ({ repo })))
  const query = `items.find({"$or":${repositoryFilter},"path":{"$match":"@quartzds/*"},"name":{"$match":"*.tgz"}}).include("repo","path","name","created","stat.downloads")`
  const response = await fetchImpl(endpoint, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      authorization: `Bearer ${token}`,
      'content-type': 'text/plain',
    },
    body: query,
  })

  if (!response.ok) throw new Error(`JFrog request failed (${response.status}).`)

  const payload = await response.json()
  if (!Array.isArray(payload.results)) throw new TypeError('Unexpected JFrog search response.')

  const packages = new Map()
  for (const artifact of payload.results) {
    const parsedArtifact = parsePackageArtifact(artifact)
    if (!parsedArtifact) continue

    const key = `${parsedArtifact.packageName}\u0000${parsedArtifact.version}`
    const packageVersion = packages.get(key) ?? {
      packageName: parsedArtifact.packageName,
      version: parsedArtifact.version,
      downloads: 0,
      publishedAt: null,
      repositories: new Set(),
    }
    packageVersion.downloads += parsedArtifact.downloads
    // The same version can be cached in several repositories; keep its first appearance.
    if (parsedArtifact.createdAt && (!packageVersion.publishedAt || parsedArtifact.createdAt < packageVersion.publishedAt)) {
      packageVersion.publishedAt = parsedArtifact.createdAt
    }
    if (parsedArtifact.repository) packageVersion.repositories.add(parsedArtifact.repository)
    packages.set(key, packageVersion)
  }

  const items = [...packages.values()]
    .map(({ repositories: packageRepositories, ...item }) => ({
      ...item,
      repositories: [...packageRepositories].sort(),
    }))
    .sort((left, right) => right.downloads - left.downloads || left.packageName.localeCompare(right.packageName))

  return {
    checkedAt: new Date().toISOString(),
    totalDownloads: items.reduce((total, item) => total + item.downloads, 0),
    items,
  }
}
