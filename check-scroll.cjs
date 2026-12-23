// With Playwright and WebKit installed, run node check-scroll.cjs <site URL>.
const assert = require('node:assert/strict')
const { webkit, devices } = require('playwright')

async function check() {
  const browser = await webkit.launch()
  try {
    const portrait = { width: 834, height: 1100 }
    const page = await browser.newPage({ ...devices['iPad Pro 11'], viewport: portrait })
    await page.goto(process.argv[2])
    const key = page.locator('#key')
    assert.equal(await key.textContent(), 'A')
    const line = page.locator('.line').nth(12)
    const inPlace = async step => assert.ok(Math.abs((await line.boundingBox()).y - 125) < 2, step)
    await line.evaluate(el => scrollBy(0, el.getBoundingClientRect().top - 125))
    await page.locator('#up').click()
    assert.equal(await key.textContent(), 'Bb')
    await inPlace('transpose')
    for (const viewport of [{ width: 834, height: 1010 }, { width: 1194, height: 800 }, portrait]) {
      await page.setViewportSize(viewport)
      await page.waitForTimeout(200)
      await inPlace('resize')
    }
    await page.reload()
    await page.waitForTimeout(300)
    assert.equal(await key.textContent(), 'Bb')
    await inPlace('reload')
  } finally {
    await browser.close()
  }
}
check()
