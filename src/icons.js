import { registerIconLibrary } from '@quartzds/core-next'

const coreAssets = import.meta.glob('@se-core-icons/*.svg', { eager: true, query: '?url&no-inline', import: 'default' })

const byName = (assets) => Object.fromEntries(Object.entries(assets).map(([path, url]) => [
  path.split('/').at(-1).replace(/\.svg$/, ''),
  url,
]))

const coreIcons = byName(coreAssets)
const generalIcons = {}

registerIconLibrary('core', { resolver: (name) => coreIcons[name] ?? '' })
registerIconLibrary('default', { resolver: (name) => generalIcons[name] ?? '' })
