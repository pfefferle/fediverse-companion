import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { firefoxText, FIREFOX_NAME, NAME } from '../scripts/firefox.js'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')

// Every place that shows the name, so that both builds agree on it.
const NAMED = ['manifest.json', 'client.json', 'src/constants.js', 'src/background.js', 'src/offscreen.html', 'src/popup/popup.html', 'src/actions.js', 'src/auth/client-identity.js']

test('the source has the main name and the Firefox build has FediFox', () => {
  for (const path of NAMED) {
    assert.ok(read(path).includes(NAME), path)
    assert.ok(firefoxText(read(path)).includes(FIREFOX_NAME), path)
    assert.ok(!firefoxText(read(path)).includes(NAME), path)
  }
})

test('no source file has the Firefox name in it', () => {
  const src = readdirSync(new URL('src/', root), { recursive: true }).filter((file) => /\.(js|html|css)$/.test(file))
  for (const path of ['manifest.json', 'client.json', ...src.map((file) => `src/${file}`)]) {
    assert.ok(!read(path).includes(FIREFOX_NAME), path)
  }
})

test('the Firefox manifest only differs in the name', () => {
  const manifest = JSON.parse(read('manifest.json'))
  const firefox = JSON.parse(firefoxText(read('manifest.json')))
  assert.equal(manifest.name, NAME)
  assert.equal(firefox.name, FIREFOX_NAME)
  assert.equal(firefox.browser_specific_settings.gecko.id, 'fedifox@pfefferle.org')
  assert.deepEqual(JSON.parse(JSON.stringify(firefox).replaceAll(FIREFOX_NAME, NAME)), manifest)
})
