import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../.prerender/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const html = await readFile(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('Portfolio root element is missing from the build.')
await writeFile(file, html.replace(marker, () => `<div id="root">${render()}</div>`))
await rm(new URL('../.prerender', import.meta.url), { recursive: true, force: true })
