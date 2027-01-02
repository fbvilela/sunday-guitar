// Checks the site with the real charts in WebKit. Needs Playwright with WebKit installed.
// node check-site.cjs <site URL>
// It opens the charts with the key that build.mjs made. Set SCREENSHOTS to a folder outside the repo to save pictures of each page.
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { homedir } = require('node:os')
const { webkit, devices } = require('playwright')

const url = process.argv[2]
const key = readFileSync(`${homedir()}/.config/sunday-guitar/key`, 'utf8').trim()
const screenshots = process.env.SCREENSHOTS
const portrait = { width: 834, height: 1100 }
const landscape = { width: 1194, height: 760 }

const link = `${url}#${key}`

async function visit(browser, { address = link, viewport = portrait, prepare = () => {} } = {}) {
  const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport })
  page.on('pageerror', error => { throw error })
  page.on('request', request => {
    assert.ok(!request.url().includes(key) || request.isNavigationRequest(), 'the key left the page')
    assert.ok(request.url().startsWith('blob:') || request.url().startsWith(url), 'a request left the site')
  })
  await prepare(page)
  await page.goto(address)
  const loaded = () => page.waitForFunction(() => document.images.length && [...document.images].every(image => image.naturalWidth === 2040 && image.naturalHeight === 2640))
  const says = text => page.locator('#message').filter({ hasText: text }).waitFor()
  return { page, loaded, says, sections: await page.locator('section').all() }
}

async function checkCharts(browser, name, viewport) {
  const started = Date.now()
  const { page, loaded, sections } = await visit(browser, { viewport })
  await page.waitForFunction(() => document.images[0].naturalWidth)
  const first = Date.now() - started
  await loaded()
  console.log(name, 'first page', first, 'ms, everything', Date.now() - started, 'ms')
  for (const [i, section] of sections.entries()) {
    const select = section.locator('select')
    await section.locator('.page').nth(1).evaluate(el => scrollBy(0, el.getBoundingClientRect().top + 200))
    const before = await page.evaluate(() => scrollY)
    for (const mode of ['chords', 'numbers']) {
      await select.selectOption(mode)
      assert.equal(await page.evaluate(() => scrollY), before, 'switching moved the page')
      const box = await select.boundingBox()
      assert.ok(box.y >= 0 && box.y < 20 && box.height >= 44 && box.x + box.width <= viewport.width, 'the dropdown is out of reach')
      for (const other of ['chords', 'numbers']) {
        assert.equal(await section.locator(`img.${other}`).first().isVisible(), other === mode)
      }
      const picture = await page.screenshot(screenshots && { path: `${screenshots}/${name}-${i + 1}-${mode}.png` })
      assert.ok(picture.length > 130000, `${name} ${i + 1} ${mode}: the screen is blank`) // A blank one is about 90 KB.
    }
  }
}

// The choice belongs to one song. It and the reading position survive rotation and a reload.
async function checkMemory(browser) {
  const { page, loaded, sections } = await visit(browser)
  await loaded()
  await sections[1].locator('select').selectOption('numbers')
  const sheet = page.locator('.page').nth(4)
  const position = () => sheet.evaluate(el => (el.getBoundingClientRect().top - 60) / el.clientHeight)
  await sheet.evaluate(el => scrollBy(0, el.getBoundingClientRect().top - 60 + el.clientHeight * .4))
  const held = async step => {
    const now = await position()
    assert.ok(Math.abs(now + .4) < .05, `${step}: ${now}`)
  }
  await page.waitForTimeout(200)
  for (const viewport of [landscape, portrait]) {
    await page.setViewportSize(viewport)
    await page.waitForTimeout(200)
    await held('rotation')
  }
  await page.reload()
  await loaded()
  await held('reload')
  assert.equal(await sections[0].locator('select').inputValue(), 'chords')
  assert.equal(await sections[1].locator('select').inputValue(), 'numbers')
  // The device remembers the key, so the plain address works too.
  await page.goto('about:blank')
  await page.goto(url)
  await loaded()
}

async function checkProblems(browser) {
  await (await visit(browser, { address: url })).says('Open your private link once')
  await (await visit(browser, { address: link.slice(0, -5) })).says('This link is incomplete')
  await (await visit(browser, { address: `${url}#${'A'.repeat(43)}` })).says('This link does not open these charts')
  // A dropped connection recovers without a reload.
  let drops = 2
  const dropped = await visit(browser, { prepare: page => page.route(/charts\//, route => drops-- > 0 ? route.abort() : route.continue()) })
  await dropped.says('Trying again')
  await dropped.loaded()
  assert.equal(await dropped.page.locator('#message').textContent(), '')
  const blocked = await visit(browser, { prepare: page => page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })
  }) })
  await blocked.loaded()
  await blocked.sections[0].locator('select').selectOption('numbers')
  assert.ok(await blocked.sections[0].locator('img.numbers').first().isVisible())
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
