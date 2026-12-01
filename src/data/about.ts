export interface AboutTile {
  id: string;
  title: string;
  line: string;
  image: string;
  imageAlt: string;
  view: AboutViewId;
}

export type AboutViewId = 'who-we-are' | 'how-we-work' | 'track-record' | 'qhse';

export const aboutTiles: AboutTile[] = [
  { id: 'procurement', title: 'Equipment Procurement', line: 'Specified, quoted and sourced to your part numbers.', image: 'images/about/procurement.webp', imageAlt: 'Representative image: African engineer in a white hard hat reviewing project documents on site', view: 'how-we-work' },
  { id: 'supplies', title: 'Technical Supplies', line: 'Valves, instruments, hydraulics and consumables.', image: 'images/about/supplies.webp', imageAlt: 'Representative image: gate valves and process pipework', view: 'how-we-work' },
  { id: 'maintenance', title: 'Maintenance Support', line: 'Compressors, pumps, generators and fire systems.', image: 'images/about/maintenance.webp', imageAlt: 'Representative image: Black technician in safety glasses servicing industrial machinery in a workshop', view: 'who-we-are' },
  { id: 'fabrication', title: 'Fabrication', line: 'Pipelines, spools, skips and structural steel.', image: 'images/about/fabrication.webp', imageAlt: 'Representative image: large steel fabrication hall', view: 'track-record' },
  { id: 'inspection', title: 'Inspection', line: 'Tank recalibration, NDT and leak testing.', image: 'images/about/inspection.webp', imageAlt: 'Representative image: steel storage tank shell and pipe rack', view: 'qhse' },
  { id: 'coordination', title: 'Project Coordination', line: 'One accountable point from requirement to execution.', image: 'images/about/coordination.webp', imageAlt: 'Representative image: two Black women engineers in hard hats and high-visibility vests reviewing plans', view: 'how-we-work' },
];

export const aboutViews: { id: AboutViewId; title: string; kicker: string }[] = [
  { id: 'who-we-are', title: 'Who We Are', kicker: 'Lagos-registered · RC 1572769 · Est. 2019' },
  { id: 'how-we-work', title: 'How We Work', kicker: 'Requirement → Sourcing → Supply → Execution' },
  { id: 'track-record', title: 'Project Activity', kicker: '2025–2026 activity records' },
  { id: 'qhse', title: 'QHSE Commitment', kicker: 'Quality · Health · Safety · Environment' },
];

export const processSteps = [
  { code: 'REQUIREMENT', title: 'Understand the requirement', text: 'We review your RFQ, MTO, datasheet or scope: part numbers, standards, quantities, delivery point and deadline.' },
  { code: 'SOURCING', title: 'Source and compare', text: 'We identify suitable manufacturers and suppliers, compare specification, lead time and cost, and present a clear quotation.' },
  { code: 'SUPPLY', title: 'Supply and document', text: 'We manage orders, expediting, inspection points, documentation and delivery coordination to your site or base.' },
  { code: 'EXECUTION', title: 'Execute and support', text: 'Where the scope includes services, we coordinate fabrication, maintenance, inspection or coating work through to close-out.' },
];
