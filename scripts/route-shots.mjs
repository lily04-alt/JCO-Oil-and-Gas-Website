// Screenshots of every route at desktop and mobile. Usage: URL=<base> OUT=<dir> node scripts/route-shots.mjs
// Uses playwright-core with the installed Microsoft Edge when PW_PATH is set (no browser download needed).
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW_PATH || '@playwright/test');
const base = process.env.URL || 'http://127.0.0.1:5173/';
const out = process.env.OUT || 'before';
fs.mkdirSync(out, { recursive: true });
const routes = ['#/', '#/services', ...['procurement', 'maintenance', 'fabrication', 'inspection', 'coating', 'logistics'].map((s) => `#/services/${s}`),
  ...['who-we-are', 'how-we-work', 'track-record', 'qhse', 'integrity'].map((a) => `#/about/${a}`),
  ...['oil-gas-operators', 'refining-petrochem', 'epc-contractors', 'oilfield-services', 'power-manufacturing'].map((m) => `#/markets/${m}`),
  '#/equipment', '#/contact', '#/quote', '#/credits'];
const browser = await chromium.launch({ channel: process.env.PW_PATH ? 'msedge' : undefined });
const errors = [];
for (const [label, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => errors.push(`${label} ${page.url()}: ${e.message}`));
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(r === '#/' ? 3200 : 1800);
    const name = r.replace('#/', '').replace(/\//g, '_') || 'home';
    await page.screenshot({ path: `${out}/${label}-${name}.png` });
    if (r === '#/') for (const p of ['panel-2', 'panel-3', 'panel-4']) {
      await page.evaluate((id) => document.getElementById(id)?.scrollIntoView(), p); await page.waitForTimeout(1600);
      await page.screenshot({ path: `${out}/${label}-home-${p}.png` });
    }
  }
  await page.close();
}
await browser.close();
console.log(`saved ${fs.readdirSync(out).length} screenshots to ${out}/`, errors.length ? `\nerrors:\n${errors.join('\n')}` : '(no page errors)');
