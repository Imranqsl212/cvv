const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { readFile } = require('node:fs/promises');
const { pathToFileURL } = require('node:url');

async function checkLinksAndContent(page, language) {
  const anchors = await page.locator('a[href^="#"]').evaluateAll(links =>
    links.map(link => link.getAttribute('href')).filter(href =>
      !document.getElementById(decodeURIComponent(href.slice(1)))));
  assert.deepEqual(anchors, [], language + ': missing anchor targets');

  const paths = await page.locator('a[href]:visible').evaluateAll(links =>
    links.filter(link => link.origin === 'https://ctftime.org')
      .map(link => link.pathname.replace(/\/$/, '')));
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const [path, name] of [
    ['/team/431075', /Bishkek Bureau of Binary Bandits/i],
    ['/user/260994', /Imranqsl212/i],
    ['/stats/2026/KG', /\b2026\b/],
    ['/event/3104', /OmniCTF/i],
    ['/event/3364', /Securinets CTF/i],
    ['/event/3195', /TJCTF/i],
  ]) {
    assert.ok(paths.includes(path), language + ': missing CTFtime link ' + path);
    assert.match(text, name, language + ': missing name for ' + path);
  }
  assert.match(text, /\bB4\b/i);
  assert.match(text, /CTFtime/i);
  assert.match(text, language === 'ru' ? /банк/i : /\bbank(s|ing)?\b/i);
  const world = language === 'ru' ? 'мир' : 'world|global';
  const country = language === 'ru' ? 'Кыргызстан|Киргизи' : 'Kyrgyzstan';
  for (const [place, region] of [[17, world], [1, country]]) {
    const rank = new RegExp(String.raw`\b${place}(?!\d)\D{0,30}(?:${region})|(?:${region})\D{0,30}\b${place}(?!\d)`, 'i');
    assert.match(text, rank, language + ': missing rank ' + place + ' for ' + region);
  }
}

async function check(page, language) {
  const file = language === 'ru' ? 'index.html' : 'en.html';
  await page.goto(pathToFileURL(resolve(__dirname, '..', file)).href);
  assert.equal(await page.locator('html').getAttribute('lang'), language);
  assert.equal(await page.locator('h1').innerText(), 'Imran');
  assert.equal(await page.locator('.brand').getAttribute('aria-label'), 'Imran');
  assert.match(await page.title(), /^Imran — /);
  assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), await page.title());
  for (const field of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[property="og:image:alt"]']) {
    assert.match(await page.locator(field).getAttribute('content'), /^Imran(?:,| —) /);
  }
  await checkLinksAndContent(page, language);
  const resume = await page.locator('a[download]').getAttribute('href');
  assert.equal(resume, 'Imran-' + language.toUpperCase() + '.pdf');
  const data = await readFile(resolve(__dirname, '..', resume));
  assert.equal(data.subarray(0, 5).toString(), '%PDF-');

  for (const width of [1440, 1024, 960, 820, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(async () => {
      const fonts = [...await document.fonts.ready];
      return {
        width: document.documentElement.scrollWidth,
        loaded: fonts.some(font => font.status === 'loaded'),
        failed: fonts.filter(font => font.status === 'error').map(font => font.family),
      };
    });
    const label = language + ' at ' + width + 'px';
    assert.deepEqual(layout.failed, [], label + ': font load errors');
    assert.ok(layout.loaded, label + ': no web fonts loaded');
    assert.equal(layout.width, width, label + ': horizontal overflow');
  }

  const menu = page.locator('#menu');
  await menu.click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await menu.click();
  await page.locator('nav a[href="#experiment"]').click();
  assert.equal(new URL(page.url()).hash, '#experiment');
  assert.equal(await page.locator('#sections').isVisible(), false);

  for (const [width, a, b] of [[9, 6, 7], [11, 8, 8], [16, 12, 12], [8, 6, 6]]) {
    await page.locator('#width').fill(String(width));
    assert.equal(await page.locator('#size-a').innerText(), a + ' px');
    assert.equal(await page.locator('#size-b').innerText(), b + ' px');
  }
  await page.locator('#width').press('ArrowRight');
  assert.equal(await page.locator('#value').innerText(), '9 px');

  await page.evaluate(() => {
    window.printCalls = 0;
    window.print = () => { window.printCalls++; };
  });
  await page.locator('#print').click();
  assert.equal(await page.evaluate(() => window.printCalls), 1);
  await page.locator('.locale').click();
  assert.equal(await page.locator('html').getAttribute('lang'), language === 'ru' ? 'en' : 'ru');
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH, chromiumSandbox: true });
  try {
    const page = await browser.newPage({ offline: true });
    const errors = [];
    const external = [];
    page.on('request', request => {
      if (/^https?:/i.test(request.url())) external.push(request.url());
    });
    page.on('websocket', socket => external.push(socket.url()));
    page.on('pageerror', error => errors.push(error.message));
    await check(page, 'ru');
    await check(page, 'en');
    assert.deepEqual(external, [], 'Unexpected external requests');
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
