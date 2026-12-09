import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../lib/hooks';

/**
 * Lightweight ambient canvas used behind every overlay page (inner pages, Services, Quote, Menu),
 * in the same visual language as the homepage Atmosphere: slow rising embers / dust motes and
 * soft drifting glows in JCO navy, orange and amber.
 * - Pauses when the tab is hidden; caps devicePixelRatio; ~60 particles max.
 * - prefers-reduced-motion: fewer, slower particles, but never fully static (client brief).
 */
export default function AmbientField({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, last = performance.now();
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const speed = reduced ? 0.35 : 1;
    const count = Math.round((w < 768 ? 26 : 56) * (reduced ? 0.5 : 1));
    const dark = tone === 'dark';
    // embers (orange/amber) and dust motes (navy on light, white on dark)
    const colours = dark ? ['248,168,8', '248,104,8', '255,255,255'] : ['248,104,8', '248,168,8', '8,24,72'];
    type P = { x: number; y: number; r: number; vy: number; vx: number; ph: number; c: string; a: number };
    const mk = (y?: number): P => ({
      x: Math.random() * w, y: y ?? Math.random() * h, r: 0.8 + Math.random() * 2.2,
      vy: -(6 + Math.random() * 14), vx: (Math.random() - 0.5) * 6, ph: Math.random() * Math.PI * 2,
      c: colours[Math.floor(Math.random() * colours.length)], a: 0.25 + Math.random() * 0.45,
    });
    const parts: P[] = Array.from({ length: count }, () => mk());
    const glows = [
      { x: 0.18, y: 0.3, r: 0.38, c: '248,104,8', sx: 0.013, sy: 0.009, ph: 0 },
      { x: 0.82, y: 0.72, r: 0.42, c: '248,168,8', sx: 0.009, sy: 0.012, ph: 2 },
      { x: 0.6, y: 0.15, r: 0.3, c: dark ? '59,111,208' : '8,24,72', sx: 0.011, sy: 0.007, ph: 4 },
    ];

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000) * speed; last = now;
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      const t = now / 1000 * speed;
      // soft drifting gradient glows (the "gradient mesh" layer)
      for (const g of glows) {
        const gx = (g.x + Math.sin(t * g.sx * 6 + g.ph) * 0.08) * w;
        const gy = (g.y + Math.cos(t * g.sy * 6 + g.ph) * 0.07) * h;
        const rr = g.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rr);
        const base = dark ? 0.16 : 0.09;
        grad.addColorStop(0, `rgba(${g.c},${base})`); grad.addColorStop(1, `rgba(${g.c},0)`);
        ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      }
      // rising embers / motes
      for (const p of parts) {
        p.y += p.vy * dt; p.x += (p.vx + Math.sin(t + p.ph) * 4) * dt;
        if (p.y < -10) Object.assign(p, mk(h + 10));
        const flick = 0.75 + Math.sin(t * 2 + p.ph) * 0.25;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c},${p.a * flick * (dark ? 1 : 0.8)})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [tone, reduced]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
