import assert from 'node:assert/strict'
import { songs } from './docs/v2/data.js'
import charts from './docs/charts.js'

assert.equal(songs.length, 6)
for (const { id } of songs) {
  assert.ok(charts[id].some(([, body]) => /\[.+?\]\w/.test(body)), id)
  for (const [, body] of charts[id]) assert.doesNotMatch(body.replace(/\[[^\]]+\]/g, ''), /[\[\]]/)
}

// The last line includes Bb before C/Bb on the Music Stand chart.
const final = charts.noel.at(-1)
assert.match(final[2], /E shapes/)
assert.deepEqual([...final[1].matchAll(/\[(.+?)\]/g)].map(m => m[1]),
  'E B C#m E/G# A C#m B C#m A D A/C# B E B C#m E/G# A A/C# B C#m A B A B/A A Amaj9'.split(' '))
assert.deepEqual(charts.hark.map(section => section[2]).filter(Boolean), ['F♯', 'G'])
