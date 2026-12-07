import assert from 'node:assert/strict'
import test from 'node:test'

import { createTableSortModel, getTableSortValue } from './table-sorting.js'

const sorted = (values, sorting = [{ id: '0', desc: false }]) => {
  const data = values.map((value) => ({ value, values: [getTableSortValue(value)] }))
  return createTableSortModel(data, 1, sorting).getRowModel().rows.map((row) => row.original.value)
}

test('sorts formatted counts numerically', () => {
  assert.deepEqual(sorted(['1,200', '30', '900']), ['30', '900', '1,200'])
})

test('sorts signed percentages numerically in both directions', () => {
  assert.deepEqual(sorted(['21%', '-10%', '+3.5%', '0%']), ['-10%', '0%', '+3.5%', '21%'])
  assert.deepEqual(sorted(['21%', '-10%', '+3.5%'], [{ id: '0', desc: true }]), ['21%', '+3.5%', '-10%'])
})

test('sorts names and versions naturally without case sensitivity', () => {
  assert.deepEqual(sorted(['Core 10', 'core 2', 'Angular']), ['Angular', 'core 2', 'Core 10'])
  assert.deepEqual(sorted(['1.0.10', '1.0.2', '1.0.1']), ['1.0.1', '1.0.2', '1.0.10'])
})

test('sorts raw dates chronologically across year boundaries', () => {
  assert.deepEqual(sorted(['2026-01-01', '2025-12-31', '2026-02-01']), ['2025-12-31', '2026-01-01', '2026-02-01'])
})

test('keeps unavailable values last in both directions', () => {
  assert.deepEqual(sorted(['\u2014', '3', 'N/A', '1']), ['1', '3', '\u2014', 'N/A'])
  assert.deepEqual(sorted(['\u2014', '3', 'N/A', '1'], [{ id: '0', desc: true }]), ['3', '1', '\u2014', 'N/A'])
})

test('restores original order when sorting is cleared', () => {
  assert.deepEqual(sorted(['9', '2', '4'], []), ['9', '2', '4'])
})

test('follows the native ascending, descending, unsorted cycle', () => {
  let sorting = []
  const data = [{ values: [2] }, { values: [1] }]
  const model = () => createTableSortModel(data, 1, sorting, (updater) => { sorting = updater(sorting) })
  model().getColumn('0').toggleSorting()
  assert.deepEqual(sorting, [{ id: '0', desc: false }])
  model().getColumn('0').toggleSorting()
  assert.deepEqual(sorting, [{ id: '0', desc: true }])
  model().getColumn('0').toggleSorting()
  assert.deepEqual(sorting, [])
})