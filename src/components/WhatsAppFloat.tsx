import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { company } from '../data/company';

/**
 * Floating "Chat on WhatsApp" button, bottom right on every page (sits above the concept ribbon).
 * It steps out of the way whenever a footer or an element marked [data-wa-avoid] (form step
 * buttons such as Submit) is on screen, so it never covers them, especially on mobile.
 */
export default function WhatsAppFloat() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    // elements behind an open overlay (inside [inert]) do not count
    const update = () => setHidden([...visible].some((el) => !el.closest('[inert]')));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
      update();
    }, { rootMargin: '0px 0px -8px 0px' });
    const watched = new Set<Element>();
    const scan = () => {
      for (const el of watched) if (!el.isConnected) { io.unobserve(el); watched.delete(el); visible.delete(el); }
      document.querySelectorAll('footer, [data-wa-avoid]').forEach((el) => { if (!watched.has(el)) { watched.add(el); io.observe(el); } });
      update();
    };
    scan();
    let t = 0;
    const mo = new MutationObserver(() => { clearTimeout(t); t = window.setTimeout(scan, 150); });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['inert'] });
    return () => { io.disconnect(); mo.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <a
      href={company.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with JCO on WhatsApp (opens in a new tab)"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`wa-float group fixed bottom-[34px] right-4 z-[50] flex items-center gap-2 rounded-full border-2 border-flare-orange bg-navy-950 py-2.5 pl-3 pr-3 text-white shadow-[0_10px_30px_rgba(0,21,65,.45)] transition-all duration-300 hover:bg-flare-orange sm:bottom-[38px] sm:right-6 sm:pr-4 ${hidden ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'}`}
    >
      <span aria-hidden className="wa-float__pulse ambient absolute inset-0 rounded-full" />
      <MessageCircle className="relative h-6 w-6 text-hazard-amber transition-colors group-hover:text-white" aria-hidden />
      <span className="relative hidden text-[13px] font-semibold uppercase tracking-[0.08em] sm:inline">WhatsApp</span>
    </a>
  );
}
