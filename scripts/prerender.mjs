// Runs after the two Vite builds. Puts the home page's rendered HTML into
// dist/index.html so the page reads before (and without) its script.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const server = new URL('../dist-ssr/', import.meta.url)

const { render } = await import(new URL('entry-server.js', server).href)
const html = await readFile(page, 'utf8')
const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in dist/index.html`)

await writeFile(page, html.replace(placeholder, () => `<div id="root">${render()}</div>`))
await rm(server, { recursive: true })
console.log('prerender: dist/index.html')
