const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

async function check(page, language) {
  const file = language === 'ru' ? 'index.html' : 'en.html';
  await page.goto(pathToFileURL(resolve(__dirname, '..', file)).href);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('html').getAttribute('lang'), language);
  assert.equal(await page.locator('#projects article').count(), 5);

  for (const width of [1440, 960, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  }

  for (const [width, a, b] of [[9, 6, 7], [11, 8, 8], [16, 12, 12], [8, 6, 6]]) {
    await page.locator('#width').fill(String(width));
    assert.equal(await page.locator('#size-a').innerText(), a + ' px');
    assert.equal(await page.locator('#size-b').innerText(), b + ' px');
  }
  await page.locator('#width').press('ArrowRight');
  assert.equal(await page.locator('#value').innerText(), '9 px');
  await page.locator('.locale').click();
  assert.equal(await page.locator('html').getAttribute('lang'), language === 'ru' ? 'en' : 'ru');
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH, chromiumSandbox: true });
  try {
    const page = await browser.newPage({ offline: true });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await check(page, 'ru');
    await check(page, 'en');
    assert.deepEqual(errors, []);
    console.log('Both portfolio pages passed.');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
