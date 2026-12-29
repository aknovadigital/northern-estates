/**
 * Downloads the licensed (Unsplash) atmosphere photographs listed in data/stock.json and writes
 * responsive AVIF / WebP / JPEG versions to assets/img. Outputs are committed, so this only
 * needs to run when stock.json changes.   npm run images [-- --placeholder]
 */
import { readFile, mkdir, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'assets/img');
const placeholder = process.argv.includes('--placeholder');
await mkdir(out, { recursive: true });
const stock = JSON.parse(await readFile(path.join(root, 'site/data/stock.json'), 'utf8'));
let n = 0;
await Promise.all(Object.entries(stock).map(async ([name, { id, portrait, position }]) => {
  // Already made? Skip it. Use --force after changing a photograph's id.
  if (!process.argv.includes('--force') && (await access(`${out}/${name}-portrait.webp`).then(() => true, () => false))) return;
  let buf;
  if (placeholder) {
    const h = (n++ * 47) % 360;
    buf = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${h} 18% 62%)"/><stop offset="1" stop-color="hsl(${h} 25% 25%)"/></linearGradient></defs><rect width="2400" height="1600" fill="url(#g)"/><text x="1200" y="800" font-size="90" text-anchor="middle" fill="#fff8">${name}</text></svg>`)).jpeg().toBuffer();
  } else {
    const url = `https://images.unsplash.com/${id}?auto=format&fit=max&w=2400&q=88&fm=jpg`;
    buf = execFileSync('curl', ['-fsSL', '-m', '60', url], { maxBuffer: 5e7 });
  }
  const base = () => sharp(buf).resize(2400, 1600, { fit: 'cover', position: position || 'centre' });
  const master = await base().toBuffer();
  for (const w of [640, 960, 1440, 2000]) {
    const r = sharp(master).resize(w);
    await r.clone().avif({ quality: 50, effort: 5 }).toFile(`${out}/${name}-${w}.avif`);
    await r.clone().webp({ quality: 72 }).toFile(`${out}/${name}-${w}.webp`);
    if (w === 1440) await r.clone().jpeg({ quality: 74, mozjpeg: true }).toFile(`${out}/${name}-${w}.jpg`);
  }
  if (portrait) {
    const p = sharp(await sharp(master).resize(900, 1500, { fit: 'cover', position: portrait }).toBuffer());
    await p.clone().avif({ quality: 46, effort: 5 }).toFile(`${out}/${name}-portrait.avif`);
    await p.clone().webp({ quality: 68 }).toFile(`${out}/${name}-portrait.webp`);
  }
  console.log('image', name);
}));
