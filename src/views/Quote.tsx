import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Paperclip, AlertTriangle, X, MapPin, Mail, Phone } from 'lucide-react';
import { markets } from '../data/markets';
import { company } from '../data/company';
import AmbientField from '../components/stage/AmbientField';
import { useFocusTrap } from '../lib/hooks';

const ENQUIRY_TYPES = ['Procurement', 'Equipment Supply', 'Technical Supplies', 'Maintenance Support', 'Fabrication', 'Inspection & Testing', 'General Contracting', 'Other'];
const INDUSTRIES = [...markets.map((m) => m.title), 'Other'];
const MAX_FILE_MB = 10;
const MAX_TOTAL_MB = 20;
const ACCEPT = '.pdf,.xlsx,.xls,.docx,.doc,.png,.jpg,.jpeg,.webp';

type Data = Record<string, string>;
/** id prefix so the same form can appear on the homepage and the quote page without duplicate ids */
const Pfx = createContext('');
const STEPS = [
  { id: 'contact', title: 'Contact', fields: ['name', 'company', 'jobTitle', 'email', 'phone'] },
  { id: 'enquiry', title: 'Enquiry', fields: ['enquiryType', 'industry'] },
  { id: 'requirement', title: 'Requirement', fields: ['description', 'specs', 'quantity', 'standards', 'deliveryDate', 'deliveryLocation'] },
  { id: 'finish', title: 'Attachments & Message', fields: ['message', 'consent'] },
] as const;

function validate(d: Data, field: string): string | null {
  const v = (d[field] || '').trim();
  switch (field) {
    case 'name': return v.length < 2 ? 'Please enter your full name.' : null;
    case 'company': return v.length < 2 ? 'Please enter your company name.' : null;
    case 'email': return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email address.' : null;
    case 'phone': return v && !/^[+\d][\d\s()-]{6,}$/.test(v) ? 'Enter a valid phone number, e.g. +234 803 000 0000.' : null;
    case 'enquiryType': return !v ? 'Select an enquiry type.' : null;
    case 'industry': return !v ? 'Select your industry.' : null;
    case 'description': return v.length < 10 ? 'Describe the item or service (at least 10 characters).' : null;
    case 'deliveryDate': return v && new Date(v) < new Date(new Date().toDateString()) ? 'Delivery date cannot be in the past.' : null;
    case 'consent': return d.consent !== 'yes' ? 'Please confirm consent so we can respond.' : null;
    default: return null;
  }
}

