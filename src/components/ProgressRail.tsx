import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const PANELS = [
  { id: 'panel-1', label: 'Intro & Services' },
  { id: 'panel-2', label: 'About' },
  { id: 'panel-3', label: 'Markets' },
  { id: 'panel-4', label: 'Request a Quote' },
];

/** 01 / 02 / 03 indicator on the right edge (a position marker, not a navigation menu). */
export default function ProgressRail() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sts = PANELS.map((p, i) => ScrollTrigger.create({ trigger: `#${p.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) }));
    return () => sts.forEach((s) => s.kill());
  }, []);
  return (
    <div className="fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-5 md:flex xl:right-5" aria-label="Homepage progress">
      {PANELS.map((p, i) => (
        <a key={p.id} href={`#${p.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' }); }} aria-label={`${String(i + 1).padStart(2, '0')} ${p.label}`} aria-current={active === i ? 'true' : undefined} className="group flex items-center gap-3">
          <span className={`font-mono text-[11px] tracking-[0.14em] transition-all ${'pointer-events-none text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>{p.label.toUpperCase()}</span>
          <span className={`font-mono text-[12px] transition-colors ${active === i ? 'text-hazard-amber' : 'text-white/60'}`}>0{i + 1}</span>
          <span className={`block w-[2px] rounded-full transition-all duration-500 ${active === i ? 'h-10 bg-hazard-amber' : 'h-4 bg-white/40'}`} />
        </a>
      ))}
    </div>
  );
}
