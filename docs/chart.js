import charts from './charts.js?v=2'
import { songs } from './v2/data.js'

const main = document.querySelector('main')
const picker = document.querySelector('select')
const buttons = document.querySelectorAll('button')

function chord(value) {
  return value.replace(/^([A-G][b#]?(?:m(?!aj))?)([^/]*)(.*)$/, '$1<sup>$2</sup>$3')
}

function line(text) {
  if (text.startsWith('|')) return '<div class="bars">' + text.split(' ').map(chord).join(' ') + '</div>'
  // Each word wraps as a unit, including any mid-word chord changes.
  const words = text.split(' ').map(word => {
    const pieces = word.split(/\[([^\]]+)\]/)
    let result = pieces[0]
    for (let i = 1; i < pieces.length; i += 2) {
      result += '<span class="pair"><b>' + chord(pieces[i]) + '</b><span>' + pieces[i+1] + '</span></span>'
    }
    return '<span class="word">' + result + '</span>'
  })
  return '<div class="line">' + words.join(' ') + '</div>'
}

main.innerHTML = ''
songs.forEach((song, index) => {
  const { id, title, artist, keyLabel, bpm, meter } = song
  const noel = id === 'noel'
  const hark = id === 'hark'
  const key = hark ? 'Key E → F♯ → G' : noel ? 'Capo 3 · D shapes → G (concert)' : 'Key ' + keyLabel
  picker.add(new Option((index+1) + '. ' + title, id))
  const sections = charts[id]
  const article = document.createElement('article')
  article.id = id
  article.innerHTML = `
    <h1>${title}</h1>
    <div class="artist">${artist}${noel ? ' &amp; Stanaj · Sounds F → G' : ''}</div>
    <header><strong>${key}</strong><span>${noel ? 63 : bpm} BPM</span><span>${meter}</span></header>
    ${sections.map(([name, body, change]) => `
      ${change ? '<div class="change">Key change → ' + change + '</div>' : ''}
      <section><h2>${name}</h2>${body.split('\n').map(line).join('')}</section>
    `).join('')}`
  main.append(article)
  if (id === 'praised' || id === 'hallelujah') {
    const cue = id === 'praised' ? 'Mid-worship prayer' : 'Message and altar call'
    article.insertAdjacentHTML('afterend', '<aside>' + cue + '</aside>')
  }
})

const articles = [...document.querySelectorAll('article')]
const rows = [...main.querySelectorAll('h1, h2, .line, .bars, .change, aside')]
let size = 100
let width = innerWidth
let position

picker.onchange = () => {
  const target = document.getElementById(picker.value)
  picker.blur()
  target.scrollIntoView()
}

function sync() {
  // A rotation may deliver a scroll event before resize. Keep the old row until resize.
  if (width !== innerWidth) return
  const active = articles.filter(a => a.getBoundingClientRect().top <= 95).pop()
  if (picker.value !== active?.id) picker.value = (active || articles[0]).id
  let row = position?.row ?? 0
  while (row > 0 && rows[row - 1].getBoundingClientRect().top >= 115) row--
  while (row < rows.length - 1 && rows[row].getBoundingClientRect().top < 115) row++
  position = { row, top: rows[row].getBoundingClientRect().top, size }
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
  buttons[0].disabled = size <= 80
  buttons[1].disabled = size >= 150
}

buttons.forEach((button, index) => button.onclick = () => {
  sync()
  setSize(size + (index ? 10 : -10))
  restore(position)
})

if (history.state?.row != null) {
  setSize(history.state.size)
  restore(history.state)
} else {
  const song = articles.find(a => a.id === location.hash.slice(1))
  if (song) {
    // WebKit reapplies a fragment after restoring scroll on reload.
    history.replaceState(null, '', location.pathname + location.search)
    song.scrollIntoView()
  }
  sync()
}
