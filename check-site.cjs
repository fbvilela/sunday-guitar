// Checks the site with the real charts in WebKit. Needs Playwright with WebKit installed.
// node check-site.cjs <site URL>
// It opens the charts with the key that add-charts.mjs made. Set SCREENSHOTS to a folder outside the repo to save pictures of each page.
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { homedir } = require('node:os')
const { webkit, devices } = require('playwright')

const url = process.argv[2]
const key = readFileSync(`${homedir()}/.config/sunday-guitar/key`, 'utf8').trim()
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

// Opens the private link and waits for every chart.
async function openCharts(browser, viewport) {
  // Some gaps between a chord and the lyric below are under a pixel on an iPad, so check at twice its scale.
  const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport, deviceScaleFactor: 4 })
  page.on('pageerror', error => { throw error })
  page.on('request', request => {
    const { origin, protocol } = new URL(request.url())
    assert.ok(!request.url().includes(key) || request.isNavigationRequest(), 'the key left the page')
    assert.ok(request.method() === 'GET' && (protocol === 'blob:' || protocol === 'data:' || origin === new URL(url).origin), `request to ${origin}`)
  })
  const drawn = () => page.waitForFunction(() => {
    // The canvas must match the page pixel for pixel, or the browser blurs it.
    const songs = [...document.querySelectorAll('section')]
    return songs.length && songs.every(song => song.querySelector('.page')) && [...document.querySelectorAll('.page')].every(page => {
      const [canvas, { width, height }] = [page.children[0], page.getBoundingClientRect()]
      return canvas.matches('canvas') && canvas.width === width * devicePixelRatio && canvas.height === height * devicePixelRatio
    })
  })
  await page.goto(`${url}#${key}`)
  await drawn()
  assert.equal(await page.locator('#status').textContent(), '')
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

  // The device remembers the key, so the plain address works too.
  await page.goto('about:blank')
  await page.goto(url)
  await drawn()
}

async function checkProblems(browser) {
  const visit = async (address, prepare = () => {}) => {
    const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport: portrait })
    await prepare(page)
    await page.goto(address)
    const says = async message => {
      await page.locator('#status').filter({ hasText: message }).waitFor()
      const box = await page.locator('#status').boundingBox()
      assert.ok(box.y >= 0 && box.y + box.height <= portrait.height, 'the message is off the screen')
      await page.locator('#dismiss').click()
      assert.equal(await page.locator('#status').isVisible(), false)
    }
    return { page, says }
  }
  const link = `${url}#${key}`
  const noKey = await visit(url)
  await noKey.says(/^Open your private link once/)
  assert.equal(await noKey.page.locator('.page').count(), 0)
  await (await visit(link.slice(0, -5))).says(/^This link is incomplete/)
  const wrong = await visit(`${url}#${'A'.repeat(43)}`)
  await wrong.says(/^This link does not open these charts\.[^\n]*$/)
  assert.equal(await wrong.page.locator('.page').count(), 0)
  const offline = await visit(link, page => page.route(/charts\/praise/, route => route.abort()))
  await offline.says(/^Can't Help But Praise could not be loaded/)
  assert.ok(await offline.page.locator('.page').count() > 0, 'one missing chart hid the others')
  const blocked = await visit(link, page => page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })
  }))
  await blocked.page.locator('.page canvas').first().waitFor()
  await blocked.page.locator('select').first().selectOption('numbers')
  await blocked.says(/choice could not be saved/)
}

async function check() {
  const browser = await webkit.launch()
  try {
    await Promise.all([
      checkCharts(browser, 'portrait', portrait),
      checkCharts(browser, 'landscape', landscape),
      checkMemory(browser),
      checkProblems(browser),
    ])
    console.log('All checks passed')
  } finally {
    await browser.close()
  }
}
check()
