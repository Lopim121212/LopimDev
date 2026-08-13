/**
 * Lighthouse na przegladarce sterowanej przez puppeteer-core.
 * Wbudowany launcher Lighthouse nie startuje poprawnie na tym Windows
 * (NO_FCP), wiec podpinamy sie do Chrome, ktory juz dziala w scripts/shot.mjs.
 *
 *   npm run build && npx vite preview --port 4173
 *   node scripts/lh.mjs http://localhost:4173/roblox-portfolio/
 */
import puppeteer from 'puppeteer-core';
import lighthouse from 'lighthouse';
import { writeFileSync, mkdirSync } from 'node:fs';

const URL_ = process.argv[2] ?? 'http://localhost:4173/roblox-portfolio/';
const CHROME =
  process.env.CHROME_PATH ??
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

mkdirSync('.shots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1350,940'],
});

const page = await browser.newPage();

const result = await lighthouse(
  URL_,
  {
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
  },
  undefined,
  page,
);

await browser.close();

const lhr = result.lhr;
writeFileSync('.shots/lh.json', JSON.stringify(lhr, null, 2));

if (lhr.runtimeError?.code) {
  console.error('runtimeError:', lhr.runtimeError.code, lhr.runtimeError.message);
  process.exit(1);
}

console.log(URL_, '\n');
for (const cat of Object.values(lhr.categories)) {
  console.log(String(Math.round(cat.score * 100)).padStart(4), cat.title);
}

console.log('\nponizej 90:');
let any = false;
for (const cat of Object.values(lhr.categories)) {
  for (const ref of cat.auditRefs) {
    const audit = lhr.audits[ref.id];
    if (!audit || audit.score === null || audit.score >= 0.9) continue;
    if (audit.scoreDisplayMode === 'informative') continue;
    any = true;
    console.log(
      `  [${cat.id}] ${audit.id} = ${Math.round(audit.score * 100)}` +
        (audit.displayValue ? ` (${audit.displayValue})` : ''),
    );
  }
}
if (!any) console.log('  brak');
