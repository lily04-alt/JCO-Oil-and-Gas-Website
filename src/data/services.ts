// JCO's six service divisions (company overview §2). Equipment referenced by catalogue id only.
export type ServiceId = 'procurement' | 'maintenance' | 'fabrication' | 'inspection' | 'coating' | 'logistics';

export interface Service {
  id: ServiceId;
  no: string;
  title: string;
  short: string; // 1–2 sentence card description
  problem: string; // the customer problem it addresses
  overview: string;
  scope: string[];
  activities: string[];
  equipment: string[];
  image: string;
  imageAlt: string;
  cue: string; // small mono cue of work/equipment
  allowSharedImage?: boolean;
}

export const services: Service[] = [
  {
    id: 'procurement',
    no: '01',
    title: 'Industrial Procurement & Equipment Supply',
    short: 'Sourcing specialised equipment, machinery, replacement parts, technical components and industrial consumables for energy and industrial operators.',
    problem: 'Difficulty sourcing specialised industrial equipment and replacement parts.',
    overview: 'We support industrial operators with the procurement of critical equipment, replacement components and specialised materials required to maintain operational continuity. Every request is quoted and sourced against your specification. We do not claim that items are held in stock.',
    scope: ['Requirement and specification review (part numbers, standards, datasheets)', 'Supplier identification, comparison and competitive quotation', 'Order management, expediting and documentation', 'Delivery coordination to site, base or warehouse'],
    activities: ['Valves, regulators and pressure fittings', 'Pumps, couplings and pump spares', 'Compressors, heaters and diesel engines', 'Hydraulic hoses, seal kits and mechanical seals', 'Instrumentation, detectors and electrical components', 'Tool sets, fittings and industrial consumables'],
    equipment: ['solenoid-valve', 'control-valve', 'pressure-regulator', 'fuel-transfer-pump', 'pneumatic-pump', 'diesel-engine', 'mechanical-seal', 'cylinder-seal-kit', 'smoke-detector', 'battery-storage', 'mechanical-toolset', 'industrial-chemicals'],
    image: 'images/services/procurement.webp',
    imageAlt: 'Representative image: flanged control valve with red actuator ready for installation',
    cue: 'RFQ → QUOTE → PO → DELIVERY',
  },
  {
    id: 'maintenance',
    no: '02',
    title: 'Maintenance & Asset Support',
    short: 'Keeping compressors, pumps, generators and associated mechanical systems serviced and ready for operation.',
    problem: 'Equipment breakdown and recurring maintenance requirements.',
    overview: 'We support the maintenance, servicing and operational readiness of industrial equipment, including compressors, pumps, generators and the mechanical, hydraulic and fire-safety systems around them.',
    scope: ['Planned and corrective maintenance support', 'Compressor and pump servicing, including protective re-coating', 'Hydraulic system support: hoses, couplings, seals and bolting', 'Fire-alarm servicing and component replacement'],
    activities: ['Compressor maintenance and coating', 'Pump overhaul with mechanical seals and couplings', 'Hydraulic hose and seal-kit replacement', 'Controlled bolting with hydraulic torque tools', 'Fire-alarm system servicing'],
    equipment: ['air-compressor', 'centrifugal-pump', 'mechanical-seal', 'hydraulic-hose', 'hose-coupling', 'torque-wrench', 'cylinder-seal-kit', 'fire-alarm-panel', 'smoke-detector', 'mechanical-toolset'],
    image: 'images/services/maintenance.webp',
    imageAlt: 'Representative image: portable industrial compressor mounted on a service truck',
    cue: 'COMPRESSOR · PUMP · GENSET',
  },
  {
    id: 'fabrication',
    no: '03',
    title: 'Fabrication & Installation',
    short: 'Fabrication and installation of pipelines, structural components, cargo skips, flow-meter systems and other industrial assemblies.',
    problem: 'Pipeline and structural project requirements.',
    overview: 'We support the fabrication and installation of pipelines, pipe spools, structural members, cargo and waste skips and metering assemblies, coordinating materials, welding, testing and site installation.',
    scope: ['Pipeline and pipe-spool fabrication', 'Structural steel components and padeyes', 'Cargo and waste skip fabrication', 'Flow-meter and instrument installation'],
    activities: ['Pipeline fabrication and flow-meter installation', 'Cargo and waste skip fabrication', 'Flange make-up and bolting', 'Site installation and tie-ins'],
    equipment: ['welding-equipment', 'line-pipe', 'flanges', 'pipe-fittings', 'flow-meter', 'cargo-skip', 'torque-wrench'],
    image: 'images/services/fabrication.webp',
    imageAlt: 'Representative image: gloved welder joining steel plate during fabrication',
    cue: 'WELD · SPOOL · INSTALL',
  },
  {
    id: 'inspection',
    no: '04',
    title: 'Inspection & Asset Integrity',
    short: 'Inspection, non-destructive testing, tank inspection and recalibration, pressure testing and equipment integrity activities.',
    problem: 'Need for equipment, tank and structural inspections.',
    overview: 'We support asset-integrity programmes through inspection, NDT, storage-tank inspection and recalibration, nitrogen purging, leak and pressure testing, and load testing of lifting points.',
    scope: ['Storage tank inspection and recalibration', 'Non-destructive testing (NDT) of welds and wall thickness', 'Nitrogen purging, leak and pressure testing', 'Padeye pull testing'],
    activities: ['Crude oil storage tank inspection and recalibration', 'Nitrogen purging and leak testing', 'NDT inspection and padeye pull testing', 'Calibration using certified gauges and fittings'],
    equipment: ['ndt-instrument', 'pressure-gauge', 'pressure-transmitter', 'nitrogen-cylinders', 'pressure-regulator', 'level-switch', 'gas-detector', 'storage-tank'],
    image: 'images/services/inspection.webp',
    imageAlt: 'Representative image: Nigerian engineer in a blue hard hat on site at an electrical substation',
    cue: 'NDT · UT · LEAK TEST',
  },
  {
    id: 'coating',
    no: '05',
    title: 'Industrial Cleaning & Protective Coating',
    short: 'Surface preparation, sandblasting, tank cleaning, structural painting, corrosion protection and protective coatings.',
    problem: 'Corrosion, surface deterioration and contaminated tanks.',
    overview: 'We support industrial cleaning and corrosion protection: tank cleaning, abrasive blasting, and the application of protective coating systems to tanks, pipes, structural members and buildings.',
    scope: ['Storage and water tank cleaning', 'Abrasive (sand) blasting to specified surface profile', 'Protective coating application', 'Structural and building painting'],
    activities: ['Tank cleaning and blasting', 'Sandblasting and painting of pipes and structural members', 'Water tank and generator house painting', 'Safe atmosphere control with gas detection and ATEX ventilation'],
    equipment: ['blasting-unit', 'air-compressor', 'coating-sprayer', 'protective-coating', 'pneumatic-pump', 'gas-detector', 'atex-fan', 'storage-tank'],
    image: 'images/services/coating.webp',
    imageAlt: 'Representative image: operator in full blast suit and hood abrasive blasting a surface',
    cue: 'BLAST · PRIME · COAT',
  },
  {
    id: 'logistics',
    no: '06',
    title: 'Logistics & Facility Support',
    short: 'Industrial material movement, equipment relocation, facility remediation, warehouse maintenance and related operational support.',
    problem: 'Equipment movement, relocation and facility upkeep.',
    overview: 'We support the movement of industrial materials and equipment, relocation of site units, facility remediation and warehouse procurement and maintenance.',
    scope: ['Equipment and site-unit relocation', 'Industrial material movement', 'Facility remediation', 'Warehouse procurement and maintenance support'],
    activities: ['Porta cabin relocation', 'Warehouse procurement and maintenance support', 'Facility remediation activities', 'Supply of consumables and chemicals'],
    equipment: ['porta-cabin', 'cargo-skip', 'industrial-chemicals', 'mechanical-toolset'],
    image: 'images/services/logistics.webp',
    imageAlt: 'Representative image: fabricated steel structure being loaded onto a trailer by forklift',
    cue: 'MOVE · RELOCATE · MAINTAIN',
  },
];

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s])) as Record<ServiceId, Service>;
