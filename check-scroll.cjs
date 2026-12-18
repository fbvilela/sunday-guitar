// With Playwright and WebKit installed, run node check-scroll.cjs <site URL>.
const assert = require('node:assert/strict')
const { webkit, devices } = require('playwright')

async function check() {
  const browser = await webkit.launch()
  try {
    const portrait = { width: 834, height: 1100 }
    const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport: portrait })
    await page.goto(process.argv[2] + '#noel')
    const picker = page.locator('select')
    assert.equal(await picker.inputValue(), 'noel')
    for (const id of ['hallelujah', 'joy', 'hark', 'praised', 'presence', 'noel']) {
      await picker.focus()
      await picker.selectOption(id)
      assert.ok(await picker.evaluate(el => el !== document.activeElement))
      const lines = page.locator('#' + id + ' .line')
      const line = lines.nth(Math.floor(await lines.count() / 2))
      await line.evaluate(el => scrollBy(0, el.getBoundingClientRect().top - 125))
      for (const viewport of [portrait, { width: 834, height: 1010 }, { width: 1194, height: 800 }, portrait]) {
        await page.setViewportSize(viewport)
        await page.waitForTimeout(200)
        assert.ok(Math.abs((await line.boundingBox()).y - 125) < 2, id + ' resize')
      }
      await page.reload()
      await page.waitForTimeout(300)
      assert.ok(Math.abs((await line.boundingBox()).y - 125) < 2, id + ' reload')
    }
  } finally {
    await browser.close()
  }
}
check()
