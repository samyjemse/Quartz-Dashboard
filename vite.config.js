// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'

import { strokeIconsInternalFolder as coreIconsFolder } from '@quartzds/se-icons-core'
import { strokeIconsInternalFolder as generalIconsFolder } from '@quartzds/se-icons-general'
import { defineConfig } from 'vite'

const require = createRequire(import.meta.url)
const iconPath = (packageName, folder) => resolve(dirname(require.resolve(`${packageName}/package.json`)), folder)

export default defineConfig({
  base: process.env.DASHBOARD_BASE_PATH ?? '/',
  resolve: {
    alias: {
      '@se-core-icons': iconPath('@quartzds/se-icons-core', coreIconsFolder),
      '@se-general-icons': iconPath('@quartzds/se-icons-general', generalIconsFolder),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:4179',
        changeOrigin: false,
      },
    },
  },
})