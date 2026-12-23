const SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
const KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
const FLAT_KEYS = ['F', 'Bb', 'Eb', 'Ab', 'Db']

function pitch(note) {
  return Math.max(SHARPS.indexOf(note), FLATS.indexOf(note))
}

export function shiftKey(key, steps) {
  return KEYS[(((pitch(key) + steps) % 12) + 12) % 12]
}

// Moves the root and any slash bass, spelled with the target key's sharps or flats.
export function transpose(chord, from, to) {
  const names = FLAT_KEYS.includes(to) ? FLATS : SHARPS
  const steps = pitch(to) - pitch(from) + 12
  return chord.replace(/[A-G][b#]?/g, note => names[(pitch(note) + steps) % 12])
}