/** The four-step RFQ form. Used on #/quote and in the homepage enquiry section (prefix keeps ids unique). */
export function QuoteForm({ prefix = '', onDone }: { prefix?: string; onDone?: () => void }) {
  const P = prefix;
  const [hp, setHp] = useState(''); // honeypot: real people never fill this hidden field
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>({ enquiryType: '', industry: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileErr, setFileErr] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'mailto'>('idle');
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

  const set = (k: string, v: string) => { setD((p) => ({ ...p, [k]: v })); if (errors[k]) setErrors((e) => { const n = { ...e }; delete n[k]; return n; }); };
  const checkStep = (i: number) => {
    const errs: Record<string, string> = {};
    STEPS[i].fields.forEach((f) => { const e = validate(d, f); if (e) errs[f] = e; });
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => document.getElementById(`${P}f-${Object.keys(errs)[0]}`)?.focus());
      return false;
    }
    return true;
  };
  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)];
    const bad = next.find((f) => f.size > MAX_FILE_MB * 1024 * 1024 || !ACCEPT.split(',').some((x) => f.name.toLowerCase().endsWith(x)));
    const total = next.reduce((a, f) => a + f.size, 0);
    if (bad) { setFileErr(`“${bad.name}” is not allowed. Use PDF, XLSX, DOCX or images up to ${MAX_FILE_MB} MB each.`); return; }
    if (total > MAX_TOTAL_MB * 1024 * 1024) { setFileErr(`Attachments exceed ${MAX_TOTAL_MB} MB in total.`); return; }
    setFileErr(''); setFiles(next);
  };

  const summary = () => [
    `Name: ${d.name}`, `Company: ${d.company}`, `Job title: ${d.jobTitle || '-'}`, `Email: ${d.email}`, `Phone/WhatsApp: ${d.phone || '-'}`,
    `Enquiry type: ${d.enquiryType}`, `Industry: ${d.industry}`, '', `Item/service: ${d.description}`, `Part numbers/specs: ${d.specs || '-'}`,
    `Quantity & unit: ${d.quantity || '-'}`, `Standards: ${d.standards || '-'}`, `Required delivery date: ${d.deliveryDate || '-'}`, `Delivery location: ${d.deliveryLocation || '-'}`,
    '', `Message: ${d.message || '-'}`, files.length ? `\nAttachments to follow by reply: ${files.map((f) => f.name).join(', ')}` : '',
  ].join('\n');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkStep(step)) return;
    if (hp) { setStatus('success'); return; } // spam bot: pretend success, send nothing
    if (!endpoint) {
      const href = `mailto:${company.salesEmail}?subject=${encodeURIComponent(`RFQ: ${d.enquiryType} · ${d.company}`)}&body=${encodeURIComponent(summary())}`;
      window.location.href = href;
      setStatus('mailto');
      return;
    }
    setStatus('sending');
    try {
      const fd = new FormData();
      Object.entries(d).forEach(([k, v]) => fd.append(k, v));
      fd.append('_subject', `JCO website RFQ: ${d.enquiryType} · ${d.company}`);
      files.forEach((f) => fd.append('attachments', f));
      // VITE_FORM_ENDPOINT=netlify → Netlify Forms (form "rfq", declared in index.html); otherwise a Formspree-style URL
      const netlify = endpoint === 'netlify';
      if (netlify) fd.append('form-name', 'rfq');
      const r = await fetch(netlify ? '/' : endpoint, { method: 'POST', body: fd, headers: netlify ? {} : { Accept: 'application/json' } });
      setStatus(r.ok ? 'success' : 'error');
    } catch { setStatus('error'); }
  };

  const done = status === 'success' || status === 'mailto';
  const reset = () => { setD({ enquiryType: '', industry: '' }); setFiles([]); setStep(0); setStatus('idle'); };

  return (
    <Pfx.Provider value={P}>
              {done ? (
                <div className="py-8 text-center" role="status" aria-live="polite">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-flare-orange" aria-hidden />
                  <h2 className="mt-4 font-display text-[32px] font-bold uppercase text-navy">{status === 'success' ? 'Enquiry received' : 'Your email is ready to send'}</h2>
                  <p className="mx-auto mt-3 max-w-[460px] text-[16px] text-navy/80">
                    {status === 'success' ? 'Thank you. The JCO team will review your requirement and respond by email.' : 'We opened your email app with your enquiry pre-filled. Please press send, and attach any RFQ/MTO files to that email.'}
                  </p>
                  {onDone
                    ? <a href="#/" onClick={(e) => { e.preventDefault(); onDone(); }} className="btn-ghost-dark mt-8">← Back to Home</a>
                    : <button type="button" onClick={reset} className="btn-ghost-dark mt-8">Send another enquiry</button>}
                </div>
              ) : (
                <form noValidate onSubmit={submit} data-wa-avoid>
                  <div aria-hidden="true" className="hidden"><label htmlFor={P + 'f-website'}>Leave this field empty</label><input id={P + 'f-website'} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></div>
                  <ol className="mb-7 grid grid-cols-4 gap-2" aria-label="Form progress">
                    {STEPS.map((s, i) => (
                      <li key={s.id} aria-current={i === step ? 'step' : undefined}>
                        <span className={`block h-1 rounded-full ${i <= step ? 'bg-flare-orange' : 'bg-cloud-steel'}`} />
                        <span className={`mt-2 hidden font-mono text-[10.5px] uppercase tracking-[0.1em] sm:block ${i === step ? 'text-navy' : 'text-brushed-steel'}`}>0{i + 1} {s.title}</span>
                      </li>
                    ))}
                  </ol>
                  <h2 className="mb-5 font-display text-[26px] font-bold uppercase text-navy">Step {step + 1}: {STEPS[step].title}</h2>

                  {step === 0 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="name" label="Full name" req error={errors.name}><input id={P + 'f-name'} autoComplete="name" value={d.name || ''} onChange={(e) => set('name', e.target.value)} {...aria('name', errors, P)} className={inputCls(errors.name)} /></Field>
                      <Field id="company" label="Company" req error={errors.company}><input id={P + 'f-company'} autoComplete="organization" value={d.company || ''} onChange={(e) => set('company', e.target.value)} {...aria('company', errors, P)} className={inputCls(errors.company)} /></Field>
                      <Field id="jobTitle" label="Job title"><input id={P + 'f-jobTitle'} autoComplete="organization-title" value={d.jobTitle || ''} onChange={(e) => set('jobTitle', e.target.value)} className={inputCls()} /></Field>
                      <Field id="email" label="Email" req error={errors.email}><input id={P + 'f-email'} type="email" autoComplete="email" value={d.email || ''} onChange={(e) => set('email', e.target.value)} {...aria('email', errors, P)} className={inputCls(errors.email)} /></Field>
                      <Field id="phone" label="Phone / WhatsApp" error={errors.phone} className="sm:col-span-2"><input id={P + 'f-phone'} type="tel" autoComplete="tel" placeholder="+234" value={d.phone || ''} onChange={(e) => set('phone', e.target.value)} {...aria('phone', errors, P)} className={inputCls(errors.phone)} /></Field>
                    </div>
                  )}
                  {step === 1 && (
                    <div className="space-y-6">
                      <Choice id="enquiryType" label="Enquiry type" options={ENQUIRY_TYPES} value={d.enquiryType} onChange={(v) => set('enquiryType', v)} error={errors.enquiryType} />
                      <Choice id="industry" label="Industry" options={INDUSTRIES} value={d.industry} onChange={(v) => set('industry', v)} error={errors.industry} />
                    </div>
                  )}
                  {step === 2 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="description" label="Item / service description" req error={errors.description} className="sm:col-span-2"><textarea id={P + 'f-description'} rows={4} value={d.description || ''} onChange={(e) => set('description', e.target.value)} {...aria('description', errors, P)} className={inputCls(errors.description)} placeholder="e.g. 2” solenoid valves, 24 VDC, stainless body, for fuel service" /></Field>
                      <Field id="specs" label="Part numbers / specifications" className="sm:col-span-2"><textarea id={P + 'f-specs'} rows={2} value={d.specs || ''} onChange={(e) => set('specs', e.target.value)} className={inputCls()} /></Field>
                      <Field id="quantity" label="Quantity & unit"><input id={P + 'f-quantity'} value={d.quantity || ''} onChange={(e) => set('quantity', e.target.value)} placeholder="e.g. 12 pcs" className={inputCls()} /></Field>
                      <Field id="standards" label="Required standards"><input id={P + 'f-standards'} value={d.standards || ''} onChange={(e) => set('standards', e.target.value)} placeholder="e.g. ATEX, API 6D" className={inputCls()} /></Field>
                      <Field id="deliveryDate" label="Required delivery date" error={errors.deliveryDate}><input id={P + 'f-deliveryDate'} type="date" value={d.deliveryDate || ''} onChange={(e) => set('deliveryDate', e.target.value)} {...aria('deliveryDate', errors, P)} className={inputCls(errors.deliveryDate)} /></Field>
                      <Field id="deliveryLocation" label="Delivery location"><input id={P + 'f-deliveryLocation'} value={d.deliveryLocation || ''} onChange={(e) => set('deliveryLocation', e.target.value)} placeholder="e.g. Onne, Rivers State" className={inputCls()} /></Field>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <span className="mb-2 block text-[14px] font-semibold text-navy">Attachments <span className="font-normal text-brushed-steel">(RFQ, MTO, datasheets, drawings · PDF/XLSX/DOCX/images · max {MAX_FILE_MB} MB each)</span></span>
                        <label htmlFor={P + 'f-files'} className="flex cursor-pointer items-center gap-3 rounded-[4px] border-2 border-dashed border-cloud-steel bg-white/70 px-4 py-5 text-[15px] text-navy transition hover:border-blueprint-cyan focus-within:border-blueprint-cyan">
                          <Paperclip className="h-5 w-5 text-blueprint-cyan" aria-hidden /> Choose files or drop them here
                          <input id={P + 'f-files'} type="file" multiple accept={ACCEPT} onChange={(e) => addFiles(e.target.files)} className="sr-only" />
                        </label>
                        {fileErr && <p className="mt-2 text-[14px] text-[#B42318]" role="alert">{fileErr}</p>}
                        {!!files.length && (
                          <ul className="mt-3 space-y-1.5">
                            {files.map((f, i) => (
                              <li key={i} className="flex items-center justify-between rounded-[3px] bg-white px-3 py-2 text-[14px] text-navy">
                                <span className="truncate">{f.name} <span className="text-brushed-steel">· {(f.size / 1024 / 1024).toFixed(1)} MB</span></span>
                                <button type="button" onClick={() => setFiles(files.filter((_, k) => k !== i))} aria-label={`Remove ${f.name}`} className="p-1 text-brushed-steel hover:text-[#B42318]"><X className="h-4 w-4" /></button>
                              </li>
                            ))}
                          </ul>
                        )}
                        {!endpoint && !!files.length && <p className="mt-2 text-[13px] text-brushed-steel">Your enquiry will open in your email app. Please attach these files to that email before sending.</p>}
                      </div>
                      <Field id="message" label="Message"><textarea id={P + 'f-message'} rows={4} value={d.message || ''} onChange={(e) => set('message', e.target.value)} className={inputCls()} /></Field>
                      <div>
                        <label className="flex items-start gap-3 text-[15px] text-navy">
                          <input id={P + 'f-consent'} type="checkbox" checked={d.consent === 'yes'} onChange={(e) => set('consent', e.target.checked ? 'yes' : '')} {...aria('consent', errors, P)} className="mt-1 h-5 w-5 accent-flare-orange" />
                          I agree that JCO Oil and Gas Services Limited may use these details to respond to this enquiry.
                        </label>
                        {errors.consent && <p id={P + 'e-consent'} className="mt-1.5 text-[14px] text-[#B42318]">{errors.consent}</p>}
                      </div>
                    </div>
                  )}

                  {status === 'error' && (
                    <p role="alert" className="mt-5 flex items-start gap-2 rounded-[3px] bg-[#FEF3F2] px-4 py-3 text-[14.5px] text-[#B42318]"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> We couldn’t send your enquiry. Please try again or email {company.email}.</p>
                  )}

                  <div data-wa-avoid className="mt-8 flex items-center justify-between gap-3">
                    {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost-dark"><ArrowLeft className="h-4 w-4" aria-hidden /> Previous</button> : <span />}
                    {step < STEPS.length - 1 ? (
                      <button type="button" onClick={() => checkStep(step) && setStep(step + 1)} className="btn-primary">Continue <ArrowRight className="h-4 w-4" aria-hidden /></button>
                    ) : (
                      <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-70">
                        {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : <>Submit Enquiry <ArrowRight className="h-4 w-4" aria-hidden /></>}
                      </button>
                    )}
                  </div>
                </form>
              )}
    </Pfx.Provider>
  );
}

