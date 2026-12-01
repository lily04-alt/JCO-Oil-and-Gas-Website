// Playwright screenshots at 375 / 768 / 1440 / 1920 for each homepage panel and key views.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
const base = process.env.URL || 'http://127.0.0.1:5173/';
const out = 'screenshots';
fs.mkdirSync(out, { recursive: true });
const widths = [375, 768, 1440, 1920];
const views = (process.env.VIEWS || 'home,services,service,about,market,quote,menu,equipment').split(',');
const browser = await chromium.launch();
for (const w of widths) {
  const h = w < 768 ? 812 : w < 1440 ? 1024 : w === 1440 ? 900 : 1080;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  const shot = async (name) => { await page.waitForTimeout(1400); await page.screenshot({ path: `${out}/${w}-${name}.png` }); };
  if (views.includes('home')) {
    await page.goto(base + '#/', { waitUntil: 'domcontentloaded' }); await page.waitForTimeout(2600); await shot('1-hero');
    for (const p of ['panel-2', 'panel-3']) { await page.evaluate((id) => document.getElementById(id).scrollIntoView(), p); await page.waitForTimeout(1500); await shot(p); }
    const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (sw > 0) errs.push(`horizontal overflow ${sw}px`);
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  const go = async (hash, name) => { await page.goto(base + hash, { waitUntil: 'domcontentloaded' }); await shot(name); };
  if (views.includes('services')) await go('#/services', 'services');
  if (views.includes('service')) await go('#/services/coating', 'service-coating');
  if (views.includes('about')) await go('#/about/track-record', 'about-track');
  if (views.includes('market')) await go('#/markets/refining-petrochem', 'market');
  if (views.includes('quote')) await go('#/quote', 'quote');
  if (views.includes('equipment')) await go('#/equipment', 'equipment');
  if (views.includes('menu')) { await page.goto(base + '#/', { waitUntil: 'domcontentloaded' }); await page.click('[aria-controls="site-menu"]'); await shot('menu'); }
  console.log(w, errs.length ? 'ERRORS: ' + [...new Set(errs)].join(' | ') : 'ok');
  await page.close();
}
await browser.close();
