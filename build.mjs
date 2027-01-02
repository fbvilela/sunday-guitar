// Builds the static site in docs/ from the chart PDFs. Needs Playwright and Google Chrome.
// node build.mjs <every PDF in build/songs.js>
// Each page becomes two finished pictures, chords and numbers. They are encrypted, as the site is public.
// The key stays in ~/.config/sunday-guitar/key and is the end of the private link.
import assert from 'node:assert/strict'
import { webcrypto } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { extname } from 'node:path'
import { crc32, deflateSync } from 'node:zlib'
import { chromium } from 'playwright'
import { songs } from './build/songs.js'

const folder = `${homedir()}/.config/sunday-guitar`
if (!existsSync(`${folder}/key`)) {
  mkdirSync(folder, { recursive: true, mode: 0o700 })
  writeFileSync(`${folder}/key`, Buffer.from(webcrypto.getRandomValues(new Uint8Array(32))).toString('base64url'), { mode: 0o600 })
}
const secret = Buffer.from(readFileSync(`${folder}/key`, 'utf8').trim(), 'base64url')
const key = await webcrypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['encrypt'])

// Runs in the page. Returns the numbers shown and any layout faults, without lyric text.
function inspect() {
  const faults = []
  const labels = []
  document.querySelectorAll('.page').forEach((page, i) => {
    const canvas = page.querySelector('canvas')
    const scale = canvas.width / page.querySelector('svg').viewBox.baseVal.width
    const pixels = canvas.getContext('2d')
    const boxes = []
    page.querySelectorAll('text').forEach(text => {
      const label = text.textContent
      labels.push(label)
      const cover = text.previousElementSibling.getBBox()
      // The pixels under the cover's edge must be blank. Ink there would mean a clipped lyric or line,
      // or part of a chord left showing.
      const [x, y] = [cover.x, cover.y].map(value => Math.floor(value * scale))
      const [right, bottom] = [cover.x + cover.width, cover.y + cover.height].map(value => Math.floor(value * scale))
      const edges = [[x, y, right - x + 1, 1], [x, bottom, right - x + 1, 1], [x, y, 1, bottom - y + 1], [right, y, 1, bottom - y + 1]]
      if (edges.some(edge => pixels.getImageData(...edge).data.some(value => value < 235))) {
        faults.push(`page ${i + 1}: the cover for ${label} cuts through ink`)
      }
      const box = text.getBBox()
      if (boxes.some(other => Math.abs(other.y - box.y) < 8 && other.x < box.x + box.width && box.x < other.x + other.width)) {
        faults.push(`page ${i + 1}: ${label} overlaps another number`)
      }
      boxes.push(box)
    })
  })
  return { faults, labels }
}

const WIDTH = 2040 // About the sharpest that an iPad can show.
const HEIGHT = 2640

// Runs in the page. Resizes a picture and reduces it to its 256 most used colours.
async function shrink([png, width, height]) {
  const source = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob())
  const context = new OffscreenCanvas(width, height).getContext('2d', { alpha: false })
  context.imageSmoothingQuality = 'high'
  context.drawImage(source, 0, 0, width, height)
  const { data } = context.getImageData(0, 0, width, height)
  // 16 steps per channel are enough for smooth edges on text.
  const colours = new Uint16Array(width * height)
  const uses = new Map()
  for (let i = 0; i < colours.length; i++) {
    const [r, g, b] = [0, 1, 2].map(channel => Math.round(data[i * 4 + channel] / 17))
    colours[i] = r << 8 | g << 4 | b
    uses.set(colours[i], (uses.get(colours[i]) ?? 0) + 1)
  }
  const channels = colour => [colour >> 8, colour >> 4 & 15, colour & 15]
  const palette = [...uses.keys()].sort((a, b) => uses.get(b) - uses.get(a)).slice(0, 256)
  const distance = (a, b) => channels(a).reduce((sum, value, i) => sum + (value - channels(b)[i]) ** 2, 0)
  const index = new Map([...uses.keys()].map(colour =>
    [colour, palette.reduce((best, other, i) => distance(colour, other) < distance(colour, palette[best]) ? i : best, 0)]))
  let pixels = ''
  for (const colour of colours) pixels += String.fromCharCode(index.get(colour))
  return { palette: palette.flatMap(channels).map(value => value * 17), pixels: btoa(pixels) }
}

