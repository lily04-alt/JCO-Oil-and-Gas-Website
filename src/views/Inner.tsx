import { useMemo, useState } from 'react';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Scale, Search, ShieldCheck, FileText, Users, Leaf, HardHat } from 'lucide-react';
import { aboutViews, giftsTest, integrityPoints, integrityView, processSteps } from '../data/about';
import { marketById, markets } from '../data/markets';
import { serviceById, services, type ServiceId } from '../data/services';
import { mandates, mandateStats, mandatesDisclosure } from '../data/mandates';
import { equipment, equipmentCategories } from '../data/equipment';
import { company, TO_CONFIRM } from '../data/company';
import credits from '../data/image-credits.json';
import Layer, { ChevronList, SectionTitle } from '../components/Layer';
import EquipmentCard from '../components/EquipmentCard';
import { Img } from '../components/Img';
import { NotFound } from './Services';

/* ---------------- About ---------------- */
export function AboutView({ view }: { view: string }) {
  const tabs = [...aboutViews, integrityView];
  const v = tabs.find((x) => x.id === view) ?? tabs[0];
  return (
    <Layer label={v.title} routeKey={v.id} crumbs={[{ label: 'Home', href: '#/' }, { label: 'About JCO' }, { label: v.title }]}>
      <header className="max-w-[860px]">
        <p className="eyebrow text-steel-blue">{v.kicker}</p>
        <h1 className="mt-3 font-display text-section font-bold uppercase text-navy">{v.title}</h1>
      </header>
      <div role="tablist" aria-label="About sections" className="mt-7 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <a key={t.id} role="tab" aria-selected={t.id === v.id} href={`#/about/${t.id}`}
            className={`whitespace-nowrap rounded-[3px] border px-4 py-2.5 text-[14px] font-semibold uppercase tracking-[0.06em] transition ${t.id === v.id ? 'border-navy bg-navy text-white' : 'border-cloud-steel bg-white text-navy hover:border-navy'}`}>{t.title}</a>
        ))}
      </div>
      <div className="mt-10">
        {v.id === 'who-we-are' && <WhoWeAre />}
        {v.id === 'how-we-work' && <HowWeWork />}
        {v.id === 'track-record' && <TrackRecord />}
        {v.id === 'qhse' && <Qhse />}
        {v.id === 'integrity' && <Integrity />}
      </div>
    </Layer>
  );
}

function WhoWeAre() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-9">
        <p className="font-display text-support font-semibold uppercase text-steel-blue">{company.tagline}</p>
        <p className="mt-5 text-body text-navy/85">{company.positioning}</p>
        <p className="mt-4 text-body text-navy/85">We work where industrial operators, engineering contractors and facility owners need dependable access to specialised equipment, technical materials, maintenance services and project execution support, from a base in Lagos serving operations across Nigeria.</p>
        <h2 className="mt-8 font-display text-[24px] font-bold uppercase text-navy">Six service divisions</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.id}><a href={`#/services/${s.id}`} className="group flex items-center justify-between gap-3 rounded-[3px] border border-cloud-steel px-4 py-3 text-[15px] font-medium text-navy transition hover:border-flare-orange">
              <span><span className="mr-2 font-mono text-[12px] text-steel-blue">{s.no}</span>{s.title}</span><ArrowRight className="h-4 w-4 shrink-0 text-flare-orange transition-transform group-hover:translate-x-1" aria-hidden />
            </a></li>
          ))}
        </ul>
      </div>
      <aside className="space-y-4">
        <dl className="overflow-hidden rounded-[4px] border border-cloud-steel bg-navy text-white">
          {[
            ['Legal name', company.name],
            ['Company type', company.type],
            ['Registration', `CAC ${company.rc}`],
            ['Incorporated', company.incorporated],
            ['Head office', company.addressOneLine],
            [company.md.title, company.md.name],
            ['Email', `${company.email} · ${company.salesEmail} (sales)`],
            ['Phone / WhatsApp', company.phone],
          ].map(([k, val]) => (
            <div key={k} className="border-b border-white/10 px-5 py-3.5 last:border-0">
              <dt className="eyebrow text-hazard-amber">{k}</dt>
              <dd className={`mt-1 text-[15px] ${val === TO_CONFIRM ? 'text-white/60' : ''}`}>{val}</dd>
            </div>
          ))}
        </dl>
        <Img src="images/about/fabrication.webp" alt="Representative image: large steel fabrication hall" className="aspect-[16/10] rounded-[4px]" />
        <p className="text-caption text-brushed-steel">Images marked “Representative image” are illustrative and are not JCO facilities or client sites.</p>
      </aside>
    </div>
  );
}

