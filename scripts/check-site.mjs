import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { load } from 'cheerio';
import puppeteer from 'puppeteer-core';
import { pageMetadata } from '../src/pageMetadata.js';
import { positiveRate, validRates, middleRate, convertAmount } from '../src/lib/rates.js';

assert.equal(positiveRate('Infinity'), null);
assert.equal(positiveRate('117garbage'), null);
assert.deepEqual(validRates('<html>Error</html>'), []);
assert.equal(validRates([null, { currency: 'EUR', buyingRate: '0' }, { currency: 'EUR', middleRate: 117 }]).length, 1);
assert.equal(middleRate({ buyingRate: 110, sellingRate: 120, middleRate: 117 }), 117);
assert.equal(middleRate({ buyingRate: null, sellingRate: 120 }), null);
assert.equal(convertAmount(500, 116.8, 1), 58400);
assert.equal(convertAmount(500, 116.8, 0), null);
for (const path of Object.keys(pageMetadata)) {
  const html = await readFile(`dist${path === '/' ? '' : path}/index.html`, 'utf8');
  const $ = load(html);
  assert.equal($('h1').length, 1);
  assert.equal($('meta[name="google-adsense-account"]').attr('content'), 'ca-pub-9833972301970110');
  assert.ok(!html.includes('adsbygoogle.js'));
  assert.ok(!html.includes('/src/assets/'));
  assert.equal($('link[rel="canonical"]').attr('href'), `https://kursnalista.live${path}`);
  if (path === '/') assert.ok($('#vodic').text().includes('58.300 RSD'));
}
const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
  let file = resolve('dist', `.${path}`);
  if (!extname(file)) file += '/index.html';
  try { response.setHeader('Content-Type', mime[extname(file)] || 'text/plain'); response.end(await readFile(file)); }
  catch { response.statusCode = 404; response.setHeader('Content-Type', 'text/html'); response.end(await readFile('dist/404.html')); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  const page = await browser.newPage();
  const errors = [];
  const adRequests = [];
  let scenario = 'partial';
  page.on('pageerror', error => errors.push(error.message));
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = request.url();
    if (/adsbygoogle|googlesyndication|doubleclick/.test(url)) adRequests.push(url);
    if (url.includes('/.netlify/functions/')) {
      const body = scenario === 'partial' && url.endsWith('/banca-intesa') ? [{ currency: 'EUR', buyingRate: '116.8000', sellingRate: '117.5000', middleRate: '117.1', date: '2026-09-15' }] : scenario === 'malformed' ? { error: 'not an array' } : [];
      return request.respond({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
    }
    if (!url.startsWith(origin) && !url.startsWith('data:')) return request.abort();
    return request.continue();
  });
  await page.goto(origin, { waitUntil: 'networkidle0' });
  assert.equal(await page.$eval('#root', root => root.textContent.includes('116.8000')), true, 'Bank results must appear without NBS or a click');
  await page.click('.cookie-btn-reject');
  await page.type('#amount', '500');
  await page.select('#rate-type', 'kupovni');
  await page.click('.convert-btn');
  assert.match(await page.$eval('.converter-result', element => element.textContent), /58400.00 RSD/);
  await page.select('#rate-type', 'prodajni');
  assert.equal(await page.$('.converter-result'), null, 'Changed inputs must clear previous results');
  await page.select('#currency', 'JPY');
  assert.equal(await page.$eval('.main-content', element => element.textContent.includes('Kurs za JPY trenutno nije dostupan')), true);
  await page.click('a[href="/kontakt"]');
  await page.waitForFunction(() => document.title === 'Kontakt i prijava greške | Kursna Lista');
  assert.equal(await page.title(), pageMetadata['/kontakt'].title);
  await page.reload({ waitUntil: 'networkidle0' });
  assert.equal(await page.$eval('h1', element => element.textContent), 'Kontakt');
  for (scenario of ['empty', 'malformed']) {
    await page.goto(origin, { waitUntil: 'networkidle0' });
    assert.equal(await page.$eval('#root', root => root.textContent.includes('Kursevi trenutno nisu dostupni')), true);
    assert.ok(await page.$('#vodic'));
  }
  await page.setViewport({ width: 375, height: 812 });
  await page.screenshot({ path: '/tmp/kursna-mobile.png', fullPage: true });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'No page-wide mobile overflow');
  const missing = await page.goto(`${origin}/missing-page`, { waitUntil: 'networkidle0' });
  assert.equal(missing.status(), 404);
  assert.equal(await page.$eval('meta[name="robots"]', element => element.content), 'noindex, follow');
  assert.deepEqual(errors, [], 'No React hydration or runtime errors');
  assert.deepEqual(adRequests, [], 'No ad network requests on any tested screen');
  console.log('PASS: static content, assets, metadata, calculations, partial/empty/malformed feeds, navigation, 404, hydration, mobile width, and no ad requests.');
} finally {
  if (browser) await browser.close();
  await new Promise(done => server.close(done));
}
