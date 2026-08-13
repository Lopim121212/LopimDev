/**
 * Zrzuty ekranu przez realna przegladarke (tylko development).
 *   node scripts/shot.mjs                      -> wszystkie breakpointy, full page
 *   node scripts/shot.mjs 1440 games           -> 1440px, przewin do #games
 * Wymaga: npm i puppeteer-core --no-save
 */
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const URL = 'http://localhost:5173/';

const [widthArg, anchor] = process.argv.slice(2);
const widths = widthArg ? [Number(widthArg)] : [360, 768, 1440, 1920];

mkdirSync('.shots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1'],
});

for (const width of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: 'networkidle0' });

  // poczekaj na fonty + animacje wejscia
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 2200));

  // Przewin cala strone, zeby odpalic IntersectionObserver (scroll reveal),
  // inaczej fullPage zlapie sekcje jeszcze niewidoczne (opacity 0).
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 220));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 700));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
  });

  if (anchor) {
    await page.evaluate((id) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, anchor);
    await new Promise((r) => setTimeout(r, 1600));
  }

  const name = anchor ? `${anchor}-${width}` : `page-${width}`;
  await page.screenshot({
    path: `.shots/${name}.png`,
    fullPage: !anchor,
    // true = nie zmienia rozmiaru viewportu, wiec 100svh nie rozciaga hero
    captureBeyondViewport: true,
  });
  console.log(`.shots/${name}.png`);

  // zbierz bledy konsoli
  await page.close();
}

await browser.close();
