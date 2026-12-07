const digest = async (bytes) => {
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(hash)].map((value) => value.toString(16).padStart(2, '0')).join('')
}

export const fingerprintData = (headers, rows) => {
  const columns = headers.map((header, index) => ({ name: String(header ?? '').trim(), index }))
    .filter(({ name }) => name !== '')
    .sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0)
  const normalizedRows = rows.map((row) => columns.map(({ index }) => String(row[index] ?? '').trim()))
    .filter((row) => row.some((value) => value !== ''))
    .map((row) => JSON.stringify(row))
    .sort()
  return digest(new TextEncoder().encode(JSON.stringify({ columns: columns.map(({ name }) => name), rows: normalizedRows })))
}

export const fingerprintFile = (buffer) => digest(buffer)

const scorecardDate = (report) => report?.importedAt ?? report?.publishedAt ?? ''

// The published survey stays visible until someone imports or publishes a newer one.
export const pickLatestScorecard = (stored, published) => {
  if (!published) return stored ?? null
  if (!stored) return published
  return scorecardDate(stored) >= scorecardDate(published) ? stored : published
}
