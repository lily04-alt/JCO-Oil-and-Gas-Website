// Clicks through the site: visits every route, collects every link and button, follows every internal
// hash link, and reports page errors, console errors, empty routes, nameless controls and odd hrefs.
// Usage: URL=<base> PW_PATH=<playwright-core> node scripts/click-check.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW_PATH || '@playwright/test');
const base = process.env.URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ channel: process.env.PW_PATH ? 'msedge' : undefined });
const problems = [];
const seen = new Set(['#/']);
const queue = ['#/'];
const external = new Set();
let controls = 0;

for (const [label, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => problems.push(`${label} ${page.url()}: page error ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && problems.push(`${label} ${page.url()}: console ${m.text()}`));
  const routes = label === 'desktop' ? queue : [...seen];
  for (let i = 0; i < routes.length; i++) {
    const r = routes[i];
    await page.goto(base + r, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(r === '#/' ? 2500 : 1300);
    const info = await page.evaluate(() => {
      const top = document.querySelector('[role=dialog]') || document.querySelector('main');
      const els = [...document.querySelectorAll('a[href], button')].filter((el) => !el.closest('[inert]'));
      return {
        text: (top?.innerText || '').trim().length,
        h1: !!document.querySelector('[role=dialog] h1, [role=dialog] h2, main h1'),
        items: els.map((el) => ({
          tag: el.tagName, href: el.getAttribute('href') || '',
          name: (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || el.querySelector('img')?.alt || '').trim(),
        })),
      };
    });
    if (info.text < 80) problems.push(`${label} ${r}: route looks empty (${info.text} chars)`);
    for (const it of info.items) {
      controls++;
      if (!it.name) problems.push(`${label} ${r}: ${it.tag} without an accessible name (${it.href})`);
      if (it.tag === 'A') {
        if (it.href.startsWith('#/') && !seen.has(it.href.split('?')[0])) { seen.add(it.href); queue.push(it.href); }
        else if (/^(https?:|mailto:|tel:)/.test(it.href)) external.add(it.href);
        else if (!it.href.startsWith('#') && !/^\.\/.+\.(pdf|png|jpg|webp)$/.test(it.href)) problems.push(`${label} ${r}: unusual href "${it.href}"`);
      }
    }
  }
  await page.close();
}
// check that tel: and mailto: are well formed, and wa.me carries the agreed message
for (const h of external) {
  if (h.startsWith('tel:') && !/^tel:\+234\d{10}$/.test(h)) problems.push(`bad tel link ${h}`);
  if (h.startsWith('mailto:') && !/^mailto:(info@jcoltd\.com|sales\.jcoservicesltd@gmail\.com)/.test(h)) problems.push(`unexpected mailto ${h}`);
  if (h.includes('wa.me') && !h.startsWith('https://wa.me/2348130791418?text=Hello%20JCO%20Oil%20and%20Gas%20Services')) problems.push(`unexpected WhatsApp link ${h}`);
}
await browser.close();
console.log(`visited ${seen.size} routes x 2 viewports, ${controls} controls, ${external.size} distinct external/mail/tel links`);
console.log([...external].map((h) => '  ' + h.slice(0, 110)).join('\n'));
console.log(problems.length ? `PROBLEMS (${problems.length}):\n  ${[...new Set(problems)].join('\n  ')}` : 'no problems found');
