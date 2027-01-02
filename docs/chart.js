import { songs } from './songs.js?v=10'
import { findChords } from './chords.js?v=10'
import { drawPage, openPdf, readPage } from './pdf.js?v=10'
import { fontScale, numbersLayer } from './numbers.js?v=10'
import { openLibrary } from './library.js?v=10'

const BAR = 60
const main = document.querySelector('main')
const status = document.getElementById('status')
const sections = new Map(songs.map(song => [song, addSection(song)]))
const open = new Map()

function addSection(song) {
  const section = document.createElement('section')
  section.innerHTML = `
    <header>
      <h2>${song.title}</h2><span class="key">Key ${song.key}</span>
      <label>Show <select>
        <option value="chords">Chords</option>
        <option value="numbers">Nashville numbers</option>
      </select></label>
    </header>
    <div class="pages"></div>`
  const select = section.querySelector('select')
  const saved = `mode:${song.id}`
  try {
    select.value = localStorage.getItem(saved) ?? 'chords'
  } catch {
    // Without storage, each visit starts with chords.
  }
  section.dataset.mode = select.value
  select.onchange = () => {
    section.dataset.mode = select.value
    try {
      localStorage.setItem(saved, select.value)
    } catch {
      say('This choice could not be saved on this device.')
    }
  }
  main.append(section)
  return section
}

function say(...messages) {
  status.textContent = messages.join('\n')
}

// Reads the chart and lays out its pages. drawPages fills them in.
async function show(song, pdf) {
  const contents = await Promise.all(pdf.pages.map(readPage))
  const chords = findChords(contents)
  await document.fonts.load(`bold 16px ${song.font}`)
  const scale = fontScale(chords.flat(), song.font)
  const pages = pdf.pages.map((page, i) => {
    const size = page.getViewport({ scale: 1 })
    const element = document.createElement('div')
    element.className = 'page'
    element.style.setProperty('--ratio', size.height / size.width)
    element.append(numbersLayer(chords[i], size, scale, song))
    return { page, element }
  })
  sections.get(song).querySelector('.pages').replaceChildren(...pages.map(page => page.element))
  open.set(song, pages)
}

let drawing = 0

// Draws every page at the screen's resolution. A newer call takes over from an older one.
async function drawPages() {
  const turn = ++drawing
  for (const { page, element } of songs.flatMap(song => open.get(song) ?? [])) {
    try {
      const [width, height] = [element.clientWidth, element.clientHeight].map(length => Math.round(length * devicePixelRatio))
      const canvas = await drawPage(page, width, height)
      if (turn !== drawing) return
      const old = element.querySelector('canvas')
      element.prepend(canvas)
      if (old) {
        old.remove()
        // Safari limits total canvas memory and is slow to free it. An empty canvas frees it now.
        old.width = old.height = 0
      }
    } catch (error) {
      if (turn !== drawing) return
      throw error
    }
  }
}

document.getElementById('dismiss').onclick = () => say()

// Opens every chart. Returns a message for each problem.
async function showAll() {
  let load
  try {
    load = await openLibrary()
  } catch (error) {
    console.error(error)
    return ['This link is incomplete. Open the full private link again.']
  }
  if (!load) return ['Open your private link once on this device to see the charts.']
  return Promise.all(songs.map(async song => {
    try {
      await show(song, await openPdf(await load(song)))
    } catch (error) {
      console.error(error)
      return error.name === 'OperationError'
        ? 'This link does not open these charts. Open the full private link again.'
        : `${song.title} could not be loaded. Check the connection and reload.`
    }
  }))
}

// The reading position is the page under the song's bar and how far down it the bar is.
let width = innerWidth
let place

function keepPlace() {
  // A rotation may deliver a scroll event before resize. Keep the old place until resize.
  if (width !== innerWidth) return
  const boxes = [...main.querySelectorAll('.page')].map(page => page.getBoundingClientRect())
  const index = boxes.findLastIndex(box => box.top <= BAR)
  place = index < 0 ? null : { index, down: (BAR - boxes[index].top) / boxes[index].height }
}

function returnTo(place) {
  const box = main.querySelectorAll('.page')[place?.index]?.getBoundingClientRect()
  if (box) scrollBy(0, box.top + place.down * box.height - BAR)
}

function savePlace() {
  history.replaceState(place, '')
}

addEventListener('resize', () => {
  if (width === innerWidth) return
  width = innerWidth
  returnTo(place)
  drawPages()
})

history.scrollRestoration = 'manual'
say('Opening…')
say(...new Set((await showAll()).filter(Boolean)))
returnTo(history.state)
keepPlace()
addEventListener('scroll', keepPlace, { passive: true })
addEventListener('scrollend', savePlace)
addEventListener('pagehide', savePlace)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) savePlace()
})
await drawPages()
