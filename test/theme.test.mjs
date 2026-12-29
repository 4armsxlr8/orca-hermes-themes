import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename } from 'node:path'
import test from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url))
const json = path => JSON.parse(read(path))
const manifest = () => json('orca-plugin.json')
const variants = ['dark', 'light']
const names = ['Hermes Portal Dark', 'Hermes Portal Light']
const fields = `background foreground card popover muted muted-foreground
  secondary secondary-foreground accent border input ring sidebar sidebar-border diff-removed chat-user-message`.split(/\s+/)
const portal = {
  dark: '101220 f2f2f2 17162a 202033 1f202c a1a1ab 1f202c f2f2f2 1f202c 2b2c3e 414258 8585ff 0c0e1b 292a3d f0949e 17162a',
  light: 'f2f2f2 171719 fafafa fafafa e8e8e8 62626b e5e5e5 303037 e8e8e8 d8d8d8 c5c5c5 0000f2 eeeeee d8d8d8 b3293d e5e5e5'
}

const publicTokens = `
  background editor-surface foreground card card-foreground popover popover-foreground primary
  primary-foreground secondary secondary-foreground muted muted-foreground accent accent-foreground
  border floating-border menu-separator input ring chart-1 chart-2 chart-3 chart-4 chart-5 sidebar
  sidebar-foreground sidebar-primary sidebar-primary-foreground sidebar-accent
  sidebar-accent-foreground sidebar-border sidebar-ring worktree-sidebar
  worktree-sidebar-foreground worktree-sidebar-accent worktree-sidebar-accent-foreground
  worktree-sidebar-border worktree-sidebar-section-divider worktree-sidebar-ring
  worktree-sidebar-active worktree-sidebar-active-border host-badge host-badge-foreground tab-bar
  tab-active tab-active-foreground tab-inactive tab-inactive-foreground split-divider
  split-divider-hover chat-user-message chat-bold-foreground chat-muted-foreground chat-inline-code
  chat-inline-code-foreground chat-inline-code-border chat-code-block chat-selection
  chat-selection-foreground text-link theme-accent-foreground editor-selection diff-added
  diff-added-background diff-added-emphasis diff-added-gutter diff-removed diff-removed-background
  diff-removed-emphasis diff-removed-gutter git-decoration-added git-decoration-modified
  git-decoration-deleted git-decoration-renamed git-decoration-untracked git-decoration-copied
  git-decoration-ignored
`.trim().split(/\s+/)

test('Orca data manifest has two app and two terminal themes without grants', () => {
  const m = manifest()
  assert.equal(m.manifestVersion, 2)
  assert.equal(m.execution, 'data')
  assert.equal(m.id, 'hermes-themes')
  assert.equal(m.name, 'Hermes Themes for Orca')
  assert.equal(m.description, 'Unofficial community ports of Hermes Desktop themes for Orca — starting with Hermes Portal Dark and Light app and terminal palettes. Not affiliated with or endorsed by Nous Research.')
  assert.doesNotMatch(m.id, /^orca-/)
  for (const key of ['publisher', 'main', 'pluginApi']) assert.ok(!(key in m), key)
  assert.deepEqual(m.capabilities ?? [], [])
  assert.deepEqual(m.engines, { orca: '>=1.4.246' })
  assert.equal(m.version, '1.0.1')
  assert.equal(m.license, 'MIT')
  assert.deepEqual(m.author, { name: 'Gen', url: 'https://github.com/4armsxlr8' })
  assert.equal(m.repository, 'https://github.com/4armsxlr8/orca-hermes-themes')
  assert.equal(m.homepage, m.repository)
  const readme = read('README.md').toString()
  assert.ok(readme.startsWith('# ' + m.name + '\n'))
  assert.ok(readme.includes(`[${m.name}](${m.repository}) v${m.version} `))
  assert.ok(readme.includes('orca plugin install 4armsxlr8/orca-hermes-themes'))
  assert.deepEqual(Object.keys(m.contributes).sort(), ['terminalThemes', 'themes'])
  for (const group of Object.values(m.contributes)) {
    assert.deepEqual(group.map(t => t.title).sort(), names)
    for (const [i, mode] of variants.entries()) {
      assert.equal(group.find(t => t.title === names[i]).id, 'hermes-portal-' + mode)
    }
  }
})

