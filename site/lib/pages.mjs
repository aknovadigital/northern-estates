import cfg from '../config.mjs';
import testimonials from '../data/testimonials.json' with { type: 'json' };
import { stages, categories, localities, guides, services, areas, budgets } from './content.mjs';
import { ctx, abs, esc, enquiryForm, agentSchema, crumbs, arrow } from './html.mjs';
import { planDrawing, frameDrawing } from './drawings.mjs';

const N = cfg.name;
const drawing = { plan: planDrawing, frame: frameDrawing };
const byKey = Object.fromEntries([...stages, ...categories, ...localities, ...guides].map((x) => [x.key, x]));
const heading = (...lines) => lines.map((l) => `<span class="ln"><span>${l}</span></span>`).join(' ');
const q = (c, params) => c.u('/contact/') + '?' + new URLSearchParams(params).toString().replace(/&/g, '&amp;');
const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const enquirySection = (c, preset, lead) => `<section class="enquiry" id="contact" data-hide-dock><div class="wrap enquiry__grid">
<div class="enquiry__copy"><h2 data-lines>${heading('Let’s find your', '<em>next address.</em>')}</h2><p>${lead || `Fill in the form with your contact details and property preferences. ${N} can then follow up with options relevant to your requirements.`}</p>
<dl><div><dt>Serving</dt><dd>${cfg.serviceArea}</dd></div><div><dt>Property options</dt><dd>Pre-launch, under-construction and ready-to-move</dd></div></dl></div>
${enquiryForm(c, { preset })}</div></section>`;

const faqBlock = (list) => (list.length ? `<section class="faq"><h2>Common questions</h2>${list.map(([a, b]) => `<details><summary>${a}<i aria-hidden="true"></i></summary><div><p>${b}</p></div></details>`).join('')}</section>` : '');

const hero = (c, { h1, intro, trail, image, draw }) => `<section class="phero${draw ? ' phero--draw' : image ? '' : ' phero--plain'}">
${image ? `<div class="phero__img">${c.pic(image, { eager: true, portrait: true, alt: '' })}</div>` : ''}${draw ? `<div class="phero__draw" data-draw>${drawing[draw]()}</div>` : ''}
<div class="wrap phero__in">${crumbs(c, trail)}<h1>${h1}</h1>${intro ? `<p>${intro}</p>` : ''}</div></section>`;

