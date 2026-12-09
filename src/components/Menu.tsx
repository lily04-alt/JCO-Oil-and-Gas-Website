import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { company, features, TO_CONFIRM } from '../data/company';
import { equipmentCategories } from '../data/equipment';
import { useFocusTrap } from '../lib/hooks';
import AmbientField from './stage/AmbientField';
import { Gear } from './Layer';

/** Hamburger menu: genuine other destinations only (never the three homepage panels). */
export default function Menu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  const links = [
    { href: '#/equipment', label: 'Products & Equipment Catalogue', sub: `${equipmentCategories.length} categories` },
    { href: '#/about/track-record', label: 'Project Activity', sub: '2025–2026 records' },
    { href: '#/about/qhse', label: 'QHSE Commitment', sub: 'Quality · Health · Safety · Environment' },
    { href: '#/about/integrity', label: 'Integrity & Governance', sub: 'Anti-bribery · Gifts · Reporting' },
    { href: '#/contact', label: 'Contact Details', sub: 'Lagos office, email, map' },
    ...(features.careers ? [{ href: '#/careers', label: 'Careers', sub: '' }] : []),
  ];
  return (
    <motion.div id="site-menu" ref={ref} role="dialog" aria-modal="true" aria-label="Site menu" className="fixed inset-0 z-[48]"
      initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
      <div className="absolute inset-0 bg-navy-950" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grid-drift ambient absolute -inset-[160px]" style={{ backgroundImage: 'linear-gradient(rgba(59,111,208,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(59,111,208,.12) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
        <AmbientField tone="dark" />
        <svg className="absolute -right-32 -top-20 h-[620px] w-[620px]" viewBox="0 0 200 200"><g className="spin-slow" fill="none" stroke="#3B6FD0" strokeOpacity=".35" strokeWidth=".5"><Gear r={72} teeth={22} /></g></svg>
        <svg className="absolute bottom-[-60px] right-[28%] h-[300px] w-[300px]" viewBox="0 0 200 200"><g className="spin-rev" fill="none" stroke="#F8A808" strokeOpacity=".3" strokeWidth=".7"><Gear r={60} teeth={14} /></g></svg>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
          {['M0 760 H600 Q620 760 620 740 V640 Q620 620 640 620 H1600', 'M0 820 H900 Q920 820 920 800 V780 Q920 760 940 760 H1600'].map((d, i) => (
            <g key={i}><path d={d} stroke="#3B6FD0" strokeOpacity=".3" /><path d={d} stroke={i ? '#F8A808' : '#F86808'} strokeWidth="2" className="flow" style={{ ['--t' as string]: `${7 + i * 3}s` }} /></g>
          ))}
        </svg>
      </div>
      <div className="relative flex h-full flex-col overflow-y-auto pt-24 sm:pt-28">
        <div className="container-x grid flex-1 gap-10 pb-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <nav aria-label="Menu" className="glass-dark rounded-[6px] p-4 sm:p-8">
            <p className="eyebrow mb-4 text-hazard-amber">Explore</p>
            <ul>
              {links.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07 }}>
                  <a href={l.href} onClick={onClose} className="group flex items-center justify-between gap-4 border-b border-white/10 py-4 sm:py-5">
                    <span>
                      <span className="block font-display text-[30px] font-bold uppercase leading-none text-white transition-colors group-hover:text-hazard-amber sm:text-[44px]">{l.label}</span>
                      <span className="mt-1.5 block font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/55">{l.sub}</span>
                    </span>
                    <ArrowUpRight className="h-7 w-7 shrink-0 text-white/50 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-hazard-amber" aria-hidden />
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <aside className="glass-dark self-start rounded-[6px] p-6 text-white/85 sm:p-8">
            <p className="eyebrow mb-4 text-hazard-amber">Contact</p>
            <ul className="space-y-4 text-[15.5px]">
              <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-hazard-amber" aria-hidden /><a href={company.mapUrl} target="_blank" rel="noreferrer" className="hover:text-white">{company.addressOneLine} ↗</a></li>
              <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-hazard-amber" aria-hidden /><span className="flex flex-col"><a href={`mailto:${company.email}`} className="break-all hover:text-white">{company.email}</a><a href={`mailto:${company.salesEmail}`} className="break-all hover:text-white">{company.salesEmail} <span className="text-white/55">(sales)</span></a></span></li>
              <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-hazard-amber" aria-hidden /><span className="flex flex-col">{company.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a>)}</span></li>
            </ul>
            <div className="mt-6 border-t border-white/10 pt-6">
              {company.companyProfilePdf ? (
                <a href={company.companyProfilePdf} download className="btn-ghost-light w-full"><Download className="h-4 w-4" aria-hidden /> Company profile (PDF)</a>
              ) : (
                <p className="flex items-center gap-2 text-[14px] text-white/55"><Download className="h-4 w-4" aria-hidden /> Company profile download {TO_CONFIRM}</p>
              )}
              <p className="mt-3 text-[14px] text-white/55">Social links {TO_CONFIRM}</p>
              <a href="#/credits" onClick={onClose} className="mt-3 inline-block text-[14px] text-white/70 underline-offset-2 hover:underline">Image credits</a>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">{company.rc} · Est. 2019 · Lagos</p>
          </aside>
        </div>
      </div>
    </motion.div>
  );
}
