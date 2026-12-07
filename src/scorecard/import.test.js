// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict'
import test from 'node:test'
import ExcelJS from 'exceljs'

import { decodeCsv, parseScorecardCsv, parseScorecardWorkbook } from './import.js'

const headers = [
  'Wave',
  'ID',
  'Usage',
  'Ease (1-5)',
  'Quality self-rated (0-10)',
  'Bugs (120 days)',
  'Time saved',
  'Reuse %',
  'Recommendation (0-10)',
  'Missing components',
  'Documentation and getting started',
  'Themes coded',
  'Biggest challenge',
  'Quality comment',
]

const buildWorkbook = async (rows, sheetName = 'Data', columns = headers) => {
  const workbook = new ExcelJS.Workbook()
  const worksheet = workbook.addWorksheet(sheetName)
  worksheet.addRow(columns)
  rows.forEach((row) => worksheet.addRow(row))
  return workbook.xlsx.writeBuffer()
}

test('computes pillars, global score, NPS, themes and matched IDs without returning verbatims', async () => {
  const buffer = await buildWorkbook([
    ['Apr', 'respondent-1', 'All available components', 4, 8, '1-2 bugs', '30-50% faster', '61-80%', 9, 1, 0, 'Missing components', 'Private text', 'Private quality note'],
    ['Sep', 'respondent-1', 'Some components', 3, 10, null, '10-30% faster', '41-60%', 6, 1, 1, 'Missing components', 'Another private text', 'Another private note'],
    ['Sep', 'respondent-2', 'Not at all', null, 6, '11+ bugs', null, '0-20%', 8, 0, 1, 'Roadmap', 'Do not return this', 'Do not return this'],
  ])

  const report = await parseScorecardWorkbook(buffer)

  assert.equal(report.includedRows, 3)
  assert.equal(report.matchedIdCount, 1)
  assert.equal(report.waves[0].wave, 'Apr')
  assert.equal(report.waves[0].responseCount, 1)
  assert.equal(report.waves[0].pillars.coherence, 10)
  assert.equal(report.waves[0].pillars.quality, 7.5)
  assert.equal(report.waves[0].pillars.efficiency, 23 / 3)
  assert.equal(report.waves[0].pillars.global, (10 + 7.5 + 23 / 3) / 3)
  assert.equal(report.waves[0].nps.score, 100)
  assert.equal(report.waves[0].themes[0].name, 'Missing components')
  assert.equal(JSON.stringify(report).includes('Private text'), false)
})

test('uses the workbook bug-score default when no bug answer is supplied', async () => {
  const buffer = await buildWorkbook([
    ['Apr', 'respondent-1', 'Some components', null, null, null, null, null, null, 0, 0, '', '', ''],
  ])

  const report = await parseScorecardWorkbook(buffer)
  assert.equal(report.waves[0].pillars.quality, 10)
  assert.equal(report.waves[0].pillars.efficiency, null)
  assert.equal(report.waves[0].pillars.global, 8.75)
  assert.equal(report.waves[0].nps.Detractor, 1)
})

test('rejects workbooks without a Data sheet or required columns', async () => {
  await assert.rejects(parseScorecardWorkbook(await buildWorkbook([], 'Raw')), /Data sheet/)
  await assert.rejects(parseScorecardWorkbook(await buildWorkbook([['Apr']], 'Data', ['Wave'])), /missing required columns/)
})

test('parses CSV with BOM, quoted delimiters, escaped quotes and embedded line breaks', () => {
  const csv = '\uFEFF' + [
    headers.join(','),
    'Apr,respondent-1,All available components,4,8,1-2 bugs,30-50% faster,61-80%,9,1,0,"Missing components","Components, tokens","Private ""comment""\r\ncontinued"',
  ].join('\r\n')

  const report = parseScorecardCsv(csv)

  assert.equal(report.includedRows, 1)
  assert.equal(report.waves[0].pillars.global, (10 + 7.5 + 23 / 3) / 3)
  assert.equal(report.waves[0].themes[0].name, 'Missing components')
  assert.equal(JSON.stringify(report).includes('Private'), false)
})

test('parses semicolon-delimited CSV and rejects malformed quoted fields', () => {
  const csv = [
    headers.join(';'),
    ['Apr', 'respondent-1', 'Some components', '', '', '', '', '', '', 1, 0, 'Missing components', '', ''].join(';'),
  ].join('\n')

  assert.equal(parseScorecardCsv(csv).waves[0].pillars.quality, 10)
  assert.throws(() => parseScorecardCsv(`${headers.join(',')}\nApr,"unfinished`), /unterminated quoted field/)
})

