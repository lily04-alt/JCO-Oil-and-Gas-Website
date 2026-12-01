// Single equipment / materials catalogue (brief §6).
// Services, tiles and detail views reference items ONLY by `id`.
// Images live at public/images/equipment/<id>.webp and are verified by scripts/check-assets.ts.
import credits from './image-credits.json';

export type EquipmentCategory =
  | 'valves'
  | 'pumps'
  | 'compressors'
  | 'hydraulics'
  | 'instrumentation'
  | 'electrical-safety'
  | 'tools-materials'
  | 'site-equipment'
  | 'chemicals';

export const equipmentCategories: { id: EquipmentCategory; code: string; name: string; blurb: string }[] = [
  { id: 'valves', code: 'A', name: 'Valves & Flow Control', blurb: 'Solenoid, control and start-up valves, regulators, pressure fittings and valve spares.' },
  { id: 'pumps', code: 'B', name: 'Pumps & Fluid Transfer', blurb: 'Fuel transfer, pneumatic and centrifugal pumps, couplings and replacement parts.' },
  { id: 'compressors', code: 'C', name: 'Compressors & Mechanical', blurb: 'Industrial compressors, diesel engines, heaters and mechanical spares.' },
  { id: 'hydraulics', code: 'D', name: 'Hydraulic Equipment', blurb: 'Hydraulic and tensioner hoses, couplings, bolting tools, seal kits and mechanical seals.' },
  { id: 'instrumentation', code: 'E', name: 'Instrumentation & Measurement', blurb: 'Pressure sensors, gauges, flow meters, level switches, calibration fittings and NDT instruments.' },
  { id: 'electrical-safety', code: 'F', name: 'Electrical & Safety', blurb: 'ATEX extractor fans, smoke and gas detection, fire-alarm components, cable glands and battery storage.' },
  { id: 'tools-materials', code: 'G', name: 'Tools & Engineering Materials', blurb: 'Mechanical tool sets, pipe, flanges, fittings, couplings and laboratory equipment.' },
  { id: 'site-equipment', code: 'S', name: 'Site, Surface-Prep & Fabrication', blurb: 'Welding, blasting and coating equipment, storage-tank assets and site units.' },
  { id: 'chemicals', code: 'H', name: 'Chemicals & Specialist Materials', blurb: 'Industrial chemicals, maintenance consumables and project-specific process materials.' },
];

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  description: string; // what it is
  application: string; // what it is used for
  image: string;
  imageAlt: string;
  imageSource: string;
  imageLicense: string;
  imageCredit: string;
}

type Raw = Omit<Equipment, 'image' | 'imageSource' | 'imageLicense' | 'imageCredit'>;

