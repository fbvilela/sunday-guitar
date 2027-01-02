import assert from 'node:assert/strict'
import { findChords, printed, toNumbers } from './build/chords.js'
import { identify, songs } from './build/songs.js'

const expected = {
  F: {
    F: '1', Dm7: '6m7', Bb2: '42', 'F2/A': '12/3', 'Fmaj7/A': '1maj7/3', 'F/A': '1/3',
    Csus: '5sus', 'C(4)': '5(4)', '(F)': '(1)', Eb: 'b7', B: '#4', Ab: 'b3',
  },
  D: {
    D: '1', Bm: '6m', Bm7: '6m7', G2: '42', Gmaj7: '4maj7', A: '5', Aadd4: '5add4',
    'A/D': '5/1', 'D/F#': '1/3', Em7: '2m7', C: 'b7', 'G#dim': '#4dim', F: 'b3', 'C#m': '7m',
  },
}
for (const [key, chords] of Object.entries(expected)) {
  for (const [chord, number] of Object.entries(chords)) assert.equal(toNumbers(chord, key), number, `${chord} in ${key}`)
}

// Each letter is 10 points wide. Superscripts are smaller and raised.
const text = (value, x, y, options) => ({ text: value, x, y, size: 15, width: value.length * 10, bold: true, ...options })
const raised = (value, x, y) => text(value, x, y + 4, { size: 12 })
const page = {
  texts: [
    text('C', 10, 700, { size: 10 }), // section badge
    text('BRIDGE', 40, 700),
    text('||:', 10, 600), text('Dm', 50, 600), raised('7', 70.5, 600), text('|', 100, 600),
    text('F', 120, 600), raised('maj', 130, 600), raised('7', 160, 600), text('/A', 170, 600), text(':||', 200, 600),
    text('A', 10, 588, { bold: false }), // lyric
    text('(F)', 10, 500), text('C', 60, 500), raised('(4)', 70, 500), text('D/F', 120, 500), text('G', 170, 500),
  ],
  shapes: [
    { x: 151, y: 503, width: 5, height: 7 }, // drawn sharp
    { x: 0, y: 400, width: 500, height: 300 }, // section box
  ],
}
const [found, empty] = findChords([page, { texts: [], shapes: [] }])
assert.deepEqual(found.map(runs => runs.map(printed)),
  [['Dm', '7'], ['F', 'maj', '7', '/A'], ['(F)'], ['C', '(4)'], ['D/F#'], ['G']])
assert.deepEqual(empty, [])

for (const song of songs) {
  assert.equal(identify(`${song.title} ${song.keyLine}`), song)
  assert.equal(identify(song.title), undefined)
}
