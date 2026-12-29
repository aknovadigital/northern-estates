/** Generates the static site into the repository root, which GitHub Pages serves as it is. */
import { mkdir, writeFile, copyFile, readFile, rm, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import sharp from 'sharp';
import cfg from './config.mjs';
import { wordmark } from './lib/logo.mjs';
import { setMark, layout, abs, basePath } from './lib/html.mjs';
import { allPages } from './lib/pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const nm = (p) => at('node_modules', p);
const put = async (rel, data) => { await mkdir(path.dirname(at(rel)), { recursive: true }); await writeFile(at(rel), data); };

await rm(at('assets/js'), { recursive: true, force: true });
await mkdir(at('assets/fonts'), { recursive: true });
await mkdir(at('assets/img'), { recursive: true });

// Fonts (self-hosted, OFL)
const cg = '@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght';
const mr = '@fontsource-variable/manrope/files/manrope-latin';
for (const [a, b] of [[`${cg}-normal.woff2`, 'cormorant'], [`${cg}-italic.woff2`, 'cormorant-italic'], [`${mr}-wght-normal.woff2`, 'manrope'], [`${mr}-ext-wght-normal.woff2`, 'manrope-ext']]) await copyFile(nm(a), at(`assets/fonts/${b}.woff2`));

// Logo files
const m = await wordmark(nm('@fontsource/dm-sans/files/dm-sans-latin-800-normal.woff2'));
setMark(m);
const paths = `<path fill="#fff" d="${m.a}"/><path fill="#c9aa6b" d="${m.b}"/>`;
const svg = (w, h, x, y, s, bg = '#17332f') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/><g transform="translate(${x} ${y}) scale(${s})">${paths}</g></svg>`;
await sharp(Buffer.from(svg(1200, 300, 90, 115, 1020 / m.w))).png().toFile(at('assets/img/logo.png'));
// Icon: the first letter of each word, taken from the wordmark itself
const first = (d) => d.split(/(?<=Z)/i)[0];
const [nD, eD] = [first(m.a), first(m.b)];
const eX = Math.min(...[...eD.matchAll(/[ML](-?[\d.]+)/g)].map((x) => +x[1]));
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#17332f"/><path fill="#fff" d="${nD}" transform="translate(16 54)"/><path fill="#c9aa6b" d="${eD}" transform="translate(${104 - eX} 54)"/></svg>`;
await put('assets/img/favicon.svg', icon);
await sharp(Buffer.from(icon)).resize(180).png().toFile(at('assets/img/touch-icon.png'));

// CSS and JS
const css = await esbuild.build({ entryPoints: [at('site/assets/css/site.css')], bundle: true, minify: true, write: false, external: ['*.woff2'], target: ['chrome100', 'safari15.4', 'firefox110'] });
await put('assets/site.css', css.outputFiles[0].contents);
const js = await esbuild.build({ entryPoints: { core: at('site/assets/js/core.js') }, bundle: true, splitting: true, format: 'esm', minify: true, outdir: at('assets/js'), chunkNames: '[name]-[hash]', write: true, metafile: true, target: ['es2021'], legalComments: 'inline' });
const h = createHash('sha256').update(css.outputFiles[0].contents);
for (const f of Object.keys(js.metafile.outputs)) h.update(await readFile(path.resolve(f)));
const version = h.digest('hex').slice(0, 8);

// Social share image
try {
  await access(at('assets/img/house-dusk-1440.jpg'));
  const w = 620, s = w / m.w;
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0b211c" fill-opacity=".5"/><g transform="translate(290 ${315 - (m.h * s) / 2}) scale(${s})">${paths}</g></svg>`;
  await sharp(at('assets/img/house-dusk-1440.jpg')).resize(1200, 630, { fit: 'cover' }).composite([{ input: Buffer.from(overlay) }]).jpeg({ quality: 80, mozjpeg: true }).toFile(at('assets/img/share.jpg'));
} catch { console.warn('! No photographs yet. Run: npm run images'); }

// Pages
const pages = allPages();
for (const { url, c, page } of pages) await put(url.endsWith('.html') ? url : `${url}index.html`, layout(c, { ...page, version }));

// Old preview folders keep working and point at the new homepage
for (const d of ['v2', 'v2-preview', 'v2-rebuild']) await put(`${d}/index.html`, `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>${cfg.name}</title><link rel="canonical" href="${cfg.siteUrl}"><meta http-equiv="refresh" content="0; url=../"></head><body><p>This preview has moved to the <a href="../">${cfg.name} homepage</a>.</p></body></html>\n`);

const listed = pages.filter((p) => !p.page.noindex);
await put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${abs(p.url)}</loc></url>`).join('\n')}\n</urlset>\n`);
await put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
await put('.nojekyll', '');

console.log(`Built ${pages.length} pages for ${cfg.siteUrl} (base ${basePath}), version ${version}`);
if (!cfg.whatsapp) console.warn('! No WhatsApp number in site/config.mjs: the enquiry form cannot reach the business yet.');
