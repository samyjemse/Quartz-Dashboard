import { createTable, getCoreRowModel, getSortedRowModel } from '@tanstack/table-core'

const collator = new Intl.Collator('en-GB', { numeric: true, sensitivity: 'base' })

export const getTableSortValue = (text) => {
  const value = String(text ?? '').trim()
  if (['', '-', '\u2014', 'n/a'].includes(value.toLowerCase())) return undefined
  const numeric = value.replaceAll(',', '').replace(/%$/, '').replaceAll('\u2212', '-')
  if (/^[+-]?\d+(?:\.\d+)?$/.test(numeric)) return Number(numeric)
  if (/^\d{4}-\d{2}(?:-\d{2})?(?:T.*)?$/.test(value)) {
    const date = new Date(value)
    if (!Number.isNaN(date.getTime())) return date
  }
  return value
}

const compareValues = (leftRow, rightRow, columnId) => {
  const left = leftRow.getValue(columnId)
  const right = rightRow.getValue(columnId)
  if (typeof left === 'number' && typeof right === 'number') return left - right
  if (left instanceof Date && right instanceof Date) return left.getTime() - right.getTime()
  return collator.compare(String(left), String(right))
}

export const createTableSortModel = (data, columnCount, sorting, onSortingChange = () => {}) => createTable({
  data,
  columns: Array.from({ length: columnCount }, (_, index) => ({
    id: String(index),
    accessorFn: (row) => row.values[index],
    sortingFn: compareValues,
    sortUndefined: 'last',
    sortDescFirst: false,
  })),
  state: { sorting },
  onSortingChange,
  enableMultiSort: false,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
})

export const initTableSorting = (root) => {
  const states = new WeakMap()
  const refresh = (table) => {
    const rows = [...table.children].filter((node) => node.tagName === 'QDS-TABLE-ROW')
    const headers = [...(rows[0]?.children ?? [])]
    const simpleTable = headers.length > 0
      && headers.every((cell) => cell.tagName === 'QDS-TABLE-HEAD-CELL' && cell.getAttribute('scope') === 'col')
      && rows.every((row) => [...row.children].every((cell) => Number(cell.getAttribute('colspan') ?? 1) === 1
        && Number(cell.getAttribute('rowspan') ?? 1) === 1))
    if (!simpleTable) return

    let state = states.get(table)
    if (!state) {
      state = { sorting: [], originalRows: [], signature: '' }
      states.set(table, state)
      table.addEventListener('qdsSort', (event) => {
        const index = state.headers.indexOf(event.target)
        if (index >= 0) state.model.getColumn(String(index)).getToggleSortingHandler()(event)
      })
    }

    const signature = headers.map((header) => header.textContent.trim()).join('\u0000')
    if (signature !== state.signature) {
      state.sorting = []
      state.originalRows = []
      state.signature = signature
    }
    state.headers = headers
    const currentRows = rows.slice(1)
    const currentSet = new Set(currentRows)
    const originalSet = new Set(state.originalRows)
    state.originalRows = [
      ...state.originalRows.filter((row) => currentSet.has(row)),
      ...currentRows.filter((row) => !originalSet.has(row)),
    ]
    const data = state.originalRows.map((node) => ({
      node,
      values: [...node.children].map((cell) => getTableSortValue(cell.getAttribute('data-sort-value') ?? cell.textContent)),
    }))
    state.model = createTableSortModel(data, headers.length, state.sorting, (updater) => {
      state.sorting = typeof updater === 'function' ? updater(state.sorting) : updater
      refresh(table)
    })
    headers.forEach((header, index) => {
      const sortable = !/^(?:links?|actions?)$/i.test(header.textContent.trim()) && data.length > 1
      const column = state.model.getColumn(String(index))
      column.columnDef.enableSorting = sortable
      header.sortable = sortable
      const direction = column.getIsSorted()
      header.sortDirection = direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none'
    })
    const orderedRows = state.model.getRowModel().rows.map((row) => row.original.node)
    if (orderedRows.some((row, index) => row !== currentRows[index])) table.append(...orderedRows)
  }

  const refreshAll = () => root.querySelectorAll('qds-table').forEach(refresh)
  const observer = new MutationObserver(refreshAll)
  observer.observe(root, { childList: true, subtree: true })
  refreshAll()
  return () => observer.disconnect()
}