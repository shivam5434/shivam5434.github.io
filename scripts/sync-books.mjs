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
  return `/covers/${encodeURIComponent(name)}`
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
    }
  })

fs.writeFileSync('src/content/books.json', JSON.stringify(books, null, 2))
console.log(`Synced ${books.length} books`)
