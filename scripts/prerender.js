// Writes a pre-rendered HTML file for every page, plus 404.html and
// sitemap.xml, into dist using the server build in dist-ssr.
// Run by `npm run build` after both Vite builds.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const server = path.join(root, 'dist-ssr')

const { prerender } = await import(pathToFileURL(path.join(server, 'entry-server.js')).href)
const files = prerender(fs.readFileSync(path.join(dist, 'index.html'), 'utf8'))

for (const { file, content } of files) {
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}
fs.rmSync(server, { recursive: true, force: true })
console.log(`Pre-rendered ${files.length} files into dist`)
