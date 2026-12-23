import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const [vault, folder] = process.argv.slice(2)
const booksDir = path.join(vault, folder)
const vaultFiles = fs.readdirSync(vault, { recursive: true })
fs.mkdirSync('public/covers', { recursive: true })

const unlink = value => String(value).replace(/^!?\[\[|\]\]$/g, '')

function getCover(value) {
  if (!value) return ''
  if (/^https?:/.test(value)) return value
  const name = path.basename(unlink(value).split('|')[0])
  const found = vaultFiles.find(file => path.basename(file) === name)
  if (!found) return ''
  fs.copyFileSync(path.join(vault, found), path.join('public/covers', name))
  return `/covers/${encodeURI(name).replaceAll('#', '%23')}`
}

// Reads the "Reading Journey" section; the latest entry wins
function getProgress(content, pages) {
  const section = content.split(/^#{1,6}\s+Reading Journey\s*$/m)[1]?.split(/^#{1,6}\s/m)[0]
  if (!section) return null
  let progress = null
  for (const line of section.split('\n')) {
    const entry = line.match(/\d{4}-\d{2}-\d{2}:\s*(.+)/)?.[1].trim()
    if (!entry) continue
    if (/^started/i.test(entry)) progress = 0
    else if (/^finished/i.test(entry)) progress = 100
    else {
      const [, value, percent] = entry.match(/(\d+(?:\.\d+)?)\s*(%?)\s*$/) ?? []
      if (!value) continue
      if (percent) progress = Number(value)
      else if (pages) progress = (Number(value) / pages) * 100
    }
  }
  return progress === null ? null : Math.min(100, Math.round(progress))
}

const books = fs.readdirSync(booksDir)
  .filter(file => file.endsWith('.md'))
  .map(file => {
    const { data, content } = matter(fs.readFileSync(path.join(booksDir, file), 'utf8'))
    const heading = content.match(/^#{1,6}\s+(.+)$/m)?.[1]
    return {
      title: data.title ?? heading ?? path.basename(file, '.md'),
      authors: [data.author ?? []].flat().map(a => unlink(a).split('|').pop()),
      cover: getCover(data.cover),
      pages: data.pages ?? null,
      rating: data.rating ?? null,
      lists: [data.lists ?? []].flat(),
      progress: getProgress(content, data.pages),
    }
  })

fs.writeFileSync('src/content/books.json', JSON.stringify(books, null, 2))
console.log(`Synced ${books.length} books`)
fs.writeFileSync('src/content/sync.json', JSON.stringify({ syncedAt: new Date().toISOString() }))
