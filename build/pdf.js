import * as pdfjs from './vendor/pdfjs/pdf.min.mjs'

const { OPS, Util } = pdfjs
pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href

export async function openPdf(bytes) {
  // pdf.js takes over the buffer it is given, so give it a copy.
  const pdf = await pdfjs.getDocument({ data: bytes.slice(0) }).promise
  const pages = await Promise.all(Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1)))
  return { pages, close: () => pdf.destroy() }
}

export async function pageText(page) {
  const { items } = await page.getTextContent()
  return items.map(item => item.str).join('')
}

// Boxes around the page's filled shapes.
function filledShapes({ fnArray, argsArray }) {
  const shapes = []
  const saved = []
  let matrix = [1, 0, 0, 1, 0, 0]
  let box
  fnArray.forEach((fn, i) => {
    if (fn === OPS.save) saved.push(matrix)
    else if (fn === OPS.restore) matrix = saved.pop() ?? matrix
    else if (fn === OPS.transform) matrix = Util.transform(matrix, argsArray[i])
    else if (fn === OPS.constructPath) box = argsArray[i][2]
    else if (fn === OPS.fill || fn === OPS.eoFill) {
      const [left, bottom, right, top] = Util.getAxialAlignedBoundingBox(box, matrix)
      shapes.push({ x: left, y: bottom, width: right - left, height: top - bottom })
    }
  })
  return shapes
}

// The page's text and shapes, in points from its bottom left corner.
export async function readPage(page) {
  const [{ items }, operators] = await Promise.all([page.getTextContent(), page.getOperatorList()])
  const visible = items.filter(item => item.str.trim())
  const bold = {}
  for (const id of new Set(visible.map(item => item.fontName))) {
    const font = await new Promise(resolve => page.commonObjs.get(id, resolve))
    bold[id] = /bold/i.test(font.name)
  }
  return {
    texts: visible.map(({ str, transform, width, fontName }) => ({
      text: str,
      x: transform[4],
      y: transform[5],
      size: Math.round(transform[3] * 10) / 10,
      width,
      bold: bold[fontName],
    })),
    shapes: filledShapes(operators),
  }
}

// Draws a page on a canvas of the given size in device pixels.
export async function drawPage(page, width, height) {
  const canvas = document.createElement('canvas')
  const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width })
  canvas.width = width
  canvas.height = height
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
  return canvas
}