export default function Quote({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  return (
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="quote-title" className="fixed inset-0 z-[45] pt-[68px] sm:pt-20"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <QuoteBackdrop />
      <div className="scrollbar-thin relative h-full overflow-y-auto overscroll-contain">
        <div className="container-x pb-20 pt-6">
          <a href="#/" onClick={(e) => { e.preventDefault(); onClose(); }} className="btn-link mb-6" data-autofocus><ArrowLeft className="h-4 w-4" aria-hidden /> Back to Home</a>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
            <div className="lg:sticky lg:top-6 lg:self-start">
              <p className="eyebrow text-steel-blue">Procurement &amp; Project Enquiries</p>
              <h1 id="quote-title" className="mt-3 font-display text-section font-bold uppercase text-navy">Tell us what your operation needs</h1>
              <p className="mt-4 text-body text-navy/80">Send your RFQ, MTO, datasheet or a short description. We review every enquiry against your specification and respond with a clear quotation or next steps.</p>
              <ul className="mt-6 space-y-2 text-[15px] text-navy/80">
                <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-flare-orange" aria-hidden />{company.addressOneLine}</li>
                <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-flare-orange" aria-hidden /><span className="flex flex-col"><a className="underline-offset-2 hover:underline" href={`mailto:${company.salesEmail}`}>{company.salesEmail} (sales &amp; quotes)</a><a className="underline-offset-2 hover:underline" href={`mailto:${company.email}`}>{company.email}</a></span></li>
                <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-flare-orange" aria-hidden /><span>{company.phones.map((p, i) => <span key={p.tel}>{i > 0 && ' · '}<a className="underline-offset-2 hover:underline" href={`tel:${p.tel}`}>{p.display}</a></span>)}</span></li>
              </ul>
            </div>

            <div className="glass-light rounded-[6px] p-5 shadow-panel sm:p-8">
              <QuoteForm onDone={onClose} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const inputCls = (err?: string) => `w-full rounded-[3px] border bg-white px-3.5 py-3 text-[16px] text-navy placeholder:text-brushed-steel/80 transition focus:border-blueprint-cyan focus:outline-none focus:ring-2 focus:ring-blueprint-cyan/30 ${err ? 'border-[#B42318]' : 'border-cloud-steel'}`;
const aria = (k: string, e: Record<string, string>, p = '') => ({ 'aria-invalid': !!e[k] || undefined, 'aria-describedby': e[k] ? `${p}e-${k}` : undefined });

function Field({ id, label, req, error, className = '', children }: { id: string; label: string; req?: boolean; error?: string; className?: string; children: ReactNode }) {
  const p = useContext(Pfx);
  return (
    <div className={className}>
      <label htmlFor={`${p}f-${id}`} className="mb-1.5 block text-[14px] font-semibold text-navy">{label}{req && <span className="text-flare-orange" aria-hidden> *</span>}{req && <span className="sr-only"> (required)</span>}</label>
      {children}
      {error && <p id={`${p}e-${id}`} className="mt-1.5 text-[14px] text-[#B42318]">{error}</p>}
    </div>
  );
}

function Choice({ id, label, options, value, onChange, error }: { id: string; label: string; options: string[]; value: string; onChange: (v: string) => void; error?: string }) {
  const p = useContext(Pfx);
  return (
    <fieldset aria-describedby={error ? `${p}e-${id}` : undefined}>
      <legend className="mb-2 text-[14px] font-semibold text-navy">{label} <span className="text-flare-orange" aria-hidden>*</span></legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label key={o} className={`cursor-pointer rounded-[3px] border px-3.5 py-2.5 text-[14.5px] transition focus-within:ring-2 focus-within:ring-hazard-amber ${value === o ? 'border-navy bg-navy text-white' : 'border-cloud-steel bg-white text-navy hover:border-navy'}`}>
            <input id={i === 0 ? `${p}f-${id}` : undefined} type="radio" name={`${p}${id}`} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />{o}
          </label>
        ))}
      </div>
      {error && <p id={`${p}e-${id}`} className="mt-1.5 text-[14px] text-[#B42318]">{error}</p>}
    </fieldset>
  );
}

