import { useEffect, useState } from 'react';

// Minimal hash router: views open as full-screen layers above the homepage,
// so the browser back button and deep links work while the stage keeps running.
export type Route =
  | { name: 'home' }
  | { name: 'services' }
  | { name: 'service'; id: string }
  | { name: 'about'; view: string }
  | { name: 'market'; id: string }
  | { name: 'quote' }
  | { name: 'equipment'; category?: string; item?: string }
  | { name: 'contact' }
  | { name: 'credits' };

export function parseHash(hash: string): Route {
  const [p, q] = hash.replace(/^#\/?/, '').split('?');
  const parts = p.split('/').filter(Boolean);
  const params = new URLSearchParams(q || '');
  switch (parts[0]) {
    case 'services': return parts[1] ? { name: 'service', id: parts[1] } : { name: 'services' };
    case 'about': return { name: 'about', view: parts[1] || 'who-we-are' };
    case 'markets': return parts[1] ? { name: 'market', id: parts[1] } : { name: 'home' };
    case 'quote': return { name: 'quote' };
    case 'equipment': return { name: 'equipment', category: params.get('cat') || undefined, item: parts[1] };
    case 'contact': return { name: 'contact' };
    case 'credits': return { name: 'credits' };
    default: return { name: 'home' };
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function go(path: string) {
  const target = path.startsWith('#') ? path : `#/${path.replace(/^\//, '')}`;
  if (window.location.hash !== target) window.location.hash = target;
}

export function goHome() {
  if (window.history.length > 1 && window.location.hash && window.location.hash !== '#/') {
    // Prefer a real "back" when we arrived from home, so scroll position is kept.
    const fromHome = sessionStorageSafe('jco-from-home');
    if (fromHome) { window.history.back(); return; }
  }
  window.location.hash = '#/';
}

function sessionStorageSafe(k: string) {
  try { return sessionStorage.getItem(k); } catch { return null; }
}
