const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character])

export const metricTile = (id, label, caption) => {
  if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new TypeError('Invalid metric identifier')

  return `
    <article class="qds-main-subsection metric-tile dashboard-metric" aria-labelledby="${id}-label">
      <div class="qds-related metric-content">
        <span id="${id}-label" class="metric-label">${escapeHtml(label)}</span>
        <strong id="${id}" class="metric-value">&#8212;</strong>
        <span id="${id}-caption" class="metric-caption">${escapeHtml(caption)}</span>
      </div>
    </article>`
}