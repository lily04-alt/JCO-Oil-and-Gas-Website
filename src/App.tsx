import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Stage from './components/stage/Stage';
import ProgressRail from './components/ProgressRail';
import ConceptRibbon from './components/ConceptRibbon';
import WhatsAppFloat from './components/WhatsAppFloat';
import Home from './views/Home';
const Menu = lazy(() => import('./components/Menu'));
const ServicesPanel = lazy(() => import('./views/Services').then((m) => ({ default: m.ServicesPanel })));
const ServiceDetail = lazy(() => import('./views/Services').then((m) => ({ default: m.ServiceDetail })));
const AboutView = lazy(() => import('./views/Inner').then((m) => ({ default: m.AboutView })));
const MarketDetail = lazy(() => import('./views/Inner').then((m) => ({ default: m.MarketDetail })));
const EquipmentCatalogue = lazy(() => import('./views/Inner').then((m) => ({ default: m.EquipmentCatalogue })));
const Contact = lazy(() => import('./views/Inner').then((m) => ({ default: m.Contact })));
const Credits = lazy(() => import('./views/Inner').then((m) => ({ default: m.Credits })));
const Quote = lazy(() => import('./views/Quote'));
import { useRoute, type Route } from './lib/router';
import { serviceById } from './data/services';
import { marketById } from './data/markets';

const TITLE = 'JCO Oil and Gas Services Limited (Concept)';
function titleFor(r: Route) {
  switch (r.name) {
    case 'services': return `Our Services | ${TITLE}`;
    case 'service': return `${serviceById[r.id as keyof typeof serviceById]?.title ?? 'Service'} | ${TITLE}`;
    case 'market': return `${marketById[r.id]?.title ?? 'Market'} | ${TITLE}`;
    case 'about': return `About | ${TITLE}`;
    case 'quote': return `Request a Quote · Procurement & Project Enquiries | ${TITLE}`;
    case 'equipment': return `Products & Equipment | ${TITLE}`;
    case 'contact': return `Contact | ${TITLE}`;
    case 'credits': return `Image credits | ${TITLE}`;
    default: return `${TITLE} | Industrial Procurement, Equipment Supply & Project Support · Lagos, Nigeria`;
  }
}

export default function App() {
  const route = useRoute();
  const [menu, setMenu] = useState(false);
  const cameFromHome = useRef(false);
  const prev = useRef<Route>(route);

  useEffect(() => {
    if (prev.current.name === 'home' && route.name !== 'home') cameFromHome.current = true;
    if (route.name === 'home') cameFromHome.current = false;
    prev.current = route;
    document.title = titleFor(route);
    setMenu(false);
  }, [route]);

  const overlay = route.name !== 'home';
  useEffect(() => {
    document.documentElement.classList.toggle('snap', !overlay && !menu);
    document.body.style.overflow = overlay || menu ? 'hidden' : '';
  }, [overlay, menu]);

  const home = useCallback(() => {
    if (cameFromHome.current && window.history.length > 1) window.history.back();
    else window.location.hash = '#/';
  }, []);
  const closeMenu = useCallback(() => setMenu(false), []);

  return (
    <>
      <a href="#hero-title" className="sr-only z-[60] rounded bg-white px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Stage paused={overlay && route.name !== 'services'} />
      <Header onMenu={() => setMenu((m) => !m)} menuOpen={menu} solid={overlay} />
      <main aria-hidden={overlay || menu ? true : undefined} inert={overlay || menu ? true : undefined}>
        <Home />
      </main>
      {!overlay && <ProgressRail />}
      <Suspense fallback={null}>
      <AnimatePresence mode="wait">
        {route.name === 'services' && <ServicesPanel key="services" onClose={home} />}
        {route.name === 'service' && <ServiceDetail key={`s-${route.id}`} id={route.id} />}
        {route.name === 'about' && <AboutView key="about" view={route.view} />}
        {route.name === 'market' && <MarketDetail key={`m-${route.id}`} id={route.id} />}
        {route.name === 'equipment' && <EquipmentCatalogue key="eq" category={route.category} />}
        {route.name === 'contact' && <Contact key="contact" />}
        {route.name === 'credits' && <Credits key="credits" />}
        {route.name === 'quote' && <Quote key="quote" onClose={home} />}
      </AnimatePresence>
      <AnimatePresence>{menu && <Menu key="menu" onClose={closeMenu} />}</AnimatePresence>
      </Suspense>
      <WhatsAppFloat />
      <ConceptRibbon />
    </>
  );
}
