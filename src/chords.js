// Chord parsing, transposition and capo/shape maths.
// Pure module: used by the build (Node) and the app (browser).

const PITCH = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// Spelling used when rewriting chords into a target shape key (major key name).
const SPELLINGS = {
  sharp: ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'],
  flat: ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'],
  c: ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'],
};
const FLAT_KEYS = new Set([5, 10, 3, 8, 1, 6]); // F Bb Eb Ab Db Gb

export const SHAPES = ['C', 'A', 'G', 'D'];

function pitchOf(letter, accidental) {
  let pc = PITCH[letter];
  if (accidental === '#') pc += 1;
  if (accidental === 'b') pc -= 1;
  return (pc + 12) % 12;
}

function spellingFor(majorPc) {
  if (majorPc === 0) return SPELLINGS.c;
  return FLAT_KEYS.has(majorPc) ? SPELLINGS.flat : SPELLINGS.sharp;
}

// Suffix grammar after the root: quality, then extensions / alterations.
const SUFFIX_RE =
  /^(?:m(?!aj)|maj|min|dim|aug|M|\+|°|ø)?(?:\d+|sus\d*|add\d+|maj\d*|[b#]\d+|\((?:no)?\d+\))*$/;
const CHORD_RE = /^([A-G])([#b]?)(.*?)(?:\/([A-G])([#b]?))?$/;

/**
 * Parse a chord token such as "C#m7", "E/G#", "A2(no3)", "(B)".
 * Returns null when the token is not a chord.
 */
export function parseChord(token) {
  let text = token;
  let open = '';
  let close = '';
  if (text.startsWith('(') && text.endsWith(')') && text.length > 2) {
    open = '(';
    close = ')';
    text = text.slice(1, -1);
  }
  const m = CHORD_RE.exec(text);
  if (!m) return null;
  const [, letter, acc, suffix, bassLetter, bassAcc] = m;
  if (!SUFFIX_RE.test(suffix)) return null;
  return {
    open,
    close,
    root: pitchOf(letter, acc),
    rootName: letter + acc,
    suffix,
    bass: bassLetter ? pitchOf(bassLetter, bassAcc) : null,
    bassName: bassLetter ? bassLetter + bassAcc : null,
  };
}

export function isChord(token) {
  return parseChord(token) !== null;
}

/** Parse a key string such as "E", "F#m", "Bb". */
export function parseKey(text) {
  const m = /^([A-G])([#b]?)(m?)$/.exec((text || '').trim());
  if (!m) return null;
  return { pc: pitchOf(m[1], m[2]), minor: m[3] === 'm', name: m[1] + m[2] + m[3] };
}

/**
 * Options for playing a song (in `key`) with a given open-chord shape family.
 * capo = frets to raise so that `shape` chords sound in `key`.
 */
export function shapeOptions(key) {
  return SHAPES.map((shape) => {
    const majorPc = PITCH[shape];
    const shapePc = key.minor ? (majorPc + 9) % 12 : majorPc;
    const capo = (key.pc - shapePc + 12) % 12;
    const shapeKeyName = key.minor ? spellingFor(majorPc)[shapePc] + 'm' : shape;
    return { shape, capo, shapeKeyName, majorPc };
  });
}

/**
 * Default shape: the user's habit is D shapes for D/E/F and G shapes for G/A/B/C,
 * i.e. whichever of G or D needs the lower capo.
 */
export function defaultShape(key) {
  const opts = shapeOptions(key).filter((o) => o.shape === 'G' || o.shape === 'D');
  opts.sort((a, b) => a.capo - b.capo);
  return opts[0].shape;
}

/**
 * Rewrite a chord-line token for the chosen shape. Non-chord tokens are returned unchanged.
 * Returns { text, chord } where chord is the parsed (transposed) chord or null.
 */
export function transposeToken(token, key, shape) {
  const chord = parseChord(token);
  if (!chord) return { text: token, chord: null };
  if (!shape) return { text: token, chord };
  const opt = shapeOptions(key).find((o) => o.shape === shape);
  const names = spellingFor(opt.majorPc);
  const shift = (12 - opt.capo) % 12;
  const root = (chord.root + shift) % 12;
  const bass = chord.bass === null ? null : (chord.bass + shift) % 12;
  const out = {
    ...chord,
    root,
    rootName: names[root],
    bass,
    bassName: bass === null ? null : names[bass],
  };
  return { text: chordText(out), chord: out };
}

export function chordText(c) {
  return c.open + c.rootName + c.suffix + (c.bassName ? '/' + c.bassName : '') + c.close;
}
