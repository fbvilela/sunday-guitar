const LETTERS = 'CDEFGAB'
const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11]
const CHORD = /^\(?[A-G][b#]?(maj|min|m|dim|aug|sus|add|\d|[b#+()])*(\/[A-G][b#]?)?\)?$/

function pitch(note) {
  const accidental = { b: -1, '#': 1 }[note[1]] ?? 0
  return MAJOR_SCALE[LETTERS.indexOf(note[0])] + accidental
}

// The letter gives the degree. A root outside the key's major scale also gets a b or #.
function degree(note, key) {
  const steps = (LETTERS.indexOf(note[0]) - LETTERS.indexOf(key[0]) + 7) % 7
  const offset = (pitch(note) - pitch(key) - MAJOR_SCALE[steps] + 24) % 12
  const accidentals = offset > 6 ? 'b'.repeat(12 - offset) : '#'.repeat(offset)
  return accidentals + (steps + 1)
}

// Replaces the root and any slash bass, and keeps the quality as printed.
export function toNumbers(chord, key) {
  return chord.replace(/[A-G][b#]?/g, note => degree(note, key))
}

const end = run => run.sharp ? run.sharp.x + run.sharp.width : run.x + run.width

function mostCommon(values) {
  const count = value => values.filter(other => other === value).length
  return [...new Set(values)].sort((a, b) => count(b) - count(a))[0]
}

// Takes each page's { texts, shapes }, with y measured up from the page's bottom edge.
// Returns each page's chords. A chord is a list of runs: its root, then superscripts and slash bass.
export function findChords(pages) {
  const looksLikeChord = text => text.bold && CHORD.test(text.text)
  // Section badges and the key can also look like chords, but they are printed smaller.
  const size = mostCommon(pages.flatMap(page => page.texts.filter(looksLikeChord).map(text => text.size)))

  return pages.map(({ texts, shapes }) => texts
    .filter(text => looksLikeChord(text) && text.size === size)
    .map(root => {
      const follows = (item, run) => item.x > run.x &&
        Math.abs(item.x - end(run)) < size * .15 &&
        item.y > root.y - 1 && item.y < root.y + size / 2
      const runs = []
      let next = root
      while (next) {
        const run = { ...next }
        // One of the charts draws its sharps as small shapes instead of text.
        run.sharp = shapes.find(shape => shape.width < size / 2 && shape.height < size && follows(shape, run))
        runs.push(run)
        next = texts.find(text => text.bold && follows(text, run))
      }
      return runs
    })
    .filter(runs => CHORD.test(runs.map(printed).join(''))))
}

export function printed(run) {
  return run.text + (run.sharp ? '#' : '')
}
