import charts from './charts.js'
import { songs } from './v2/data.js'

const main = document.querySelector('main')
const picker = document.querySelector('select')
const buttons = document.querySelectorAll('button')

const higher = new URLSearchParams(location.search).get('hark') === 'F'
const changes = { E:'F', 'F♯':'G', G:'A♭' }
const up = { A:'Bb', 'A#':'B', B:'C', C:'Db', 'C#':'D', D:'Eb', 'D#':'E', E:'F', F:'F#', 'F#':'G', G:'Ab', 'G#':'A' }

function transpose(body) {
  // Only chord roots and slash basses move. The lyric text stays unchanged.
  return body.split('\n').map(row => {
    const shift = token => token.replace(/[A-G]#?/g, note => up[note])
    return row.startsWith('|') ? shift(row) : row.replace(/\[[^\]]+\]/g, shift)
  }).join('\n')
}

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
  const key = hark && !higher ? 'Key E → F♯ → G' : noel ? 'Capo 3 · D → E shapes' : 'Key ' + keyLabel
  picker.add(new Option((index+1) + '. ' + title, id))
  const sections = charts[id]
  const article = document.createElement('article')
  article.id = id
  article.innerHTML = `
    <h1>${title}</h1>
    <div class="artist">${artist}${noel ? ' &amp; Stanaj · Sounds F → G' : ''}</div>
    ${hark ? '<a href="?hark=' + (higher ? 'E' : 'F') + '#hark">Switch to ' + (higher ? 'E → F♯ → G' : 'F → G → A♭') + '</a>' : ''}
    <header><strong>${key}</strong><span>${noel ? 63 : bpm} BPM</span><span>${meter}</span></header>
    ${sections.map(([name, body, change]) => `
      ${change ? '<div class="change">Key change → ' + (hark && higher ? changes[change] : change) + '</div>' : ''}
      <section><h2>${name}</h2>${(hark && higher ? transpose(body) : body).split('\n').map(line).join('')}</section>
    `).join('')}`
  main.append(article)
  if (id === 'praised' || id === 'hallelujah') {
    const cue = id === 'praised' ? 'Mid-worship prayer' : 'Message and altar call'
    article.insertAdjacentHTML('afterend', '<aside>' + cue + '</aside>')
  }
})

const articles = [...document.querySelectorAll('article')]
picker.onchange = () => document.getElementById(picker.value).scrollIntoView()
function sync() {
  const active = articles.filter(a => a.getBoundingClientRect().top <= 95).pop()
  picker.value = (active || articles[0]).id
}
addEventListener('scroll', sync, { passive: true })
addEventListener('resize', sync)
let size = 100
buttons.forEach((button, index) => button.onclick = () => {
  const anchor = [...document.querySelectorAll('h1, h2, .line, .bars')].find(el => el.getBoundingClientRect().top >= 115)
  const top = anchor?.getBoundingClientRect().top
  size += index ? 10 : -10
  main.style.fontSize = size + '%'
  buttons[0].disabled = size <= 80
  buttons[1].disabled = size >= 150
  if (anchor) scrollBy(0, anchor.getBoundingClientRect().top - top)
})
articles.find(a => a.id === location.hash.slice(1))?.scrollIntoView()
sync()
