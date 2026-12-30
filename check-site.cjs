// Checks the site with the real charts in WebKit. Needs Playwright with WebKit installed.
// node check-site.cjs <site URL> <PDF> <PDF> [folder outside the repo for screenshots]
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { webkit, devices } = require('playwright')

const [url, first, second, screenshots] = process.argv.slice(2)
const portrait = { width: 834, height: 1100 }
const landscape = { width: 1194, height: 760 }

// Runs in the page. Returns the numbers shown and any layout faults, without lyric text.
function inspect(section) {
  const faults = []
  const labels = []
  section.querySelectorAll('.page').forEach((page, i) => {
    const canvas = page.querySelector('canvas')
    const scale = canvas.width / page.querySelector('svg').viewBox.baseVal.width
    const pixels = canvas.getContext('2d')
    const boxes = []
    page.querySelectorAll('text').forEach(text => {
      const label = text.textContent
      labels.push(label)
      const cover = text.previousElementSibling.getBBox()
      // The pixels under the cover's edge must be blank. Ink there would mean a clipped lyric or line,
      // or part of a chord left showing.
      const [x, y] = [cover.x, cover.y].map(value => Math.floor(value * scale))
      const [right, bottom] = [cover.x + cover.width, cover.y + cover.height].map(value => Math.floor(value * scale))
      const edges = [[x, y, right - x + 1, 1], [x, bottom, right - x + 1, 1], [x, y, 1, bottom - y + 1], [right, y, 1, bottom - y + 1]]
      if (edges.some(edge => pixels.getImageData(...edge).data.some(value => value < 235))) {
        faults.push(`page ${i + 1}: the cover for ${label} cuts through ink`)
      }
      const box = text.getBBox()
      if (boxes.some(other => Math.abs(other.y - box.y) < 8 && other.x < box.x + box.width && box.x < other.x + other.width)) {
        faults.push(`page ${i + 1}: ${label} overlaps another number`)
      }
      boxes.push(box)
    })
  })
  return { faults, labels }
}

async function check() {
  const browser = await webkit.launch()
  try {
    // Some gaps between a chord and the lyric below are under a pixel on an iPad, so check at twice its scale.
    const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport: portrait, deviceScaleFactor: 4 })
    page.on('pageerror', error => { throw error })
    page.on('request', request => {
      const { origin, protocol } = new URL(request.url())
      assert.ok(request.method() === 'GET' && (protocol === 'blob:' || protocol === 'data:' || origin === new URL(url).origin), `request to ${origin}`)
    })
    const drawn = () => page.waitForFunction(() => {
      const pages = [...document.querySelectorAll('.page')]
      return pages.length === 6 && pages.every(({ clientWidth, children: [canvas] }) =>
        canvas.matches('canvas') && Math.abs(canvas.width - clientWidth * devicePixelRatio) < 2)
    })
    const pdf = (path, name) => ({ name, mimeType: 'application/pdf', buffer: readFileSync(path) })

    await page.goto(url)
    await page.locator('#files:enabled').setInputFiles([
      pdf(second, 'one.pdf'), pdf(first, 'two.pdf'), { name: 'broken.pdf', mimeType: 'application/pdf', buffer: Buffer.from('no') },
    ])
    await drawn()
    assert.equal(await page.locator('#status').textContent(), 'broken.pdf could not be read as a PDF.')

    const sections = await page.locator('section').all()
    for (const [name, viewport] of Object.entries({ portrait, landscape })) {
      await page.setViewportSize(viewport)
      await drawn()
      for (const [i, section] of sections.entries()) {
        const select = section.locator('select')
        await section.locator('.page').nth(1).evaluate(el => scrollBy(0, el.getBoundingClientRect().top + 200))
        const scroll = () => page.evaluate(() => scrollY)
        const before = await scroll()
        for (const mode of ['chords', 'numbers']) {
          await select.selectOption(mode)
          assert.equal(await scroll(), before, 'switching moved the page')
          const box = await select.boundingBox()
          assert.ok(box.y >= 0 && box.y < 20 && box.height >= 44 && box.x + box.width <= viewport.width, 'the dropdown is out of reach')
          assert.equal(await section.locator('svg').first().isVisible(), mode === 'numbers')
          if (screenshots) {
            for (const [n, sheet] of (await section.locator('.page').all()).entries()) {
              await sheet.screenshot({ path: `${screenshots}/${name}-${i + 1}-${mode}-${n + 1}.png` })
            }
            await page.evaluate(y => scrollTo(0, y), before)
            await page.screenshot({ path: `${screenshots}/${name}-${i + 1}-${mode}-screen.png` })
          }
        }
        const { faults, labels } = await section.evaluate(inspect)
        assert.deepEqual(faults, [])
        const counts = {}
        for (const label of labels) counts[label] = (counts[label] ?? 0) + 1
        console.log(name, await section.locator('h2').textContent(), labels.length, counts)
      }
    }

    // The choice belongs to one song. It, the charts and the reading position survive rotation and a reload.
    await sections[0].locator('select').selectOption('chords')
    const sheet = page.locator('.page').nth(4)
    const position = () => sheet.evaluate(el => (el.getBoundingClientRect().top - 60) / el.clientHeight)
    await sheet.evaluate(el => scrollBy(0, el.getBoundingClientRect().top - 60 + el.clientHeight * .4))
    const held = async step => assert.ok(Math.abs(await position() + .4) < .005, step)
    await page.waitForTimeout(200)
    for (const viewport of [portrait, landscape, portrait]) {
      await page.setViewportSize(viewport)
      await page.waitForTimeout(200)
      await held('rotation')
    }
    await page.reload()
    await drawn()
    await held('reload')
    assert.equal(await sections[0].locator('select').inputValue(), 'chords')
    assert.equal(await sections[1].locator('select').inputValue(), 'numbers')

    page.on('dialog', dialog => dialog.accept())
    await sections[1].locator('.remove').click()
    await sections[1].locator('.missing').waitFor()
    await page.reload()
    await page.locator('#files:enabled').waitFor({ state: 'attached' })
    assert.equal(await page.locator('.page').count(), 3)

    // A chart still opens when the browser refuses to store it.
    const blocked = await browser.newPage({ ...devices['iPad Pro 11'], viewport: portrait })
    await blocked.addInitScript(() => { IDBFactory.prototype.open = () => { throw new Error('blocked') } })
    await blocked.goto(url)
    await blocked.locator('#files:enabled').setInputFiles(pdf(first, 'one.pdf'))
    await blocked.locator('.page canvas').nth(2).waitFor()
    assert.match(await blocked.locator('#status').textContent(), /could not be saved/)
    console.log('All checks passed')
  } finally {
    await browser.close()
  }
}
check()
