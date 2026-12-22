import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const css = readFileSync('src/shared/styles/daywise-theme.css', 'utf8')
const definitions = new Set(
  [...css.matchAll(/(--dw-[\w-]+):/g)].map((match) => match[1])
)
const dark =
  css.match(/\[data-daywise-theme='dark'\] \{([\s\S]*?)\}/)?.[1] ?? ''
const light =
  css.match(/\[data-daywise-theme='light'\] \{([\s\S]*?)\}/)?.[1] ?? ''
const palette = (text) =>
  [...text.matchAll(/(--dw-[\w-]+):/g)].map((match) => match[1]).sort()
assert.ok(palette(dark).length > 0, 'Dark palette missing')
assert.deepEqual(
  palette(dark),
  palette(light),
  'Light and dark palette tokens must match'
)

function verify(path) {
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    const file = join(path, entry.name)
    if (entry.isDirectory()) verify(file)
    else if (/\.(css|ts|tsx)$/.test(file)) {
      const content = readFileSync(file, 'utf8')
      for (const match of content.matchAll(/var\((--dw-[\w-]+)/g)) {
        // Component-local row background can be scoped to a row.
        assert.ok(
          definitions.has(match[1]) || match[1] === '--dw-row-surface',
          `Undefined Daywise token ${match[1]} in ${file}`
        )
      }
    }
  }
}

verify('src')
console.info('Daywise theme palettes and token references are consistent.')
