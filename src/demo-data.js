// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

export const demoDownloadRecords = [
  ['2026-05', 2280, 560, 1320, 820, 260],
  ['2026-06', 2460, 590, 1390, 870, 295],
  ['2026-07', 2730, 640, 1510, 930, 330],
  ['2026-08', 2680, 680, 1650, 990, 360],
  ['2026-09', 3010, 730, 1770, 1080, 405],
  ['2026-10', 3470, 815, 1960, 1190, 460],
].flatMap(([period, core, angular, react, vue, tokens]) => [
  { packageName: 'quartzds/core', version: 'demo-1', period, downloads: core },
  { packageName: 'quartzds/core-angular', version: 'demo-1', period, downloads: angular },
  { packageName: 'quartzds/core-react', version: 'demo-1', period, downloads: react },
  { packageName: 'quartzds/core-vue', version: 'demo-1', period, downloads: vue },
  { packageName: 'quartzds/se-tokens', version: 'demo-1', period, downloads: tokens },
])