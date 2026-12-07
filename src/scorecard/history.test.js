import assert from 'node:assert/strict'
import test from 'node:test'

import { fingerprintData, fingerprintFile, pickLatestScorecard } from './history.js'

test('keeps the published survey until a newer one is imported or published', () => {
  const published = { publishedAt: '2026-12-01T00:00:00Z' }
  const olderImport = { importedAt: '2026-11-01T00:00:00Z' }
  const newerImport = { importedAt: '2026-12-05T00:00:00Z' }
  const legacyImport = { waves: [] }

  assert.equal(pickLatestScorecard(null, published), published)
  assert.equal(pickLatestScorecard(olderImport, published), published)
  assert.equal(pickLatestScorecard(legacyImport, published), published)
  assert.equal(pickLatestScorecard(newerImport, published), newerImport)
  assert.equal(pickLatestScorecard(newerImport, null), newerImport)
})

test('identical data has the same fingerprint despite reordered rows and columns', async () => {
  const first = await fingerprintData(['Wave', 'ID', 'Score'], [['Apr', 'a', 4], ['Sep', 'b', 8]])
  const second = await fingerprintData(['Score', 'ID', 'Wave'], [[8, 'b', 'Sep'], [4, 'a', 'Apr']])
  assert.equal(first, second)
})

test('cell formatting whitespace and empty spreadsheet rows do not create a new dataset', async () => {
  const first = await fingerprintData(['Wave', 'Score'], [['Apr', 4]])
  const second = await fingerprintData([' Wave ', 'Score', ''], [[' Apr ', ' 4 ', null], ['', null, '']])
  assert.equal(first, second)
})

test('changed data creates a distinct fingerprint even when the aggregate is unchanged', async () => {
  const first = await fingerprintData(['Score'], [[4], [8]])
  const second = await fingerprintData(['Score'], [[5], [7]])
  assert.notEqual(first, second)
})

test('duplicate rows remain part of the data rather than being silently removed', async () => {
  assert.notEqual(await fingerprintData(['Score'], [[4]]), await fingerprintData(['Score'], [[4], [4]]))
})

test('file fingerprints distinguish originals independently of dataset identity', async () => {
  const first = new TextEncoder().encode('original file')
  assert.equal(await fingerprintFile(first), await fingerprintFile(first.slice()))
  assert.notEqual(await fingerprintFile(first), await fingerprintFile(new TextEncoder().encode('changed file')))
})
