import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseChord, parseKey, shapeOptions, defaultShape, transposeToken } from '../src/chords.js';

test('recognises chart chord tokens', () => {
  for (const t of ['E', 'E5', 'Esus', 'C#m', 'F#m7', 'E/G#', 'A2(no3)', 'B(4)', 'C(4)', 'Bb2', 'Dsus4', 'G/B', 'Em7', '(B)', '(A2)', 'Csus2', 'Cmaj7', 'D/F#']) {
    assert.ok(parseChord(t), t);
  }
});

test('rejects non-chord tokens', () => {
  for (const t of ['|', '||:', ':||', '.', 'N.C.', '(To', 'Ch', '(1.)', 'VERSE', 'All', 'Be', 'time)']) {
    assert.equal(parseChord(t), null, t);
  }
});

test('capo per shape for a song in E', () => {
  const opts = Object.fromEntries(shapeOptions(parseKey('E')).map((o) => [o.shape, o.capo]));
  assert.deepEqual(opts, { C: 4, A: 7, G: 9, D: 2 });
});

test('default shape follows D for D/E/F and G for G/A/B/C', () => {
  const expect = { D: 'D', E: 'D', F: 'D', Eb: 'D', G: 'G', A: 'G', B: 'G', C: 'G', Bb: 'G' };
  for (const [k, shape] of Object.entries(expect)) assert.equal(defaultShape(parseKey(k)), shape, k);
});

test('E chart in D shapes reads in D', () => {
  const key = parseKey('E');
  const t = (s) => transposeToken(s, key, 'D').text;
  assert.equal(t('E'), 'D');
  assert.equal(t('C#m'), 'Bm');
  assert.equal(t('E/G#'), 'D/F#');
  assert.equal(t('F#m7'), 'Em7');
  assert.equal(t('A2(no3)'), 'G2(no3)');
  assert.equal(t('(B)'), '(A)');
  assert.equal(t('|'), '|');
});

test('F chart in D shapes spells with sharps', () => {
  const key = parseKey('F');
  assert.equal(transposeToken('Bb2', key, 'D').text, 'G2');
  assert.equal(transposeToken('F/A', key, 'D').text, 'D/F#');
});

test('no shape keeps the original spelling', () => {
  assert.equal(transposeToken('Bb2', parseKey('F'), null).text, 'Bb2');
});

test('minor key uses relative minor shapes', () => {
  const opts = Object.fromEntries(shapeOptions(parseKey('F#m')).map((o) => [o.shape, [o.capo, o.shapeKeyName]]));
  assert.deepEqual(opts.G, [2, 'Em']);
  assert.deepEqual(opts.D, [7, 'Bm']);
});
