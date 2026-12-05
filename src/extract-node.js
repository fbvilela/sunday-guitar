// Read positioned text from a PDF with pdfjs (Node build).
import fs from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

export async function extractPages(file) {
  const data = new Uint8Array(await fs.readFile(file));
  const doc = await getDocument({ data, verbosity: 0, isEvalSupported: false }).promise;
  const pages = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    await page.getOperatorList(); // loads fonts so we can read their real names
    const { width, height } = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();
    const fontName = (id) => {
      try {
        return page.commonObjs.get(id).name || '';
      } catch {
        return '';
      }
    };
    const items = content.items
      .filter((i) => typeof i.str === 'string' && i.str.length)
      .map((i) => {
        const name = fontName(i.fontName);
        return {
          str: i.str,
          x: i.transform[4],
          y: i.transform[5],
          w: i.width,
          h: Math.abs(i.transform[3]),
          font: name.replace(/^[A-Z]{6}\+/, ''),
          bold: /bold|black|heavy/i.test(name),
          italic: /italic|oblique/i.test(name),
        };
      });
    pages.push({ width, height, items });
  }
  await doc.destroy();
  return pages;
}
