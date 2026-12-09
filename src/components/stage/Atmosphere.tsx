import { useEffect, useRef } from 'react';
import { scenes } from '../../data/scenes';
import { stageState } from './stageState';

/**
 * Live atmospheric overlay (Canvas 2D — runs everywhere, no WebGL dependency):
 * drifting cloud shadows, rising steam plumes, flare glow with heat shimmer.
 * Emitters fade with each scene's weight. Pauses when hidden or covered by an overlay.
 */
export default function Atmosphere({ lite }: { lite: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // soft particle sprite
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 128;
    const sg = sprite.getContext('2d')!;
    const grad = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,0.32)');
    grad.addColorStop(0.3, 'rgba(244,247,250,0.2)');
    grad.addColorStop(0.65, 'rgba(240,244,248,0.07)');
    grad.addColorStop(1, 'rgba(240,244,248,0)');
    sg.fillStyle = grad; sg.fillRect(0, 0, 128, 128);

    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; scene: number };
    const parts: P[] = [];
    const maxParts = lite ? 50 : 140;
    const clouds = Array.from({ length: lite ? 2 : 4 }, (_, i) => ({ x: Math.random() * 1.4 - 0.2, y: 0.25 + i * 0.2 + Math.random() * 0.1, r: 0.35 + Math.random() * 0.25, v: 0.004 + Math.random() * 0.004 }));

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (stageState.paused || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      const wts = stageState.weights;
      const px = stageState.parallax.x, py = stageState.parallax.y;

      // cloud shadows
      for (const c of clouds) {
        c.x += c.v * dt; if (c.x - c.r > 1.2) c.x = -c.r - 0.2;
        const cx = c.x * w + px * 6, cy = c.y * h + py * 6, rr = c.r * Math.max(w, h);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
        g.addColorStop(0, 'rgba(5, 20, 63,0.16)'); g.addColorStop(1, 'rgba(5, 20, 63,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.45, 0, 0, Math.PI * 2); ctx.fill();
      }

      // spawn steam
      scenes.forEach((s, si) => {
        const wt = wts[si] || 0; if (wt < 0.05) return;
        for (const e of s.steam) {
          if (parts.length < maxParts && Math.random() < (lite ? 0.25 : 0.5) * wt) {
            const sc = e.scale ?? 1;
            parts.push({ x: e.x * w + (Math.random() - 0.5) * 6, y: e.y * h, vx: 6 + Math.random() * 8, vy: -(14 + Math.random() * 14) * sc, r: (16 + Math.random() * 14) * sc, life: 0, max: 5 + Math.random() * 4, scene: si });
          }
        }
      });
      // draw steam
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt; if (p.life > p.max) { parts.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= 0.993; p.r += 16 * dt;
        const t = p.life / p.max;
        const a = Math.sin(Math.PI * t) * 0.38 * (wts[p.scene] || 0);
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, p.x - p.r + px * 10, p.y - p.r + py * 10, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;

      // flare glow + heat shimmer
      scenes.forEach((s, si) => {
        const wt = wts[si] || 0; if (!s.flare || wt < 0.05) return;
        const fx = s.flare.x * w + px * 10, fy = s.flare.y * h + py * 10;
        const flick = 0.75 + Math.sin(now / 90) * 0.08 + Math.sin(now / 37) * 0.06 + Math.random() * 0.06;
        const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 26 * flick);
        g.addColorStop(0, `rgba(248, 168, 8,${0.85 * wt})`); g.addColorStop(0.35, `rgba(248, 104, 8,${0.45 * wt})`); g.addColorStop(1, 'rgba(248, 104, 8,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 26 * flick, 0, Math.PI * 2); ctx.fill();
        // shimmer: faint wavering vertical strands rising above the flare
        ctx.strokeStyle = `rgba(255,255,255,${0.07 * wt})`; ctx.lineWidth = 1.2;
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          for (let yy = 0; yy < 110; yy += 6) {
            const xx = fx + k * 7 + Math.sin(now / 260 + yy / 12 + k) * (2 + yy / 30);
            if (yy === 0) ctx.moveTo(xx, fy - 30 - yy); else ctx.lineTo(xx, fy - 30 - yy);
          }
          ctx.stroke();
        }
      });
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [lite]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
