import { ArrowRight, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { services, serviceById, type ServiceId } from '../data/services';
import { getEquipment } from '../data/equipment';
import { mandates, mandatesDisclosure } from '../data/mandates';
import { Img } from '../components/Img';
import Layer, { BlueprintBackdrop, ChevronList, SectionTitle } from '../components/Layer';
import EquipmentCard from '../components/EquipmentCard';
import { useFocusTrap } from '../lib/hooks';

/** Our Services: an in-place slide-over above the stage, showing services only. */
export function ServicesPanel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  return (
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="services-title" className="fixed inset-0 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <button aria-label="Close services" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-navy-950/55 backdrop-blur-[2px]" />
      <motion.div
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 w-full max-w-[1180px] overflow-hidden bg-refinery-noon shadow-2xl"
      >
        <BlueprintBackdrop />
        <div className="scrollbar-thin relative h-full overflow-y-auto px-4 pb-16 pt-24 sm:px-10 sm:pt-28">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow mb-3 text-steel-blue">Our Services · Six divisions</p>
              <h2 id="services-title" className="font-display text-section font-bold uppercase text-navy">What JCO delivers</h2>
            </div>
            <button onClick={onClose} data-autofocus className="btn-ghost-dark shrink-0 !px-3.5" aria-label="Close services and return to home">
              <X className="h-5 w-5" aria-hidden /><span className="hidden sm:inline">Close</span>
            </button>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((s, i) => (
              <motion.li key={s.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.5 }}
                className="group flex flex-col overflow-hidden rounded-[4px] border border-cloud-steel bg-white shadow-[0_1px_0_rgba(8,24,72,.05)] transition-shadow hover:shadow-panel">
                <div className="relative">
                  <Img src={s.image} alt={s.imageAlt} className="aspect-[16/10]" sizes="(min-width:1280px) 360px, (min-width:640px) 50vw, 100vw" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 font-display text-[44px] font-bold leading-none text-white [text-shadow:0_2px_16px_rgba(0,0,0,.5)]">{s.no}</span>
                  <span className="tag absolute bottom-3 left-3 border-hazard-amber/60 bg-navy-950/80 text-hazard-amber backdrop-blur">{s.cue}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-card-title font-bold uppercase text-navy">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-navy/80">{s.short}</p>
                  <a href={`#/services/${s.id}`} className="btn-primary mt-5 self-start !py-3">
                    Explore<span className="sr-only"> {s.title}</span> <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ServiceDetail({ id }: { id: string }) {
  const s = serviceById[id as ServiceId];
  if (!s) return <NotFound />;
  const eq = getEquipment(s.equipment);
  const related = mandates.filter((m) => m.service === s.id);
  const idx = services.findIndex((x) => x.id === s.id);
  const next = services[(idx + 1) % services.length];
  return (
    <Layer label={s.title} routeKey={id} backLabel="Back to Services" backHref="#/services" crumbs={[{ label: 'Home', href: '#/' }, { label: 'Services', href: '#/services' }, { label: s.title }]}>
      <header className="relative overflow-hidden rounded-[4px] bg-navy-950 shadow-panel">
        <Img src={s.image} alt={s.imageAlt} eager className="absolute inset-0" sizes="100vw" imgClassName="kenburns ambient" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/10" />
        <div className="relative max-w-[760px] p-6 sm:p-12 lg:py-16">
          <p className="eyebrow text-hazard-amber">Service {s.no} / 06 · {s.cue}</p>
          <h1 className="mt-3 font-display text-section font-bold uppercase text-white">{s.title}</h1>
          <p className="mt-4 text-body text-white/85">{s.overview}</p>
          <p className="mt-5 inline-flex rounded-[3px] border border-white/20 bg-white/10 px-3 py-2 text-caption text-white/90"><span className="mr-2 font-semibold text-hazard-amber">Problem solved:</span>{s.problem}</p>
        </div>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8"><SectionTitle eyebrow="Scope of work" title="What we cover" /><ChevronList items={s.scope} /></section>
        <section className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8"><SectionTitle eyebrow="Typical activities" title="How it shows up on site" /><ChevronList items={s.activities} /></section>
      </div>

      <section className="mt-12">
        <SectionTitle eyebrow={`Equipment & materials · ${eq.length} items`} title="Equipment and materials used" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {eq.map((e) => <li key={e.id}><EquipmentCard e={e} /></li>)}
        </ul>
      </section>

      <section className="mt-12 rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8">
        <SectionTitle eyebrow="Related project activity" title={`${related.length} recorded activities`} />
        <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
          {related.map((m) => (
            <li key={m.id} className="flex items-baseline gap-3 border-b border-cloud-steel pb-3 text-[15.5px] text-navy/85">
              <span className="font-mono text-[12px] text-steel-blue">{m.year}</span>{m.title}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-caption text-brushed-steel">{mandatesDisclosure}</p>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <a href="#/services" className="btn-ghost-dark">← Back to Services</a>
        <a href={`#/services/${next.id}`} className="btn-link">Next: {next.title} <ArrowRight className="h-4 w-4" aria-hidden /></a>
      </div>
    </Layer>
  );
}

export function NotFound() {
  return (
    <Layer label="Not found" routeKey="nf" crumbs={[{ label: 'Home', href: '#/' }, { label: 'Not found' }]}>
      <h1 className="font-display text-section font-bold uppercase">Page not found</h1>
    </Layer>
  );
}
