import type { ServiceId } from './services';

export interface Market {
  id: string;
  no: string;
  title: string;
  line: string;
  image: string;
  imageAlt: string;
  segments: string[];
  needs: string[];
  howWeHelp: { service: ServiceId; text: string }[];
  buyers: string[];
}

// Five priority markets. Oil & gas is the primary market; the others are adjacent markets and
// are NOT presented as established customer relationships.
export const markets: Market[] = [
  {
    id: 'oil-gas-operators',
    no: '01',
    title: 'Oil and Gas Operators',
    line: 'Keeping production facilities, flowstations and wellhead sites supplied, maintained and inspected.',
    image: 'images/markets/oil-gas-operators.webp',
    imageAlt: 'Representative image: offshore oil and gas production platform in open sea',
    segments: ['Exploration and production companies', 'Onshore and offshore operators', 'Pipeline operators'],
    needs: ['Fast sourcing of critical spares to avoid deferred production', 'Valves, regulators and instrumentation to specification (e.g. ATEX, API)', 'Tank, vessel and pipeline integrity work', 'Corrosion control on exposed structures'],
    howWeHelp: [
      { service: 'procurement', text: 'Quote and source valves, pumps, instrumentation and consumables against your part numbers and standards.' },
      { service: 'inspection', text: 'Support tank inspection, NDT, purging and leak testing on production assets.' },
      { service: 'coating', text: 'Blasting and protective coating of pipes, structures and tanks.' },
    ],
    buyers: ['Procurement & supply chain managers', 'Asset integrity managers', 'Operations managers'],
  },
  {
    id: 'oilfield-services',
    no: '02',
    title: 'Oilfield Services and Engineering Contractors',
    line: 'A responsive supply and support partner for field crews, equipment fleets and engineering scopes.',
    image: 'images/markets/oilfield-services.webp',
    imageAlt: 'Representative image: Nigerian technical crew in coveralls and hard hats at a vehicle workshop',
    segments: ['Oilfield service contractors', 'Oil and gas engineering companies', 'Mechanical contractors'],
    needs: ['Hydraulic hoses, couplings, seal kits and bolting tools', 'Compressors, engines and spares for equipment fleets', 'Fabricated skips and structural items', 'Subcontract support on maintenance scopes'],
    howWeHelp: [
      { service: 'procurement', text: 'Supply hydraulic, mechanical and compressor equipment and spares to keep fleets working.' },
      { service: 'fabrication', text: 'Fabricate cargo and waste skips and structural components.' },
      { service: 'maintenance', text: 'Support compressor, pump and hydraulic maintenance.' },
    ],
    buyers: ['Maintenance managers', 'Engineering managers', 'Project managers'],
  },
  {
    id: 'refining-petrochem',
    no: '03',
    title: 'Refineries, Petrochemical Plants and Tank Farm Operators',
    line: 'Integrity, cleaning, coating and supply support for process units and storage assets.',
    image: 'images/markets/refining-petrochem.webp',
    imageAlt: 'Representative image: aerial view of a refinery with process units and storage tanks',
    segments: ['Petroleum refineries', 'Petrochemical and process plants', 'Storage terminals and tank farms'],
    needs: ['Tank inspection, recalibration and cleaning', 'Abrasive blasting and protective coating', 'Gas detection and ATEX ventilation for safe entry', 'Instrumentation and level protection'],
    howWeHelp: [
      { service: 'inspection', text: 'Tank inspection and recalibration, NDT, nitrogen purging and leak testing.' },
      { service: 'coating', text: 'Tank cleaning, blasting and coating with controlled atmospheres.' },
      { service: 'procurement', text: 'Level switches, gauges, detectors and process spares sourced to specification.' },
    ],
    buyers: ['Plant managers', 'HSE managers', 'Asset integrity managers'],
  },
  {
    id: 'power-manufacturing',
    no: '04',
    title: 'Power Generation and Industrial Manufacturing Companies',
    line: 'Engines, compressors, spares and facility support that keep plants and production lines running.',
    image: 'images/markets/power-manufacturing.webp',
    imageAlt: 'Representative image: gas turbine power plant at golden hour',
    segments: ['Independent power producers and generation companies', 'Manufacturing and processing plants', 'Battery storage and solar projects'],
    needs: ['Diesel engines, generator and compressor spares', 'Fire-alarm and detection maintenance', 'Generator-house and structural painting', 'Solar battery storage equipment'],
    howWeHelp: [
      { service: 'procurement', text: 'Diesel engines, heaters, compressors and battery-storage equipment sourced on request.' },
      { service: 'maintenance', text: 'Equipment servicing and fire-alarm maintenance support.' },
      { service: 'coating', text: 'Painting of generator houses, water tanks and plant structures.' },
    ],
    buyers: ['Plant managers', 'Maintenance managers', 'Operations managers'],
  },
  {
    id: 'epc-contractors',
    no: '05',
    title: 'EPC Contractors and Industrial Project Management Companies',
    line: 'Procurement, fabrication and site support that slot into your project schedule.',
    image: 'images/markets/epc-contractors.webp',
    imageAlt: 'Representative image: pipeline construction with excavator alongside welded line pipe',
    segments: ['EPC contractors', 'Pipeline construction companies', 'Civil, structural and installation contractors'],
    needs: ['Bulk materials: pipe, flanges, fittings and consumables', 'Pipe-spool and structural fabrication', 'Metering and instrument installation', 'Site logistics and relocation of site units'],
    howWeHelp: [
      { service: 'procurement', text: 'Material take-off (MTO) based sourcing of pipe, flanges, fittings and instruments.' },
      { service: 'fabrication', text: 'Pipeline fabrication, flow-meter installation and structural items.' },
      { service: 'logistics', text: 'Porta-cabin relocation and material movement on site.' },
    ],
    buyers: ['EPC procurement leads', 'Project managers', 'Construction managers'],
  },
];

export const marketById = Object.fromEntries(markets.map((m) => [m.id, m])) as Record<string, Market>;