const home = (c) => {
  const slides = ['house-dusk', 'white-villa', 'villa-pool'];
  const body = `
<section class="hero" id="home" data-hero aria-roledescription="carousel" aria-label="Architecture photographs">
<div class="hero__slides">${slides.map((s, i) => `<div class="hero__slide${i ? '' : ' is-on'}" data-slide>${i ? `<template>${c.pic(s, { portrait: true, alt: '' })}</template>` : c.pic(s, { eager: true, portrait: true, alt: '' })}</div>`).join('')}</div>
<div class="wrap hero__in"><h1><span class="hl"><span>Find your next address</span></span> <span class="hl"><span><em>in Mohali.</em></span></span></h1>
<div class="hero__side"><p>Discover exceptional homes, plots and commercial spaces across Mohali.</p>
<div class="hero__cta">${c.btn(c.u('/properties/'), 'Explore properties', 'btn--gold')}<a class="tlink" href="${c.u('/contact/?intent=visit')}"><span>Schedule a visit</span>${arrow}</a></div></div></div>
<div class="hero__ctl"><button type="button" class="hero__pause" data-pause aria-label="Pause slideshow"><svg viewBox="0 0 12 12" aria-hidden="true"><path class="i-pause" d="M3 1v10M9 1v10"/><path class="i-play" d="M3 1l7 5-7 5z"/></svg></button>${slides.map((_, i) => `<button type="button" class="hero__dot${i ? '' : ' is-on'}" data-dot="${i}" aria-label="Photograph ${i + 1} of ${slides.length}"${i ? '' : ' aria-current="true"'}><i></i></button>`).join('')}</div>
<a class="hero__scroll" href="#properties" aria-label="Scroll to property stages"><i></i></a>
</section>

<section class="brief" aria-labelledby="brief-h"><div class="wrap"><button class="brief__open" type="button" data-sheet-open aria-expanded="false" aria-controls="brief-form"><span>What are you looking for?</span><i aria-hidden="true"></i></button>
<form class="brief__form" id="brief-form" action="${c.u('/contact/')}" method="get" data-sheet><div class="brief__head"><h2 id="brief-h">What are you looking for?</h2><button type="button" data-sheet-close aria-label="Close"></button></div>
<label><span>Stage</span><select name="stage"><option value="">Any stage</option>${stages.map((s) => `<option>${s.formValue}</option>`).join('')}</select></label>
<label><span>Location</span><select name="location"><option value="">Anywhere in Mohali</option>${areas.map((a) => `<option>${a}</option>`).join('')}</select></label>
<label><span>Property type</span><select name="type"><option value="">Any type</option>${categories.map((x) => `<option>${x.formValue}</option>`).join('')}<option>Independent house</option></select></label>
<label><span>Budget</span><select name="budget"><option value="">Any budget</option>${budgets.map((b) => `<option>${b}</option>`).join('')}</select></label>
<button class="btn btn--dark" type="submit"><span>Start my enquiry</span>${arrow}</button></form></div></section>

<section class="stages" id="properties" data-stages aria-labelledby="stages-h">
<div class="stages__pin"><header class="stages__head wrap"><h2 id="stages-h" data-lines>${heading('Find a property that', '<em>fits your plans.</em>')}</h2>
<div><p>Choose the stage that works for you and tell us what you are looking for.</p><div class="stages__btns"><button type="button" data-prev aria-label="Previous stage">${arrow}</button><button type="button" data-next aria-label="Next stage">${arrow}</button></div></div></header>
<div class="stages__track" data-track>${stages.map((s) => `<article class="stage" data-stage><div class="stage__art${s.drawing ? '' : ' stage__art--photo'}">${s.drawing ? drawing[s.drawing]() : c.pic(s.image, { sizes: '(max-width: 900px) 86vw, 60vw' })}</div>
<div class="stage__copy"><h3><a href="${c.u(s.url)}">${s.card.title}</a></h3><p>${s.card.copy}</p>
<div class="stage__ask"><h4>Worth asking</h4><ul>${s.ask.map((a) => `<li>${a}</li>`).join('')}</ul></div>
${c.link(q(c, { stage: s.formValue }), s.card.cta)}</div></article>`).join('')}</div>
<div class="stages__bar" aria-hidden="true"><i data-bar></i></div></div></section>

<section class="types"><div class="wrap"><h2 data-lines>${heading('A flat, a plot,', '<em>or a place to work.</em>')}</h2>
<div class="types__grid">${categories.map((t, i) => `<a class="type type--${i + 1}" href="${c.u(t.url)}"><div class="type__img" data-mask>${c.pic(t.image, { sizes: '(max-width: 800px) 92vw, 50vw' })}</div><h3>${t.name}</h3><p>${t.short}</p><span class="type__go">${arrow}</span></a>`).join('')}</div></div></section>

<section class="places"><div class="wrap"><div class="places__head"><h2 data-lines>${heading('Know the area', '<em>before the address.</em>')}</h2><p>Three parts of Mohali, explained plainly: what each area is, how it is changing and what to check on a visit.</p></div>
<ul class="places__list" data-places>${localities.map((l) => `<li><i class="rule" data-rule></i><a href="${c.u(l.url)}"><span class="places__name">${l.name}</span><span class="places__fact">${l.fact}</span>${arrow}</a></li>`).join('')}</ul></div></section>

<section class="band"><div class="band__img" data-parallax>${c.pic('villa-pool', { sizes: '100vw', alt: '' })}</div><div class="wrap band__in"><h2 data-lines>${heading('More than property.', '<em>A place to belong.</em>')}</h2>${c.btn(c.u('/contact/'), 'Tell us what you need', 'btn--line')}</div></section>

<section class="about" id="about"><div class="wrap about__grid"><div class="about__img" data-mask>${c.pic('bright-interior', { sizes: '(max-width: 900px) 92vw, 45vw' })}</div>
<div class="about__copy"><h2 data-lines>${heading('A clearer way to explore', '<em>property in Mohali</em>')}</h2><p class="lead">Whether you are planning your first home, looking for an upgrade or exploring an investment, ${N} helps you take the next step with a focused property search.</p>
<div class="acc">${services.map(([t, d], i) => `<details name="services"${i ? '' : ' open'}><summary>${t}<i aria-hidden="true"></i></summary><div><p>${d}</p></div></details>`).join('')}</div>${c.link(c.u('/about/'), `About ${N}`)}</div></div></section>
${testimonials.length ? `<section class="voices"><div class="wrap"><h2>What clients say</h2><div class="voices__row">${testimonials.map((t) => `<figure><blockquote>${esc(t.quote)}</blockquote><figcaption>${esc(t.name)}${t.detail ? `, ${esc(t.detail)}` : ''}</figcaption></figure>`).join('')}</div></div></section>` : ''}
<section class="reads"><div class="wrap reads__in"><h2>Before you sign anything</h2><ul>${guides.map((g) => `<li><a href="${c.u(g.url)}"><h3>${g.name}</h3><p>${g.intro}</p>${arrow}</a></li>`).join('')}</ul></div></section>
${enquirySection(c)}`;
  return {
    title: `Property Dealer in Mohali | ${N}`, home: true,
    description: `Explore flats, plots, houses and commercial properties in Mohali with ${N}. Contact us for property enquiries and site visits.`,
    body, schema: [agentSchema(), { '@type': 'WebSite', '@id': abs('/#website'), url: cfg.siteUrl, name: N, inLanguage: 'en-IN', publisher: { '@id': abs('/#business') } }],
    preload: `<link rel="preload" as="image" type="image/avif" media="(max-width: 700px) and (orientation: portrait)" href="${c.u('/assets/img/house-dusk-portrait.avif')}" fetchpriority="high"><link rel="preload" as="image" type="image/avif" media="(min-width: 700.1px), (orientation: landscape)" imagesrcset="${[640, 960, 1440, 2000].map((w) => `${c.u(`/assets/img/house-dusk-${w}.avif`)} ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high">`,
  };
};