test('The package credits the port and upstream without leaking a local identity', () => {
  const notice = /unofficial community port.*not affiliated with or endorsed by Nous Research/is
  assert.match(manifest().description, notice)
  for (const text of [read('README.md').toString(), read('LICENSE').toString()]) {
    assert.match(text, /NousResearch\/hermes-agent/)
    assert.match(text, notice)
  }
  const license = read('LICENSE').toString()
  for (const owner of ['2025 Nous Research', '2026 Gen (4armsxlr8)']) {
    assert.ok(license.includes('Copyright (c) ' + owner))
  }
  const username = basename(homedir()).toLowerCase()
  function scan(dir) {
    for (const item of readdirSync(new URL('../' + dir, import.meta.url), { withFileTypes: true })) {
      if (['.git', '.orca', 'node_modules'].includes(item.name)) continue
      const path = dir + item.name
      if (item.isDirectory()) scan(path + '/')
      else if (item.isFile()) {
        const text = path + '\n' + read(path).toString()
        assert.doesNotMatch(text, /\/Users\/|\/home\/|[A-Z]:\\Users\\/i)
        if (username.length >= 8) assert.ok(!text.toLowerCase().replace(/[ ._-]/g, '').includes(username), path)
      }
    }
  }
  scan('')
})

test('Catalog uses the approved winged orca PNG icon', () => {
  const { icon } = manifest()
  assert.equal(icon, 'assets/icon.png')
  const png = read(icon)
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(png.toString('ascii', 12, 16), 'IHDR')
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20)
  assert.equal(w, h)
  assert.ok(w >= 128)
  assert.ok(png.length <= 256 * 1024)
  const approvedIcon = '9f4e613013b0796c86c85a573a5dfe8129273d71523a082586d4e4be6bb76068'
  assert.equal(createHash('sha256').update(png).digest('hex'), approvedIcon)
})

test('Catalog and README show the approved 1600×1000 Cobalt Wing cover', () => {
  const { cover } = manifest()
  assert.equal(cover.path, 'assets/cover.webp')
  assert.match(cover.alt, /Hermes Themes/)
  assert.match(cover.alt, /cobalt-blue wings/i)
  assert.ok(read('README.md').toString().includes(`![${cover.alt}](${cover.path})`))
  const webp = read(cover.path)
  assert.ok(webp.length <= 1024 * 1024)
  assert.equal(webp.toString('ascii', 0, 4), 'RIFF')
  assert.equal(webp.toString('ascii', 8, 16), 'WEBPVP8L')
  assert.equal(webp[20], 0x2f)
  const dimensions = webp.readUInt32LE(21)
  assert.equal((dimensions & 0x3fff) + 1, 1600)
  assert.equal(((dimensions >>> 14) & 0x3fff) + 1, 1000)
  const approvedCover = '1a3b55f315f9c87370d490aad596205dae68175c2329c064f8789244cf20f141'
  assert.equal(createHash('sha256').update(webp).digest('hex'), approvedCover)
})

