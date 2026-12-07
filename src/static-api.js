// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

// API requests captured by scripts/snapshot-api.js for the static GitHub Pages build.
export const SCORECARD_REQUEST = '/api/scorecard'

export const SNAPSHOT_REQUESTS = [
  '/api/sources',
  '/api/github/releases',
  '/api/github/project',
  '/api/github/adoption',
  '/api/github/failures?months=3',
  ...[3, 6, 12].map((months) => `/api/github/actions?months=${months}`),
  '/api/github/actions?months=12&branch=main',
  '/api/jfrog/downloads',
  '/api/jira/service-management',
  '/api/figma/components',
  '/api/figma/library-usage',
  ...['content', 'trend', 'visitors'].flatMap((report) =>
    [3, 6, 12].map((months) => `/api/ga4/${report}?months=${months}`),
  ),
]

export const snapshotFilePath = (apiRequest) => {
  const url = new URL(apiRequest, 'http://snapshot.local')
  const query = url.search.slice(1).replace(/[^\w-]/g, '_')
  return `${url.pathname.slice(1)}${query ? `__${query}` : ''}.json`
}

export const installStaticApi = (baseUrl) => {
  const nativeFetch = window.fetch.bind(window)
  window.fetch = async (input, init) => {
    const request = typeof input === 'string' ? input : input?.url
    if (typeof request !== 'string' || !request.startsWith('/api/')) return nativeFetch(input, init)

    const response = await nativeFetch(`${baseUrl}${snapshotFilePath(request)}`, init)
    if (response.ok) return response
    return new Response(JSON.stringify({ error: 'This data is not available in the published snapshot.' }), {
      status: 503,
      headers: { 'content-type': 'application/json' },
    })
  }
}
