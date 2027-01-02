import { printed, toNumbers } from './chords.js?v=10'

const SVG = 'http://www.w3.org/2000/svg'
const PAD = 1
const context = document.createElement('canvas').getContext('2d')
context.fontKerning = 'none'

function element(name, attributes, text = '') {
  const node = document.createElementNS(SVG, name)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value)
  node.textContent = text
  return node
}

function measure(text, size, font) {
  context.font = `bold 100px ${font}`
  const { width, actualBoundingBoxAscent: ascent, actualBoundingBoxDescent: descent } = context.measureText(text)
  return { width: width * size / 100, ascent: ascent * size / 100, descent: descent * size / 100 }
}

// The embedded fonts are drawn smaller than their stated size. Widths show by how much.
export function fontScale(chords, font) {
  const runs = chords.flat()
  const total = widths => widths.reduce((sum, width) => sum + width, 0)
  return total(runs.map(run => run.width)) / total(runs.map(run => measure(run.text, run.size, font).width))
}

// A layer for one page that covers each chord with white and writes its number there.
export function numbersLayer(chords, { width, height }, scale, { font, key }) {
  const layer = element('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': true })
  for (const runs of chords) {
    const boxes = runs.flatMap(run => {
      const { ascent, descent } = measure(run.text, run.size * scale, font)
      const box = { left: run.x, right: run.x + run.width, top: run.y + ascent, bottom: run.y - descent }
      const { sharp } = run
      return sharp ? [box, { left: sharp.x, right: sharp.x + sharp.width, top: sharp.y + sharp.height, bottom: sharp.y }] : [box]
    })
    const left = Math.min(...boxes.map(box => box.left)) - PAD
    const right = Math.max(...boxes.map(box => box.right)) + PAD
    const top = Math.max(...boxes.map(box => box.top)) + PAD
    // Lyrics sit just under a slash or bracket. Other chords leave room for a wider margin.
    const bottom = Math.min(...boxes.map(box => box.bottom - .33), runs[0].y - PAD)
    // A soft edge would let the foot of a slash show through, so cover whole pixels.
    layer.append(element('rect', { x: left, y: height - top, width: right - left, height: top - bottom, fill: 'white', 'shape-rendering': 'crispEdges' }))

    const label = element('text', { x: runs[0].x, y: height - runs[0].y, 'font-family': font })
    let y = runs[0].y
    for (const run of runs) {
      const number = toNumbers(printed(run), key)
      label.append(element('tspan', { dy: y - run.y, 'font-size': run.size * scale }, number))
      y = run.y
    }
    layer.append(label)
  }
  return layer
}
