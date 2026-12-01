// Optional: when PEXELS_API_KEY is set in .env, download people-photo candidates for the placeholder
// slots into .cache/pexels/<slot>/ for human review (never hotlinked). Pick one per slot, then add it to
// scripts/image-sources.json (url, page, license "Pexels License", artist) and run `npm run images`.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const env = fs.existsSync(path.join(root, '.env')) ? fs.readFileSync(path.join(root, '.env'), 'utf8') : '';
const key = process.env.PEXELS_API_KEY || env.match(/^PEXELS_API_KEY=(.+)$/m)?.[1]?.trim();
if (!key) { console.error('PEXELS_API_KEY not set; skipping. See docs/image-prompts.md'); process.exit(0); }

const slots = {
  'about-procurement': 'black woman procurement warehouse hard hat',
  'about-maintenance': 'black technician hard hat compressor maintenance',
  'about-coordination': 'african engineers hard hat site plans',
  'markets-oilfield-services': 'african oil worker coveralls hard hat',
  'services-inspection': 'black engineer inspection pipe hard hat',
};
for (const [slot, q] of Object.entries(slots)) {
  const r = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=6&orientation=landscape`, { headers: { Authorization: key } });
  const d = await r.json();
  const dir = path.join(root, '.cache/pexels', slot);
  fs.mkdirSync(dir, { recursive: true });
  const meta = [];
  for (const p of d.photos || []) {
    const img = await fetch(p.src.large2x);
    fs.writeFileSync(path.join(dir, `${p.id}.jpg`), Buffer.from(await img.arrayBuffer()));
    meta.push({ id: p.id, url: p.src.original, page: p.url, artist: p.photographer, license: 'Pexels License', alt: p.alt });
  }
  fs.writeFileSync(path.join(dir, 'candidates.json'), JSON.stringify(meta, null, 2));
  console.log(slot, meta.length);
}