function HowWeWork() {
  return (
    <div>
      <ol className="relative grid gap-4 md:grid-cols-4">
        <div aria-hidden className="absolute left-0 right-0 top-[26px] hidden h-px bg-gradient-to-r from-blueprint-cyan/0 via-blueprint-cyan to-blueprint-cyan/0 md:block" />
        {processSteps.map((p, i) => (
          <li key={p.code} className="relative rounded-[4px] border border-cloud-steel bg-white p-6">
            <span className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[3px] bg-navy font-display text-[24px] font-bold text-hazard-amber">0{i + 1}</span>
            <p className="eyebrow mt-5 text-blueprint-cyan">{p.code}</p>
            <h3 className="mt-1 font-display text-[24px] font-bold uppercase leading-tight text-navy">{p.title}</h3>
            <p className="mt-2 text-[15.5px] leading-relaxed text-navy/80">{p.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8">
          <SectionTitle eyebrow="What to send us" title="A complete enquiry" />
          <ChevronList items={['Item description, part numbers and specifications', 'Quantities and units of measure', 'Required standards and certification (e.g. ATEX, API)', 'Required delivery date and delivery location', 'RFQ, MTO, datasheets or drawings where available']} />
        </section>
        <section className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8">
          <SectionTitle eyebrow="Our commitment" title="Clear, honest quotations" />
          <ChevronList items={['We quote and source against your specification; we do not claim items are in stock unless confirmed', 'Lead times and alternatives are stated up front', 'One point of contact from enquiry to delivery or close-out']} />
          <p className="mt-6 text-caption text-brushed-steel">Ready to send a requirement? Use <strong className="text-navy">Request a Quote</strong> in the header.</p>
        </section>
      </div>
    </div>
  );
}

function TrackRecord() {
  const stats = mandateStats();
  const [year, setYear] = useState<'all' | 2025 | 2026>('all');
  const [svc, setSvc] = useState<'all' | ServiceId>('all');
  const list = mandates.filter((m) => (year === 'all' || m.year === year) && (svc === 'all' || m.service === svc));
  return (
    <div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[[String(stats.total), 'Recorded activities'], [String(stats.byYear[2026]), 'Activities in 2026'], [String(stats.byYear[2025]), 'Activities in 2025'], [String(stats.equipmentLines), 'Equipment lines involved']].map(([n, l]) => (
          <div key={l} className="rounded-[4px] border border-cloud-steel bg-white p-5">
            <dd className="font-display text-[44px] font-bold leading-none text-navy">{n}</dd>
            <dt className="eyebrow mt-2 text-brushed-steel">{l}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-caption text-brushed-steel">Figures are computed directly from the activity list below.</p>
      <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter activities">
        <span className="eyebrow mr-2 text-steel-blue">Year</span>
        {(['all', 2026, 2025] as const).map((y) => (
          <button key={y} onClick={() => setYear(y)} aria-pressed={year === y} className={`rounded-[3px] border px-3 py-2 text-[13px] font-semibold uppercase ${year === y ? 'border-navy bg-navy text-white' : 'border-cloud-steel bg-white text-navy hover:border-navy'}`}>{y === 'all' ? 'All' : y}</button>
        ))}
        <label className="ml-0 flex items-center gap-2 sm:ml-4">
          <span className="eyebrow text-steel-blue">Division</span>
          <select value={svc} onChange={(e) => setSvc(e.target.value as ServiceId | 'all')} className="rounded-[3px] border border-cloud-steel bg-white px-3 py-2 text-[14px] text-navy">
            <option value="all">All divisions</option>
            {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          </select>
        </label>
      </div>
      <ul className="mt-5 divide-y divide-cloud-steel overflow-hidden rounded-[4px] border border-cloud-steel bg-white" aria-live="polite">
        {list.map((m) => (
          <li key={m.id} className="grid gap-1 px-5 py-4 sm:grid-cols-[70px_1fr_auto] sm:items-center sm:gap-4">
            <span className="font-mono text-[13px] text-steel-blue">{m.year}</span>
            <span className="text-[16px] text-navy">{m.title}</span>
            <a href={`#/services/${m.service}`} className="text-[13px] font-semibold uppercase tracking-[0.05em] text-brushed-steel hover:text-flare-orange">{serviceById[m.service].title}</a>
          </li>
        ))}
        {!list.length && <li className="px-5 py-6 text-brushed-steel">No activities match these filters.</li>}
      </ul>
      <p className="mt-4 rounded-[3px] border border-hazard-amber/50 bg-hazard-amber/10 px-4 py-3 text-caption text-navy">{mandatesDisclosure}</p>
    </div>
  );
}

function Qhse() {
  const items = [
    { icon: ShieldCheck, t: 'Quality', d: 'Supply against stated specifications and standards, with documentation provided as specified in each order.' },
    { icon: HardHat, t: 'Health & Safety', d: 'Work planned with permits, appropriate PPE, gas testing and ventilation for confined-space and hot-work activities.' },
    { icon: Leaf, t: 'Environment', d: 'Responsible handling of waste, sludge, abrasives and chemicals during cleaning, blasting and remediation work.' },
    { icon: Users, t: 'People', d: 'Competent Nigerian personnel, briefed and supervised for each scope.' },
  ];
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: I, t, d }) => (
          <li key={t} className="rounded-[4px] border border-cloud-steel bg-white p-6">
            <I className="h-8 w-8 text-flare-orange" aria-hidden />
            <h3 className="mt-4 font-display text-[24px] font-bold uppercase text-navy">{t}</h3>
            <p className="mt-2 text-[15.5px] leading-relaxed text-navy/80">{d}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-start gap-3 rounded-[4px] border border-cloud-steel bg-white p-5">
        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-steel-blue" aria-hidden />
        <p className="text-[15px] text-navy/85">Formal QHSE policy, certifications and registrations (e.g. NUPRC / NCDMB, ISO) <strong>{TO_CONFIRM}</strong>. Certifications appear here only once documents are supplied.</p>
      </div>
      <a href="#/about/integrity" className="group mt-4 flex items-center justify-between gap-4 rounded-[4px] border border-cloud-steel bg-white p-5 transition hover:border-flare-orange">
        <span className="flex items-start gap-3"><Scale className="mt-0.5 h-5 w-5 shrink-0 text-flare-orange" aria-hidden /><span className="text-[15px] text-navy/85"><strong className="text-navy">Integrity &amp; Governance:</strong> our anti-bribery, gifts and political-neutrality commitments.</span></span>
        <ArrowRight className="h-4 w-4 shrink-0 text-flare-orange transition-transform group-hover:translate-x-1" aria-hidden />
      </a>
    </div>
  );
}

function Integrity() {
  const policyMail = `mailto:${company.email}?subject=${encodeURIComponent('Request: JCO Anti-Bribery and Corruption Policy')}&body=${encodeURIComponent('Hello JCO,\n\nPlease send me a copy of your Anti-Bribery and Corruption Policy.\n\nName:\nCompany:\n')}`;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
      <div>
        <p className="max-w-[760px] text-body text-navy/85">JCO Oil and Gas Services Limited holds a strict zero-tolerance position on bribery, corruption and fraud. These are the public commitments from our Anti-Bribery, Corruption and Fraud policy, which applies to our employees and shareholders, and to the consultants, suppliers, contractors and agencies we work with.</p>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2">
          {integrityPoints.map((p, i) => (
            <li key={p.id} className={`rounded-[4px] border border-cloud-steel bg-white p-6 ${i === 0 ? 'sm:col-span-2 border-l-4 border-l-flare-orange' : ''}`}>
              <span className="font-mono text-[12px] text-steel-blue">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-display text-[22px] font-bold uppercase leading-tight text-navy">{p.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-navy/80">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-[4px] bg-navy-950 p-6 text-white shadow-panel">
          <p className="eyebrow text-hazard-amber">The gifts test</p>
          <p className="mt-3 text-[15px] text-white/85">Before any gift or hospitality is offered or accepted, ask:</p>
          <ol className="mt-4 space-y-3">
            {giftsTest.map((q, i) => (
              <li key={q} className="flex gap-3 text-[15px] text-white/90"><span className="font-mono text-hazard-amber">{i + 1}</span>{q}</li>
            ))}
          </ol>
          <p className="mt-5 border-t border-white/15 pt-4 text-[14.5px] text-white/85">If the answer to any question is <strong className="text-hazard-amber">yes</strong>, it must not be offered or accepted.</p>
        </div>
        <div className="rounded-[4px] border border-cloud-steel bg-white p-6">
          <FileText className="h-6 w-6 text-flare-orange" aria-hidden />
          <h3 className="mt-3 font-display text-[20px] font-bold uppercase text-navy">Request our policy</h3>
          <p className="mt-2 text-[15px] text-navy/80">Clients and suppliers can ask for the full policy, or raise a concern in confidence, by email.</p>
          <a href={policyMail} className="btn-primary mt-4 !py-3"><Mail className="h-4 w-4" aria-hidden /> Request our policy</a>
          <p className="mt-3 break-all text-caption text-brushed-steel">{company.email}</p>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Markets ---------------- */
export function MarketDetail({ id }: { id: string }) {
  const m = marketById[id];
  if (!m) return <NotFound />;
  const i = markets.indexOf(m);
  const next = markets[(i + 1) % markets.length];
  return (
    <Layer label={m.title} routeKey={id} crumbs={[{ label: 'Home', href: '#/' }, { label: 'Target markets', href: '#/' }, { label: m.title }]}>
      <header className="relative overflow-hidden rounded-[4px] bg-navy-950 shadow-panel">
        <Img src={m.image} alt={m.imageAlt} eager className="absolute inset-0" sizes="100vw" imgClassName="kenburns ambient" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/10" />
        <div className="relative max-w-[780px] p-6 sm:p-12 lg:py-16">
          <p className="eyebrow text-hazard-amber">Market {m.no} / 05</p>
          <h1 className="mt-3 font-display text-section font-bold uppercase text-white">{m.title}</h1>
          <p className="mt-4 text-body text-white/85">{m.line}</p>
        </div>
      </header>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <section className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8"><SectionTitle eyebrow="Who we serve" title="Segments" /><ChevronList items={m.segments} /></section>
        <section className="rounded-[4px] border border-cloud-steel bg-white p-6 sm:p-8 lg:col-span-2"><SectionTitle eyebrow="Typical needs" title="What this industry asks for" /><ChevronList items={m.needs} /></section>
      </div>
      <section className="mt-10">
        <SectionTitle eyebrow="How JCO applies" title="Relevant services" />
        <ul className="grid gap-4 md:grid-cols-3">
          {m.howWeHelp.map((h) => {
            const s = serviceById[h.service];
            return (
              <li key={h.service} className="group flex flex-col overflow-hidden rounded-[4px] border border-cloud-steel bg-white">
                <Img src={s.image} alt={s.imageAlt} className="aspect-[16/9]" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[12px] text-steel-blue">{s.no}</p>
                  <h3 className="font-display text-[22px] font-bold uppercase text-navy">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[15.5px] text-navy/80">{h.text}</p>
                  <a href={`#/services/${s.id}`} className="btn-link mt-4">View service <ArrowRight className="h-4 w-4" aria-hidden /></a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="mt-10 rounded-[4px] border border-cloud-steel bg-navy p-6 text-white sm:p-8">
        <p className="eyebrow text-hazard-amber">Typical buyers</p>
        <ul className="mt-3 flex flex-wrap gap-2">{m.buyers.map((b) => <li key={b} className="tag border-white/25 text-white">{b}</li>)}</ul>
        {m.id !== 'oil-gas-operators' && <p className="mt-4 text-caption text-white/70">An adjacent market for JCO’s capabilities. No established customer relationships are implied.</p>}
      </section>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <a href="#/" className="btn-ghost-dark">← Back to Home</a>
        <a href={`#/markets/${next.id}`} className="btn-link">Next market: {next.title} <ArrowRight className="h-4 w-4" aria-hidden /></a>
      </div>
    </Layer>
  );
}

/* ---------------- Equipment catalogue ---------------- */
export function EquipmentCatalogue({ category }: { category?: string }) {
  const [cat, setCat] = useState(category || 'all');
  const [q, setQ] = useState('');
  const list = useMemo(() => equipment.filter((e) => (cat === 'all' || e.category === cat) && (!q || `${e.name} ${e.description} ${e.application}`.toLowerCase().includes(q.toLowerCase()))), [cat, q]);
  return (
    <Layer label="Products and equipment catalogue" routeKey="equipment" crumbs={[{ label: 'Home', href: '#/' }, { label: 'Products & Equipment' }]}>
      <header className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-[820px]">
          <p className="eyebrow text-steel-blue">Products &amp; industrial supplies · {equipment.length} catalogue lines</p>
          <h1 className="mt-3 font-display text-section font-bold uppercase text-navy">Equipment we can quote and source</h1>
          <p className="mt-4 text-body text-navy/80">Equipment categories JCO sources against your requirement and specification. Listing an item does not mean it is held in stock or available for immediate delivery.</p>
        </div>
        <label className="relative block w-full lg:w-[320px]">
          <span className="sr-only">Search equipment</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brushed-steel" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search valves, pumps, hoses…" className="w-full rounded-[3px] border border-cloud-steel bg-white py-3 pl-10 pr-3 text-[15px] text-navy placeholder:text-brushed-steel" />
        </label>
      </header>
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter by category">
        <button onClick={() => setCat('all')} aria-pressed={cat === 'all'} className={`whitespace-nowrap rounded-[3px] border px-3.5 py-2 text-[13px] font-semibold uppercase ${cat === 'all' ? 'border-navy bg-navy text-white' : 'border-cloud-steel bg-white text-navy'}`}>All</button>
        {equipmentCategories.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} aria-pressed={cat === c.id} className={`whitespace-nowrap rounded-[3px] border px-3.5 py-2 text-[13px] font-semibold uppercase ${cat === c.id ? 'border-navy bg-navy text-white' : 'border-cloud-steel bg-white text-navy hover:border-navy'}`}>{c.code} · {c.name}</button>
        ))}
      </div>
      {cat !== 'all' && <p className="mt-3 text-[15px] text-navy/75">{equipmentCategories.find((c) => c.id === cat)?.blurb}</p>}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-live="polite">
        {list.map((e) => <li key={e.id}><EquipmentCard e={e} /></li>)}
      </ul>
      {!list.length && <p className="mt-8 text-brushed-steel">No catalogue lines match your search. JCO also sources project-specific items on request.</p>}
      <p className="mt-10 text-caption text-brushed-steel">To enquire about any item, use <strong className="text-navy">Request a Quote</strong> in the header. Photos are representative of each equipment type.</p>
    </Layer>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  return (
    <Layer label="Contact" routeKey="contact" crumbs={[{ label: 'Home', href: '#/' }, { label: 'Contact' }]}>
      <h1 className="font-display text-section font-bold uppercase text-navy">Contact JCO</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <a href={company.mapUrl} target="_blank" rel="noreferrer" className="rounded-[4px] border border-cloud-steel bg-white p-6 transition hover:border-flare-orange">
          <MapPin className="h-7 w-7 text-flare-orange" aria-hidden /><p className="eyebrow mt-4 text-steel-blue">Office</p>
          <p className="mt-2 text-[17px] text-navy">{company.address[0]}<br />{company.address[1]}</p><p className="btn-link mt-3">Open map ↗</p>
        </a>
        <div className="rounded-[4px] border border-cloud-steel bg-white p-6 transition hover:border-flare-orange">
          <Mail className="h-7 w-7 text-flare-orange" aria-hidden /><p className="eyebrow mt-4 text-steel-blue">Email</p>
          <p className="mt-2 break-all text-[17px] text-navy"><a className="underline-offset-2 hover:underline" href={`mailto:${company.email}`}>{company.email}</a></p>
          <p className="mt-1 break-all text-[15px] text-navy/80"><a className="underline-offset-2 hover:underline" href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a> <span className="text-brushed-steel">(sales &amp; quotes)</span></p>
        </div>
        <div className="rounded-[4px] border border-cloud-steel bg-white p-6 transition hover:border-flare-orange">
          <Phone className="h-7 w-7 text-flare-orange" aria-hidden /><p className="eyebrow mt-4 text-steel-blue">Phone / WhatsApp</p>
          {company.phones.map((p) => <p key={p.tel} className="mt-2 text-[17px] text-navy"><a className="underline-offset-2 hover:underline" href={`tel:${p.tel}`}>{p.display}</a></p>)}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn border-2 border-flare-orange bg-navy-950 text-white hover:bg-flare-orange">
          <MessageCircle className="h-5 w-5 text-hazard-amber" aria-hidden /> Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span className="text-caption text-brushed-steel">Opens WhatsApp with a short enquiry message to {company.phones[1].display}.</span>
      </div>
      <p className="mt-6 text-caption text-brushed-steel">{company.name} · CAC {company.rc} · Incorporated {company.incorporated} · {company.md.title}: {company.md.name}</p>
    </Layer>
  );
}

/* ---------------- Credits ---------------- */
export function Credits() {
  const rows = Object.entries(credits as Record<string, { source: string; license: string; credit: string; title?: string }>);
  return (
    <Layer label="Image credits" routeKey="credits" crumbs={[{ label: 'Home', href: '#/' }, { label: 'Image credits' }]}>
      <h1 className="font-display text-section font-bold uppercase text-navy">Image credits</h1>
      <p className="mt-3 max-w-[780px] text-body text-navy/80">All photographs are representative images sourced from Wikimedia Commons, Pexels and Unsplash under the licences shown. They are not JCO assets, client facilities, or JCO employees or representatives. Images may be cropped, colour-graded or have unrelated logos obscured.</p>
      <ul className="mt-8 divide-y divide-cloud-steel overflow-hidden rounded-[4px] border border-cloud-steel bg-white">
        {rows.map(([path, c]) => (
          <li key={path} className="grid gap-1 px-5 py-3 text-[14px] md:grid-cols-[260px_1fr_160px] md:gap-4">
            <span className="font-mono text-[12px] text-steel-blue">{path.replace('images/', '').replace(/(-1280)?\.webp$/, '')}</span>
            <a href={c.source} target="_blank" rel="noreferrer" className="text-navy underline-offset-2 hover:underline">{c.title || 'Source'} by {c.credit}</a>
            <span className="text-brushed-steel">{c.license}</span>
          </li>
        ))}
      </ul>
    </Layer>
  );
}