/** Animated blueprint scene: valve, pump and flange line drawings drawing in, RFQ cards, supply lines. */
function QuoteBackdrop() {
  const s = '#3B6FD0';
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#EEF2F5,#D6DEE6)]">
      <div className="grid-drift ambient absolute -inset-[160px]" style={{ backgroundImage: 'linear-gradient(rgba(59,111,208,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(59,111,208,.10) 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
      <AmbientField tone="light" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke={s} strokeWidth="1.4">
        {/* gate valve */}
        <g transform="translate(150 560)" opacity=".7">
          <path className="draw" style={{ ['--len' as string]: 900 }} d="M0 60 H70 V30 H90 V90 H70 V60 M90 40 H170 V80 H90 M170 30 H190 V90 H170 V60 H240 M130 40 V-10 M100 -10 H160 M130 -10 V-50 M95 -50 H165" />
          <circle className="draw" style={{ ['--len' as string]: 160, ['--d' as string]: '.6s' }} cx="130" cy="60" r="22" />
          <text x="0" y="130" fill={s} stroke="none" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="2">GATE VALVE · CL300 · RF</text>
        </g>
        {/* centrifugal pump */}
        <g transform="translate(1180 140)" opacity=".7">
          <circle className="draw" style={{ ['--len' as string]: 500, ['--d' as string]: '.3s' }} cx="80" cy="80" r="70" />
          <circle className="draw" style={{ ['--len' as string]: 200, ['--d' as string]: '.8s' }} cx="80" cy="80" r="26" />
          <path className="draw" style={{ ['--len' as string]: 700, ['--d' as string]: '1s' }} d="M80 10 V-40 H130 M150 80 H260 V50 H340 V110 H260 V80 M80 150 V190 H20 V210 H140 V190 H80" />
          <g className="spin-slow" style={{ transformOrigin: '80px 80px' }}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M80 80 Q95 60 80 40" transform={`rotate(${a} 80 80)`} strokeOpacity=".7" />)}</g>
          <text x="0" y="250" fill={s} stroke="none" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="2">PUMP · 100 L/MIN · ATEX</text>
        </g>
        {/* flange */}
        <g transform="translate(1260 620)" opacity=".65">
          <circle className="draw" style={{ ['--len' as string]: 600, ['--d' as string]: '1.2s' }} cx="80" cy="80" r="80" />
          <circle className="draw" style={{ ['--len' as string]: 260, ['--d' as string]: '1.5s' }} cx="80" cy="80" r="38" />
          {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} className="draw" style={{ ['--len' as string]: 60, ['--d' as string]: `${1.6 + i * 0.08}s` }} cx={80 + Math.cos(a) * 60} cy={80 + Math.sin(a) * 60} r="7" />; })}
          <text x="-10" y="190" fill={s} stroke="none" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="2">FLANGE · 8 × M20 · ANSI B16.5</text>
        </g>
        {/* supply lines */}
        {['M0 420 H420 Q440 420 440 440 V520 Q440 540 460 540 H900', 'M1600 360 H1180 Q1160 360 1160 380 V600 Q1160 620 1140 620 H700', 'M300 0 V180 Q300 200 320 200 H700'].map((d, i) => (
          <g key={i}><path d={d} strokeOpacity=".25" /><path d={d} stroke="#F86808" strokeWidth="2.2" className="flow" style={{ ['--t' as string]: `${8 + i * 2}s`, ['--d' as string]: `${-i * 3}s` }} /></g>
        ))}
      </svg>
      {/* RFQ document cards */}
      {[{ l: '6%', t: '64%', r: -6, tx: 'RFQ-0001 · VALVES' }, { l: '70%', t: '58%', r: 5, tx: 'MTO · LINE PIPE' }, { l: '40%', t: '78%', r: -3, tx: 'DATASHEET · PUMP' }].map((c, i) => (
        <div key={i} className="float-y absolute hidden w-44 rounded-[4px] border border-blueprint-cyan/30 bg-white/60 p-3 shadow-sm backdrop-blur md:block" style={{ left: c.l, top: c.t, transform: `rotate(${c.r}deg)`, animationDelay: `${i * -2}s` }}>
          <p className="font-mono text-[9.5px] tracking-[0.12em] text-blueprint-cyan">{c.tx}</p>
          {[80, 64, 72, 40].map((w, k) => <span key={k} className="mt-2 block h-1.5 rounded bg-cloud-steel" style={{ width: `${w}%` }} />)}
        </div>
      ))}
    </div>
  );
}
