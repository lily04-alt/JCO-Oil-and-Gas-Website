// Project activity records supplied for 2025–2026 (brief §1: only use these).
// IMPORTANT: the source document is headed "Evinfield Limited Project Execution". The relationship
// between Evinfield Limited and JCO is [TO CONFIRM], so the site presents these as
// "project activity records" and never as direct JCO execution. No client names are shown.
import type { ServiceId } from './services';

export interface Mandate {
  id: string;
  year: 2025 | 2026;
  title: string;
  service: ServiceId;
  equipment: string[]; // equipment catalogue ids
}

export const mandatesDisclosure =
  'Activities listed come from the 2025–2026 project activity records supplied for this profile. Client names are withheld, and attribution of each activity to JCO is [TO CONFIRM] before publication.';

export const mandates: Mandate[] = [
  // 2026 · Inspection & asset integrity
  { id: 'm26-tank-recal', year: 2026, title: 'Crude oil storage tank inspection and recalibration', service: 'inspection', equipment: ['storage-tank', 'ndt-instrument', 'pressure-gauge'] },
  { id: 'm26-n2-purge', year: 2026, title: 'Nitrogen purging and leak testing', service: 'inspection', equipment: ['nitrogen-cylinders', 'pressure-regulator', 'pressure-gauge'] },
  { id: 'm26-cal-fittings', year: 2026, title: 'Supply of pressure fittings for calibration', service: 'procurement', equipment: ['pressure-gauge'] },
  // 2026 · Equipment & maintenance
  { id: 'm26-compressor', year: 2026, title: 'Compressor maintenance and coating', service: 'maintenance', equipment: ['air-compressor', 'protective-coating'] },
  { id: 'm26-fuel-pump', year: 2026, title: 'Fuel transfer pump procurement', service: 'procurement', equipment: ['fuel-transfer-pump'] },
  { id: 'm26-engine', year: 2026, title: 'Cummins engine supply', service: 'procurement', equipment: ['diesel-engine'] },
  { id: 'm26-pneumatic', year: 2026, title: 'Pneumatic pump supply', service: 'procurement', equipment: ['pneumatic-pump'] },
  { id: 'm26-fire-alarm', year: 2026, title: 'Fire alarm servicing and maintenance', service: 'maintenance', equipment: ['fire-alarm-panel', 'smoke-detector'] },
  // 2026 · Industrial cleaning & coating
  { id: 'm26-tank-clean', year: 2026, title: 'Tank cleaning and blasting', service: 'coating', equipment: ['storage-tank', 'blasting-unit', 'pneumatic-pump', 'gas-detector', 'atex-fan'] },
  { id: 'm26-painting', year: 2026, title: 'Water tank and generator house painting', service: 'coating', equipment: ['coating-sprayer', 'protective-coating'] },
  { id: 'm26-remediation', year: 2026, title: 'Facility remediation activities', service: 'logistics', equipment: ['industrial-chemicals'] },
  // 2026 · Fabrication & project support
  { id: 'm26-fab-install', year: 2026, title: 'Fabrication and installation activities', service: 'fabrication', equipment: ['welding-equipment', 'line-pipe', 'flanges'] },
  { id: 'm26-porta-cabin', year: 2026, title: 'Porta cabin relocation', service: 'logistics', equipment: ['porta-cabin'] },
  { id: 'm26-warehouse', year: 2026, title: 'Warehouse procurement and maintenance support', service: 'logistics', equipment: ['mechanical-toolset'] },
  { id: 'm26-battery', year: 2026, title: 'Battery storage solar equipment supply', service: 'procurement', equipment: ['battery-storage'] },
  // 2025 · Fabrication, inspection & coating
  { id: 'm25-blast-paint', year: 2025, title: 'Sandblasting and painting of pipes and structural members', service: 'coating', equipment: ['blasting-unit', 'coating-sprayer', 'protective-coating'] },
  { id: 'm25-ndt-padeye', year: 2025, title: 'NDT inspection and padeye pull testing', service: 'inspection', equipment: ['ndt-instrument'] },
  { id: 'm25-pipeline-fm', year: 2025, title: 'Pipeline fabrication and flow-meter installation', service: 'fabrication', equipment: ['line-pipe', 'flanges', 'welding-equipment', 'flow-meter'] },
  { id: 'm25-skips', year: 2025, title: 'Cargo and waste skip fabrication', service: 'fabrication', equipment: ['cargo-skip', 'welding-equipment'] },
  // 2025 · Procurement & equipment supply
  { id: 'm25-comp-heater', year: 2025, title: 'Compressor and heater supply', service: 'procurement', equipment: ['air-compressor', 'industrial-heater'] },
  { id: 'm25-smoke', year: 2025, title: 'Smoke detector supply', service: 'procurement', equipment: ['smoke-detector'] },
  { id: 'm25-tools', year: 2025, title: 'Mechanical tool sets', service: 'procurement', equipment: ['mechanical-toolset'] },
  { id: 'm25-solenoid', year: 2025, title: 'Solenoid valves', service: 'procurement', equipment: ['solenoid-valve'] },
  { id: 'm25-mech-seals', year: 2025, title: 'Mechanical seals', service: 'procurement', equipment: ['mechanical-seal'] },
  { id: 'm25-seal-kits', year: 2025, title: 'Cylinder seal kits', service: 'procurement', equipment: ['cylinder-seal-kit'] },
  { id: 'm25-pump-parts', year: 2025, title: 'Industrial pump parts and couplings', service: 'procurement', equipment: ['centrifugal-pump', 'hose-coupling'] },
];

export const mandateStats = () => {
  const byYear = { 2025: mandates.filter((m) => m.year === 2025).length, 2026: mandates.filter((m) => m.year === 2026).length };
  const equipmentLines = new Set(mandates.flatMap((m) => m.equipment)).size;
  const divisions = new Set(mandates.map((m) => m.service)).size;
  return { total: mandates.length, byYear, equipmentLines, divisions };
};
