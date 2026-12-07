// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import ExcelJS from 'exceljs'

const requiredColumns = [
  'Wave',
  'ID',
  'Usage',
  'Ease (1-5)',
  'Quality self-rated (0-10)',
  'Bugs (120 days)',
  'Time saved',
  'Reuse %',
  'Recommendation (0-10)',
]

const usageScores = new Map([
  ['All available components', 5],
  ['Some components', 3.75],
  ['Only the tokens (variants in Figma)', 2.5],
  ['Not at all but we plan to use it', 1.25],
  ['Not at all', 0],
])

const bugScores = new Map([
  ['1-2 bugs', 7],
  ['3-5 bugs', 4],
  ['6-10 bugs', 2],
  ['11+ bugs', 0],
])

const timeScores = new Map([
  ['50% faster or more', 10],
  ['30-50% faster', 7],
  ['10-30% faster', 5],
  ['No change', 2],
  ['Other', 2],
])

const reuseScores = new Map([
  ['81-100%', 10],
  ['61-80%', 8],
  ['41-60%', 6],
  ['21-40%', 4],
  ['0-20%', 2],
])

const readCell = (value) => {
  if (value && typeof value === 'object') {
    if ('result' in value) return value.result
    if (Array.isArray(value.richText)) return value.richText.map(({ text }) => text).join('')
    if ('text' in value) return value.text
  }
  return value
}

const textValue = (value) => {
  const resolved = readCell(value)
  return resolved == null ? '' : String(resolved).trim()
}

const optionalNumber = (value, label, rowNumber, minimum, maximum) => {
  const text = textValue(value)
  if (!text) return null

  const number = Number(text)
  if (!Number.isFinite(number) || number < minimum || number > maximum) {
    throw new TypeError(`Invalid ${label} value on Data row ${rowNumber}.`)
  }
  return number
}

const scoreFromMap = (value, scores, label, rowNumber, emptyValue = null) => {
  const text = textValue(value)
  if (!text) return emptyValue
  if (!scores.has(text)) throw new TypeError(`Unknown ${label} value on Data row ${rowNumber}.`)
  return scores.get(text)
}

const average = (values) => {
  const presentValues = values.filter((value) => value !== null)
  return presentValues.length
    ? presentValues.reduce((total, value) => total + value, 0) / presentValues.length
    : null
}

const isSelected = (value) => {
  const resolved = readCell(value)
  return resolved === true || resolved === 1 || ['1', 'true', 'yes', 'x'].includes(textValue(resolved).toLowerCase())
}

const getNpsCategory = (recommendation) => {
  if (recommendation === null) return 'Detractor'
  if (recommendation >= 9) return 'Promoter'
  if (recommendation >= 7) return 'Passive'
  return 'Detractor'
}

const createWaveSummary = (wave, rows, themeColumns) => {
  const npsCounts = { Promoter: 0, Passive: 0, Detractor: 0 }
  const themes = themeColumns.map((name) => ({ name, count: 0 }))

  for (const row of rows) {
    npsCounts[row.npsCategory] += 1
    for (let index = 0; index < themeColumns.length; index += 1) {
      if (row.themes[index]) themes[index].count += 1
    }
  }

  const responseCount = rows.length
  return {
    wave,
    responseCount,
    recommendationAverage: average(rows.map(({ recommendation }) => recommendation)),
    pillars: {
      coherence: average(rows.map(({ coherence }) => coherence)),
      quality: average(rows.map(({ quality }) => quality)),
      efficiency: average(rows.map(({ efficiency }) => efficiency)),
      global: average(rows.map(({ global }) => global)),
    },
    details: {
      usage: average(rows.map(({ usage }) => usage)),
      consistency: average(rows.map(({ coherence }) => coherence)),
      qualitySelfRated: average(rows.map(({ qualitySelfRated }) => qualitySelfRated)),
      bugScore: average(rows.map(({ bugScore }) => bugScore)),
      quality: average(rows.map(({ quality }) => quality)),
      ease: average(rows.map(({ ease }) => ease)),
      timeSaved: average(rows.map(({ timeSaved }) => timeSaved)),
      reuse: average(rows.map(({ reuse }) => reuse)),
      efficiency: average(rows.map(({ efficiency }) => efficiency)),
    },
    nps: {
      ...npsCounts,
      score: responseCount
        ? ((npsCounts.Promoter - npsCounts.Detractor) / responseCount) * 100
        : null,
    },
    themes: themes
      .map((theme) => ({
        ...theme,
        percentage: responseCount ? (theme.count / responseCount) * 100 : 0,
      }))
      .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name)),
  }
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