const prose = (c, p) => p.body.map((b) => `<section><h2>${b.h}</h2>${c.fill(b.html)}</section>`).join('');
const related = (c, title, items) => `<section class="rel"><div class="wrap"><h2>${title}</h2><ul>${items.map((x) => `<li><a href="${c.u(x.url)}"><h3>${x.name}</h3><p>${x.short || x.fact || x.card?.copy || x.intro}</p>${arrow}</a></li>`).join('')}</ul></div></section>`;

const article = (kind) => (p) => (c) => {
  const parent = { stage: { name: 'Properties', url: '/properties/' }, category: { name: 'Properties', url: '/properties/' }, locality: { name: 'Locations', url: '/locations/' } }[kind];
  const trail = [parent, { name: p.name, url: p.url }];
  const preset = kind === 'stage' ? { stage: p.formValue } : kind === 'category' ? { type: p.formValue } : { location: p.name };
  const ask = p.ask ? `<aside class="ask"><h2>Worth asking</h2><ol>${p.ask.map((a) => `<li>${a}</li>`).join('')}</ol>${c.link('#contact', p.card.cta)}</aside>`
    : `<aside class="ask"><h2>${kind === 'locality' ? `Looking in ${p.name}?` : 'Looking for one now?'}</h2><p>Tell us your budget and timing, and ask what is currently available.</p>${c.link('#contact', 'Send an enquiry')}</aside>`;
  const more = kind === 'stage' ? ['Compare the other stages', stages.filter((s) => s !== p)] : kind === 'category' ? ['Where to look', localities] : ['Compare nearby', [...p.related.map((k) => byKey[k]), ...p.links.map((k) => byKey[k])]];
  const image = p.image && abs(`/assets/img/${p.image}-1440.jpg`);
  return {
    title: `${p.title} | ${N}`, description: p.description, trail,
    body: `${hero(c, { h1: p.h1, trail, image: p.image, draw: p.drawing })}<div class="wrap doc"><div class="doc__main"><p class="lead">${p.intro}</p>${prose(c, p)}${faqBlock(p.faq)}</div>${ask}</div>${related(c, ...more)}${enquirySection(c, preset)}`,
    schema: kind === 'locality' ? [{ '@type': 'WebPage', '@id': abs(p.url), name: p.title, url: abs(p.url), inLanguage: 'en-IN', about: { '@type': 'Place', name: `${p.name}, Mohali`, address: { '@type': 'PostalAddress', addressLocality: 'Mohali', addressRegion: 'Punjab', addressCountry: 'IN' } }, ...(image && { primaryImageOfPage: image }) }]
      : [{ '@type': 'Service', name: p.title, serviceType: 'Property search assistance', url: abs(p.url), areaServed: { '@type': 'City', name: 'Mohali' }, provider: agentSchema() }],
  };
};

