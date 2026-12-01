import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { go } from '../lib/router';
import { useMediaQuery, useReducedMotion } from '../lib/hooks';
import Logo from './Logo';

/** The ONLY "Request a Quote" control on the site (brief §4B). Guarded by scripts/check-quote.ts. */
function QuoteButton() {
  const ref = useRef<HTMLAnchorElement>(null);
  const fine = useMediaQuery('(pointer: fine)');
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [fine, reduced]);
  return (
    <a
      ref={ref}
      href="#/quote"
      data-quote-cta
      className="quote-pulse group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-[3px] bg-flare-orange-dark px-3 py-2.5 font-sans text-[12px] font-bold min-[400px]:px-3.5 min-[400px]:text-[13px] uppercase tracking-[0.08em] text-white sm:px-5 sm:py-3 sm:text-button"
    >
      <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">Request a Quote</span>
      <ArrowUpRight className="relative hidden h-4 w-4 min-[400px]:block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

export default function Header({ onMenu, menuOpen, solid }: { onMenu: () => void; menuOpen: boolean; solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const glass = scrolled || solid;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${glass ? 'border-b border-white/10 bg-navy-950/70 backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="container-x flex h-[68px] items-center justify-between gap-3 sm:h-20">
        <a href="#/" onClick={(e) => { e.preventDefault(); go('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="shrink-0">
          <Logo />
          <span className="sr-only">, home</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-3">
          <QuoteButton />
          <button
            type="button"
            onClick={onMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="group relative flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:border-white hover:bg-white/20 sm:h-12 sm:w-12"
          >
            <span className="sr-only">Menu</span>
            <span className={`absolute h-[2px] w-5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45' : '-translate-y-[6px]'}`} />
            <span className={`absolute h-[2px] w-5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute h-[2px] bg-current transition-all duration-300 ${menuOpen ? 'w-5 -rotate-45' : 'w-3.5 translate-x-[3px] translate-y-[6px]'}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