// Waves are usually month names ("Apr", "Sep"): keep them in calendar order rather than alphabetical.
const compareWaves = (left, right) => {
  const leftMonth = MONTHS.indexOf(left.slice(0, 3).toLowerCase())
  const rightMonth = MONTHS.indexOf(right.slice(0, 3).toLowerCase())
  if (leftMonth >= 0 && rightMonth >= 0 && leftMonth !== rightMonth) return leftMonth - rightMonth
  return left.localeCompare(right)
}

const buildScorecardReport = (headers, dataRows) => {
  const columnIndexes = new Map(headers.map((header, index) => [header, index + 1]))
  const missingColumns = requiredColumns.filter((column) => !columnIndexes.has(column))
  if (missingColumns.length) {
    throw new TypeError(`The Data sheet is missing required columns: ${missingColumns.join(', ')}.`)
  }

  const firstThemeIndex = headers.indexOf('Missing components')
  const themesEndIndex = headers.indexOf('Themes coded')
  const hasThemes = firstThemeIndex >= 0 || themesEndIndex >= 0
  if (hasThemes && themesEndIndex <= firstThemeIndex) {
    throw new TypeError('The Data sheet must place theme columns between Missing components and Themes coded.')
  }
  const themeColumns = hasThemes ? headers.slice(firstThemeIndex, themesEndIndex).filter(Boolean) : []
  const rowsByWave = new Map()
  const seenIdsByWave = new Map()
  let includedRows = 0

  dataRows.forEach((values, rowIndex) => {
    const rowNumber = rowIndex + 2
    if (values.every((value) => value == null || textValue(value) === '')) return

    const valueFor = (header) => values[columnIndexes.get(header) - 1]
    const wave = textValue(valueFor('Wave'))
    const respondentId = textValue(valueFor('ID'))
    if (!wave) throw new TypeError(`Missing Wave value on Data row ${rowNumber}.`)

    const usage = scoreFromMap(valueFor('Usage'), usageScores, 'Usage', rowNumber)
    if (usage === null) throw new TypeError(`Missing Usage value on Data row ${rowNumber}.`)

    const ease = optionalNumber(valueFor('Ease (1-5)'), 'Ease (1-5)', rowNumber, 1, 5)
    const qualitySelfRated = optionalNumber(
      valueFor('Quality self-rated (0-10)'),
      'Quality self-rated (0-10)',
      rowNumber,
      0,
      10,
    )
    const bugs = scoreFromMap(valueFor('Bugs (120 days)'), bugScores, 'Bugs (120 days)', rowNumber, 10)
    const timeSaved = scoreFromMap(valueFor('Time saved'), timeScores, 'Time saved', rowNumber)
    const reuse = scoreFromMap(valueFor('Reuse %'), reuseScores, 'Reuse %', rowNumber)
    const recommendation = optionalNumber(
      valueFor('Recommendation (0-10)'),
      'Recommendation (0-10)',
      rowNumber,
      0,
      10,
    )
    const coherence = usage * 2
    const quality = average([qualitySelfRated, bugs])
    const efficiency = average([ease === null ? null : ease * 2, timeSaved, reuse])
    const global = average([coherence, quality, efficiency])
    const row = {
      id: respondentId,
      audience: columnIndexes.has('Role group') ? textValue(valueFor('Role group')) : '',
      recommendation,
      usage,
      qualitySelfRated,
      bugScore: bugs,
      ease: ease === null ? null : ease * 2,
      timeSaved,
      reuse,
      coherence,
      quality,
      efficiency,
      global,
      npsCategory: getNpsCategory(recommendation),
      themes: themeColumns.map((theme) => isSelected(valueFor(theme))),
    }

    const waveRows = rowsByWave.get(wave) ?? []
    waveRows.push(row)
    rowsByWave.set(wave, waveRows)
    if (respondentId) {
      const waveIds = seenIdsByWave.get(wave) ?? new Set()
      waveIds.add(respondentId)
      seenIdsByWave.set(wave, waveIds)
    }
    includedRows += 1
  })

  const waves = [...rowsByWave.entries()]
    .map(([wave, rows]) => createWaveSummary(wave, rows, themeColumns))
    .sort((left, right) => compareWaves(left.wave, right.wave))
  if (!waves.length) throw new TypeError('The Data sheet contains no survey responses.')

  const allRows = [...rowsByWave.values()].flat()
  const audiences = [...new Set(allRows.map(({ audience }) => audience).filter(Boolean))]
    .map((name) => ({
      name,
      waves: waves.map(({ wave }) => {
        const { themes, ...summary } = createWaveSummary(wave, rowsByWave.get(wave).filter(({ audience }) => audience === name), [])
        return summary
      }),
    }))
    .sort((left, right) => {
      const total = ({ waves: audienceWaves }) => audienceWaves.reduce((sum, { responseCount }) => sum + responseCount, 0)
      return total(right) - total(left) || left.name.localeCompare(right.name)
    })

  const allWaveIds = [...seenIdsByWave.values()]
  const matchedIdCount = allWaveIds.length > 1
    ? [...allWaveIds[0]].filter((id) => allWaveIds.slice(1).every((ids) => ids.has(id))).length
    : 0

  return { includedRows, matchedIdCount, waves, audiences }
}

