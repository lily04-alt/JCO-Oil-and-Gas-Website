// axe-core audit (WCAG 2.1 A/AA) of the homepage and key views on the production preview.
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base = process.env.URL || 'http://127.0.0.1:4173/';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
let total = 0;
for (const hash of ['#/', '#/services', '#/services/inspection', '#/about/track-record', '#/markets/epc-contractors', '#/quote', '#/equipment', '#/contact']) {
  await page.goto(base + hash, { waitUntil: 'load' }); await page.waitForTimeout(2200);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  total += r.violations.length;
  console.log(hash, r.violations.length ? r.violations.map((v) => `${v.id}(${v.impact},${v.nodes.length}): ${v.nodes[0].target.join(' ')}`).join(' | ') : 'no violations');
}
await b.close();
process.exit(total ? 1 : 0);
