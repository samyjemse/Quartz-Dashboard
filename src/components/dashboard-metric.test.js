import assert from 'node:assert/strict'
import test from 'node:test'

import { metricTile } from './dashboard-metric.js'

test('metric keeps the value and caption anchors used by live data loaders', () => {
  const markup = metricTile('health-traffic', 'Documentation reach', 'Sessions last full month')
  assert.match(markup, /id="health-traffic"/)
  assert.match(markup, /id="health-traffic-caption"/)
  assert.match(markup, /aria-labelledby="health-traffic-label"/)
  assert.match(markup, /qds-main-subsection/)
  assert.match(markup, /qds-related metric-content/)
  assert.doesNotMatch(markup, /qds-panel/)
  assert.doesNotMatch(markup, /qds-metric/)
})

test('metric escapes labels and captions rather than interpreting HTML', () => {
  const markup = metricTile('test-metric', '<img onerror="fail()">', "A&B's <caption>")
  assert.match(markup, /&lt;img onerror=&quot;fail\(\)&quot;&gt;/)
  assert.match(markup, /A&amp;B&#39;s &lt;caption&gt;/)
  assert.doesNotMatch(markup, /<img|<caption>/)
})

test('metric rejects identifiers that can break attributes or data selectors', () => {
  for (const id of ['bad" onclick="fail()', '', 'has space', '#selector']) {
    assert.throws(() => metricTile(id, 'Label', 'Caption'), TypeError)
  }
})