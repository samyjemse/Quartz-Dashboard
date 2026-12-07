export const navigationGroups = [
  {
    label: 'Performance',
    items: [
      ['view-health', 'Health'],
      ['view-velocity', 'Velocity'],
      ['view-delivery', 'Delivery'],
      ['view-consumers', 'Consumers'],
      ['view-support', 'Support'],
      ['view-experience', 'Experience'],
      ['view-scorecard', 'Scorecard'],
    ],
  },
  {
    label: 'Data',
    items: [
      ['releases-panel', 'Releases'],
      ['ci-panel', 'CI & Chromatic'],
      ['figma-panel', 'Libraries'],
      ['figma-usage-panel', 'Figma usage'],
      ['adoption-panel', 'Dependency inventory'],
      ['delivery-panel', 'Sprints'],
      ['content-panel', 'Documentation content'],
      ['traffic-panel', 'Documentation traffic'],
      ['visitors-panel', 'Visitors'],
      ['packages-panel', 'Package downloads'],
      ['support-panel', 'Support tickets'],
      ['scorecard-panel', 'Survey data'],
    ],
  },
  { label: 'Administration', items: [['overview-panel', 'Sources']] },
]

export const navigationItems = navigationGroups.flatMap(({ items }) => items.map(([id, label]) => ({ id, label })))

export const resolveNavigation = (hash) => navigationItems.find(({ id }) => `#${id}` === hash) ?? navigationItems[0]

export const hasPeriodControl = (id) => ['ci-panel', 'content-panel', 'traffic-panel', 'visitors-panel'].includes(id)

export const navigationMarkup = `
  <nav id="dashboard-navigation" class="qds-panel dashboard-sidebar" aria-label="Quartz dashboard">
    <qds-accordion layer="panel" single>
    ${navigationGroups.map(({ label, items }) => `
      <qds-accordion-item text="${label}">
        <div class="qds-related nav-group">
          ${items.map(([id, text]) => `<qds-standalone-link class="nav-link" role="link" href="#${id}" data-route="${id}" aria-label="${text.replaceAll('&', '&amp;')}"><span>${text.replaceAll('&', '&amp;')}</span></qds-standalone-link>`).join('')}
        </div>
      </qds-accordion-item>`).join('')}
    </qds-accordion>
  </nav>`

export const initNavigation = (root, onSelect) => {
  const navigation = root.querySelector('#dashboard-navigation')
  const toggle = root.querySelector('#navigation-toggle')
  const shell = root.querySelector('.dashboard-shell')
  const content = root.querySelector('.dashboard-main')
  let selectedId = null

  const close = () => {
    shell.classList.remove('nav-open')
    toggle.setAttribute('aria-expanded', 'false')
  }
  const activate = (focus = false) => {
    const route = resolveNavigation(location.hash)
    if (selectedId !== route.id) {
      selectedId = route.id
      onSelect(`#${route.id}`)
      for (const link of navigation.querySelectorAll('[data-route]')) {
        if (link.dataset.route === route.id) link.setAttribute('aria-current', 'page')
        else link.removeAttribute('aria-current')
      }
      const activeGroup = navigation.querySelector(`[data-route="${route.id}"]`).closest('qds-accordion-item')
      activeGroup.expanded = true
      root.querySelector('#navigation-context').textContent = route.label
      root.querySelector('#period-controls').hidden = !hasPeriodControl(route.id)
      document.title = `${route.label} | Quartz Dashboard`
    }
    close()
    if (focus) {
      content.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  for (const { id, label } of navigationItems) {
    const view = root.querySelector(`#${id}`)
    view.removeAttribute('role')
    view.setAttribute('aria-label', label)
  }
  navigation.addEventListener('click', (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const link = event.composedPath().find((node) => node instanceof Element && node.hasAttribute('data-route'))
    if (!link) return
    event.preventDefault()
    const hash = `#${link.dataset.route}`
    if (location.hash !== hash) history.pushState(null, '', hash)
    activate(true)
  })
  toggle.addEventListener('click', () => {
    const expanded = shell.classList.toggle('nav-open')
    toggle.setAttribute('aria-expanded', String(expanded))
  })
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && shell.classList.contains('nav-open')) {
      close()
      toggle.focus()
    }
  })
  window.addEventListener('hashchange', () => activate())
  window.addEventListener('popstate', () => activate())
  const observer = new ResizeObserver(([entry]) => {
    shell.style.setProperty('--dashboard-topbar-height', `${entry.target.getBoundingClientRect().height}px`)
  })
  observer.observe(root.querySelector('.topbar'))
  activate()
}
