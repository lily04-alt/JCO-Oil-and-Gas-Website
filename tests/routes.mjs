// Visits every route of the built site, scrolls to trigger lazy images, and reports broken images, console errors and missing headings.
import { chromium } from '@playwright/test';
const base = process.env.URL || 'http://127.0.0.1:4174/';
const routes = ['#/', '#/services', ...['procurement', 'maintenance', 'fabrication', 'inspection', 'coating', 'logistics'].map((s) => `#/services/${s}`),
  ...['who-we-are', 'how-we-work', 'track-record', 'qhse'].map((v) => `#/about/${v}`),
  ...['oil-gas-operators', 'oilfield-services', 'refining-petrochem', 'power-manufacturing', 'epc-contractors'].map((m) => `#/markets/${m}`),
  '#/equipment', '#/contact', '#/credits', '#/quote'];
const b = await chromium.launch();
let fails = 0;
for (const vp of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  const p = await b.newPage({ viewport: vp });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  for (const r of routes) {
    errs.length = 0;
    await p.goto(base + r, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    await p.evaluate(async () => { const sc = [...document.querySelectorAll('.overflow-y-auto')].pop() || document.scrollingElement; for (let y = 0; y < sc.scrollHeight; y += 600) { sc.scrollTo(0, y); window.scrollTo(0, y); await new Promise((z) => setTimeout(z, 120)); } });
    await p.waitForTimeout(800);
    const res = await p.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')].filter((i) => i.getAttribute('src'));
      await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((z) => { i.onload = i.onerror = z; setTimeout(z, 5000); }))));
      return { imgs: imgs.length, broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')), pending: document.body.innerText.includes('Image pending'), heading: !!document.querySelector('h1, h2'), ribbon: document.body.textContent.includes('JCO Website Concept — Proposal Demonstration'), title: document.title.includes('(Concept)') };
    });
    const ok = !res.broken.length && !res.pending && res.heading && res.ribbon && res.title && !errs.length;
    if (!ok) fails++;
    console.log(`${ok ? '✔' : '✖'} ${vp.width} ${r.padEnd(32)} imgs:${res.imgs} broken:${res.broken.length} ${res.broken.slice(0, 2).join(',')} errors:${errs.length} ${errs.slice(0, 1).join('')}${res.ribbon ? '' : ' NO-RIBBON'}${res.title ? '' : ' NO-CONCEPT-TITLE'}`);
  }
  await p.close();
}
await b.close();
process.exit(fails ? 1 : 0);
