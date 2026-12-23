import assert from 'node:assert/strict'
import song from './docs/song.js'
import { shiftKey, transpose } from './docs/transpose.js'

const bodies = song.parts.flatMap(part => part.sections.map(([, body]) => body))
for (const body of bodies) assert.doesNotMatch(body.replace(/\[[^\]]+\]/g, ''), /[\[\]]/)

const chords = [...new Set(bodies.flatMap(body => body.startsWith('|')
  ? body.split(' ').filter(part => part !== '|')
  : [...body.matchAll(/\[(.+?)\]/g)].map(match => match[1])))]

// One semitone down must reproduce the official Ab chart.
assert.deepEqual(new Set(chords.map(chord => transpose(chord, 'A', 'Ab'))),
  new Set('Ab Eb/G Db Eb G7 Cm Fm Bbm Ab/C'.split(' ')))
assert.equal(transpose('A/C#', 'A', 'Bb'), 'Bb/D')
assert.equal(transpose('G#7', 'A', 'G'), 'F#7')

// Twelve steps either way pass through every key and return to A.
for (const step of [1, -1]) {
  const keys = new Set()
  let key = song.key
  for (let i = 0; i < 12; i++) {
    key = shiftKey(key, step)
    keys.add(key)
    for (const chord of chords) assert.equal(transpose(transpose(chord, 'A', key), key, 'A'), chord)
  }
  assert.equal(key, 'A')
  assert.equal(keys.size, 12)
}
