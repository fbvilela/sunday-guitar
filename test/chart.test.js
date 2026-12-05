import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseChart } from '../src/chart.js';

const item = (str, x, y, w, h = 15, bold = false) => ({ str, x, y, w, h, bold, italic: false });
const page = (items) => ({ width: 612, height: 792, items });

test('reads header, headings and chord-over-lyric pairs with superscript suffixes', () => {
  const song = parseChart([
    page([
      item('Alleluia', 39, 742, 64, 18.6, true),
      item('Key - E | Tempo - 70', 39, 720, 120, 10, true),
      item('VERSE 1', 39, 632, 57, 15, true),
      item('E', 61.4, 610, 8.4, 15, true),
      item('5', 69.8, 614.2, 7, 12, true),
      item('Father we have', 61.4, 598, 90),
      item('C#m', 159.8, 610, 31.6, 15, true),
      item('come', 159.8, 598, 32),
      item('(A', 200, 610, 14, 15, true),
      item('2', 214, 614.2, 7, 12, true),
      item(')', 221, 610, 5, 15, true),
      item('(To', 240, 610, 20, 15, true),
      item('Ch 1)', 262, 610, 30, 15, true),
    ]),
  ]);
  assert.equal(song.title, 'Alleluia');
  assert.equal(song.key, 'E');
  assert.deepEqual(song.blocks[0], { type: 'heading', badge: null, text: 'VERSE 1' });
  const line = song.blocks[1];
  assert.equal(line.kind, 'pair');
  assert.deepEqual(
    line.segments.map((s) => [s.chord, s.lyric]),
    [['E5', 'Father we have '], ['C#m', 'come'], ['(A2)', undefined], ['(To Ch 1)', undefined]],
  );
});

test('splits a two-column page and reads the left column first', () => {
  const left = [];
  const right = [];
  for (let i = 0; i < 12; i++) {
    left.push(item(`left ${i}`, 60, 600 - i * 30, 150, 13.6));
    right.push(item(`right ${i}`, 330, 600 - i * 30, 150, 13.6));
  }
  const song = parseChart([
    page([item('Song', 60, 720, 80, 23, true), item('V1 VERSE 1', 60, 650, 80, 14.8, true), ...right, ...left]),
  ]);
  const lyrics = song.blocks.filter((b) => b.type === 'line').map((b) => b.segments[0].lyric);
  assert.equal(lyrics[0], 'left 0');
  assert.equal(lyrics[11], 'left 11');
  assert.equal(lyrics[12], 'right 0');
  assert.deepEqual(song.blocks[0], { type: 'heading', badge: 'V1', text: 'VERSE 1' });
});
