// npm run check:images → fails if any photo on the site repeats another one.
// 1. Perceptual check: a 64-bit difference hash (dHash) of every photo under public/images
//    (brand artwork excluded). Size variants of the same file (name-600.webp, name-1280.webp…)
//    are grouped; any two different groups closer than THRESHOLD bits are reported as repeats.
// 2. Source check: no two entries in src/data/image-credits.json may point at the same source URL.
// 3. Every gallery photo in src/data/sourcing.ts must exist and have a credits entry.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import credits from '../src/data/image-credits.json';
import { sourcing } from '../src/data/sourcing';

const THRESHOLD = 6;
const root = path.resolve(import.meta.dirname, '../public/images');
const errors: string[] = [];

const walk = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'brand' ? [] : walk(p);
    return /\.(webp|jpe?g|png|avif)$/i.test(e.name) ? [p] : [];
  });

async function dhash(file: string): Promise<bigint> {
  const px = await sharp(file).greyscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer();
  let h = 0n;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) h = (h << 1n) | (px[y * 9 + x] > px[y * 9 + x + 1] ? 1n : 0n);
  return h;
}
const bits = (n: bigint) => { let c = 0; while (n) { c += Number(n & 1n); n >>= 1n; } return c; };
const group = (f: string) => path.relative(root, f).replace(/\\/g, '/').replace(/-\d{3,4}(?=\.)/, '').replace(/\.\w+$/, '');

const files = walk(root);
const groups = new Map<string, bigint>();
for (const f of files) {
  const g = group(f);
  if (!groups.has(g)) groups.set(g, await dhash(f));
}
const list = [...groups];
for (let i = 0; i < list.length; i++)
  for (let j = i + 1; j < list.length; j++) {
    const d = bits(list[i][1] ^ list[j][1]);
    if (d <= THRESHOLD) errors.push(`possible repeat (${d} bits): ${list[i][0]} ≈ ${list[j][0]}`);
  }

const bySource = new Map<string, string[]>();
for (const [p, c] of Object.entries(credits as Record<string, { source: string }>))
  bySource.set(c.source, [...(bySource.get(c.source) || []), p]);
for (const [src, ps] of bySource) {
  const gs = new Set(ps.map((p) => p.replace(/-\d{3,4}(?=\.)/, '').replace(/\.\w+$/, '')));
  if (gs.size > 1) errors.push(`same source used for ${[...gs].join(', ')}: ${src}`);
}

for (const s of sourcing) {
  if (!fs.existsSync(path.join(root, '..', s.image))) errors.push(`sourcing "${s.id}": missing ${s.image}`);
  if (!(credits as Record<string, unknown>)[s.image]) errors.push(`sourcing "${s.id}": no credits entry for ${s.image}`);
  if (!s.imageAlt.trim()) errors.push(`sourcing "${s.id}": missing alt text`);
}

if (errors.length) {
  console.error(`✖ check-images: ${errors.length} problem(s)\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✔ check-images: ${groups.size} distinct photos (${files.length} files), no repeats; ${bySource.size} unique credited sources`);
