// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const quartileNames = ['Q1', 'Q2', 'Q3', 'Q4']

const compareText = (left, right) => left.localeCompare(right)
const isTrackedPackageName = (name) =>
  (name.startsWith('quartzds/') && name.slice('quartzds/'.length).trim() !== '') ||
  (name.startsWith('@quartzds/') && name.slice('@quartzds/'.length).trim() !== '')

const getPercentile = (values, percentile) => {
  const position = (values.length - 1) * percentile
  const lowerIndex = Math.floor(position)
  const upperIndex = Math.ceil(position)
  const interpolation = position - lowerIndex

  return values[lowerIndex] + (values[upperIndex] - values[lowerIndex]) * interpolation
}

const getQuartile = (downloads, thresholds) => {
  if (downloads <= thresholds.q1) return quartileNames[0]
  if (downloads <= thresholds.median) return quartileNames[1]
  if (downloads <= thresholds.q3) return quartileNames[2]
  return quartileNames[3]
}

const validateRecord = (record) => {
  if (
    typeof record.packageName !== 'string' ||
    !isTrackedPackageName(record.packageName) ||
    typeof record.version !== 'string' ||
    record.version.trim() === '' ||
    !/^\d{4}-\d{2}$/.test(record.period) ||
    !Number.isFinite(record.downloads) ||
    record.downloads < 0
  ) {
    throw new TypeError('Each download record needs a package, version, YYYY-MM period, and non-negative count.')
  }
}

export const buildJfrogMetrics = (records) => {
  if (!Array.isArray(records)) throw new TypeError('Download records must be an array.')

  const totalsByPeriod = new Map()

  for (const record of records) {
    validateRecord(record)
    const itemKey = `${record.packageName}\u0000${record.version}`
    const periodItems = totalsByPeriod.get(record.period) ?? new Map()
    periodItems.set(itemKey, {
      packageName: record.packageName,
      version: record.version,
      downloads: (periodItems.get(itemKey)?.downloads ?? 0) + record.downloads,
    })
    totalsByPeriod.set(record.period, periodItems)
  }

  const periods = [...totalsByPeriod.keys()].sort(compareText)
  const snapshots = periods.map((period) => {
    const items = [...(totalsByPeriod.get(period)?.values() ?? [])].sort((left, right) =>
      compareText(`${left.packageName}@${left.version}`, `${right.packageName}@${right.version}`),
    )
    const values = items.map((item) => item.downloads).sort((left, right) => left - right)
    const thresholds = {
      q1: getPercentile(values, 0.25),
      median: getPercentile(values, 0.5),
      q3: getPercentile(values, 0.75),
    }

    return {
      period,
      totalDownloads: values.reduce((total, downloads) => total + downloads, 0),
      thresholds,
      items: items.map((item) => ({
        ...item,
        quartile: getQuartile(item.downloads, thresholds),
      })),
    }
  })

  const current = snapshots.at(-1) ?? null
  const previous = snapshots.at(-2) ?? null
  const previousQuartiles = new Map(
    previous?.items.map((item) => [`${item.packageName}\u0000${item.version}`, item.quartile]) ?? [],
  )

  return {
    periods,
    trend: snapshots.map(({ period, totalDownloads }) => ({ period, totalDownloads })),
    current: current
      ? {
          ...current,
          items: current.items.map((item) => ({
            ...item,
            previousQuartile: previousQuartiles.get(`${item.packageName}\u0000${item.version}`) ?? null,
          })),
        }
      : null,
    history: snapshots,
  }
}

export const buildJfrogSnapshot = (records) => {
  if (!Array.isArray(records)) throw new TypeError('Download records must be an array.')

  const itemsByVersion = new Map()
  for (const record of records) {
    if (
      typeof record.packageName !== 'string' ||
      !isTrackedPackageName(record.packageName) ||
      typeof record.version !== 'string' ||
      record.version.trim() === '' ||
      !Number.isFinite(record.downloads) ||
      record.downloads < 0
    ) {
      throw new TypeError('Each snapshot record needs a Quartz package, version, and non-negative download count.')
    }

    const key = `${record.packageName}\u0000${record.version}`
    const item = itemsByVersion.get(key) ?? {
      packageName: record.packageName,
      version: record.version,
      downloads: 0,
    }
    item.downloads += record.downloads
    itemsByVersion.set(key, item)
  }

  const items = [...itemsByVersion.values()].sort((left, right) =>
    compareText(`${left.packageName}@${left.version}`, `${right.packageName}@${right.version}`),
  )
  const values = items.map(({ downloads }) => downloads).sort((left, right) => left - right)
  const thresholds = values.length
    ? {
        q1: getPercentile(values, 0.25),
        median: getPercentile(values, 0.5),
        q3: getPercentile(values, 0.75),
      }
    : { q1: 0, median: 0, q3: 0 }

  return {
    totalDownloads: values.reduce((total, downloads) => total + downloads, 0),
    thresholds,
    items: items.map((item) => ({
      ...item,
      quartile: getQuartile(item.downloads, thresholds),
    })),
  }
}