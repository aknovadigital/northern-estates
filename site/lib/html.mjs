import cfg from '../config.mjs';
import stock from '../data/stock.json' with { type: 'json' };
import { stages, categories, localities, guides, budgets, areas } from './content.mjs';

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (u) => new URL(u.replace(/^\//, ''), cfg.siteUrl).href;
export const basePath = new URL(cfg.siteUrl).pathname;
const linkMap = Object.fromEntries([...stages, ...categories, ...localities, ...guides].map((x) => [x.key, x.url]));

const arrow = '<svg class="arrow" viewBox="0 0 24 10" aria-hidden="true"><path d="M0 5h22M18 1l4 4-4 4"/></svg>';

/** Links stay relative so the site works on a project path, a custom domain and locally. */
export function ctx(url, { rootAbsolute = false } = {}) {
  const depth = url.split('/').filter(Boolean).length;
  const root = rootAbsolute ? basePath : depth ? '../'.repeat(depth) : './';
  const u = (to) => root + to.replace(/^\//, '');
  return {
    url, u, root,
    fill: (html) => html.replace(/\{([a-z-]+)\}/g, (m, k) => (linkMap[k] ? u(linkMap[k]) : m)),
    pic(name, { sizes = '100vw', eager = false, portrait = false, cls = '', alt } = {}) {
      const s = stock[name];
      if (!s) throw new Error(`Unknown image ${name}`);
      const set = (ext) => [640, 960, 1440, 2000].map((w) => `${u(`assets/img/${name}-${w}.${ext}`)} ${w}w`).join(', ');
      const p = portrait ? ['avif', 'webp'].map((e) => `<source media="(max-width: 700px) and (orientation: portrait)" type="image/${e}" srcset="${u(`assets/img/${name}-portrait.${e}`)}" width="900" height="1500">`).join('') : '';
      return `<picture${cls ? ` class="${cls}"` : ''}>${p}<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${u(`assets/img/${name}-1440.jpg`)}" width="1440" height="960" alt="${esc(alt ?? s.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
    },
    btn: (href, label, cls = '') => `<a class="btn ${cls}" href="${href}"><span>${label}</span>${arrow}</a>`,
    link: (href, label, attrs = '') => `<a class="tlink" href="${href}" ${attrs}><span>${label}</span>${arrow}</a>`,
  };
}

let mark;
export const setMark = (m) => { mark = m; };
export const logo = () => `<svg class="logo" viewBox="0 0 ${mark.w} ${mark.h}" role="img" aria-label="${cfg.name}"><path fill="#fff" d="${mark.a}"/><path fill="#c9aa6b" d="${mark.b}"/></svg>`;

export const waLink = (text) => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = () => `tel:${cfg.phone.replace(/[^+\d]/g, '')}`;

const opts = (list, blank) => `<option value="">${blank}</option>` + list.map((o) => `<option>${o}</option>`).join('');

/** The enquiry form. It opens WhatsApp when a number is configured; otherwise it says plainly that nothing was sent. */
export function enquiryForm(c, { id = 'enquiry-form', preset = {} } = {}) {
  const sel = (html, v) => (v ? html.replace(`<option>${v}</option>`, `<option selected>${v}</option>`) : html);
  const live = !!cfg.whatsapp;
  return `<form class="form" id="${id}" data-enquiry data-wa="${cfg.whatsapp}" data-name="${cfg.name}" novalidate>
<div class="field"><label for="${id}-name">Name</label><input id="${id}-name" name="name" autocomplete="name" required data-msg="Enter your name"></div>
<div class="field"><label for="${id}-mobile">Mobile number</label><input id="${id}-mobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel-national" pattern="[6-9][0-9]{9}" maxlength="10" required data-msg="Enter a 10-digit Indian mobile number"></div>
<div class="field"><label for="${id}-stage">Property stage</label><select id="${id}-stage" name="stage" required data-msg="Choose a stage">${sel(opts([...stages.map((s) => s.formValue), 'Not sure yet'], 'Choose a stage'), preset.stage)}</select></div>
<div class="field"><label for="${id}-type">Property requirement</label><select id="${id}-type" name="type">${sel(opts(categories.map((x) => x.formValue).concat('Independent house'), 'Any type'), preset.type)}</select></div>
<div class="field"><label for="${id}-location">Preferred location</label><select id="${id}-location" name="location">${sel(opts(areas, 'Anywhere in Mohali'), preset.location)}</select></div>
<div class="field"><label for="${id}-budget">Budget</label><select id="${id}-budget" name="budget" required data-msg="Choose a budget">${opts(budgets, 'Choose a budget')}</select></div>
<div class="field field--wide"><label for="${id}-message">Message <span>(optional)</span></label><textarea id="${id}-message" name="message" rows="3" placeholder="Preferred sector, BHK, project, or days that suit you for a visit"></textarea></div>
<div class="field--wide form__end"><button class="btn btn--gold" type="submit"><span>${live ? 'Send on WhatsApp' : 'Prepare my enquiry'}</span>${arrow}</button>
<p class="form__note">${live ? 'This opens WhatsApp with your message filled in. Nothing is sent until you press send there.' : 'Your details stay on this device until you choose to share them.'} See our <a href="${c.u('/privacy-policy/')}">privacy policy</a>.</p></div>
<div class="form__result field--wide" data-result hidden tabindex="-1"></div>
</form>`;
}

const nav = [
  ['Home', '/'],
  ['Properties', '/properties/', [...stages, ...categories]],
  ['Locations', '/locations/', localities],
  ['Guides', '/blog/'],
  ['About us', '/about/'],
  ['Contact', '/contact/'],
];

function header(c, over) {
  const cur = (u) => (u === c.url ? ' aria-current="page"' : u !== '/' && c.url.startsWith(u) ? ' aria-current="true"' : '');
  return `<header class="head${over ? ' head--over' : ''}" data-head>
<a class="head__logo" href="${c.u('/')}">${logo()}</a>
<nav class="head__nav" aria-label="Main"><ul>${nav.map(([n, u, sub]) => `<li${sub ? ' class="has-sub"' : ''}><a href="${c.u(u)}"${cur(u)}>${n}</a>${sub ? `<div class="sub"><ul>${sub.map((s) => `<li><a href="${c.u(s.url)}"${cur(s.url)}>${s.name}</a></li>`).join('')}</ul></div>` : ''}</li>`).join('')}</ul></nav>
<a class="head__cta" href="${c.u('/contact/')}">Get in touch</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-burger><span class="vh">Menu</span><i></i><i></i></button>
</header>
<div class="menu" id="menu" data-menu inert><nav aria-label="Mobile"><ul>${nav.map(([n, u], i) => `<li style="--i:${i}"><a href="${c.u(u)}"${cur(u)}>${n}</a></li>`).join('')}</ul></nav>
<div class="menu__foot" style="--i:6"><p>${cfg.serviceArea}</p>${cfg.phone ? `<a href="${telLink()}">${cfg.phone}</a>` : ''}<a class="btn btn--gold" href="${c.u('/contact/')}"><span>Get in touch</span>${arrow}</a></div></div>`;
}

function footer(c) {
  const li = (a) => a.map((x) => `<li><a href="${c.u(x.url)}">${x.name}</a></li>`).join('');
  const contact = [
    cfg.phone && `<li><a href="${telLink()}">${cfg.phone}</a></li>`,
    cfg.whatsapp && `<li><a href="${waLink(`Hello ${cfg.name}, I would like to ask about property in Mohali.`)}" rel="noopener">WhatsApp</a></li>`,
    cfg.email && `<li><a href="mailto:${cfg.email}">${cfg.email}</a></li>`,
    cfg.address && `<li>${esc([cfg.address.street, cfg.address.locality, cfg.address.region, cfg.address.postalCode].filter(Boolean).join(', '))}</li>`,
    cfg.mapsUrl && `<li><a href="${cfg.mapsUrl}" rel="noopener">Open in Google Maps</a></li>`,
    ...cfg.hours.map((h) => `<li>${h.label}</li>`),
    ...Object.entries(cfg.social).map(([n, u]) => `<li><a href="${u}" rel="noopener me">${n}</a></li>`),
    cfg.reraAgentNumber && `<li>RERA Punjab agent no. ${cfg.reraAgentNumber}</li>`,
    `<li><a href="${c.u('/contact/')}">Send an enquiry</a></li>`,
  ].filter(Boolean).join('');
  return `<footer class="foot"><div class="wrap">
<div class="foot__top"><div class="foot__brand"><a href="${c.u('/')}">${logo()}</a><p>Your property search partner in Mohali. Explore pre-launch, under-construction and ready-to-move properties.</p></div>
<div class="foot__cols"><div><h2>Stages</h2><ul>${li(stages)}</ul></div><div><h2>Property types</h2><ul>${li(categories)}</ul></div><div><h2>Locations</h2><ul>${li(localities)}</ul></div><div><h2>Contact</h2><ul>${contact}</ul></div></div></div>
<p class="foot__note">Photographs on this site show design ideas. They are not pictures of properties on offer.</p>
<div class="foot__end"><p>© ${new Date().getFullYear()} ${cfg.name}. All rights reserved.</p><ul><li><a href="${c.u('/privacy-policy/')}">Privacy policy</a></li><li><a href="${c.u('/terms/')}">Terms and conditions</a></li><li><a href="${c.u('/disclaimer/')}">Disclaimer</a></li></ul>${cfg.credit ? `<p>Designed &amp; developed by ${cfg.credit}</p>` : ''}</div>
</div></footer>
<div class="dock" data-dock>${cfg.phone ? `<a href="${telLink()}">Call now</a>` : ''}${cfg.whatsapp ? `<a href="${waLink(`Hello ${cfg.name}, I would like to ask about property in Mohali.`)}" rel="noopener">WhatsApp</a>` : ''}<a href="${c.u('/contact/?intent=visit')}">Schedule a visit</a>${cfg.phone || cfg.whatsapp ? '' : `<a class="dock__main" href="${c.u('/contact/')}">Send an enquiry</a>`}</div>`;
}

export function agentSchema() {
  const a = cfg.address;
  return {
    '@type': 'RealEstateAgent', '@id': abs('/#business'), name: cfg.name, url: cfg.siteUrl,
    image: abs('/assets/img/share.jpg'), logo: abs('/assets/img/logo.png'),
    description: 'Property search assistance for pre-launch, under-construction and ready-to-move properties in Mohali, Punjab.',
    areaServed: { '@type': 'City', name: 'Mohali', alternateName: 'Sahibzada Ajit Singh Nagar', containedInPlace: { '@type': 'State', name: 'Punjab' } },
    ...(cfg.phone && { telephone: cfg.phone }), ...(cfg.email && { email: cfg.email }),
    ...(a && { address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.locality, addressRegion: a.region, postalCode: a.postalCode, addressCountry: 'IN' } }),
    ...(cfg.geo && { geo: { '@type': 'GeoCoordinates', latitude: cfg.geo.lat, longitude: cfg.geo.lng } }),
    ...(cfg.mapsUrl && { hasMap: cfg.mapsUrl }),
    ...(cfg.hours.length && { openingHoursSpecification: cfg.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })) }),
    ...(Object.keys(cfg.social).length && { sameAs: Object.values(cfg.social) }),
  };
}

export const crumbs = (c, trail) => `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${c.u('/')}">Home</a></li>${trail.map((t, i) => (i === trail.length - 1 ? `<li aria-current="page">${t.name}</li>` : `<li><a href="${c.u(t.url)}">${t.name}</a></li>`)).join('')}</ol></nav>`;

export function layout(c, { title, description, body, trail, schema = [], over = true, noindex = false, version, preload = '', type = 'website', home = false }) {
  const url = abs(c.url);
  const graph = [...schema];
  if (trail) graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', url: '/' }, ...trail].map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.url) })) });
  const e = esc;
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#102c26">
<meta property="og:site_name" content="${cfg.name}"><meta property="og:type" content="${type}"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${abs('/assets/img/share.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${cfg.name}, property in Mohali">
<meta name="twitter:card" content="summary_large_image">
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${cfg.googleSiteVerification}">` : ''}
<link rel="icon" href="${c.u('/assets/img/favicon.svg')}" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.u('/assets/img/touch-icon.png')}">
<link rel="preload" href="${c.u('/assets/fonts/cormorant.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${c.u('/assets/fonts/manrope.woff2')}" as="font" type="font/woff2" crossorigin>
${preload}
<script>(function(d){d.className='js';try{if(${home}&&!sessionStorage.ne&&!matchMedia('(prefers-reduced-motion:reduce)').matches)d.className+=' intro';sessionStorage.ne=1}catch(e){}})(document.documentElement)</script>
<link rel="stylesheet" href="${c.u(`/assets/site.css?v=${version}`)}">
<script type="module" src="${c.u(`/assets/js/core.js?v=${version}`)}"></script>
${graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${home ? `<div class="curtain" aria-hidden="true">${logo()}</div>` : ''}
${header(c, over)}
<main id="main">
${body}
</main>
${footer(c)}
</body>
</html>
`;
}
export { arrow };
