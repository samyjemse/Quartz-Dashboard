import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

import { hasPeriodControl, navigationGroups, navigationItems, navigationMarkup, resolveNavigation } from './navigation.js'

test('exposes all existing destinations once in three groups', () => {
  assert.equal(navigationGroups.length, 3)
  assert.equal(navigationItems.length, 20)
  assert.equal(new Set(navigationItems.map(({ id }) => id)).size, 20)
  assert.ok(navigationItems.some(({ id, label }) => id === 'ci-panel' && label === 'CI & Chromatic'))
})

test('resolves direct destinations and safely falls back to Health', () => {
  assert.equal(resolveNavigation('#figma-usage-panel').id, 'figma-usage-panel')
  assert.equal(resolveNavigation('#view-velocity').id, 'view-velocity')
  for (const hash of ['', '#missing', '#view-details', '#<script>']) assert.equal(resolveNavigation(hash).id, 'view-health')
})

test('each destination exists in the dashboard', () => {
  const markup = readFileSync(new URL('./main.js', import.meta.url), 'utf8')
    + readFileSync(new URL('./story/views.js', import.meta.url), 'utf8')
  for (const { id } of navigationItems) assert.ok(markup.includes(`id="${id}"`), id)
})

test('uses semantic navigation and Quartz links without nested tab bars', () => {
  assert.match(navigationMarkup, /<nav[^>]+aria-label="Quartz dashboard"/)
  assert.equal((navigationMarkup.match(/<qds-standalone-link /g) ?? []).length, 20)
  assert.doesNotMatch(navigationMarkup, /qds-tabbar|role="tab"|role="menu"/)
  assert.match(navigationMarkup, /CI &amp; Chromatic/)
  assert.match(navigationMarkup, /data-route="view-health" aria-label="Health"><span>Health<\/span>/)
})

test('shows a period control only for reports that use its value', () => {
  for (const id of ['ci-panel', 'content-panel', 'traffic-panel', 'visitors-panel']) assert.equal(hasPeriodControl(id), true)
  for (const id of ['view-health', 'view-scorecard', 'packages-panel', 'figma-usage-panel']) assert.equal(hasPeriodControl(id), false)
})

test('groups navigation in three native Quartz accordion items', () => {
  assert.match(navigationMarkup, /<qds-accordion layer="panel" single>/)
  assert.equal((navigationMarkup.match(/<qds-accordion-item /g) ?? []).length, 3)
  for (const { label } of navigationGroups) assert.ok(navigationMarkup.includes(`<qds-accordion-item text="${label}">`))
  assert.doesNotMatch(navigationMarkup, /<qds-title|<details/)
})
