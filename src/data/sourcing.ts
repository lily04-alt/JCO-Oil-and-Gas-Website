/**
 * "Equipment we source": the eleven product families shown as a photo gallery in Our Services.
 * Photos are representative stock images (Unsplash Licence), not photos of JCO jobs or stock;
 * credits live in image-credits.json and IMAGE_MANIFEST.md. `typicalUse` is general industry
 * usage, not a claim about specific JCO supplies. [CONFIRM WITH JCO]: the list of families.
 */
export type SourcingItem = { id: string; title: string; typicalUse: string; image: string; imageAlt: string };

export const sourcing: SourcingItem[] = [
  { id: 'valves', title: 'Valves', typicalUse: 'Isolating, regulating and protecting flow in process, utility and pipeline systems.', image: 'images/sourcing/valves.webp', imageAlt: 'White pipework with red valve handwheels' },
  { id: 'flanges', title: 'Flanges & fittings', typicalUse: 'Joining pipe, valves and equipment into bolted, maintainable connections.', image: 'images/sourcing/flanges.webp', imageAlt: 'Green-painted pipe spool with bolted flanges and an expansion bellows' },
  { id: 'pumps', title: 'Pumps', typicalUse: 'Transferring crude, water, chemicals and fuel between tanks, units and loading points.', image: 'images/sourcing/pumps.webp', imageAlt: 'Blue pump sets and drive units in a plant room' },
  { id: 'compressors', title: 'Compressors', typicalUse: 'Supplying instrument and plant air, and boosting gas pressure for process use.', image: 'images/sourcing/compressors.webp', imageAlt: 'Close-up of blue industrial rotating machinery with an intake filter' },
  { id: 'generators', title: 'Generators', typicalUse: 'Prime and standby power for sites, camps, offices and critical equipment.', image: 'images/sourcing/generators.webp', imageAlt: 'White canopied diesel generator set beside wall-mounted electrical panels' },
  { id: 'tanks', title: 'Storage tanks & vessels', typicalUse: 'Holding crude, products, water and chemicals at terminals, depots and plants.', image: 'images/sourcing/tanks.webp', imageAlt: 'Large white storage tank at a terminal under a blue sky' },
  { id: 'instrumentation', title: 'Instrumentation', typicalUse: 'Measuring pressure, temperature, level and flow so plant runs safely and on spec.', image: 'images/sourcing/instrumentation.webp', imageAlt: 'Pressure gauges mounted on industrial valves' },
  { id: 'hydraulics', title: 'Hydraulics & consumables', typicalUse: 'Hoses, cylinders, seals, filters and spares that keep machinery working between overhauls.', image: 'images/sourcing/hydraulics.webp', imageAlt: 'Hydraulic cylinder and hoses on yellow machinery' },
  { id: 'lifting', title: 'Lifting & rigging gear', typicalUse: 'Slings, shackles, hoists and certified gear for safe lifts on land and offshore.', image: 'images/sourcing/lifting.webp', imageAlt: 'Offshore construction vessel with a heavy-lift crane at sea' },
  { id: 'fire-safety', title: 'Fire & safety systems', typicalUse: 'Extinguishers, detection and suppression equipment for facilities and work sites.', image: 'images/sourcing/fire-safety.webp', imageAlt: 'Row of red fire extinguishers on a green wall' },
  { id: 'ppe', title: 'PPE', typicalUse: 'Hard hats, gloves, eyewear, coveralls and footwear for crews on site.', image: 'images/sourcing/ppe.webp', imageAlt: 'Worker in a hard hat, safety glasses and gloves' },
];

/** Procurement • Engineering • Construction: which service pages each pillar leads to. [CONFIRM WITH JCO] */
export const pillars = [
  { id: 'procurement', label: 'Procurement', href: '#/services/procurement', services: ['procurement', 'logistics'] },
  { id: 'engineering', label: 'Engineering', href: '#/services/inspection', services: ['inspection', 'maintenance'] },
  { id: 'construction', label: 'Construction', href: '#/services/fabrication', services: ['fabrication', 'coating'] },
] as const;
