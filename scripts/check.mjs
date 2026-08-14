/**
 * Test dymny: klika karte gry, sprawdza lightbox, nawigacje klawiatura,
 * zbiera bledy konsoli i braki mediow. Tylko development.
 *   node scripts/check.mjs
 */
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
mkdirSync('.shots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

const errors = [];
const failed = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('requestfailed', (r) => failed.push(`${r.failure()?.errorText} ${r.url()}`));
page.on('response', (r) => {
  if (r.status() >= 400) failed.push(`HTTP ${r.status()} ${r.url()}`);
});

await page.goto(process.env.CHECK_URL ?? 'http://localhost:5173/', { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 1200));

// przewin, zeby odpalic reveal
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.6) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 180));
  }
});
await new Promise((r) => setTimeout(r, 600));

// --- lightbox ---
await page.evaluate(() => document.getElementById('games')?.scrollIntoView());
await new Promise((r) => setTimeout(r, 700));

// bierzemy karte z najwieksza galeria - inaczej nie ma czego przeklikac strzalkami
const cards = await page.$$('#games button[aria-label^="Open gallery"]');
if (!cards.length) throw new Error('Nie znaleziono przycisku karty gry');
const cardBtn = cards[1] ?? cards[0];
await cardBtn.click();
await new Promise((r) => setTimeout(r, 900));

const dialog = await page.$('[role="dialog"]');
console.log('lightbox otwarty:', Boolean(dialog));

const counterBefore = await page.$eval('[role="dialog"]', (d) => d.textContent.match(/\d+ \/ \d+/)?.[0]);
await page.keyboard.press('ArrowRight');
await new Promise((r) => setTimeout(r, 500));
const counterAfter = await page.$eval('[role="dialog"]', (d) => d.textContent.match(/\d+ \/ \d+/)?.[0]);
console.log(`strzalka w prawo: ${counterBefore} -> ${counterAfter}`);

await page.screenshot({ path: '.shots/lightbox.png' });

await page.keyboard.press('Escape');
await new Promise((r) => setTimeout(r, 600));
console.log('lightbox zamkniety Esc:', (await page.$('[role="dialog"]')) === null);

// --- scroll przywrocony? ---
console.log('body overflow po zamknieciu:', await page.evaluate(() => document.body.style.overflow || '(pusty)'));

console.log('\nbledy konsoli:', errors.length ? errors : 'brak');
console.log('nieudane zadania:', failed.length ? failed : 'brak');

await browser.close();
