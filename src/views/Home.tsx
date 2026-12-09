import { lazy, Suspense, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Layers, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { company } from '../data/company';
import { aboutTiles, aboutViews } from '../data/about';
import { markets } from '../data/markets';
import { Img } from '../components/Img';
import { useReducedMotion } from '../lib/hooks';

gsap.registerPlugin(ScrollTrigger);
const QuoteForm = lazy(() => import('./Quote').then((m) => ({ default: m.QuoteForm })));

const HEADLINE = 'Connecting Industrial Requirements with Equipment, Technical Supplies and Project Support.';

export default function Home() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo('[data-eyebrow]', { y: 10 }, { y: 0, duration: 0.6, ease: 'power3.out' })
        .fromTo('.mask > span', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.045 }, '-=0.2')
        .fromTo('[data-support]', { y: 14 }, { y: 0, duration: 0.7, ease: 'power3.out' }, 0.1)
        .fromTo('[data-hero-cta] > *', { y: 10 }, { y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }, '-=0.4');
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
        gsap.fromTo(el.children, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 82%' } });
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div id="home" ref={root} className="relative z-10">
      {/* PANEL 1 · Introduction & Our Services */}
      <section id="panel-1" aria-labelledby="hero-title" className="relative flex min-h-[100svh] snap-start items-center pb-24 pt-24 sm:pt-28">
        <div className="container-x">
          <div className="max-w-[1080px]">
            <p data-eyebrow className="eyebrow mb-5 flex items-center gap-3 text-hazard-amber sm:mb-7">
              <span className="h-px w-10 bg-hazard-amber" aria-hidden />
              Lagos, Nigeria · Industrial Services &amp; Procurement
            </p>
            <h1 id="hero-title" className="font-display text-hero font-bold uppercase text-white [text-shadow:0_2px_30px_rgba(0,21,65,.35)]">
              {HEADLINE.split(' ').map((w, i) => (
                <span key={i} className="mask mr-[0.22em]"><span className={/Equipment,|Supplies|Project|Support\./.test(w) ? 'text-white' : ''}>{w}</span></span>
              ))}
            </h1>
            <p data-support className="mt-6 max-w-[640px] font-display text-support font-semibold uppercase tracking-[0.02em] text-hazard-amber sm:mt-8">
              Through Reliable Procurement and Project Solutions.
            </p>
            <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-4 sm:mt-11">
              <a href="#/services" className="btn group bg-white text-navy shadow-panel hover:bg-hazard-amber" aria-haspopup="dialog">
                <Layers className="h-4 w-4" aria-hidden /> Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <a href="#panel-2" className="btn-ghost-light">About JCO <ArrowDown className="h-4 w-4" aria-hidden /></a>
            </div>
          </div>
          <dl data-hero-facts className="mt-12 grid max-w-[760px] grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-white/15 bg-white/10 backdrop-blur-md sm:mt-14 sm:grid-cols-4">
            {[
              ['Registered', company.rc],
              ['Incorporated', '2019'],
              ['Head office', company.headOfficeShort],
              ['Service divisions', '06'],
            ].map(([k, v]) => (
              <div key={k} className="bg-navy-950/40 px-4 py-3.5">
                <dt className="eyebrow text-white/65">{k}</dt>
                <dd className="mt-1 font-display text-[22px] font-semibold uppercase text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <a href="#panel-2" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 hover:text-white sm:flex" aria-label="Scroll to About">
          <span className="eyebrow">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/25"><span className="absolute inset-x-0 top-0 h-4 animate-[float-y_2s_ease-in-out_infinite] bg-hazard-amber" /></span>
        </a>
      </section>

      {/* PANEL 2 · About */}
      <section id="panel-2" aria-labelledby="about-title" className="relative flex min-h-[100svh] snap-start items-center py-24 sm:py-28">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div data-reveal className="glass-dark self-start rounded-[4px] p-6 shadow-panel sm:p-9">
              <p className="eyebrow mb-4 text-hazard-amber">02 · About JCO Oil and Gas Services Limited</p>
              <h2 id="about-title" className="font-display text-section font-bold uppercase text-white">Built in Lagos. Engineered for industrial continuity.</h2>
              <p className="mt-5 text-body text-white/85">
                A Nigerian industrial services, procurement, equipment supply and general contracting company. We help industrial businesses source essential materials, maintain operational assets and coordinate specialised project requirements.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {[company.rc, 'Inc. 28 March 2019', `${company.headOfficeShort} · Nigeria`].map((t) => (
                  <li key={t} className="tag border-white/25 text-white/85">{t}</li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-2">
                {aboutViews.map((v) => (
                  <a key={v.id} href={`#/about/${v.id}`} className="group flex items-center justify-between gap-2 rounded-[3px] border border-white/15 bg-white/5 px-3.5 py-3 text-[14px] font-semibold uppercase tracking-[0.05em] text-white transition hover:border-hazard-amber hover:bg-white/10">
                    {v.title}<ArrowRight className="h-4 w-4 shrink-0 text-hazard-amber transition-transform group-hover:translate-x-1" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <ul data-stagger className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-3">
              {aboutTiles.map((t, i) => (
                <li key={t.id} className="group relative overflow-hidden rounded-[4px] border border-white/15 bg-navy-950 shadow-panel">
                  <Img src={t.image} alt={t.imageAlt} className="aspect-[4/3] min-[480px]:aspect-[4/5] xl:aspect-[3/4]" sizes="(min-width:1280px) 20vw, (min-width:480px) 45vw, 100vw" imgClassName="opacity-90 transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-mono text-[11px] text-hazard-amber">0{i + 1}</p>
                    <h3 className="mt-1 font-display text-[23px] font-bold uppercase leading-none text-white">{t.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-snug text-white/85">{t.line}</p>
                    <a href={`#/about/${t.view}`} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white underline-offset-4 hover:text-hazard-amber hover:underline">
                      Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden /><span className="sr-only"> about {t.title}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PANEL 3 · Target Markets & Industries */}
      <section id="panel-3" aria-labelledby="markets-title" className="relative flex min-h-[100svh] snap-start flex-col justify-center pb-10 pt-24 sm:pt-28">
        <div className="container-x">
          <div data-reveal className="mb-8 max-w-[760px] sm:mb-10">
            <p className="eyebrow mb-4 text-hazard-amber">03 · Target Markets &amp; Industries</p>
            <h2 id="markets-title" className="font-display text-section font-bold uppercase text-white [text-shadow:0_2px_24px_rgba(0,21,65,.5)]">Where our procurement and project support applies</h2>
            <p className="mt-4 max-w-[620px] text-body text-white/90 [text-shadow:0_1px_12px_rgba(0,21,65,.6)]">Oil and gas is our primary market. We also serve adjacent industrial sectors with the same sourcing, maintenance, fabrication and inspection capability.</p>
          </div>
          <ul data-stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {markets.map((m) => (
              <li key={m.id} className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-[4px] border border-white/15 bg-navy-950 shadow-panel lg:min-h-[440px]">
                <Img src={m.image} alt={m.imageAlt} className="absolute inset-0" sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" imgClassName="transition-transform duration-[1.4s] group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
                <div className="relative mt-auto p-5">
                  <span className="font-mono text-[12px] text-hazard-amber">{m.no} / 05</span>
                  <h3 className="mt-2 font-display text-card-title font-bold uppercase text-white">{m.title}</h3>
                  <p className="mt-2 text-[15px] leading-snug text-white/85">{m.line}</p>
                  <a href={`#/markets/${m.id}`} className="mt-4 inline-flex items-center gap-2 rounded-[3px] border border-white/30 px-3.5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition hover:border-hazard-amber hover:bg-hazard-amber hover:text-navy">
                    Details<span className="sr-only">: {m.title}</span> <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PANEL 4 · Request a Quote (closing enquiry section) + footer */}
      <section id="panel-4" aria-labelledby="enquiry-title" className="relative flex min-h-[100svh] snap-start flex-col justify-center pb-10 pt-24 sm:pt-28">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div data-reveal>
            <p className="eyebrow mb-4 text-hazard-amber">04 · Request a Quote</p>
            <h2 id="enquiry-title" className="font-display text-section font-bold uppercase text-white [text-shadow:0_2px_24px_rgba(0,21,65,.5)]">Tell us what you need</h2>
            <p className="mt-3 font-display text-[22px] font-semibold italic text-hazard-amber [text-shadow:0_1px_12px_rgba(0,21,65,.6)]">{company.promise}</p>
            <p className="mt-4 max-w-[520px] text-body text-white/90 [text-shadow:0_1px_12px_rgba(0,21,65,.6)]">Send your RFQ, part numbers or a short description. Enquiries go to the JCO sales team, who reply by email.</p>
            <dl className="glass-dark mt-7 grid gap-4 rounded-[4px] p-5 text-[15px] text-white/85 sm:p-6">
              <div className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-hazard-amber" aria-hidden /><div><dt className="sr-only">Head office</dt><dd>{company.addressOneLine}</dd></div></div>
              <div className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-hazard-amber" aria-hidden /><div><dt className="sr-only">Email</dt>
                <dd><a className="hover:text-hazard-amber" href={`mailto:${company.email}`}>{company.email}</a></dd>
                <dd><a className="hover:text-hazard-amber" href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a> <span className="text-white/55">(sales)</span></dd></div></div>
              <div className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-hazard-amber" aria-hidden /><div><dt className="sr-only">Phone</dt>
                <dd className="flex flex-wrap gap-x-4">{company.phones.map((p) => <a key={p.tel} className="hover:text-hazard-amber" href={`tel:${p.tel}`}>{p.display}</a>)}</dd></div></div>
            </dl>
            <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn mt-6 border-2 border-flare-orange bg-navy-950 text-white hover:bg-flare-orange">
              <MessageCircle className="h-5 w-5 text-hazard-amber" aria-hidden /> Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div data-reveal className="rounded-[4px] border border-white/40 bg-white/95 p-5 shadow-panel backdrop-blur sm:p-8">
            <Suspense fallback={<p className="py-16 text-center text-caption text-brushed-steel">Loading the enquiry form…</p>}>
              <QuoteForm prefix="h-" />
            </Suspense>
          </div>
        </div>
        <footer className="container-x mt-14">
          <div className="glass-dark flex flex-col gap-5 rounded-[4px] px-5 py-5 text-white/80 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="font-display text-[20px] font-bold uppercase text-white">{company.name}</p>
              <p className="mt-0.5 font-display text-[17px] font-semibold italic text-hazard-amber">{company.promise}</p>
              <p className="mt-1 text-caption">{company.rc} · {company.addressOneLine}</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-caption">
              <a className="hover:text-hazard-amber" href={`mailto:${company.email}`}>{company.email}</a>
              <a className="hover:text-hazard-amber" href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a>
              {company.phones.map((p) => <a key={p.tel} className="hover:text-hazard-amber" href={`tel:${p.tel}`}>{p.display}</a>)}
              <a className="hover:text-hazard-amber" href="#/contact">Contact</a>
              <a className="hover:text-hazard-amber" href="#/credits">Image credits</a>
              <span className="text-white/50">© {new Date().getFullYear()}</span>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