const detectCsvDelimiter = (text) => {
  let quoted = false
  let counts = { ',': 0, ';': 0, '\t': 0 }

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index]
    if (character === '"') {
      if (quoted && text[index + 1] === '"') index += 1
      else quoted = !quoted
    } else if (!quoted && (character === '\n' || character === '\r')) {
      break
    } else if (!quoted && Object.hasOwn(counts, character)) {
      counts[character] += 1
    }
  }

  return Object.entries(counts).sort((left, right) => right[1] - left[1])[0][0]
}

const parseCsvRows = (text) => {
  const contents = text.replace(/^\uFEFF/, '')
  const delimiter = detectCsvDelimiter(contents)
  const rows = []
  let row = []
  let field = ''
  let quoted = false

  for (let index = 0; index < contents.length; index += 1) {
    const character = contents[index]
    if (quoted) {
      if (character === '"' && contents[index + 1] === '"') {
        field += '"'
        index += 1
      } else if (character === '"') {
        quoted = false
      } else {
        field += character
      }
    } else if (character === '"' && field === '') {
      quoted = true
    } else if (character === delimiter) {
      row.push(field)
      field = ''
    } else if (character === '\n' || character === '\r') {
      if (character === '\r' && contents[index + 1] === '\n') index += 1
      row.push(field)
      if (row.some((value) => value !== '')) rows.push(row)
      row = []
      field = ''
    } else {
      field += character
    }
  }

  if (quoted) throw new TypeError('The CSV file contains an unterminated quoted field.')
  if (field !== '' || row.length) {
    row.push(field)
    if (row.some((value) => value !== '')) rows.push(row)
  }
  return rows
}

const FORMS_QUESTIONS = {
  product: 'Your Product name',
  businessUnit: 'Business Unit',
  usage: 'How much of Quartz do you use?',
  ease: 'How easy is it to use Quartz?',
  quality: 'How much does Quartz help you improve the quality of your delivery?',
  bugs: 'How many bugs related to Quartz have you raised or identified in the last 120 days?',
  time: 'How much time did you save on your delivery using Quartz?',
  reuse: '% of reusable Quartz components',
  recommendation: 'On a scale of 0-10, how likely are you to recommend Quartz DS to other teams?',
  role: 'Your role in the team',
}
const ROLE_GROUPS = new Map([['Other', 'Other / QA'], ['QA / Tester', 'Other / QA']])
const IDENTITY_QUESTIONS = ['Your name', 'Your Product name', 'Business Unit']
const COMMENT_QUESTION = /^(Other|Question|Any comments?\b|What would be|Why did you)/
// The survey team discards answers showing at least two of: a missing name, product or business unit, or no comment at all.
const EXCLUSION_SIGNALS = 2
// Two capital letters are a business unit acronym (EM, PP, IA), not a placeholder.
const isPlaceholder = (text) => (text.length < 3 && !/^[A-Z]{2}$/.test(text)) || /^(n\/?a|none|null|no|nothing|test|x+|-+|\.+|\?+|unknown|aucun|rien)$/i.test(text)
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// Responses more than this many days apart belong to separate survey campaigns.
const WAVE_GAP_DAYS = 45

const parseFormsDate = (text) => {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(text)
  if (!match) return null
  const year = Number(match[3]) < 100 ? 2000 + Number(match[3]) : Number(match[3])
  return new Date(Date.UTC(year, Number(match[1]) - 1, Number(match[2])))
}

