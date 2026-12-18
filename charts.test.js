import assert from 'node:assert/strict'
import { songs } from './docs/v2/data.js'
import charts from './docs/charts.js'

assert.equal(songs.length, 6)
for (const { id } of songs) {
  assert.ok(charts[id].some(([, body]) => /\[.+?\]\w/.test(body)), id)
  for (const [, body] of charts[id]) assert.doesNotMatch(body.replace(/\[[^\]]+\]/g, ''), /[\[\]]/)
}

// Only the final chorus switches from capo shapes to concert pitch.
assert.match(charts.noel[0][1], /D5/)
assert.match(charts.noel.at(-2)[1], /\[Asus\]el \[A\]$/)
const final = charts.noel.at(-1)
assert.match(final[2], /G · Concert pitch/)
assert.deepEqual([...final[1].matchAll(/\[(.+?)\]/g)].map(m => m[1]),
  'G D Em G/B C Em D Em C F C/E D G D Em G/B C C/E D Em C D C D/C C Cmaj9'.split(' '))
assert.deepEqual(charts.hark.map(section => section[2]).filter(Boolean), ['F♯', 'G'])
