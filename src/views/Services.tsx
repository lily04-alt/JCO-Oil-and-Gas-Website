import { ArrowRight, Cog, HardHat, Package, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { services, serviceById, type ServiceId } from '../data/services';
import { getEquipment } from '../data/equipment';
import { mandates, mandatesDisclosure } from '../data/mandates';
import { Img } from '../components/Img';
import Layer, { BlueprintBackdrop, ChevronList, SectionTitle } from '../components/Layer';
import EquipmentCard from '../components/EquipmentCard';
import { useFocusTrap } from '../lib/hooks';
import { pillars, sourcing } from '../data/sourcing';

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
          <PillarsStrip />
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
          <SourcingGallery />
        </div>
      </motion.div>
    </motion.div>
  );
}

const pillarIcons = { procurement: Package, engineering: Cog, construction: HardHat } as const;
const pillarAnim = { procurement: 'pillar-bob', engineering: 'pillar-spin', construction: 'pillar-nod' } as const;

/** Procurement • Engineering • Construction, in the style of the JCO letterhead bar; each pillar links to its services. */
function PillarsStrip() {
  return (
    <nav aria-label="Our three pillars" className="mb-8">
      <ul className="flex flex-col items-stretch gap-1 rounded-[22px] bg-navy-950 p-1.5 shadow-panel sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
        {pillars.map((p, i) => {
          const Icon = pillarIcons[p.id];
          return (
            <li key={p.id} className="flex flex-1 items-center sm:justify-center">
              {i > 0 && <span aria-hidden className="mx-3 hidden h-2.5 w-2.5 shrink-0 rounded-full bg-flare-orange sm:block" />}
              <a href={p.href} className="group flex w-full items-center justify-center gap-2.5 rounded-full px-4 py-2.5 font-display text-[15px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 sm:text-[17px]">
                <Icon aria-hidden className={`h-5 w-5 text-hazard-amber ambient ${pillarAnim[p.id]}`} />
                {p.label}
                <ArrowRight aria-hidden className="h-4 w-4 -translate-x-1 text-flare-orange opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** "Equipment we source": photo cards; hover/focus reveals the typical use (always visible on small screens). */
function SourcingGallery() {
  return (
    <section aria-labelledby="sourcing-title" className="mt-14">
      <p className="eyebrow mb-3 text-steel-blue">Procurement · {sourcing.length} product families</p>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h3 id="sourcing-title" className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold uppercase leading-tight text-navy">Equipment we source</h3>
        <a href="#/equipment" className="btn-link">Full equipment catalogue <ArrowRight className="h-4 w-4" aria-hidden /></a>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {sourcing.map((it, i) => (
          <motion.li key={it.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 4) * 0.05, duration: 0.45 }}
            tabIndex={0} aria-label={`${it.title}. Typical use: ${it.typicalUse}`}
            className="group relative overflow-hidden rounded-[4px] bg-navy-950 shadow-[0_1px_0_rgba(8,24,72,.05)] outline-none focus-visible:ring-2 focus-visible:ring-flare-orange">
            <Img src={it.image} alt={it.imageAlt} className="aspect-[4/3]" sizes="(min-width:1024px) 270px, 50vw" imgClassName="transition-transform duration-700 group-hover:scale-105 group-focus:scale-105" />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent sm:block" />
            <div className="relative p-3 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-4">
              <h4 className="font-display text-[15px] font-bold uppercase leading-tight text-white sm:text-[17px]">{it.title}</h4>
              <p className="mt-1.5 text-[12.5px] leading-snug text-white/85 sm:max-h-0 sm:overflow-hidden sm:opacity-0 sm:transition-all sm:duration-500 sm:group-hover:max-h-32 sm:group-hover:opacity-100 sm:group-focus:max-h-32 sm:group-focus:opacity-100 sm:text-[13.5px]">
                <span className="font-semibold text-hazard-amber">Typical use: </span>{it.typicalUse}
              </p>
            </div>
          </motion.li>
        ))}
        <li className="flex">
          <a href="#/contact" className="group flex w-full flex-col justify-between gap-4 rounded-[4px] border border-dashed border-steel-blue/40 bg-white/70 p-4 backdrop-blur transition-colors hover:border-flare-orange hover:bg-white sm:p-5">
            <span className="font-display text-[15px] font-bold uppercase leading-tight text-navy sm:text-[17px]">Need something not listed?</span>
            <span className="text-[13.5px] leading-snug text-navy/75">Send us the specification, part number or datasheet and we will source it.</span>
            <span className="btn-link !text-[13px]">Contact us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </a>
        </li>
      </ul>
      <p className="mt-4 text-caption text-brushed-steel">Representative photographs; see Image credits. Typical uses are general industry examples.</p>
    </section>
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
