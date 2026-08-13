/**
 * Generuje public/og.png (1200x630) w stylu strony.
 * Nick i tagline czyta z src/data/content.ts, wiec po zmianie danych
 * wystarczy odpalic ponownie:  node scripts/make-og.mjs
 */
import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const src = readFileSync('src/data/content.ts', 'utf8');

const pick = (key, fallback) =>
  src.match(new RegExp(`${key}:\\s*'([^']*)'`))?.[1] ?? fallback;

const name = pick('name', 'TODO_NICK');
const tagline = pick('tagline', 'Roblox Game Developer & UGC Creator');

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=satoshi@400,500&display=swap" rel="stylesheet">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:1200px;height:630px;background:#08080A;color:#F2F2F5;
       font-family:'Satoshi',system-ui,sans-serif;overflow:hidden;position:relative}
  .halftone{position:absolute;inset:0;
    background-image:radial-gradient(circle at center,rgba(255,255,255,.16) 1.2px,transparent 1.7px);
    background-size:20px 20px;
    -webkit-mask-image:radial-gradient(ellipse 70% 60% at 42% 45%,#000 0%,transparent 76%)}
  .aura{position:absolute;left:38%;top:48%;width:900px;height:900px;transform:translate(-50%,-50%);
    background:radial-gradient(circle,rgba(139,63,168,.30) 0%,rgba(232,98,44,.09) 45%,transparent 68%);
    filter:blur(60px)}
  .wrap{position:relative;padding:76px 80px;height:100%;display:flex;flex-direction:column;justify-content:center}
  .eyebrow{display:flex;align-items:center;gap:12px;font-size:15px;letter-spacing:.28em;
    text-transform:uppercase;color:#8A8A96;font-weight:500}
  h1{font-family:'Clash Display',system-ui,sans-serif;font-weight:700;font-size:118px;
    line-height:.88;letter-spacing:-.045em;margin:26px 0 0;
    text-shadow:0 0 2px rgba(255,255,255,.5),0 0 50px rgba(255,255,255,.18)}
  h2{font-family:'Clash Display',system-ui,sans-serif;font-weight:600;font-size:34px;
    letter-spacing:-.02em;margin-top:26px;color:#F2F2F5}
  .stats{display:flex;gap:14px;margin-top:44px}
  .chip{border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.045);
    border-radius:999px;padding:13px 26px;font-size:20px;font-weight:500;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
  .grad{background:linear-gradient(180deg,#fff 30%,#B45CD9 105%);
    -webkit-background-clip:text;background-clip:text;color:transparent;font-weight:700}
  .stripes{position:absolute;inset-inline:0;bottom:0;height:90px;
    background-image:repeating-linear-gradient(-45deg,rgba(255,255,255,.05) 0 1px,transparent 1px 9px);
    -webkit-mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent)}
  svg.sp{color:#fff;filter:drop-shadow(0 0 10px rgba(255,255,255,.5))}
</style></head><body>
<div class="halftone"></div><div class="aura"></div>
<div class="wrap">
  <p class="eyebrow">
    <svg class="sp" width="15" height="15" viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c.5 6.2 5.3 11 11.5 11.5C17.3 12 12.5 16.8 12 23c-.5-6.2-5.3-11-11.5-11.5C6.7 11 11.5 6.2 12 0Z"/></svg>
    Portfolio
  </p>
  <h1>${name}</h1>
  <h2>${tagline}</h2>
  <div class="stats">
    <span class="chip"><span class="grad">20M+</span> visits</span>
    <span class="chip"><span class="grad">700K+</span> members</span>
    <span class="chip"><span class="grad">UGC</span> creator</span>
  </div>
</div>
<div class="stripes"></div>
</body></html>`;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: 'public/og.png' });
await browser.close();

console.log('public/og.png zapisany');
