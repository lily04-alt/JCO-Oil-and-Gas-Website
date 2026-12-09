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
  // Official details (company letterhead + client brief)
  address: ['51 Lekki Gardens Phase 2', 'Lekki, Lagos, Nigeria'],
  addressOneLine: '51 Lekki Gardens Phase 2, Lekki, Lagos, Nigeria',
  headOfficeShort: 'Lekki, Lagos',
  email: 'info@jcoltd.com', // primary, general enquiries
  salesEmail: 'sales.jcoservicesltd@gmail.com', // sales and quotes
  phones: [
    { display: '0906 504 6599', tel: '+2349065046599' },
    { display: '0813 079 1418', tel: '+2348130791418' },
  ],
  phone: '0906 504 6599 · 0813 079 1418',
  whatsapp: '2348130791418',
  whatsappUrl: 'https://wa.me/2348130791418?text=' + encodeURIComponent('Hello JCO Oil and Gas Services, I would like to make an enquiry.'),
  md: { name: 'Francisca Ahalikechi Onyinyechi', title: 'MD/CEO' },
  promise: '…Reliable Services, Greater Value.',
  pillars: ['Procurement', 'Engineering', 'Construction'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=51+Lekki+Gardens+Phase+2+Lekki+Lagos',
  companyProfilePdf: null as string | null, // [TO CONFIRM] — no file supplied yet
  socials: [] as { label: string; href: string }[], // [TO CONFIRM]
  positioning:
    'JCO Oil and Gas Services Limited supports industrial and energy-sector operations through equipment procurement, technical supplies, maintenance support, fabrication, inspection and general contracting services. We help industrial businesses source essential materials, maintain operational assets and coordinate specialised project requirements.',
};

export const features = {
  careers: false, // feature flag: keep Careers hidden
};
