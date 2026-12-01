// Source of truth for company facts (brief §1). Do not add facts that are not here.
export const TO_CONFIRM = '[TO CONFIRM]';

export const company = {
  name: 'JCO Oil and Gas Services Limited',
  shortName: 'JCO',
  tagline: 'Industrial Procurement. Engineering Support. Project Delivery.',
  type: 'Private company limited by shares',
  rc: 'RC 1572769',
  incorporated: '28 March 2019',
  incorporatedYear: 2019,
  address: ['5 Olatunji Street, off Ilaje', 'Bariga, Lagos, Nigeria'],
  addressOneLine: '5 Olatunji Street, off Ilaje, Bariga, Lagos, Nigeria',
  email: 'jcooilandgasservicesltd@gmail.com',
  phone: TO_CONFIRM,
  whatsapp: TO_CONFIRM,
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Olatunji+Street+Ilaje+Bariga+Lagos',
  companyProfilePdf: null as string | null, // [TO CONFIRM] — no file supplied yet
  socials: [] as { label: string; href: string }[], // [TO CONFIRM]
  positioning:
    'JCO Oil and Gas Services Limited supports industrial and energy-sector operations through equipment procurement, technical supplies, maintenance support, fabrication, inspection and general contracting services. We help industrial businesses source essential materials, maintain operational assets and coordinate specialised project requirements.',
};

export const features = {
  careers: false, // feature flag: keep Careers hidden
};