test('orders month waves chronologically and breaks NPS down by role group', () => {
  const row = (wave, id, role, recommendation) =>
    [wave, id, 'All available components', 4, 8, '', '', '', recommendation, 0, 0, '', '', '', role].join(',')
  const csv = [
    [...headers, 'Role group'].join(','),
    row('Sep', 'a', 'Designer', 10),
    row('Sep', 'b', 'Developer', 3),
    row('Apr', 'c', 'Designer', 9),
    row('Apr', 'd', 'Developer', 2),
    row('Apr', 'e', 'Developer', 7),
  ].join('\n')

  const report = parseScorecardCsv(csv)

  assert.deepEqual(report.waves.map(({ wave }) => wave), ['Apr', 'Sep'])
  assert.equal(report.waves[0].recommendationAverage, 6)
  assert.deepEqual(report.audiences.map(({ name }) => name), ['Developer', 'Designer'])
  assert.deepEqual(report.audiences[0].waves.map(({ responseCount }) => responseCount), [2, 1])
  assert.deepEqual(report.audiences[0].waves.map(({ nps }) => nps.score), [-50, -100])
  assert.equal(report.audiences[1].waves[1].nps.score, 100)
})

test('reads a raw Microsoft Forms export, deriving waves from response dates and grouping roles', () => {
  const formsHeaders = [
    'ID', 'Heure de début', 'Nom', 'Your role in the team', 'How much of Quartz do you use?',
    'How easy is it to use Quartz?', 'How much does Quartz help you improve the quality of your delivery?',
    'How many bugs related to Quartz have you raised or identified in the last 120 days?',
    'How much time did you save on your delivery using Quartz?',
    '% of reusable Quartz components in your recent features? (vs custom ones):',
    'On a scale of 0-10, how likely are you to recommend Quartz DS to other teams?',
  ]
  const row = (id, date, role, recommendation) =>
    [id, date, 'Private Name', role, 'All available components', 4, 8, 'None', '30-50% faster', '61-80%', recommendation].join(';')
  const csv = [
    formsHeaders.join(';'),
    row(1, '4/1/26 14:26:27', 'Designer', 10),
    row(2, '5/4/26 05:06:01', 'QA / Tester', 3),
    row(3, '9/29/26 20:01:01', 'Other', 9),
  ].join('\n')

  const report = parseScorecardCsv(csv)

  assert.deepEqual(report.waves.map(({ wave, responseCount }) => [wave, responseCount]), [['Apr', 2], ['Sep', 1]])
  assert.equal(report.waves[0].pillars.quality, 9)
  assert.deepEqual(report.audiences.map(({ name }) => name), ['Other / QA', 'Designer'])
  assert.equal(JSON.stringify(report).includes('Private Name'), false)
})

test('leaves out Forms answers missing at least two of name, product, business unit or any comment', () => {
  const headers = [
    'ID', 'Heure de début', 'Your name', 'Your Product name', 'Business Unit', 'Your role in the team',
    'How much of Quartz do you use?', 'Question', 'Why did you choose that score?',
  ]
  const row = (id, name, product, unit, comment, why = '') =>
    [id, '9/29/26 20:01:01', name, product, unit, 'Designer', 'All available components', comment, why].join(';')
  const csv = [
    headers.join(';'),
    row(1, 'Jane Doe', 'Product A', 'EM', 'Great'),
    row(2, 'John Doe', 'Product B', 'x', 'Needs more icons'),
    row(3, 'Ann Lee', 'eh', 'PP', ''),
    row(4, 'a', 'a', 'a', 'n/a', 'Because'),
    row(5, 'Bob Ray', 'Product C', 'IA', '', 'Clear docs'),
    row(6, 'Respondent B', 'eh', 'ssmf', 'Needs more guidance', 'The team is not recognized'),
  ].join('\n')

  const report = parseScorecardCsv(csv)

  assert.equal(report.waves[0].responseCount, 3)
  assert.deepEqual(report.excludedRows, [{ wave: 'Sep', count: 3 }])
  assert.deepEqual(report.exclusionReasons, [
    { wave: 'Sep', reason: 'incomplete-response', count: 1 },
    { wave: 'Sep', reason: 'invalid-identifiers', count: 1 },
    { wave: 'Sep', reason: 'unrecognized-team-unit', count: 1 },
  ])
})

test('decodes Windows-1252 CSV exports', () => {
  const bytes = Uint8Array.from([0x48, 0x65, 0x75, 0x72, 0x65, 0x20, 0x64, 0x65, 0x20, 0x64, 0xe9, 0x62, 0x75, 0x74])
  assert.equal(decodeCsv(bytes), 'Heure de début')
})