// Writes a PNG that stores each pixel as a number in a colour list.
function encodePng({ palette, pixels }) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data])
    const ends = Buffer.alloc(8)
    ends.writeUInt32BE(data.length, 0)
    ends.writeUInt32BE(crc32(body), 4)
    return Buffer.concat([ends.subarray(0, 4), body, ends.subarray(4)])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(WIDTH, 0)
  header.writeUInt32BE(HEIGHT, 4)
  header.set([8, 3], 8) // 8 bits per pixel, with a palette
  const source = Buffer.from(pixels, 'base64')
  const rows = Buffer.alloc((WIDTH + 1) * HEIGHT) // Each row starts with a 0: no filter.
  for (let y = 0; y < HEIGHT; y++) source.copy(rows, y * (WIDTH + 1) + 1, y * WIDTH, (y + 1) * WIDTH)
  return Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'), chunk('IHDR', header),
    chunk('PLTE', Buffer.from(palette)), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2' }
const browser = await chromium.launch({ channel: 'chrome' })

// Returns the song's id and, for each mode, a PNG of each page.
async function renderChart(path) {
  // Some chords sit a hair above the lyrics. At 5 times size there is always a clear pixel between them.
  const page = await browser.newPage({ viewport: { width: 612, height: 792 }, deviceScaleFactor: 5 })
  await page.route('**/*', route => {
    const { pathname } = new URL(route.request().url())
    route.fulfill({ contentType: types[extname(pathname)], body: readFileSync(`build${pathname}`) })
  })
  await page.goto('http://build.test/render.html')
  const id = await page.evaluate(pdf => window.render(pdf), readFileSync(path).toString('base64'))
  assert.ok(id, `${path} is not in build/songs.js`)
  const { faults, labels } = await page.evaluate(inspect)
  assert.deepEqual(faults, [], path)
  console.log(id, labels.length, 'numbers')
  const pictures = {}
  for (const mode of ['chords', 'numbers']) {
    await page.evaluate(mode => { document.body.className = mode }, mode)
    pictures[mode] = []
    for (const sheet of await page.locator('.page').all()) {
      const png = (await sheet.screenshot()).toString('base64')
      pictures[mode].push(encodePng(await page.evaluate(shrink, [png, WIDTH, HEIGHT])))
    }
  }
  return [id, pictures]
}

async function encrypt(bytes) {
  const iv = webcrypto.getRandomValues(new Uint8Array(12))
  return Buffer.concat([iv, Buffer.from(await webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes))]).toString('base64')
}

const charts = new Map(await Promise.all(process.argv.slice(2).map(renderChart)))
for (const { id, title } of songs) assert.ok(charts.has(id), `the PDF for ${title} is missing`)

// Plain PDFs of the set, to keep on the iPad in case the internet is down. dist/ is not published.
mkdirSync('dist', { recursive: true })
await Promise.all(['chords', 'numbers'].map(async mode => {
  const page = await browser.newPage()
  const pictures = songs.flatMap(({ id }) => charts.get(id)[mode])
  await page.setContent('<style>@page { size: 612pt 792pt; margin: 0 } body { margin: 0 } img { display: block; width: 612pt; height: 792pt; break-after: page } img:last-child { break-after: auto }</style>' +
    pictures.map(picture => `<img src="data:image/png;base64,${picture.toString('base64')}">`).join(''))
  await page.pdf({ path: `dist/Sunday set - ${mode}.pdf`, preferCSSPageSize: true, printBackground: true })
}))
await browser.close()

let html = ''
for (const { id, title, key } of songs) {
  const { chords, numbers } = charts.get(id)
  html += `<section id="${id}" class="chords">
<header><h2>${title.replace('&', '&amp;')}</h2><span>Key ${key}</span><select aria-label="Show"><option value="chords">Chords</option><option value="numbers">Nashville numbers</option></select></header>
`
  for (const i of chords.keys()) {
    const image = async (mode, picture) => `<img class="${mode}" decoding="sync" alt="${title.replace('&', '&amp;')}, page ${i + 1}, ${mode}" data-picture="${await encrypt(picture)}">`
    html += `<div class="page">${await image('chords', chords[i])}${await image('numbers', numbers[i])}</div>\n`
  }
  html += '</section>\n'
}
writeFileSync('docs/index.html', readFileSync('build/template.html', 'utf8').replace('<!-- songs -->\n', () => html).replace('<!-- time -->', new Date().toLocaleString('en-AU')))
