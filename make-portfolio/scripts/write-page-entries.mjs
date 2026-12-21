import { copyFile, mkdir } from 'node:fs/promises'

// Static hosts do not rewrite route URLs to the SPA entry point.
const output = new URL('../dist/', import.meta.url)
const entry = new URL('index.html', output)
for (const route of ['about', 'work', 'projects', 'writing', 'shelf', 'connect']) {
  const directory = new URL(`${route}/`, output)
  await mkdir(directory, { recursive: true })
  await copyFile(entry, new URL('index.html', directory))
}
