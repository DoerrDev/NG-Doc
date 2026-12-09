import { readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'

const presetsDir = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL('../../src/skins/presets/', import.meta.url))
const output = new URL('../.vitepress/theme/home/preset-gallery.json', import.meta.url)

const tokens = {
  bg: '--bg', surface: '--surface', surface2: '--surface-2', line: '--line',
  text: '--text', text2: '--text-2', text3: '--text-3', accent: '--accent',
  accentSoft: '--accent-soft', onAccent: '--on-accent', micaA: '--mica-a', micaB: '--mica-b', r: '--r',
}
const categories = { key: '--c-key', url: '--c-url', app: '--c-app', ai: '--c-ai', tool: '--c-tool' }
const select = (palette, keys) => Object.fromEntries(Object.entries(keys)
  .filter(([, key]) => palette.has(key)).map(([name, key]) => [name, palette.get(key)]))

const skins = []
const directories = (await readdir(presetsDir, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
for (const id of directories) {
  const dir = resolve(presetsDir, id)
  const manifest = await readFile(resolve(dir, 'skin.json'), 'utf8').catch((error) => {
    if (error.code !== 'ENOENT') throw error
    return null
  })
  if (!manifest) continue
  const { name, base, description, appearance = {} } = JSON.parse(manifest)
  const tone = base === 'dark' ? 'dark' : 'light'
  const css = postcss.parse(await readFile(resolve(dir, 'skin.css'), 'utf8'))
  const palette = new Map()
  css.each((node) => {
    if (node.type !== 'rule' || !node.selectors.some((selector) =>
      selector === ':root' || new RegExp(`^:root\\[data-theme\\s*=\\s*['"]?${tone}['"]?\\]$`).test(selector))) return
    node.walkDecls(/^--/, (decl) => palette.set(decl.prop, decl.value))
  })
  if (!palette.has('--bg') || !palette.has('--accent')) throw new Error(`Missing preview colors for ${id}`)
  skins.push({
    id, name, desc: description, tone,
    t: select(palette, tokens), c: select(palette, categories),
    trail: {
      brush: appearance.trailBrush, color: appearance.trailColor, accent: appearance.trailAccent,
      width: appearance.trailWidth, lifetime: appearance.trailLifetime,
      glow: appearance.glowColor, glowBlur: appearance.glowBlur,
    },
    hint: { bg: appearance.hintBackground, fg: appearance.hintColor, border: appearance.hintBorder, font: appearance.hintFont },
  })
}
if (!skins.length) throw new Error(`No skin manifests in ${presetsDir}`)
await writeFile(output, `${JSON.stringify(skins, null, 2)}\n`)
console.log(`Synced ${skins.length} skin previews`)
