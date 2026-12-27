const { chromium } = require('playwright');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { writeFile } = require('node:fs/promises');
const assert = require('node:assert/strict');

async function exportResume(browser, locale, file) {
  const root = resolve(__dirname, '..');
  const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' });
  await page.goto(pathToFileURL(resolve(root, file)).href);
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g);
  assert.equal(pages?.length, 1, locale + ' should fit on one page');
  await writeFile(resolve(root, 'Imran-' + locale + '.pdf'), pdf);
  await page.close();
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH, chromiumSandbox: true });
  try {
    await exportResume(browser, 'EN', 'en.html');
    await exportResume(browser, 'RU', 'index.html');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
