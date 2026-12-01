// Downloads each chosen source image (never hotlinked), converts to responsive WebP,
// and writes src/data/image-credits.json + public/images/manifest.json.
// Usage: node scripts/build-images.mjs [--only=<slot-prefix>]
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const sources = JSON.parse(fs.readFileSync(path.join(root, 'scripts/image-sources.json'), 'utf8'));
const rawDir = path.join(root, '.cache/raw');
fs.mkdirSync(rawDir, { recursive: true });
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const UA = 'industrial-site-builder/1.0 (image pipeline)';

const creditsPath = path.join(root, 'src/data/image-credits.json');
const credits = fs.existsSync(creditsPath) ? JSON.parse(fs.readFileSync(creditsPath, 'utf8')) : {};

// Use a standard Wikimedia rendition (much smaller than multi-thousand-pixel originals)
function thumbUrl(url, width, want) {
  url = url.split('?')[0];
  if (!width || width <= want || !url.includes('/wikipedia/commons/')) return url;
  const m = url.match(/^(.*\/wikipedia\/commons)\/(\w\/\w\w)\/([^/]+)$/);
  if (!m) return url;
  return m[1] + '/thumb/' + m[2] + '/' + m[3] + '/' + want + 'px-' + m[3];
}

async function download(url, file) {
  if (fs.existsSync(file) && fs.statSync(file).size > 5000) return;
  for (let k = 0; k < 5; k++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) }).catch(() => ({ ok: false }));
    if (r.ok) { fs.writeFileSync(file, Buffer.from(await r.arrayBuffer())); return; }
    await new Promise((z) => setTimeout(z, 5000 * (k + 1)));
  }
  throw new Error(`download failed ${url}`);
}

for (const [out, s] of Object.entries(sources)) {
  if (only && !out.includes(only)) continue;
  const ext = path.extname(new URL(s.url).pathname) || '.jpg';
  const raw = path.join(rawDir, out.replace(/[\\/]/g, '__') + ext);
  const fetchUrl = thumbUrl(s.url, s.width, out.includes('/scenes/') ? 3840 : 1920);
  try {
    await download(fetchUrl, raw);
    const isScene = out.includes('/scenes/');
    const widths = isScene ? [2560, 1280, 768] : [1200, 600];
    const base = path.join(root, 'public', out.replace(/\.webp$/, ''));
    fs.mkdirSync(path.dirname(base), { recursive: true });
    for (const w of widths) {
      const file = isScene ? `${base}-${w}.webp` : w === 1200 ? `${base}.webp` : `${base}-${w}.webp`;
      let src = raw;
      if (s.blur) {
        const meta = await sharp(raw).metadata();
        const r = { left: Math.round(s.blur.left * meta.width), top: Math.round(s.blur.top * meta.height), width: Math.round(s.blur.width * meta.width), height: Math.round(s.blur.height * meta.height) };
        const patch = await sharp(raw).extract(r).blur(Math.max(8, r.width / 12)).toBuffer();
        src = await sharp(raw).composite([{ input: patch, left: r.left, top: r.top }]).toBuffer();
      }
      let img = sharp(src, { limitInputPixels: false }).rotate();
      if (s.flop) img = img.flop();
      if (s.crop) img = img.extract(s.crop);
      img = img.resize({ width: w, height: s.aspect ? Math.round(w / s.aspect) : undefined, fit: 'cover', position: s.position || 'attention', withoutEnlargement: false });
      if (s.modulate) img = img.modulate(s.modulate);
      // optional: mirror-extend the left edge so the subject sits right of wide text overlays
      if (s.extendLeft) {
        // extend in small mirrored strips (each mirrors only the subject-free outer edge), then blur the added band
        let buf = await img.toBuffer();
        const step = Math.round(w * (s.extendStep || 0.2));
        let added = 0;
        while (added < w * s.extendLeft) { buf = await sharp(buf).extend({ left: step, extendWith: 'mirror' }).toBuffer(); added += step; }
        const meta = await sharp(buf).metadata();
        const band = await sharp(buf).extract({ left: 0, top: 0, width: added, height: meta.height }).blur(Math.max(6, w / 90)).toBuffer();
        buf = await sharp(buf).composite([{ input: band, left: 0, top: 0 }]).toBuffer();
        img = sharp(buf).resize({ width: w });
      }
      await img.webp({ quality: isScene ? (w >= 2560 ? 58 : 70) : 76 }).toFile(file);
    }
    const key = isScene ? out.replace(/\.webp$/, '-1280.webp') : out;
    credits[key] = { source: s.page, license: s.license, credit: s.artist || 'Unknown author', title: s.title };
    console.log('ok', out);
  } catch (e) {
    console.error('FAIL', out, e.message);
  }
  await new Promise((z) => setTimeout(z, 3000));
}
fs.writeFileSync(creditsPath, JSON.stringify(credits, null, 2));