const guide = (g) => (c) => {
  const trail = [{ name: 'Guides', url: '/blog/' }, { name: g.name, url: g.url }];
  return {
    title: `${g.title} | ${N}`, description: g.description, trail, over: false, type: 'article',
    body: `<article class="post"><header class="wrap post__head">${crumbs(c, trail)}<h1>${g.name}</h1><p class="lead">${g.intro}</p><p class="post__date">Published <time datetime="${g.date}">${fmt(g.date)}</time></p></header><div class="post__img" data-mask>${c.pic(g.image, { eager: true, sizes: '100vw', alt: '' })}</div><div class="wrap doc doc--post"><div class="doc__main">${prose(c, g)}<p class="small">This is general information, not legal or tax advice. Rules and rates change, so confirm them for your purchase.</p></div></div></article>${related(c, 'Keep reading', [...guides.filter((x) => x !== g), stages[0], categories[0]])}${enquirySection(c)}`,
    schema: [{ '@type': 'Article', headline: g.name, description: g.description, image: abs(`/assets/img/${g.image}-1440.jpg`), datePublished: g.date, dateModified: g.date, mainEntityOfPage: abs(g.url), author: { '@type': 'Organization', name: N, url: cfg.siteUrl }, publisher: { '@type': 'Organization', name: N, logo: { '@type': 'ImageObject', url: abs('/assets/img/logo.png') } } }],
  };
};

