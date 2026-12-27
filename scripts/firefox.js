// Builds the Firefox add-on into dist/firefox: the same files as the source,
// under the name FediFox.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

export const NAME = 'Fediverse Companion'
export const FIREFOX_NAME = 'FediFox'
export const FILES = ['manifest.json', 'src', 'icons', 'client.json', 'package.json', 'README.md', 'LICENSE']

export const firefoxText = (text) => text.replaceAll(NAME, FIREFOX_NAME)

async function build () {
  const out = join(root, 'dist', 'firefox')
  await rm(out, { recursive: true, force: true })
  await mkdir(out, { recursive: true })
  for (const file of FILES) await cp(join(root, file), join(out, file), { recursive: true })
  // The README explains both names, so it stays as it is.
  const named = (await readdir(out, { recursive: true })).filter((file) => /\.(js|json|html)$/.test(file))
  for (const file of named) {
    const path = join(out, file)
    await writeFile(path, firefoxText(await readFile(path, 'utf8')))
  }
  console.log(`built ${out}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await build()