function rgb(hex) {
  assert.match(hex, /^#[\da-f]{6}([\da-f]{2})?$/i)
  return hex.slice(1).match(/../g).map(byte => parseInt(byte, 16) / 255)
}

function luminance(color, under) {
  const [r, g, b, a = 1] = rgb(color)
  const base = a === 1 ? [0, 0, 0] : rgb(under)
  const linear = [r, g, b].map((channel, i) => {
    const v = channel * a + base[i] * (1 - a)
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722
}

function readable(text, surface, under, minimum = 4.5) {
  const a = luminance(text), b = luminance(surface, under)
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  assert.ok(ratio >= minimum, `${text} on ${surface} has contrast ${ratio} below ${minimum}`)
}

for (const [i, mode] of variants.entries()) {
  const expected = Object.fromEntries(fields.map((name, j) => [name, '#' + portal[mode].split(' ')[j]]))
  function theme(group) {
    const { path } = manifest().contributes[group].find(t => t.title === names[i])
    assert.ok(read(path).length <= 16384)
    const data = json(path)
    assert.equal(data.schemaVersion, 1)
    assert.equal(group === 'themes' ? data.base : data.mode, mode)
    return data
  }

  test(mode + ' preserves Portal colors and covers Orca app tokens', () => {
    const { tokens } = theme('themes')
    for (const name of publicTokens) rgb(tokens['--' + name])
    for (const [name, hex] of Object.entries(expected)) assert.equal(tokens['--' + name], hex, name)
    assert.equal(tokens['--worktree-sidebar'], expected.sidebar)
    assert.equal(tokens['--git-decoration-deleted'], expected['diff-removed'])
  })

  if (mode === 'dark') {
    test('dark surfaces step up from sidebar to stage, card and floating menu', () => {
      const { tokens } = theme('themes')
      const surfaces = ['--sidebar', '--background', '--card', '--popover']
      for (const [i, name] of surfaces.slice(1).entries()) {
        assert.ok(luminance(tokens[name]) > luminance(tokens[surfaces[i]]), name)
      }
      for (const name of ['--tab-bar', '--tab-inactive']) assert.equal(tokens[name], expected.sidebar)
      for (const name of ['--tab-active', '--sidebar-accent', '--worktree-sidebar-accent']) {
        assert.equal(tokens[name], expected.accent, name)
      }
      assert.equal(tokens['--editor-surface'], expected.background)
      assert.equal(tokens['--chat-code-block'], expected.card)
      assert.equal(tokens['--worktree-sidebar-active'], '#161543')
    })
  }

  test(mode + ' uses cobalt buttons with white labels and readable brand ink', () => {
    const { tokens } = theme('themes')
    const fills = ['--primary', '--sidebar-primary']
    const ink = ['--text-link', '--ring', '--sidebar-ring', '--worktree-sidebar-ring', '--chat-inline-code-foreground']
    if (mode === 'dark') {
      fills.push('--host-badge')
      ink.push('--worktree-sidebar-active-border')
    }
    for (const name of fills) {
      assert.equal(tokens[name], '#0000f2', name)
      assert.equal(tokens[name + '-foreground'], '#f2f2f2', name + '-foreground')
      readable(tokens[name + '-foreground'], tokens[name])
    }
    for (const name of ink) assert.equal(tokens[name], expected.ring, name)
    readable(tokens['--text-link'], tokens['--sidebar'])
    readable(tokens['--worktree-sidebar-ring'], tokens['--worktree-sidebar-active'], tokens['--worktree-sidebar'], 3)
  })

  test(mode + ' text, selections, status, diffs and syntax meet AA contrast', () => {
    const { tokens, tokenColors } = theme('themes')
    const c = name => tokens['--' + name]
    const bg = c('background'), editor = c('editor-surface')
    for (const name of publicTokens.filter(k => k.endsWith('-foreground'))) {
      const root = name.slice(0, -'-foreground'.length)
      const surface = { 'theme-accent': 'text-link', 'chat-muted': 'background', 'chat-bold': 'background' }[root] ?? root
      readable(c(name), c(surface), bg)
    }
    for (const surface of [bg, editor, c('card'), c('chat-code-block'), c('chat-user-message')]) {
      for (const text of ['foreground', 'muted-foreground', 'text-link', 'chat-bold-foreground', 'chat-muted-foreground']) {
        readable(c(text), surface)
      }
    }
    readable(c('text-link'), c('chat-inline-code'), bg)
    readable(c('worktree-sidebar-foreground'), c('worktree-sidebar-active'), c('worktree-sidebar'))
    readable(c('foreground'), c('editor-selection'), editor)
    readable(c('ring'), bg, undefined, 3)
    for (const name of publicTokens.filter(k => k.startsWith('git-decoration-'))) readable(c(name), c('sidebar'))
    for (const diff of ['diff-added', 'diff-removed']) {
      readable(c(diff), bg)
      for (const fill of ['background', 'emphasis', 'gutter']) {
        readable(c('foreground'), c(diff + '-' + fill), editor)
        readable(c(diff), c(diff + '-' + fill), c('chat-code-block'))
      }
    }
    const scopes = tokenColors.flatMap(rule => rule.scope)
    for (const scope of ['comment', 'keyword', 'string', 'constant.numeric', 'entity.name.function', 'entity.name.type', 'variable']) {
      assert.ok(scopes.includes(scope), scope)
    }
    for (const { settings } of tokenColors) {
      if (settings.foreground) {
        readable(settings.foreground, editor)
        readable(settings.foreground, c('chat-code-block'))
        readable(settings.foreground, c('editor-selection'), editor)
      }
    }
  })

  test(mode + ' terminal has Portal colors and 16 distinct readable ANSI inks', () => {
    const { terminal: t } = theme('terminalThemes')
    assert.equal(t.background, expected.background)
    assert.equal(t.foreground, expected.foreground)
    assert.equal(t.cursor, expected.ring)
    assert.equal(t.red, expected['diff-removed'])
    const normal = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
    const ansi = normal.flatMap(k => [t[k], t['bright' + k[0].toUpperCase() + k.slice(1)]])
    for (const ink of [t.foreground, t.bold, t.cursor, ...ansi]) readable(ink, t.background)
    assert.equal(new Set(ansi.map(color => color.toLowerCase())).size, 16)
    readable(t.cursorAccent, t.cursor)
    readable(t.selectionForeground, t.selectionBackground, t.background)
  })
}
