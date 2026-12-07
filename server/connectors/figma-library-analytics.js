// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const FIGMA_API_URL = 'https://api.figma.com/v1'
const MAX_PAGES = 50
export const UNASSIGNED_WORKSPACE = 'Sans workspace'

const toCount = (value) => (Number.isFinite(Number(value)) ? Number(value) : 0)

const monthKeyOf = (week) => String(week).slice(0, 7)

const withRate = ({ insertions, detachments, ...rest }) => ({
  ...rest,
  insertions,
  detachments,
  detachRate: insertions > 0 ? detachments / insertions : null,
})

const addMonthCounts = (months, row) => {
  const key = monthKeyOf(row.week)
  const month = months.get(key) ?? { insertions: 0, detachments: 0 }
  month.insertions += toCount(row.insertions)
  month.detachments += toCount(row.detachments)
  months.set(key, month)
}

const addCounts = (map, key, row, extra = {}) => {
  const entry = map.get(key) ?? { ...extra, insertions: 0, detachments: 0, months: new Map() }
  entry.insertions += toCount(row.insertions)
  entry.detachments += toCount(row.detachments)
  if (row.week) addMonthCounts(entry.months, row)
  map.set(key, entry)
}

const withMonthRates = (months) =>
  Object.fromEntries([...months].map(([month, counts]) => [month, withRate(counts)]))

const byInsertionsDesc = (left, right) =>
  right.insertions - left.insertions || left.name.localeCompare(right.name)

export const fetchLibraryTeamRows = async ({ libraryKey, token, fetchImpl = fetch }) => {
  if (!libraryKey || !token) throw new TypeError('Figma library key and access token are required.')

  const rows = []
  let cursor = null
  let pages = 0

  do {
    const url = new URL(`${FIGMA_API_URL}/analytics/libraries/${encodeURIComponent(libraryKey)}/component/actions`)
    url.searchParams.set('group_by', 'team')
    if (cursor) url.searchParams.set('cursor', cursor)

    const response = await fetchImpl(url, {
      headers: { accept: 'application/json', 'X-Figma-Token': token },
    })
    if (!response.ok) throw new Error(`Figma library analytics request failed (${response.status}).`)

    const payload = await response.json()
    if (!Array.isArray(payload.rows)) throw new TypeError('Unexpected Figma library analytics response.')
    rows.push(...payload.rows)

    pages += 1
    cursor = payload.next_page === true && payload.cursor ? payload.cursor : null
  } while (cursor && pages < MAX_PAGES)

  return { rows, truncated: Boolean(cursor) }
}

// Counts are action totals, so summing across weeks and teams is valid.
export const summarizeLibraryTeamRows = (rows) => {
  const workspaces = new Map()
  const teams = new Map()
  const weeks = new Map()
  const monthTotals = new Map()
  let unassignedRows = 0

  for (const row of rows) {
    const workspace = row.workspace_name || UNASSIGNED_WORKSPACE
    const team = row.team_name || 'Unknown team'
    if (!row.workspace_name) unassignedRows += 1

    addCounts(workspaces, workspace, row, { name: workspace })
    addCounts(teams, `${workspace}\u0000${team}`, row, { name: team, workspace })
    if (row.week) {
      addCounts(weeks, row.week, row, { week: row.week })
      addMonthCounts(monthTotals, row)
    }
  }

  const totals = [...workspaces.values()].reduce(
    (sum, { insertions, detachments }) => ({
      insertions: sum.insertions + insertions,
      detachments: sum.detachments + detachments,
    }),
    { insertions: 0, detachments: 0 },
  )

  return {
    rowCount: rows.length,
    unassignedRowCount: unassignedRows,
    totals: withRate(totals),
    weeks: [...weeks.values()]
      .map(({ week, insertions, detachments }) => withRate({ week, insertions, detachments }))
      .sort((left, right) => left.week.localeCompare(right.week)),
    monthTotals: [...monthTotals]
      .map(([month, counts]) => withRate({ month, ...counts }))
      .sort((left, right) => left.month.localeCompare(right.month)),
    workspaces: [...workspaces.values()]
      .map(({ name, insertions, detachments, months }) => ({
        ...withRate({ name, insertions, detachments }),
        months: withMonthRates(months),
      }))
      .sort(byInsertionsDesc),
    teams: [...teams.values()]
      .map(({ name, workspace, insertions, detachments, months }) => ({
        ...withRate({ name, workspace, insertions, detachments }),
        months: withMonthRates(months),
      }))
      .sort(byInsertionsDesc),
  }
}

export const getFigmaLibraryUsage = async ({ libraryKey, token, fetchImpl = fetch }) => {
  const { rows, truncated } = await fetchLibraryTeamRows({ libraryKey, token, fetchImpl })
  return {
    libraryKey,
    truncated,
    ...summarizeLibraryTeamRows(rows),
  }
}
