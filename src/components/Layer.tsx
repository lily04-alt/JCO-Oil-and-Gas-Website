import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useFocusTrap } from '../lib/hooks';
import AmbientField from './stage/AmbientField';

export interface Crumb { label: string; href?: string }

/** Full-screen view layered over the homepage: own scroll, breadcrumbs, Back control, never a plain background. */
export default function Layer({ children, crumbs, backLabel = 'Back to Home', backHref = '#/', onBack, tone = 'light', label, routeKey }: {
  children: ReactNode; crumbs: Crumb[]; backLabel?: string; backHref?: string; onBack?: () => void; tone?: 'light' | 'dark'; label: string; routeKey: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [routeKey]);
  useFocusTrap(ref, true, onBack);
  const dark = tone === 'dark';
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 pt-[68px] sm:pt-20"
    >
      <div className={`absolute inset-0 ${dark ? 'bg-navy-950/92' : 'bg-refinery-noon/[.985]'} backdrop-blur-xl`} />
      <BlueprintBackdrop dark={dark} />
      <div ref={scroller} className="scrollbar-thin relative h-full overflow-y-auto overscroll-contain">
        <div className="container-x pb-24 pt-6 sm:pt-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href={backHref} onClick={(e) => { if (onBack) { e.preventDefault(); onBack(); } }} className={`btn-link ${dark ? '!text-hazard-amber hover:!text-white' : ''}`} data-autofocus>
              <ArrowLeft className="h-4 w-4" aria-hidden /> {backLabel}
            </a>
            <ol className={`flex flex-wrap items-center gap-1 font-mono text-[11.5px] uppercase tracking-[0.1em] ${dark ? 'text-white/60' : 'text-brushed-steel'}`}>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
                  {c.href ? <a className="hover:text-flare-orange" href={c.href}>{c.label}</a> : <span aria-current="page" className={dark ? 'text-white' : 'text-navy'}>{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export function BlueprintBackdrop({ dark = false }: { dark?: boolean }) {
  const line = dark ? 'rgba(59,111,208,.10)' : 'rgba(29,60,138,.07)';
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-drift ambient absolute -inset-[160px]" style={{ backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
      <div className="grid-drift-slow ambient absolute -inset-[160px]" style={{ backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`, backgroundSize: '160px 160px' }} />
      <AmbientField tone={dark ? 'dark' : 'light'} />
      <svg className="absolute -right-24 top-24 h-[420px] w-[420px] opacity-60" viewBox="0 0 200 200">
        <g className="spin-slow" fill="none" stroke={dark ? '#3B6FD0' : '#1D3C8A'} strokeOpacity=".22" strokeWidth=".6"><Gear r={70} teeth={18} /></g>
      </svg>
      <svg className="absolute -left-16 bottom-10 h-[260px] w-[260px] opacity-60" viewBox="0 0 200 200">
        <g className="spin-rev" fill="none" stroke={dark ? '#F8A808' : '#5F6E7D'} strokeOpacity=".22" strokeWidth=".7"><Gear r={60} teeth={12} /></g>
      </svg>
      <svg className="absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1600 160" preserveAspectRatio="none">
        <path d="M0 120 H520 Q540 120 540 100 V70 Q540 50 560 50 H1600" fill="none" stroke={dark ? '#3B6FD0' : '#1D3C8A'} strokeOpacity=".18" />
        <path d="M0 120 H520 Q540 120 540 100 V70 Q540 50 560 50 H1600" fill="none" stroke="#F86808" strokeWidth="2" className="flow" style={{ ['--t' as string]: '9s' }} />
        <path d="M0 120 H520 Q540 120 540 100 V70 Q540 50 560 50 H1600" fill="none" stroke="#F8A808" strokeWidth="1.6" className="flow" style={{ ['--t' as string]: '9s', ['--d' as string]: '-4.5s' }} />
      </svg>
      {/* additional pipe runs with travelling orange/amber pulses (same .flow language as the homepage stage) */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
        {['M1600 210 H1260 Q1240 210 1240 230 V330 Q1240 350 1220 350 H980', 'M0 520 H180 Q200 520 200 500 V420 Q200 400 220 400 H420', 'M760 0 V90 Q760 110 780 110 H1040'].map((d, i) => (
          <g key={i}><path d={d} stroke={dark ? '#3B6FD0' : '#1D3C8A'} strokeOpacity=".14" /><path d={d} stroke={i === 1 ? '#F8A808' : '#F86808'} strokeWidth="1.8" className="flow" style={{ ['--t' as string]: `${10 + i * 2}s`, ['--d' as string]: `${-i * 3}s` }} /></g>
        ))}
      </svg>
    </div>
  );
}

export function Gear({ r, teeth }: { r: number; teeth: number }) {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r : r + 10;
    const a2 = a + Math.PI / (teeth * 2);
    pts.push(`${100 + Math.cos(a) * rr},${100 + Math.sin(a) * rr}`, `${100 + Math.cos(a2) * rr},${100 + Math.sin(a2) * rr}`);
  }
  return (
    <>
      <polygon points={pts.join(' ')} />
      <circle cx="100" cy="100" r={r * 0.55} />
      <circle cx="100" cy="100" r={r * 0.18} />
    </>
  );
}

export function SectionTitle({ eyebrow, title, dark }: { eyebrow: string; title: string; dark?: boolean }) {
  return (
    <div className="mb-6">
      <p className={`eyebrow mb-2 ${dark ? 'text-hazard-amber' : 'text-steel-blue'}`}>{eyebrow}</p>
      <h2 className={`font-display text-[28px] font-bold uppercase leading-none sm:text-[34px] ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
    </div>
  );
}

export function ChevronList({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className={`flex gap-3 text-[16px] leading-snug ${dark ? 'text-white/85' : 'text-navy/85'}`}>
          <span className="mt-[7px] h-2 w-2 shrink-0 rotate-45 bg-hazard-amber" aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}
