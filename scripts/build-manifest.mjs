// Writes public/images/manifest.json: every image slot with purpose, subject, representation rule, size and status.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const src = JSON.parse(fs.readFileSync(path.join(root, 'scripts/image-sources.json'), 'utf8'));
const peopleSlots = { 'images/about/procurement.webp': 'Black African procurement officer reviewing RFQ documents in an office/warehouse, smart PPE', 'images/about/maintenance.webp': 'Black African technician in coveralls, hard hat and gloves servicing a compressor or pump', 'images/about/coordination.webp': 'Black African project engineers in hard hats and hi-vis reviewing drawings on site', 'images/markets/oilfield-services.webp': 'Black African oilfield crew in full PPE working with technical equipment', 'images/services/inspection.webp': 'Black African NDT technician in PPE performing ultrasonic testing on a pipe weld' };
const slots = Object.entries(src).map(([p, s]) => {
  const purpose = p.split('/')[1];
  return {
    path: p, purpose, subject: s.title, source: s.page, license: s.license,
    targetSize: purpose === 'scenes' ? '2560/1280/768 px wide WebP' : '1200/600 px wide WebP',
    peopleRepresentation: peopleSlots[p] ? (s.license === 'Pexels License' ? 'Black African / Black professionals in PPE (Pexels photograph, reviewed)' : 'Black African professionals in correct PPE (upgrade target)') : 'No people required',
    photographer: s.license === 'Pexels License' ? s.artist : undefined,
    status: peopleSlots[p] && s.license !== 'Pexels License' ? 'placeholder' : 'final',
    upgradeBrief: peopleSlots[p] || undefined,
  };
});
fs.writeFileSync(path.join(root, 'public/images/manifest.json'), JSON.stringify({ generated: new Date().toISOString().slice(0, 10), slots }, null, 2));
console.log('manifest:', slots.length, 'slots');