const raw: Raw[] = [
  // A · Valves & flow control
  { id: 'solenoid-valve', name: 'Solenoid Valve (SOV)', category: 'valves', description: 'An electrically actuated valve: a coil energises a plunger to open or close flow in milliseconds.', application: 'Remote shut-off, actuator pilot control and automated process isolation on fuel, air and gas lines.', imageAlt: 'Solenoid valve coil mounted on a brass valve body' },
  { id: 'control-valve', name: 'Actuated Control & Start-up Valve', category: 'valves', description: 'A process valve fitted with a pneumatic or electric actuator and positioner to modulate or isolate flow.', application: 'Throttling and start-up duty, flow and pressure control, and emergency isolation on process lines.', imageAlt: 'Pneumatic actuator with position indicator mounted on a large blue pipeline valve' },
  { id: 'pressure-regulator', name: 'Pressure Regulator', category: 'valves', description: 'A self-acting valve that reduces a high, variable inlet pressure to a stable, set outlet pressure.', application: 'Gas supply trains, instrument air, nitrogen purging and calibration rigs.', imageAlt: 'Several gas pressure regulators with dual pressure gauges' },

  // B · Pumps & fluid transfer
  { id: 'centrifugal-pump', name: 'Centrifugal Pump', category: 'pumps', description: 'A motor-driven pump that uses a rotating impeller to move liquid continuously at high flow rates.', application: 'Water, crude and product transfer, cooling circuits and general process duty.', imageAlt: 'Blue electric centrifugal pumps installed on pipework with a pressure gauge' },
  { id: 'pneumatic-pump', name: 'Air-Operated Diaphragm (Pneumatic) Pump', category: 'pumps', description: 'A compressed-air-driven double-diaphragm pump with no electrical parts, able to run dry and handle solids.', application: 'Sludge, slurry and chemical transfer, tank cleaning and drum decanting in hazardous areas.', imageAlt: 'White air-operated double-diaphragm pump with yellow guard installed on site' },
  { id: 'fuel-transfer-pump', name: 'ATEX Fuel Transfer Pump', category: 'pumps', description: 'A positive-displacement (gear or vane) pump, supplied ATEX-certified for explosive atmospheres where specified (cutaway shown).', application: 'Diesel and fuel transfer between storage, bowsers, generators and equipment (e.g. around 100 L/min class units).', imageAlt: 'Cutaway of a blue positive-displacement transfer pump showing its rotor and shaft' },
  { id: 'mechanical-seal', name: 'Mechanical Seal', category: 'pumps', description: 'A precision seal of rotating and stationary faces that stops leakage where a shaft passes through a pump casing.', application: 'Pump overhauls and leak prevention on process, fuel and water pumps.', imageAlt: 'Pump mechanical seal components with polished seal faces' },

  // C · Compressors & mechanical
  { id: 'air-compressor', name: 'Portable Rotary-Screw Air Compressor', category: 'compressors', description: 'A towable, diesel-driven rotary-screw compressor delivering a continuous supply of compressed air.', application: 'Powering blasting units, pneumatic pumps and air tools at remote sites and offshore bases.', imageAlt: 'Green towable portable air compressor parked on a site' },
  { id: 'diesel-engine', name: 'Industrial Diesel Engine', category: 'compressors', description: 'A heavy-duty diesel engine (Cummins and equivalent makes, as specified) used as a prime mover.', application: 'Generator sets, pump drives, compressors and replacement engines for plant equipment.', imageAlt: 'Large industrial diesel engine on a skid' },
  { id: 'industrial-heater', name: 'Industrial Heater', category: 'compressors', description: 'A fuel-fired or electric heating unit producing process or space heat in industrial facilities.', application: 'Process heating, equipment warm-up, drying and site heating requirements.', imageAlt: 'Portable industrial radiant heater on a wheeled frame' },

  // D · Hydraulics
  { id: 'hydraulic-hose', name: 'High-Pressure Hydraulic & Tensioner Hoses', category: 'hydraulics', description: 'Steel-wire-reinforced hoses rated for very high working pressures, supplied with crimped end fittings.', application: 'Hydraulic power units, bolt-tensioning systems, loading/unloading equipment and mobile plant.', imageAlt: 'Coiled high-pressure hydraulic hoses connected to a hydraulic cylinder' },
  { id: 'hose-coupling', name: 'Hydraulic Hose Couplings', category: 'hydraulics', description: 'Threaded and quick-connect couplings that join hoses to pumps, tools and manifolds without leaks.', application: 'Hose assembly, tool connection and replacement of worn couplings on hydraulic circuits.', imageAlt: 'Steel hydraulic hose couplings and ferrules' },
  { id: 'torque-wrench', name: 'Hydraulic Torque Wrench / Bolt Tensioner', category: 'hydraulics', description: 'A hydraulically powered bolting tool that applies precise, controlled torque or tension to large fasteners.', application: 'Flange make-up, pipeline and pressure-vessel bolting, and turbine or compressor maintenance.', imageAlt: 'Square-drive hydraulic torque wrench with hose connections' },
  { id: 'cylinder-seal-kit', name: 'Hydraulic Cylinder Seal Kit', category: 'hydraulics', description: 'A matched set of piston seals, rod seals, wipers and O-rings for a specific hydraulic cylinder.', application: 'Cylinder rebuilds and leak repair on cranes, loaders and hydraulic plant.', imageAlt: 'Assorted hydraulic O-rings and seals' },

  // E · Instrumentation & measurement
  { id: 'pressure-transmitter', name: 'Pressure Sensor / Transmitter', category: 'instrumentation', description: 'An electronic instrument that converts process pressure into a standard signal for control systems.', application: 'Process monitoring, safety trips and control loops on pipelines, vessels and pumps.', imageAlt: 'Digital pressure transmitter display reading in bar' },
  { id: 'pressure-gauge', name: 'Pressure Gauges & Calibration Fittings', category: 'instrumentation', description: 'Dial pressure gauges plus the adaptors, test points and fittings used to verify instruments against a reference.', application: 'Pressure testing, tank recalibration rigs, leak testing and routine instrument checks.', imageAlt: 'Dial pressure gauge fitted to a pipe connection' },
  { id: 'flow-meter', name: 'Flow Meter', category: 'instrumentation', description: 'An inline instrument that measures the volume or mass of fluid passing through a pipe.', application: 'Custody transfer, process metering and new flow-meter installations on pipelines.', imageAlt: 'Electronic flow meter with digital display installed in a stainless instrument panel' },
  { id: 'level-switch', name: 'Level Switch / Level Sensor', category: 'instrumentation', description: 'A float, vibrating or probe-type device that detects liquid level at a set point.', application: 'Tank high/low alarms, overfill protection and pump control.', imageAlt: 'Cable float level switch opened to show its switch mechanism' },
  { id: 'ndt-instrument', name: 'Ultrasonic NDT / Thickness Gauge', category: 'instrumentation', description: 'A hand-held ultrasonic instrument that measures wall thickness and detects flaws without damaging the part.', application: 'Tank shell and pipe wall surveys, weld inspection and corrosion monitoring.', imageAlt: 'Ultrasonic flaw detector showing an A-scan trace' },

  // F · Electrical & safety
  { id: 'gas-detector', name: 'Portable Gas Detector', category: 'electrical-safety', description: 'A personal or area monitor that alarms on flammable gas, H₂S, CO or low oxygen.', application: 'Confined-space entry, tank cleaning, hot-work permits and leak surveys.', imageAlt: 'Portable multi-gas detector' },
  { id: 'smoke-detector', name: 'Smoke Detector', category: 'electrical-safety', description: 'An optical or ionisation device that senses smoke and signals the fire-alarm panel.', application: 'Fire detection in control rooms, offices, warehouses and plant buildings.', imageAlt: 'Ceiling-mounted optical smoke detector' },
  { id: 'fire-alarm-panel', name: 'Fire Alarm Control Components', category: 'electrical-safety', description: 'Control panels, call points, sounders and modules that make up a building fire-alarm system.', application: 'Fire-alarm servicing, maintenance and component replacement.', imageAlt: 'Fire alarm control panel mounted on a wall' },
  { id: 'atex-fan', name: 'ATEX Extractor Fan', category: 'electrical-safety', description: 'A centrifugal or axial extractor fan, supplied explosion-protected (ATEX) for zones where flammable vapours may be present.', application: 'Ventilating tanks during cleaning, pump rooms, battery rooms and hazardous enclosures.', imageAlt: 'Industrial centrifugal extractor fan with motor and ducting' },
  { id: 'cable-gland', name: 'Cable Glands', category: 'electrical-safety', description: 'Threaded fittings that seal, earth and secure a cable where it enters an electrical enclosure.', application: 'Hazardous-area (Ex) electrical installations, instrument wiring and motor terminations.', imageAlt: 'Grey cable glands of several sizes' },
  { id: 'battery-storage', name: 'Solar Battery Energy Storage', category: 'electrical-safety', description: 'Battery modules, inverters and racks that store solar or grid energy for later use.', application: 'Back-up power for facilities and hybrid solar installations.', imageAlt: 'Aerial view of a battery energy storage installation beside a solar farm' },

  // G · Tools & engineering materials
  { id: 'mechanical-toolset', name: 'Mechanical Tool Sets', category: 'tools-materials', description: 'Professional socket, spanner and hand-tool kits for mechanical maintenance crews.', application: 'Routine maintenance, equipment overhaul and installation work.', imageAlt: 'Socket wrench set laid out in a case' },
  { id: 'flanges', name: 'Pipe Flanges & Bolting', category: 'tools-materials', description: 'Forged steel flanges with studs, nuts and gaskets that join pipe sections and equipment.', application: 'Pipeline construction, spool fabrication and valve or pump installation.', imageAlt: 'Bolted steel pipe flange connection' },
  { id: 'pipe-fittings', name: 'Pipe Fittings', category: 'tools-materials', description: 'Elbows, tees, reducers, unions and threaded fittings in carbon and stainless steel.', application: 'Pipework modifications, instrument hook-ups and new installations.', imageAlt: 'Steel pipe elbow fittings' },
  { id: 'camlock-coupling', name: 'Camlock (Cam & Groove) Couplings', category: 'tools-materials', description: 'Quick-connect couplings that lock with two cam arms for fast, tool-free hose connection.', application: 'Fuel, water and chemical transfer hoses, tank trucks and pump connections.', imageAlt: 'Camlock cam and groove hose couplings' },
  { id: 'line-pipe', name: 'Line Pipe & Pipe Spools', category: 'tools-materials', description: 'Steel line pipe and shop-fabricated spools (pipe, flanges and fittings welded as one unit).', application: 'Pipeline fabrication, tie-ins and replacement of corroded sections.', imageAlt: 'Coated steel line pipe laid out along a pipeline right-of-way' },
  { id: 'lab-equipment', name: 'Laboratory Equipment', category: 'tools-materials', description: 'Instruments and glassware for sampling and analysing fuels, water and process fluids.', application: 'Quality control, sample testing and site laboratories.', imageAlt: 'Microscope, test tubes and flasks of laboratory equipment' },

  // S · Site, surface-prep & fabrication equipment
  { id: 'welding-equipment', name: 'Welding Equipment', category: 'site-equipment', description: 'Arc-welding power sources, torches and consumables used to join steel.', application: 'Pipeline and structural fabrication, skip fabrication and repair welding.', imageAlt: 'Welding power sources and wire feeders at a welding station' },
  { id: 'blasting-unit', name: 'Abrasive Blasting Unit', category: 'site-equipment', description: 'A pressure blast pot that propels abrasive media through a hose and nozzle using compressed air.', application: 'Removing rust and old coatings from tanks, pipes and structures before painting.', imageAlt: 'Operator in protective suit abrasive blasting a steel surface' },
  { id: 'coating-sprayer', name: 'Coating Spray Guns & Spray Equipment', category: 'site-equipment', description: 'Industrial spray guns and airless or conventional spray units that apply paint in even, controlled films.', application: 'Applying primers, epoxies and topcoats to tanks, pipework and structural steel.', imageAlt: 'Industrial paint spray gun with gravity-feed cup' },
  { id: 'protective-coating', name: 'Protective Coating Materials', category: 'site-equipment', description: 'Industrial primers, epoxy and polyurethane systems that protect steel from corrosion.', application: 'Corrosion protection for tanks, pipes, generator houses and structural members.', imageAlt: 'Spherical storage tank surrounded by access scaffolding for coating work' },
  { id: 'storage-tank', name: 'Storage Tanks', category: 'site-equipment', description: 'Large welded-steel tanks that hold crude oil, fuel, water or chemicals at terminals and facilities.', application: 'Assets JCO supports through inspection, recalibration, cleaning, blasting and repair.', imageAlt: 'White steel storage tanks with external stair under a blue sky' },
  { id: 'nitrogen-cylinders', name: 'Nitrogen Cylinders & Purge Manifold', category: 'site-equipment', description: 'High-pressure nitrogen cylinders and manifolds used to supply inert gas.', application: 'Nitrogen purging and leak testing of tanks, pipelines and vessels.', imageAlt: 'Gas cylinder fitted with a two-gauge pressure regulator' },
  { id: 'cargo-skip', name: 'Cargo & Waste Skips', category: 'site-equipment', description: 'Fabricated steel containers for lifting cargo and collecting waste.', application: 'Offshore and onshore cargo handling and site waste management.', imageAlt: 'Galvanised steel skip container' },
  { id: 'porta-cabin', name: 'Porta Cabins', category: 'site-equipment', description: 'Transportable site offices and accommodation units.', application: 'Site offices, stores and welfare units, including relocation between sites.', imageAlt: 'White containerised site office cabin' },

  // H · Chemicals
  { id: 'industrial-chemicals', name: 'Industrial Chemicals & Consumables', category: 'chemicals', description: 'Process chemicals, cleaning agents and maintenance consumables supplied in drums and IBCs.', application: 'Tank cleaning, treatment, maintenance and project-specific process needs.', imageAlt: 'Steel chemical drums stored outdoors' },
];

type Credit = { source: string; license: string; credit: string };
const creditMap = credits as Record<string, Credit>;

export const equipment: Equipment[] = raw.map((e) => {
  const image = `images/equipment/${e.id}.webp`;
  const c = creditMap[image];
  return { ...e, image, imageSource: c?.source ?? '', imageLicense: c?.license ?? '', imageCredit: c?.credit ?? '' };
});

export const equipmentById = Object.fromEntries(equipment.map((e) => [e.id, e])) as Record<string, Equipment>;

export function getEquipment(ids: string[]): Equipment[] {
  return ids.map((id) => {
    const e = equipmentById[id];
    if (!e) throw new Error(`Unknown equipment id: ${id}`);
    return e;
  });
}
