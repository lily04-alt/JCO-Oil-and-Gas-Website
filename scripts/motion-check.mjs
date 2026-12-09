// Proves no route has a still background: two screenshots 2 s apart per route; pixel change is measured afterwards.
// Usage: URL=<base> OUT=<dir> PW_PATH=<playwright-core> node scripts/motion-check.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW_PATH || '@playwright/test');
const base = process.env.URL || 'http://127.0.0.1:4173/';
const out = process.env.OUT || 'motion';
fs.mkdirSync(out, { recursive: true });
const routes = ['#/', '#/services', '#/services/procurement', '#/services/coating', '#/about/who-we-are', '#/about/how-we-work', '#/about/track-record', '#/about/qhse', '#/about/integrity',
  '#/markets/oil-gas-operators', '#/markets/power-manufacturing', '#/equipment', '#/contact', '#/quote', '#/credits', 'menu', 'home-panel-4'];
const browser = await chromium.launch({ channel: process.env.PW_PATH ? 'msedge' : undefined });
for (const [label, w, h, rm] of [['desktop', 1440, 900, 'no-preference'], ['mobile', 390, 844, 'no-preference'], ['desktop-reduced', 1440, 900, 'reduce']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: rm });
  const page = await ctx.newPage();
  for (const r of routes) {
    if (r === 'home-panel-4') { await page.goto(base + '#/'); await page.waitForTimeout(2500); await page.evaluate(() => document.getElementById('panel-4').scrollIntoView()); }
    else if (r === 'menu') { await page.goto(base + '#/'); await page.waitForTimeout(2500); await page.click('[aria-controls="site-menu"]'); }
    else await page.goto(base + r, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3500);
    const name = r.replace('#/', '').replace(/\//g, '_') || 'home';
    await page.screenshot({ path: `${out}/${label}__${name}__a.png` });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `${out}/${label}__${name}__b.png` });
  }
  await ctx.close();
}
await browser.close();
console.log('captured');
