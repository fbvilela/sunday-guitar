import { songs, identify } from './songs.js?v=8'
import { findChords } from './chords.js?v=8'
import { drawPage, openPdf, pageText, readPage } from './pdf.js?v=8'
import { fontScale, numbersLayer } from './numbers.js?v=8'
import * as store from './store.js?v=8'

const BAR = 60
const main = document.querySelector('main')
const input = document.getElementById('files')
const status = document.getElementById('status')
const sections = new Map(songs.map(song => [song, addSection(song)]))
const open = new Map()

function addSection(song) {
  const section = document.createElement('section')
  section.dataset.mode = 'chords'
  section.innerHTML = `
    <header>
      <h2>${song.title}</h2><span class="key">Key ${song.key}</span>
      <label>Show <select>
        <option value="chords">Chords</option>
        <option value="numbers">Nashville numbers</option>
      </select></label>
    </header>
    <div class="pages"></div>`
  section.querySelector('select').onchange = event => {
    section.dataset.mode = event.target.value
    store.save(`mode:${song.id}`, event.target.value).catch(() => say('This choice could not be saved on this device.'))
  }
  main.append(section)
  showMissing(section)
  return section
}

function showMissing(section) {
  section.querySelector('.pages').innerHTML = '<p class="missing">This chart is not on this device yet. Tap Choose PDFs and pick its PDF.</p>'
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
  const removeButton = document.createElement('button')
  removeButton.className = 'remove'
  removeButton.textContent = 'Remove this PDF'
  removeButton.onclick = () => removeSong(song)
  sections.get(song).querySelector('.pages').replaceChildren(...pages.map(page => page.element), removeButton)
  const previous = open.get(song)
  open.set(song, { pages, close: pdf.close })
  previous?.close()
}

let drawing = 0

// Draws every page at the screen's resolution. A newer call takes over from an older one.
async function drawPages() {
  const turn = ++drawing
  for (const { page, element } of songs.flatMap(song => open.get(song)?.pages ?? [])) {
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

async function removeSong(song) {
  if (!confirm(`Remove ${song.title} from this device?`)) return
  try {
    await store.remove(`pdf:${song.id}`)
  } catch {
    say(`${song.title} is closed, but this device's storage could not be reached. If a copy was saved, it will open again next time.`)
  }
  const { close } = open.get(song)
  open.delete(song)
  showMissing(sections.get(song))
  drawPages()
  close()
}

// Shows and saves one chosen file. Returns a message if something went wrong.
async function addFile(file) {
  let bytes, pdf, song
  try {
    bytes = await file.arrayBuffer()
    pdf = await openPdf(bytes)
    song = identify(await pageText(pdf.pages[0]))
    if (song) await show(song, pdf)
  } catch (error) {
    console.error(error)
    pdf?.close()
    return `${file.name} could not be read as a PDF.`
  }
  if (!song) {
    pdf.close()
    return `${file.name} is not one of these charts: ${songs.map(({ title, key }) => `${title} in ${key}`).join(', ')}.`
  }
  try {
    await store.save(`pdf:${song.id}`, bytes)
  } catch {
    return `${song.title} is open, but could not be saved. You will need to choose it again next time.`
  }
}

document.getElementById('dismiss').onclick = () => say()

input.onchange = async () => {
  const files = [...input.files]
  input.disabled = true
  say('Opening…')
  const problems = []
  for (const file of files) problems.push(await addFile(file))
  say(...problems.filter(Boolean))
  input.value = ''
  input.disabled = false
  // Ask the browser not to clear the saved charts when it needs space.
  navigator.storage?.persist?.()
  drawPages()
}

async function restoreSong(song) {
  let bytes, mode
  try {
    [bytes, mode] = await Promise.all([store.load(`pdf:${song.id}`), store.load(`mode:${song.id}`)])
  } catch (error) {
    console.error(error)
    return 'This device\'s storage could not be reached. Charts will still open, but you may need to choose them each time.'
  }
  if (mode) sections.get(song).dataset.mode = sections.get(song).querySelector('select').value = mode
  try {
    if (bytes) await show(song, await openPdf(bytes))
  } catch (error) {
    console.error(error)
    return `The saved copy of ${song.title} could not be opened. Choose its PDF again.`
  }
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
say(...new Set((await Promise.all(songs.map(restoreSong))).filter(Boolean)))
returnTo(history.state)
keepPlace()
addEventListener('scroll', keepPlace, { passive: true })
addEventListener('scrollend', savePlace)
addEventListener('pagehide', savePlace)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) savePlace()
})
input.disabled = false
await drawPages()
