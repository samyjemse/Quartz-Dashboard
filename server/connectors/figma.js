// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const FIGMA_API_URL = 'https://api.figma.com/v1'
const MAX_COMPONENTS = 10000

const normalizeComponent = (component) => {
  if (!component?.key || !component?.name || !component?.file_key || !component?.node_id) return null
  const fileKey = String(component.file_key)
  const nodeId = String(component.node_id)
  return {
    key: String(component.key),
    name: String(component.name),
    fileKey,
    nodeId,
    updatedAt: component.updated_at ?? null,
    page: component.containing_page?.name ?? null,
    url: `https://www.figma.com/design/${encodeURIComponent(fileKey)}?node-id=${encodeURIComponent(nodeId.replace(':', '-'))}`,
  }
}

// A missing library name falls back to the file key; it should not fail the whole inventory.
const getFileNames = async (fileKeys, token, fetchImpl) => {
  const entries = await Promise.all(fileKeys.map(async (fileKey) => {
    try {
      const response = await fetchImpl(`${FIGMA_API_URL}/files/${encodeURIComponent(fileKey)}/meta`, {
        headers: { accept: 'application/json', 'X-Figma-Token': token },
      })
      if (!response.ok) return [fileKey, null]
      const payload = await response.json()
      return [fileKey, typeof payload.file?.name === 'string' ? payload.file.name : null]
    } catch {
      return [fileKey, null]
    }
  }))
  return new Map(entries)
}

export const getFigmaTeamComponents = async ({ teamId, token, fetchImpl = fetch }) => {
  if (!teamId || !token) throw new TypeError('Figma team ID and access token are required.')

  const components = []
  let after = null
  let total = 0

  do {
    const url = new URL(`${FIGMA_API_URL}/teams/${encodeURIComponent(teamId)}/components`)
    url.searchParams.set('page_size', String(Math.min(100, MAX_COMPONENTS - components.length)))
    if (after) url.searchParams.set('after', after)

    const response = await fetchImpl(url, {
      headers: {
        accept: 'application/json',
        'X-Figma-Token': token,
      },
    })
    if (!response.ok) throw new Error(`Figma request failed (${response.status}).`)

    const payload = await response.json()
    const pageComponents = payload.meta?.components ?? payload.components
    if (!Array.isArray(pageComponents)) throw new TypeError('Unexpected Figma components response.')

    total = Number.isFinite(payload.meta?.total) ? payload.meta.total : total + pageComponents.length
    components.push(...pageComponents.map(normalizeComponent).filter(Boolean))
    after = payload.meta?.cursor?.after ?? payload.cursor?.after ?? null
  } while (after && components.length < MAX_COMPONENTS)

  const fileNames = await getFileNames([...new Set(components.map(({ fileKey }) => fileKey))], token, fetchImpl)
  const uniqueComponents = [...new Map(components.map((component) => [component.key, {
    ...component,
    fileName: fileNames.get(component.fileKey) ?? null,
  }])).values()]
    .sort((left, right) => (right.updatedAt ?? '').localeCompare(left.updatedAt ?? '') || left.name.localeCompare(right.name))

  return {
    teamId: String(teamId),
    total: total || uniqueComponents.length,
    loadedCount: uniqueComponents.length,
    truncated: Boolean(after) || total > uniqueComponents.length,
    components: uniqueComponents,
  }
}