const itemList = (items) => ({ '@type': 'ItemList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: abs(x.url) })) });
const index = (c, items) => `<ul class="index">${items.map((x) => `<li><a href="${c.u(x.url)}"><div class="index__img" data-mask>${x.drawing ? drawing[x.drawing]() : c.pic(x.image, { sizes: '(max-width: 800px) 92vw, 45vw' })}</div><div><h3>${x.name}</h3><p>${x.card?.copy || x.short || x.fact || x.intro}</p>${arrow}</div></a></li>`).join('')}</ul>`;

const listing = (o) => (c) => {
  const trail = [{ name: o.crumb, url: c.url }];
  return { title: `${o.title} | ${N}`, description: o.description, trail, body: `${hero(c, { h1: o.h1, intro: o.intro, trail, image: o.image })}${o.sections.map(([h, items]) => `<section class="wrap ixs">${h ? `<h2>${h}</h2>` : `<h2 class="vh">${o.crumb}</h2>`}${index(c, items)}</section>`).join('')}${enquirySection(c)}`, schema: [itemList(o.sections.flatMap((s) => s[1]))] };
};

const simple = (o) => (c) => {
  const trail = [{ name: o.name, url: c.url }];
  return { title: `${o.name} | ${N}`, description: o.description, trail, over: false, body: `<div class="wrap legal">${crumbs(c, trail)}<h1>${o.name}</h1><div class="doc__main">${prose(c, o)}<p class="small">Last updated ${fmt('2026-12-29')}</p></div></div>` };
};

const about = (c) => {
  const trail = [{ name: 'About us', url: '/about/' }];
  return {
    title: `About ${N}, Property Consultant in Mohali`, trail,
    description: `${N} helps buyers explore pre-launch, under-construction and ready-to-move property in Mohali, with assistance based on your needs and budget.`,
    body: `${hero(c, { h1: 'A focused property search, <em>in one city.</em>', trail, image: 'white-villa' })}
<section class="wrap abt"><p class="lead">Whether you are planning your first home, looking for an upgrade or exploring an investment, ${N} helps you take the next step with a focused property search in Mohali.</p>
<dl class="abt__list"><div><dt>Choice</dt><dd>Three property stages to explore: pre-launch, under-construction and ready-to-move.</dd></div><div><dt>Guidance</dt><dd>Assistance based on your needs, from the first question to the site visit.</dd></div><div><dt>Local focus</dt><dd>Property enquiries in Mohali, Punjab.</dd></div><div><dt>Personalised</dt><dd>Options based on your budget, not a list that fits everyone.</dd></div></dl></section>
<section class="split"><div class="split__img" data-mask>${c.pic('bright-interior', { sizes: '(max-width: 900px) 100vw, 50vw' })}</div><div class="split__copy"><h2 data-lines>${heading('How we can', '<em>help you</em>')}</h2><div class="acc">${services.map(([t, d], i) => `<details name="services"${i ? '' : ' open'}><summary>${t}<i aria-hidden="true"></i></summary><div><p>${d}</p></div></details>`).join('')}</div></div></section>
${related(c, 'Where to begin', stages)}${enquirySection(c)}`,
    schema: [{ '@type': 'AboutPage', name: `About ${N}`, url: abs('/about/'), mainEntity: agentSchema() }],
  };
};

const contact = (c) => {
  const trail = [{ name: 'Contact', url: '/contact/' }];
  return {
    title: `Contact ${N} | Real Estate Agent in Mohali`, trail, over: false,
    description: `Tell ${N} what you are looking for in Mohali. Share your stage, budget and preferred area, or ask to schedule a site visit.`,
    body: `<section class="enquiry enquiry--page" id="contact" data-hide-dock><div class="wrap">${crumbs(c, trail)}<div class="enquiry__grid"><div class="enquiry__copy"><h1 data-contact-h>Tell us what you’re <em>looking for.</em></h1><p>Fill in the form with your contact details and property preferences. ${N} can then follow up with options relevant to your requirements.</p><dl><div><dt>Serving</dt><dd>${cfg.serviceArea}</dd></div><div><dt>Property options</dt><dd>Pre-launch, under-construction and ready-to-move</dd></div></dl></div>${enquiryForm(c)}</div></div></section>`,
    schema: [{ '@type': 'ContactPage', name: `Contact ${N}`, url: abs('/contact/'), mainEntity: agentSchema() }],
  };
};

const legal = [
  { url: '/privacy-policy/', name: 'Privacy policy', description: `How ${N} handles the details you enter on this website.`, body: [
    { h: 'What you share', html: `<p>The enquiry form asks for your name, mobile number and property preferences. ${N} uses these details to respond to your property enquiry.</p>` },
    { h: 'Where it goes', html: '<p>The form does not store your details on this website. It prepares a message in your browser, and the message is shared only when you choose to send it. If you send it through WhatsApp or another app, that app’s own privacy terms apply.</p>' },
    { h: 'Cookies and tracking', html: '<p>This website does not set advertising or analytics cookies. Your browser remembers, for the current visit only, that the opening animation has already played.</p>' },
    { h: 'Hosting', html: '<p>The website is hosted on GitHub Pages, which may log technical information such as your IP address for security.</p>' },
    { h: 'Your choices', html: `<p>If you have sent an enquiry, you can ask ${N} to correct or delete your details by replying in the same conversation.</p>` } ] },
  { url: '/terms/', name: 'Terms and conditions', description: `The terms that apply when you use the ${N} website.`, body: [
    { h: 'Using this website', html: `<p>This website introduces ${N} and gives general information about property in Mohali. You may read, share and link to it. Please do not copy its content as your own.</p>` },
    { h: 'Enquiries', html: '<p>Sending an enquiry does not reserve a property, fix a price or create a contract. Any purchase depends on the documents you sign with the seller or developer.</p>' },
    { h: 'Links to other websites', html: '<p>Some pages link to websites we do not run, such as RERA Punjab. We are not responsible for their content.</p>' },
    { h: 'Changes', html: '<p>These terms may be updated. The date below shows the latest version.</p>' } ] },
  { url: '/disclaimer/', name: 'Disclaimer', description: 'What the information and photographs on this website do and do not represent.', body: [
    { h: 'General information', html: '<p>Guides on this website are written to help you ask better questions. They are not legal, tax or financial advice. Rules, rates and area plans change, so check them with the relevant authority or a qualified adviser.</p>' },
    { h: 'Photographs and drawings', html: '<p>Photographs show design ideas and are not pictures of properties on offer or of the areas named beside them. Drawings are illustrations, not approved plans.</p>' },
    { h: 'Property details', html: '<p>Availability, prices, sizes and possession dates must be confirmed in writing before you decide. For projects that need registration, check the record on the RERA Punjab website.</p>' },
    { h: 'No promise of returns', html: '<p>Nothing here is a promise that a property will rise in value or earn a particular rent.</p>' } ] },
];

const notFound = (c) => ({
  title: `Page not found | ${N}`, description: 'This page does not exist or has moved.', noindex: true, over: false,
  body: `<section class="wrap nf"><h1>This address <em>doesn’t exist.</em></h1><p>The page may have moved, or the link may be mistyped.</p><div>${c.btn(c.u('/'), 'Go to the homepage', 'btn--dark')}${c.link(c.u('/properties/'), 'Explore properties')}</div></section>`,
});

export function allPages() {
  return [
    ['/', home],
    ['/properties/', listing({ crumb: 'Properties', title: 'Property for Sale in Mohali', description: 'Explore property for sale in Mohali by stage or by type: pre-launch, under-construction and ready-to-move, across flats, plots and commercial spaces.', h1: 'Property for sale <em>in Mohali</em>', intro: 'Start with when you want to move, or with what you want to own.', image: 'house-day', sections: [['By stage', stages], ['By type', categories]] })],
    ...stages.map((s) => [s.url, article('stage')(s)]),
    ...categories.map((s) => [s.url, article('category')(s)]),
    ['/locations/', listing({ crumb: 'Locations', title: 'Areas of Mohali to Consider', description: 'Compare Aerocity, IT City and Airport Road before buying property in Mohali. Each guide explains the area, how it is changing and what to check.', h1: 'Where in Mohali <em>will you look?</em>', intro: 'Aerocity, IT City and Airport Road are close together on the map and quite different on the ground.', image: 'villa-pool', sections: [['', localities]] })],
    ...localities.map((s) => [s.url, article('locality')(s)]),
    ['/blog/', listing({ crumb: 'Guides', title: 'Property Buying Guides for Mohali', description: 'Plain-language guides for property buyers in Mohali: checking RERA registration in Punjab, and understanding carpet, built-up and super area.', h1: 'Guides for <em>careful buyers</em>', intro: 'Short reads on the things that are expensive to get wrong.', image: 'white-villa', sections: [['', guides]] })],
    ...guides.map((g) => [g.url, guide(g)]),
    ['/about/', about], ['/contact/', contact],
    ...legal.map((l) => [l.url, simple(l)]),
    ['/404.html', notFound],
  ].map(([url, fn]) => { const c = ctx(url, { rootAbsolute: url === '/404.html' }); return { url, c, page: fn(c) }; });
}
