// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'

import { getFigmaTeamComponents } from './figma.js'

test('loads and deduplicates team components across pages without exposing the token', async () => {
  const requests = []
  const result = await getFigmaTeamComponents({
    teamId: '123456789',
    token: 'figma-secret',
    fetchImpl: async (url, options) => {
      const parsedUrl = new URL(url)
      if (parsedUrl.pathname === '/v1/files/file-1/meta') {
        return { ok: true, json: async () => ({ file: { name: 'Quartz | Core' } }) }
      }
      requests.push({ url: parsedUrl, options })
      return {
        ok: true,
        json: async () => requests.length === 1
          ? {
              meta: {
                total: 2,
                cursor: { after: 'next-page' },
                components: [
                  {
                    key: 'component-key-1',
                    name: 'Button',
                    file_key: 'file-1',
                    node_id: '1:2',
                    updated_at: '2026-10-10T00:00:00Z',
                    containing_page: { name: 'Components' },
                  },
                ],
              },
            }
          : {
              meta: {
                total: 2,
                cursor: {},
                components: [
                  {
                    key: 'component-key-1',
                    name: 'Button',
                    file_key: 'file-1',
                    node_id: '1:2',
                    updated_at: '2026-10-10T00:00:00Z',
                  },
                  {
                    key: 'component-key-2',
                    name: 'Input',
                    file_key: 'file-1',
                    node_id: '3:4',
                    updated_at: '2026-10-09T00:00:00Z',
                  },
                ],
              },
            },
      }
    },
  })

  assert.equal(requests.length, 2)
  assert.equal(requests[0].url.pathname, '/v1/teams/123456789/components')
  assert.equal(requests[1].url.searchParams.get('after'), 'next-page')
  assert.equal(requests[0].options.headers['X-Figma-Token'], 'figma-secret')
  assert.equal(result.total, 2)
  assert.equal(result.loadedCount, 2)
  assert.equal(result.components[0].url, 'https://www.figma.com/design/file-1?node-id=1-2')
  assert.equal(result.components[0].fileName, 'Quartz | Core')
  assert.equal(JSON.stringify(result).includes('figma-secret'), false)
})

test('rejects missing credentials, unexpected responses and failed requests', async () => {
  await assert.rejects(getFigmaTeamComponents({ teamId: '123456789' }), TypeError)
  await assert.rejects(
    getFigmaTeamComponents({
      teamId: '123456789',
      token: 'figma-secret',
      fetchImpl: async () => ({ ok: false, status: 403 }),
    }),
    /Figma request failed \(403\)/,
  )
  await assert.rejects(
    getFigmaTeamComponents({
      teamId: '123456789',
      token: 'figma-secret',
      fetchImpl: async () => ({ ok: true, json: async () => ({}) }),
    }),
    /Unexpected Figma components response/,
  )
})
