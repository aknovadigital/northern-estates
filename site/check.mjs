/** Checks the generated site: links, assets, metadata, headings, structured data, sitemap, secrets. */
import { readFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPages } from './lib/pages.mjs';
import { abs, basePath, setMark } from './lib/html.mjs';
setMark({ a: '', b: '', w: 1, h: 1 });
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [], bad = (u, m) => problems.push(`${u}  ${m}`);
const titles = new Map(), descs = new Map();
const exists = (f) => access(f).then(() => true, () => false);
const pages = allPages(), html = new Map();
for (const { url } of pages) html.set(url, await readFile(path.join(root, url.endsWith('.html') ? url : `${url}index.html`), 'utf8'));
let links = 0;
for (const { url, page } of pages) {
  const h = html.get(url);
  const one = (re) => h.match(re)?.[1];
  const title = one(/<title>(.*?)<\/title>/), desc = one(/name="description" content="(.*?)"/);
  if (titles.has(title)) bad(url, `same title as ${titles.get(title)}`); titles.set(title, url);
  if (descs.has(desc)) bad(url, `same description as ${descs.get(desc)}`); descs.set(desc, url);
  if (title.length > 70) bad(url, `title is ${title.length} characters`);
  if (!page.noindex && (desc.length < 45 || desc.length > 165)) bad(url, `description is ${desc.length} characters`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) bad(url, 'needs exactly one h1');
  const lv = [...h.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  lv.forEach((l, i) => { if (i && l > lv[i - 1] + 1) bad(url, `heading jumps from h${lv[i - 1]} to h${l}`); });
  if (!page.noindex && one(/rel="canonical" href="(.*?)"/) !== abs(url)) bad(url, 'canonical is wrong');
  const ids = [...h.matchAll(/\sid="(.*?)"/g)].map((m) => m[1]);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => bad(url, `duplicate id ${x}`));
  for (const m of h.matchAll(/<img [^>]*>/g)) if (!/alt="/.test(m[0]) || !/width="/.test(m[0])) bad(url, 'image without alt or size');
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) { const j = JSON.parse(m[1]); if (!j['@graph']?.every((n) => n['@type'])) bad(url, 'structured data without a type'); }
  if (/localhost|127\.0\.0\.1|undefined|\{[a-z-]+\}|\bNaN\b/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) bad(url, 'leftover placeholder text');
  const refs = [...h.matchAll(/(?:href|src|action)="([^"]+)"/g)].map((m) => m[1]).concat([...h.matchAll(/(?:imagesrcset|srcset)="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(' ')[0])));
  for (const ref of new Set(refs)) {
    if (/^(https?:|tel:|mailto:)/.test(ref)) continue;
    links++;
    const u = new URL(ref.replace(/&amp;/g, '&'), `http://x${basePath}${url === '/404.html' ? '404.html' : url.slice(1)}`);
    if (!u.pathname.startsWith(basePath)) { bad(url, `${ref} leaves the site path`); continue; }
    const rel = `/${u.pathname.slice(basePath.length)}`, file = path.join(root, rel.endsWith('/') ? `${rel}index.html` : rel);
    if (!(await exists(file))) { bad(url, `broken link ${ref}`); continue; }
    if (u.hash && html.has(rel) && !html.get(rel).includes(`id="${u.hash.slice(1)}"`)) bad(url, `missing anchor ${ref}`);
  }
}
const map = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
const locs = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort().join();
if (locs !== pages.filter((p) => !p.page.noindex).map((p) => abs(p.url)).sort().join()) bad('sitemap.xml', 'does not match the published pages');
const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true })).filter((e) => !['node_modules', '.git'].includes(e.name)).map((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])))).flat();
for (const f of await walk(root)) if (/\.(m?js|json|html|css|md|env)$/.test(f) && /service_role|eyJhbGci|sk_live|AKIA[A-Z0-9]{16}|BEGIN [A-Z ]*PRIVATE KEY/.test(f.endsWith('check.mjs') ? '' : await readFile(f, 'utf8'))) bad(path.relative(root, f), 'looks like it holds a credential');
console.log(`${pages.length} pages, ${links} internal references checked`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('No problems found');
