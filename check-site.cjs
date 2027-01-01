// Checks the site with the real charts in WebKit. Needs Playwright with WebKit installed.
// node check-site.cjs <site URL> <every PDF in the set>
// Set SCREENSHOTS to a folder outside the repo to save pictures of each page.
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { webkit, devices } = require('playwright')

const [url, ...paths] = process.argv.slice(2)
const screenshots = process.env.SCREENSHOTS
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

const pdf = path => ({ name: path.split('/').at(-1), mimeType: 'application/pdf', buffer: readFileSync(path) })

// Opens the site and loads every chart, in reverse to show that the order picked does not matter.
async function openCharts(browser, viewport) {
  // Some gaps between a chord and the lyric below are under a pixel on an iPad, so check at twice its scale.
  const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport, deviceScaleFactor: 4 })
  page.on('pageerror', error => { throw error })
  page.on('request', request => {
    const { origin, protocol } = new URL(request.url())
    assert.ok(request.method() === 'GET' && (protocol === 'blob:' || protocol === 'data:' || origin === new URL(url).origin), `request to ${origin}`)
  })
  const drawn = () => page.waitForFunction(() => {
    // The canvas must match the page pixel for pixel, or the browser blurs it.
    return !document.querySelector('.missing') && [...document.querySelectorAll('.page')].every(page => {
      const [canvas, { width, height }] = [page.children[0], page.getBoundingClientRect()]
      return canvas.matches('canvas') && canvas.width === width * devicePixelRatio && canvas.height === height * devicePixelRatio
    })
  })
  await page.goto(url)
  await page.locator('#files:enabled').setInputFiles([
    ...paths.map(pdf).reverse(), { name: 'broken.pdf', mimeType: 'application/pdf', buffer: Buffer.from('no') },
  ])
  await drawn()
  assert.equal(await page.locator('#status').textContent(), 'broken.pdf could not be read as a PDF.')
  return { page, drawn, sections: await page.locator('section').all() }
}

async function checkCharts(browser, name, viewport) {
  const { page, sections } = await openCharts(browser, viewport)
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

async function checkMemory(browser) {
  const { page, drawn, sections } = await openCharts(browser, portrait)
  // The choice belongs to one song. It, the charts and the reading position survive rotation and a reload.
  await sections[1].locator('select').selectOption('numbers')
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
  const left = await page.locator('.page').count()
  await page.reload()
  await page.locator('#files:enabled').waitFor({ state: 'attached' })
  assert.equal(await page.locator('.page').count(), left)
}

async function checkBlockedStorage(browser) {
  // A chart still opens, and can be closed, when the browser refuses to store it.
  const blocked = await browser.newPage({ ...devices['iPad Pro 11'], viewport: portrait })
  await blocked.addInitScript(() => { IDBFactory.prototype.open = () => { throw new Error('blocked') } })
  blocked.on('dialog', dialog => dialog.accept())
  const status = blocked.locator('#status')
  const says = async message => {
    assert.match(await status.textContent(), message)
    const box = await status.boundingBox()
    assert.ok(box.y >= 0 && box.y + box.height <= portrait.height, 'the message is off the screen')
    await blocked.locator('#dismiss').click()
    assert.equal(await status.isVisible(), false)
  }
  await blocked.goto(url)
  await blocked.locator('#files:enabled').waitFor({ state: 'attached' })
  await says(/^This device's storage could not be reached\.[^\n]*$/)
  await blocked.locator('#files').setInputFiles(pdf(paths[0]))
  await blocked.locator('.page canvas').nth(2).waitFor()
  await says(/could not be saved/)
  await blocked.locator('.page').nth(2).scrollIntoViewIfNeeded()
  await blocked.locator('select').first().selectOption('numbers')
  await says(/choice could not be saved/)
  await blocked.locator('.remove').click()
  assert.equal(await blocked.locator('.page').count(), 0)
  await says(/is closed, but/)
}

async function check() {
  const browser = await webkit.launch()
  try {
    await Promise.all([
      checkCharts(browser, 'portrait', portrait),
      checkCharts(browser, 'landscape', landscape),
      checkMemory(browser),
      checkBlockedStorage(browser),
    ])
    console.log('All checks passed')
  } finally {
    await browser.close()
  }
}
check()