// Converts a raw Microsoft Forms export into the Data sheet layout; names and emails are dropped.
const convertFormsExport = (headers, dataRows) => {
  const columnOf = (label) => headers.findIndex((header) => header.startsWith(label))
  const columns = Object.fromEntries(Object.entries(FORMS_QUESTIONS).map(([key, label]) => [key, columnOf(label)]))
  const startColumn = Math.max(headers.findIndex((header) => /^(heure de d|start time)/i.test(header)), 1)
  const idColumn = headers.indexOf('ID')

  const responses = dataRows
    .filter((values) => values.some((value) => textValue(value) !== ''))
    .map((values) => ({ values, date: parseFormsDate(textValue(values[startColumn])) }))
  if (responses.some(({ date }) => !date)) throw new TypeError('Some Forms responses have no readable start date.')

  const dates = [...new Set(responses.map(({ date }) => date.getTime()))].sort((left, right) => left - right)
  const campaignStarts = dates.filter((time, index) => index === 0 || time - dates[index - 1] > WAVE_GAP_DAYS * 864e5)
  const multipleYears = new Set(campaignStarts.map((time) => new Date(time).getUTCFullYear())).size > 1
  const waveFor = (date) => {
    const start = new Date(campaignStarts.filter((time) => time <= date.getTime()).at(-1))
    const month = start.getUTCMonth()
    return multipleYears ? `${start.getUTCFullYear()}-${String(month + 1).padStart(2, '0')}` : MONTH_LABELS[month]
  }

  const read = (values, key) => (columns[key] >= 0 ? textValue(values[columns[key]]) : '')
  const identityColumns = IDENTITY_QUESTIONS.map((label) => headers.indexOf(label)).filter((index) => index >= 0)
  const commentColumns = headers.flatMap((header, index) => (COMMENT_QUESTION.test(header) ? [index] : []))
  const exclusionSignals = (values) => [
    ...identityColumns.map((index) => isPlaceholder(textValue(values[index]))),
    commentColumns.length > 0 && commentColumns.every((index) => isPlaceholder(textValue(values[index]))),
  ].filter(Boolean).length
  const excluded = new Map()
  const exclusionReasons = new Map()
  const kept = responses.filter(({ values, date }) => {
    const identifiersAreAllA = identityColumns.length === IDENTITY_QUESTIONS.length
      && identityColumns.every((index) => textValue(values[index]).toLowerCase() === 'a')
    const hasInventedTeamAndBusinessUnit = read(values, 'product').toLowerCase() === 'eh'
      && read(values, 'businessUnit').toLowerCase() === 'ssmf'
    const reason = identifiersAreAllA
      ? 'invalid-identifiers'
      : hasInventedTeamAndBusinessUnit
        ? 'unrecognized-team-unit'
        : exclusionSignals(values) >= EXCLUSION_SIGNALS
          ? 'incomplete-response'
          : null
    if (!reason) return true

    const wave = waveFor(date)
    const key = `${wave}|${reason}`
    exclusionReasons.set(key, (exclusionReasons.get(key) ?? 0) + 1)
    excluded.set(wave, (excluded.get(wave) ?? 0) + 1)
    return false
  })

  return {
    excludedRows: [...excluded].map(([wave, count]) => ({ wave, count })),
    exclusionReasons: [...exclusionReasons].map(([key, count]) => {
      const [wave, reason] = key.split('|')
      return { wave, reason, count }
    }),
    headers: ['Wave', 'ID', 'Role group', ...requiredColumns.slice(2)],
    rows: kept.map(({ values, date }) => {
      const role = read(values, 'role')
      const bugs = read(values, 'bugs')
      return [
        waveFor(date),
        idColumn >= 0 ? textValue(values[idColumn]) : '',
        ROLE_GROUPS.get(role) ?? role,
        read(values, 'usage'),
        read(values, 'ease'),
        read(values, 'quality'),
        bugs === 'None' ? '' : bugs,
        read(values, 'time'),
        read(values, 'reuse'),
        read(values, 'recommendation'),
      ]
    }),
  }
}

export const decodeCsv = (buffer) => {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer)
  } catch {
    return new TextDecoder('windows-1252').decode(buffer)
  }
}

export const parseScorecardCsv = (text) => {
  if (typeof text !== 'string') throw new TypeError('The CSV file must be text.')
  const rows = parseCsvRows(text)
  if (rows.length === 0) throw new TypeError('The CSV file is empty.')

  const [rawHeaders, ...dataRows] = rows
  const headers = rawHeaders.map(textValue)
  if (headers.includes(FORMS_QUESTIONS.usage)) {
    const converted = convertFormsExport(headers, dataRows)
    return {
      ...buildScorecardReport(converted.headers, converted.rows),
      excludedRows: converted.excludedRows,
      exclusionReasons: converted.exclusionReasons,
    }
  }
  return buildScorecardReport(headers, dataRows)
}

export const parseScorecardWorkbook = async (buffer) => {
  const workbook = new ExcelJS.Workbook()
  try {
    await workbook.xlsx.load(buffer)
  } catch (error) {
    // ExcelJS rejects some Office-generated document properties (e.g. lastModifiedBy).
    if (error instanceof Error && /Unexpected xml node/.test(error.message)) {
      throw new TypeError('This workbook cannot be read in the browser. Export the Data sheet (or the Forms results) as CSV and import that file instead.')
    }
    throw error
  }

  const worksheet = workbook.getWorksheet('Data')
  if (!worksheet) throw new TypeError('The workbook must contain a Data sheet.')

  const headers = worksheet.getRow(1).values.slice(1).map(textValue)
  const dataRows = []
  worksheet.eachRow({ includeEmpty: false }, (excelRow, rowNumber) => {
    if (rowNumber > 1) dataRows.push(excelRow.values.slice(1).map(readCell))
  })

  return buildScorecardReport(headers, dataRows)
}