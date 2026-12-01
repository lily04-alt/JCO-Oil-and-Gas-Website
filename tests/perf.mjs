// LCP / CLS on the production preview under simulated 4G + 4x CPU slowdown (mobile) and unthrottled desktop.
import { chromium } from '@playwright/test';
const url = process.env.URL || 'http://127.0.0.1:4173/';
const b = await chromium.launch();
for (const mode of ['mobile', 'desktop']) {
  const ctx = await b.newContext(mode === 'mobile' ? { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true } : { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  if (mode === 'mobile') {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  await page.addInitScript(() => {
    window.__lcp = 0; window.__cls = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__lcp = e.startTime; window.__lcpEl = (e.element && (e.element.id || e.element.tagName + '.' + String(e.element.className).slice(0, 40))) || e.url; } }).observe({ type: 'largest-contentful-paint', buffered: true });
    window.__shifts = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { window.__cls += e.value; window.__shifts.push([+e.value.toFixed(3), Math.round(e.startTime), (e.sources || []).map((x) => x.node ? (x.node.id || x.node.className || x.node.nodeName).toString().slice(0, 60) : '?').join(' ; ')]); } }).observe({ type: 'layout-shift', buffered: true });
  });
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(5000);
  const r = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), el: window.__lcpEl, shifts: window.__shifts, bytes: performance.getEntriesByType('resource').reduce((a, e) => a + (e.transferSize || 0), 0) }));
  console.log('LCP element:', r.el);
  console.log(mode, `LCP ${r.lcp}ms`, `CLS ${r.cls}`, `transferred ${(r.bytes / 1024).toFixed(0)} KB`, `load ${Date.now() - t0}ms`);
  await ctx.close();
}
await b.close();
