// npm run check → fails if any catalogue/service/market/about image is missing, lacks alt text,
// if services share an image without allowSharedImage, or if a service references unknown equipment.
import fs from 'node:fs';
import path from 'node:path';
import { equipment, equipmentById } from '../src/data/equipment';
import { services } from '../src/data/services';
import { markets } from '../src/data/markets';
import { aboutTiles } from '../src/data/about';
import { mandates } from '../src/data/mandates';
import { scenes } from '../src/data/scenes';

const pub = path.resolve(import.meta.dirname, '../public');
const errors: string[] = [];
const exists = (p: string) => fs.existsSync(path.join(pub, p));

for (const e of equipment) {
  if (!exists(e.image)) errors.push(`equipment "${e.id}": missing image ${e.image}`);
  if (!e.imageAlt?.trim()) errors.push(`equipment "${e.id}": missing alt text`);
  if (!e.description?.trim() || !e.application?.trim()) errors.push(`equipment "${e.id}": missing description/application`);
  if (!e.imageSource || !e.imageLicense) errors.push(`equipment "${e.id}": missing image source/licence`);
}
for (const s of services) {
  if (!exists(s.image)) errors.push(`service "${s.id}": missing image ${s.image}`);
  if (!s.imageAlt?.trim()) errors.push(`service "${s.id}": missing alt text`);
  for (const id of s.equipment) if (!equipmentById[id]) errors.push(`service "${s.id}": unknown equipment id "${id}"`);
}
const byImg = new Map<string, string[]>();
for (const s of services) if (!s.allowSharedImage) byImg.set(s.image, [...(byImg.get(s.image) || []), s.id]);
for (const [img, ids] of byImg) if (ids.length > 1) errors.push(`services ${ids.join(', ')} share image ${img} without allowSharedImage`);
const mImgs = new Set<string>();
for (const m of markets) {
  if (!exists(m.image)) errors.push(`market "${m.id}": missing image ${m.image}`);
  if (!m.imageAlt?.trim()) errors.push(`market "${m.id}": missing alt text`);
  if (mImgs.has(m.image)) errors.push(`market "${m.id}": image not distinct`);
  mImgs.add(m.image);
}
for (const t of aboutTiles) {
  if (!exists(t.image)) errors.push(`about tile "${t.id}": missing image ${t.image}`);
  if (!t.imageAlt?.trim()) errors.push(`about tile "${t.id}": missing alt text`);
}
for (const m of mandates) for (const id of m.equipment) if (!equipmentById[id]) errors.push(`mandate "${m.id}": unknown equipment id "${id}"`);
for (const s of scenes) for (const w of [768, 1280, 2560]) if (!exists(`${s.base}-${w}.webp`)) errors.push(`scene ${s.id}: missing ${s.base}-${w}.webp`);

if (errors.length) {
  console.error(`✖ check-assets: ${errors.length} problem(s)\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✔ check-assets: ${equipment.length} equipment, ${services.length} services, ${markets.length} markets, ${aboutTiles.length} tiles, ${scenes.length} scenes, all with images and alt text`);
