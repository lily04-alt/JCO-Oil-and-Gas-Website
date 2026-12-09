import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hudNodes, scenes } from '../../data/scenes';
import { useMediaQuery, useReducedMotion } from '../../lib/hooks';
import { stageState } from './stageState';

gsap.registerPlugin(ScrollTrigger);
const Atmosphere = lazy(() => import('./Atmosphere'));

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** One persistent, fixed background stage behind all three homepage panels. */
export default function Stage({ paused }: { paused: boolean }) {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)');
  const mobile = useMediaQuery('(max-width: 767px)');
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const worldRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<SVGSVGElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(0);
  const [atmo, setAtmo] = useState(false);

  useEffect(() => { stageState.paused = paused; }, [paused]);

  // scenes 2 and 3 load only after the page has finished loading (protects LCP and data on mobile)
  const [later, setLater] = useState(false);
  useEffect(() => {
    let id = 0;
    const go = () => { id = window.setTimeout(() => setLater(true), 1200); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => { window.clearTimeout(id); window.removeEventListener('load', go); };
  }, []);

  // defer the canvas overlay until after first paint (keeps LCP on the poster image)
  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(() => setAtmo(true), 900);
    return () => window.clearTimeout(id);
  }, [reduced]);

  // scroll-driven camera: crossfade + push-in / descend / lateral pan between scenes
  useEffect(() => {
    const apply = (p: number) => {
      const a = smooth(0.12, 0.42, p); // 1 → 2
      const b = smooth(0.58, 0.88, p); // 2 → 3
      const w = [1 - a, a * (1 - b), b];
      stageState.weights = w;
      const s = sceneRefs.current;
      const m = reduced ? 0 : 1;
      if (s[0]) { s[0].style.opacity = String(w[0]); s[0].style.transform = `translate3d(0, ${-5 * a * m}%, 0) scale(${1 + 0.2 * a * m})`; }
      if (s[1]) { s[1].style.opacity = String(Math.min(1, a) * (1 - b)); s[1].style.transform = `translate3d(${-7 * b * m}%, ${3 * (1 - a) * m}%, 0) scale(${1 + (0.16 * (1 - a) + 0.06 * b) * m})`; }
      if (s[2]) { s[2].style.opacity = String(w[2]); s[2].style.transform = `translate3d(${8 * (1 - b) * m}%, 0, 0) scale(${1 + 0.14 * (1 - b) * m})`; }
      tagRefs.current.forEach((t, i) => { if (t) t.style.opacity = String(w[i] > 0.6 ? (w[i] - 0.6) / 0.4 : 0); });
      setLive(p < 0.3 ? 0 : p < 0.5 ? 1 : p < 0.8 ? 2 : 3);
    };
    apply(0);
    const st = ScrollTrigger.create({ trigger: '#home', start: 'top top', end: 'bottom bottom', scrub: reduced ? true : 0.8, onUpdate: (self) => apply(self.progress) });
    return () => st.kill();
  }, [reduced]);

  // desktop mouse parallax (max ~16px per layer)
  useEffect(() => {
    if (!desktop || reduced) return;
    const qx = [worldRef.current, flowRef.current, hudRef.current].map((el, i) => el && gsap.quickTo(el, 'x', { duration: 1.2 + i * 0.3, ease: 'power3' }));
    const qy = [worldRef.current, flowRef.current, hudRef.current].map((el, i) => el && gsap.quickTo(el, 'y', { duration: 1.2 + i * 0.3, ease: 'power3' }));
    const depth = [-12, -18, 8];
    const on = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      stageState.parallax = { x: nx, y: ny };
      depth.forEach((d, i) => { qx[i]?.(nx * d * 1.3); qy[i]?.(ny * d); });
    };
    window.addEventListener('pointermove', on);
    return () => window.removeEventListener('pointermove', on);
  }, [desktop, reduced]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-navy-900">
      <div ref={worldRef} className="absolute -inset-6">
        {scenes.map((s, i) => (
          <div key={s.id} ref={(el) => { sceneRefs.current[i] = el; }} className="absolute inset-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
            {s.video ? (
              <video className="h-full w-full object-cover" autoPlay={!reduced} muted loop playsInline poster={`./${s.base}-1280.webp`}>
                {s.video.webm && <source src={s.video.webm} type="video/webm" />}
                {s.video.mp4 && <source src={s.video.mp4} type="video/mp4" />}
              </video>
            ) : i > 0 && !later ? null : (
              <img
                src={`./${s.base}-1280.webp`}
                srcSet={`./${s.base}-768.webp 768w, ./${s.base}-1280.webp 1280w, ./${s.base}-2560.webp 2560w`}
                sizes="100vw"
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`h-full w-full object-cover ${reduced ? '' : 'kenburns'}`}
                style={{ objectPosition: s.position || 'center', animationDelay: `${-i * 9}s` }}
              />
            )}
          </div>
        ))}
        {/* daylight grade: lift + cool haze for the bright-noon mood */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(214,226,238,.18)_0%,rgba(238,242,245,0)_40%,rgba(8, 24, 72,.12)_100%)]" />
      </div>

      {atmo && !reduced && (
        <Suspense fallback={null}>
          <Atmosphere lite={mobile} />
        </Suspense>
      )}

      {/* sun glint sweeping across roofs and pipe surfaces */}
      <div className="glint absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,250,235,.16),transparent)] mix-blend-screen" />

      {/* flow layer: product/supply pulses along pipe-rack paths */}
      <svg ref={flowRef} className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="pipeFade" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".35" stopColor="#fff" stopOpacity=".22" />
            <stop offset="1" stopColor="#fff" stopOpacity=".08" />
          </linearGradient>
        </defs>
        {FLOW_PATHS.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke="url(#pipeFade)" strokeWidth="1" />
            <path d={d} fill="none" stroke={i % 2 ? '#F8A808' : '#F86808'} strokeWidth="2.2" strokeLinecap="round" className="flow" style={{ ['--t' as string]: `${7 + i * 1.7}s`, ['--d' as string]: `${-i * 2.3}s`, filter: 'drop-shadow(0 0 4px rgba(248, 168, 8,.8))' }} />
          </g>
        ))}
      </svg>

      {/* spec tags per scene */}
      {scenes.map((s, i) => (
        <div key={s.id} ref={(el) => { tagRefs.current[i] = el; }} className="absolute inset-0 hidden transition-opacity duration-700 lg:block" style={{ opacity: i === 0 ? 1 : 0 }}>
          {s.tags.map((t, k) => (
            <div key={t.label} className="absolute flex items-center gap-2" style={{ left: `${t.x * 100}%`, top: `${t.y * 100}%` }}>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hazard-amber opacity-60" style={{ animationDelay: `${k * 0.8}s`, animationDuration: '2.8s' }} />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white bg-hazard-amber" />
              </span>
              <span className="h-px w-8 bg-white/60" />
              <span className="rounded-sm border border-blueprint-cyan/50 bg-navy-950/70 px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white backdrop-blur-sm">{t.label}</span>
            </div>
          ))}
        </div>
      ))}

      {/* supply-chain HUD */}
      <div ref={hudRef} className="absolute bottom-6 right-6 hidden lg:block xl:bottom-10 xl:right-24">
        <svg width="460" height="70" viewBox="0 0 460 70" className="overflow-visible">
          <line x1="12" y1="20" x2="448" y2="20" stroke="#3B6FD0" strokeOpacity=".35" strokeWidth="1" className="draw" style={{ ['--len' as string]: 440 }} />
          <line x1="12" y1="20" x2={12 + (436 / 3) * live} y2="20" stroke="#3B6FD0" strokeWidth="1.6" style={{ transition: 'all 1s cubic-bezier(.65,0,.35,1)' }} />
          {hudNodes.map((n, i) => {
            const x = 12 + (436 / 3) * i;
            const on = i <= live;
            return (
              <g key={n} style={{ transition: 'opacity .6s' }}>
                <rect x={x - 6} y={14} width="12" height="12" transform={`rotate(45 ${x} 20)`} fill={i === live ? '#F8A808' : on ? '#3B6FD0' : '#05143F'} stroke="#3B6FD0" strokeWidth="1" className={i === live ? 'blink' : ''} />
                <text x={x} y="50" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="1.4" fill={on ? '#fff' : 'rgba(255,255,255,.55)'}>{n}</text>
                <text x={x} y="64" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="rgba(255,255,255,.45)">0{i + 1}</text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* readability scrims behind text zones */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5, 20, 63,.78)_0%,rgba(8, 24, 72,.55)_34%,rgba(8, 24, 72,.12)_62%,rgba(8, 24, 72,0)_80%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-950/55 to-transparent" />
    </div>
  );
}

const FLOW_PATHS = [
  'M -20 720 H 420 Q 440 720 440 700 V 640 Q 440 620 460 620 H 980 Q 1000 620 1000 640 V 690 Q 1000 710 1020 710 H 1640',
  'M -20 790 H 300 Q 320 790 320 770 V 760 Q 320 740 340 740 H 1180 Q 1200 740 1200 760 V 800 Q 1200 820 1220 820 H 1640',
  'M 1640 560 H 1240 Q 1220 560 1220 580 V 600 Q 1220 620 1200 620 H 760',
  'M -20 850 H 1640',
];
