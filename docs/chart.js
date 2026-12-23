import song from './song.js?v=4'
import { shiftKey, transpose } from './transpose.js?v=4'

const main = document.querySelector('main')
const [down, up, smaller, larger] = ['down', 'up', 'smaller', 'larger'].map(id => document.getElementById(id))

function chord(value) {
  return `<b data-chord="${value}"></b>`
}

function line(text) {
  if (text.startsWith('|')) {
    return '<div class="bars">' + text.split(' ').map(part => part === '|' ? part : chord(part)).join(' ') + '</div>'
  }
  // Each word wraps as a unit, including any mid-word chord changes.
  const words = text.split(' ').map(word => {
    const pieces = word.split(/\[([^\]]+)\]/)
    let result = pieces[0]
    for (let i = 1; i < pieces.length; i += 2) {
      result += '<span class="pair">' + chord(pieces[i]) + '<span>' + pieces[i+1] + '</span></span>'
    }
    return '<span class="word">' + result + '</span>'
  })
  return '<div class="line">' + words.join(' ') + '</div>'
}

main.innerHTML = `<article>
  <h1>${song.title}</h1>
  <div class="artist">${song.artist} · <a href="${song.chart}" target="_blank" rel="noopener">Official chart with full lyrics (PDF, A♭)</a></div>
  ${song.parts.map(({ name, meter, bpm, sections }) => `
    <div class="part">
      <header><strong>${name}</strong><span>Key <i class="key"></i></span><span>${bpm} BPM</span><span>${meter}</span></header>
      ${sections.map(([title, body]) => `<section><h2>${title}</h2>${body.split('\n').map(line).join('')}</section>`).join('')}
    </div>`).join('')}
</article>`

const chords = main.querySelectorAll('[data-chord]')
const rows = [...main.querySelectorAll('h1, h2, .line, .bars')]
let size = 100
let key = song.key
let width = innerWidth
let position

function sync() {
  // A rotation may deliver a scroll event before resize. Keep the old row until resize.
  if (width !== innerWidth) return
  let row = position?.row ?? 0
  while (row > 0 && rows[row - 1].getBoundingClientRect().top >= 115) row--
  while (row < rows.length - 1 && rows[row].getBoundingClientRect().top < 115) row++
  position = { row, top: rows[row].getBoundingClientRect().top, size, key }
}

function restore(place) {
  const anchor = rows[place?.row]
  if (anchor) scrollBy(0, Math.round(anchor.getBoundingClientRect().top - place.top))
  sync()
}

function save() {
  if (position) history.replaceState(position, '')
}

history.scrollRestoration = 'manual'
addEventListener('scroll', sync, { passive: true })
addEventListener('scrollend', save)
addEventListener('pagehide', save)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save()
})
addEventListener('resize', () => {
  if (width === innerWidth) return
  width = innerWidth
  restore(position)
})

function setSize(value) {
  size = value
  main.style.fontSize = size + '%'
  smaller.disabled = size <= 80
  larger.disabled = size >= 150
}

function setKey(value) {
  key = value
  document.querySelectorAll('#key, .key').forEach(el => { el.textContent = key })
  chords.forEach(el => {
    el.innerHTML = transpose(el.dataset.chord, song.key, key)
      .replace(/^([A-G][b#]?m?)([^/]*)(.*)$/, '$1<sup>$2</sup>$3')
  })
}

// Changing text or chords can rewrap lines, so hold the current row in place.
function keepPlace(change) {
  sync()
  change()
  restore(position)
}

down.onclick = () => keepPlace(() => setKey(shiftKey(key, -1)))
up.onclick = () => keepPlace(() => setKey(shiftKey(key, 1)))
smaller.onclick = () => keepPlace(() => setSize(size - 10))
larger.onclick = () => keepPlace(() => setSize(size + 10))

const saved = history.state
setSize(saved?.size ?? size)
setKey(saved?.key ?? key)
restore(saved)
