/* Northern Estates
   PHONE: the business number, digits only with country code, e.g. '91XXXXXXXXXX'.
   It switches on every Call and WhatsApp button and the enquiry form.
   While it is empty, they say plainly that the number has not been added.
   WHATSAPP: change only if WhatsApp uses a different number. */
const PHONE = '919815048282';
const WHATSAPP = PHONE;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const motion = root.classList.contains('motion');
const touch = matchMedia('(hover: none)').matches;
const small = matchMedia('(max-width: 760px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (u, a, b) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const set = (el, k, v) => { if (el['_' + k] !== v) { el['_' + k] = v; el.style.setProperty(k, v); } };

$('#year').textContent = new Date().getFullYear();

/* ---------- Call and WhatsApp ---------- */
const toast = $('[data-toast]'); let toastTimer;
const missing = (e) => { e.preventDefault(); e.stopPropagation(); toast.textContent = 'Phone number not added yet'; toast.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 2600); };
$$('[data-call]').forEach((a) => { if (PHONE) a.href = `tel:+${PHONE}`; else a.addEventListener('click', missing); });
$$('[data-wa]').forEach((a) => { if (WHATSAPP) { a.href = `https://wa.me/${WHATSAPP}`; a.target = '_blank'; a.rel = 'noopener'; } else a.addEventListener('click', missing); });
if (PHONE) $('[data-number]').textContent = `+${PHONE}`.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2');
// The small phone buttons step aside in the footer, which has its own, and while someone is typing
const quick = $('[data-quick]');
new IntersectionObserver(([e]) => quick.classList.toggle('away', e.isIntersecting), { threshold: 0.45 }).observe($('.foot'));
$('#enquiry-form').addEventListener('focusin', (e) => quick.classList.toggle('typing', e.target.matches('input, textarea')));
$('#enquiry-form').addEventListener('focusout', () => quick.classList.remove('typing'));

/* ---------- Navigation ---------- */
const top_ = $('[data-top]'), burger = $('.burger'), nav = $('#nav');
const menu = (open) => { root.classList.toggle('menu', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); $('#main').inert = open; $('.foot').inert = open; };
burger.addEventListener('click', () => menu(!root.classList.contains('menu')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu')) { menu(false); burger.focus(); } });
small.addEventListener('change', () => menu(false));
$$('[data-property]').forEach((a) => a.addEventListener('click', () => { $('#f-property').value = a.dataset.property; progress(); }));

/* ---------- Headings light up word by word ---------- */
$$('[data-words]').forEach((h) => {
  if (!motion) return;
  h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ');
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { h.classList.add('on'); io.disconnect(); } }, { rootMargin: '0px 0px -22% 0px' }).observe(h);
});

/* ---------- The film ----------
   Scrolling only decides which scene is showing. Each scene then plays to its end by itself.
   Every value is [target, seconds, delay]:
   side  0 = full screen, 1 = beside the words     dim   how bright the night photo is
   up    how much of the photo stands              draw  the glowing plan
   plan  strength of the plan                      crane scaffolding and crane, drawn
   site  strength of the scaffolding               land  the open field, plots its glowing boundaries */
const SCENES = [
  { from: 0, name: 'hero', side: [0, 1.4], dim: [1, 1.2], up: [1, 1.2], draw: [0, 0.8], plan: [0, 0.6], crane: [0, 0.6], site: [0, 0.5], land: [0, 0.7], plots: [0, 0.6] },
  { from: 0.5, name: 'head', side: [1, 1.6], dim: [0.75, 1.4], up: [1, 1.4], draw: [0, 0.8], plan: [0, 0.6], crane: [0, 0.6], site: [0, 0.5], land: [0, 0.7], plots: [0, 0.6] },
  { from: 1.5, name: 's1', side: [1, 1.2], dim: [1, 0.8], up: [0, 1.8], draw: [1, 4.2, 0.3], plan: [1, 0.4], crane: [0, 0.8], site: [0, 0.6], land: [0, 0.7], plots: [0, 0.6] },
  { from: 2.5, name: 's2', side: [1, 1.2], dim: [1, 0.3], up: [0.52, 4, 1.4], draw: [1, 1.6], plan: [1, 0.4], crane: [1, 2.6], site: [1, 0.3], land: [0, 0.7], plots: [0, 0.6] },
  { from: 3.5, name: 's3', side: [1, 1.2], dim: [1, 0.3], up: [1, 2.6], draw: [1, 1], plan: [0, 1.4, 1.8], crane: [1, 0.6], site: [0, 1.2, 0.4], land: [0, 0.7], plots: [0, 0.6] },
  { from: 4.5, name: 's4', side: [1, 1.2], dim: [0, 1.2], up: [1, 1], draw: [0, 0.8], plan: [0, 0.6], crane: [0, 0.6], site: [0, 0.5], land: [1, 1.8, 0.2], plots: [1, 4.4, 1] },
];
const BEAT = 0.5, BEATS = SCENES.length - 1; // screens of page per scene
const film = $('[data-film]');
const F = { scene: -1, v: {} };
if (motion) {
  root.classList.add('is-film');
  for (const k of ['view', 'house', 'night', 'lines', 'scaffold', 'scan', 'edge', 'shade', 'ticks', 'land', 'plots', 'mine']) F[k] = $(`[data-${k}]`, film);
  F.beats = {}; $$('[data-beat]', film).forEach((b) => { F.beats[b.dataset.beat] = b; });
  F.draw = (svg) => [$$('.halo path', svg), $$('.core path', svg)];
  F.l = F.draw(F.lines); F.s = F.draw(F.scaffold); F.p = F.draw(F.plots);
}
const layout = () => {
  if (!motion) return;
  F.h = F.view.offsetHeight; F.w = innerWidth; F.bw = F.house.offsetWidth; F.bh = F.house.offsetHeight;
  F.step = Math.round(F.h * BEAT); film.style.height = `${F.step * BEATS + F.h}px`; $('[data-mark]').style.top = `${F.step}px`;
  // Stand the house on top of the opening words, whatever the screen
  const o = F.beats.hero.getBoundingClientRect().top, text = Math.min(...[...F.beats.hero.children].map((c) => c.getBoundingClientRect().top - o));
  // On phones it also shrinks to fit between the header and the words
  F.heroS = small.matches ? clamp((text - 46) / (0.56 * F.bh), F.w / F.bw, 1) : 1;
  F.heroY = small.matches ? text - F.h / 2 - 0.285 * F.bh * F.heroS : clamp(text - F.h / 2 - 0.265 * F.bh, -0.34 * F.bh, (F.bh - F.h) / 2);
};
const drawTo = ([halo, core], d) => core.forEach((p, i) => { const s = (i / core.length) * 0.62, v = (1 - clamp((d - s) / 0.38)).toFixed(3); if (p._d !== v) { p._d = v; for (const e of [p, halo[i]]) { e.style.strokeDashoffset = v; e.style.visibility = v === '1.000' ? 'hidden' : 'visible'; } } });
// Start every value on its way to the scene's target, from wherever it is now
function play(n, now) {
  const first = F.scene < 0; F.scene = n; film.dataset.scene = SCENES[n].name;
  for (const [k, a] of Object.entries(SCENES[n])) {
    if (!Array.isArray(a)) continue;
    const [to, dur, wait = 0] = a, v = F.v[k];
    if (first) F.v[k] = { now: to, a: to, to, t: 0, dur: 1 };
    else if (v.to !== to) F.v[k] = { now: v.now, a: v.now, to, t: now + wait * 1000, dur: dur * 1000 };
  }
  for (const [k, el] of Object.entries(F.beats)) el.classList.toggle('on', k === SCENES[n].name);
  [...F.ticks.children].forEach((i, x) => i.classList.toggle('on', n >= x + 2));
}
function drawFilm(now) {
  const r = film.getBoundingClientRect(), u = clamp(-r.top / F.step, 0, BEATS);
  let n = 0; SCENES.forEach((s, i) => { if (u >= s.from) n = i; });
  if (n !== F.scene) play(n, now);
  if (r.bottom < 0 || r.top > F.h) return false;
  let busy = false;
  for (const v of Object.values(F.v)) { const p = seg(now, v.t, v.t + v.dur); v.now = mix(v.a, v.to, p); if (p < 1) busy = true; }
  const { side, dim, up, draw, plan, crane, site, land, plots } = Object.fromEntries(Object.entries(F.v).map(([k, v]) => [k, v.now]));
  const m = small.matches, s = mix(F.heroS, m ? 0.52 : 0.78, side), x = mix(0, m ? 0 : 0.17 * F.w, side), y = mix(F.heroY, m ? -0.2 * F.h : 0, side);
  set(F.house, 'transform', `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`);
  set(F.edge, 'opacity', side.toFixed(3));
  set(F.shade, 'opacity', (1 - side).toFixed(3));
  const cut = mix(94, -8, up);
  set(F.night, 'opacity', dim.toFixed(3));
  set(F.night, '--cut', cut.toFixed(2) + '%');
  set(F.scan, 'transform', `translate3d(0,${((cut / 100) * F.bh).toFixed(1)}px,0)`);
  set(F.scan, 'opacity', (clamp(up * 12) * clamp((1 - up) * 12)).toFixed(3));
  drawTo(F.l, draw); set(F.lines, 'opacity', plan.toFixed(3));
  drawTo(F.s, crane); set(F.scaffold, 'opacity', site.toFixed(3));
  set(F.land, 'opacity', land.toFixed(3));
  drawTo(F.p, plots); set(F.plots, 'opacity', clamp(plots * 8).toFixed(3)); set(F.mine, 'opacity', seg(plots, 0.7, 1).toFixed(3));
  return busy;
}

/* ---------- Living room and footer: once in view, everything slowly glows together ---------- */
const glow = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('glowing'); glow.unobserve(e.target); } }), { rootMargin: '0px 0px -35% 0px' });
$$('.about, .foot').forEach((el) => glow.observe(el));

/* ---------- Frame loop: runs only while something is moving ---------- */
let frame = 0;
function tick(now) {
  frame = 0;
  if (document.hidden) return;
  if (drawFilm(now)) wake();
}
function wake() { if (motion && !frame) frame = requestAnimationFrame(tick); }
if (motion) {
  layout(); wake();
  let lastW = innerWidth, lastH = innerHeight;
  addEventListener('resize', () => { if (touch && innerWidth === lastW && Math.abs(innerHeight - lastH) < 140) return; lastW = innerWidth; lastH = innerHeight; layout(); wake(); });
  document.fonts?.ready.then(() => { layout(); wake(); });
  addEventListener('load', () => { wake(); });
  document.addEventListener('visibilitychange', wake);
  // The fully lit photographs are only needed once the visitor starts to look around
  const warm = () => root.classList.add('warm');
  addEventListener('load', () => setTimeout(warm, 1200)); addEventListener('scroll', warm, { once: true, passive: true });
} else root.classList.add('warm');

/* ---------- One scroll, one scene ----------
   A wheel turn, swipe or key press inside the film moves exactly one scene, however strong it is.
   Everywhere else on the page scrolling is left alone. */
if (motion) {
  // The zone runs from the top of the page to the top of the next section, so one scroll up from there comes back in
  const end = () => film.offsetTop + F.step * (SCENES.length - 1), next = $('#about');
  const step = (dir) => {
    const past = scrollY > end() + 2, n = past ? (dir < 0 ? SCENES.length - 1 : SCENES.length) : Math.max(F.scene, 0) + dir;
    if (n >= SCENES.length) next.scrollIntoView({ behavior: 'smooth' });
    else scrollTo({ top: film.offsetTop + F.step * n, behavior: past ? 'smooth' : 'instant' });
  };
  const canStep = (dir) => {
    if (root.classList.contains('menu')) return false;
    if (scrollY <= end() + 2) return dir > 0 || F.scene > 0;
    return dir < 0 ? scrollY <= next.offsetTop + 2 : scrollY < next.offsetTop - 2;
  };

  let last = 0, size = 0, stepped = -1e4;
  addEventListener('wheel', (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
    const now = e.timeStamp, dir = Math.sign(e.deltaY), d = Math.abs(e.deltaY);
    // Trackpads keep sending events after the fingers lift: only a pause or a fresh push counts as a new scroll
    const fresh = now - last > 400 || (now - last > 160 && d >= size) || (now - stepped > 650 && d > size * 1.6 + 4);
    const fading = d < size || d < 5;
    last = now; size = d;
    // Swallow what is left of the scroll that made the last step
    if (now - stepped < 550 || (!fresh && (now - stepped < 1300 || (fading && now - stepped < 5000)))) { e.preventDefault(); return; }
    if (!canStep(dir)) return;
    e.preventDefault();
    if (fresh) { stepped = now; step(dir); }
  }, { passive: false });

  let y0 = null, x0 = 0, used = false;
  const area = $('#main');
  area.addEventListener('touchstart', (e) => { y0 = e.touches.length === 1 ? e.touches[0].clientY : null; x0 = e.touches[0].clientX; used = false; }, { passive: true });
  area.addEventListener('touchmove', (e) => {
    if (y0 === null || e.touches.length > 1 || !e.cancelable) return;
    const dy = y0 - e.touches[0].clientY, dx = Math.abs(x0 - e.touches[0].clientX);
    if (!used && (!dy || !canStep(Math.sign(dy)))) return;
    e.preventDefault();
    if (!used && Math.abs(dy) > 22 && Math.abs(dy) > dx) { used = true; step(Math.sign(dy)); }
  }, { passive: false });

  addEventListener('keydown', (e) => {
    const dir = { ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!dir || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select, textarea, button') || !canStep(dir)) return;
    e.preventDefault(); if (!e.repeat) step(dir);
  });
}

const places = ['home', 'properties', 'about', 'contact'].map((id) => [document.getElementById(id), $(`#nav a[href="#${id}"]`)]);
const onScroll = () => {
  top_.classList.toggle('solid', scrollY > innerHeight * 0.4);
  let now = places[0]; places.forEach((p) => { if (p[0].getBoundingClientRect().top < innerHeight * 0.45) now = p; });
  places.forEach((p) => { p === now ? p[1].setAttribute('aria-current', 'true') : p[1].removeAttribute('aria-current'); });
  wake();
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- Enquiry form: the house lights up as it is filled in ---------- */
const form = $('#enquiry-form'), porch = $('[data-porch]'), need = $$('[required]', form), status_ = $('.status', form);
const fine = (el) => el.value.trim() !== '' && el.checkValidity();
function progress() { porch.style.opacity = (need.filter(fine).length / need.length) * 0.95; need.forEach((el) => el.closest('.field').classList.toggle('done', fine(el))); }
const mark = (el) => {
  const box = el.closest('.field'), ok = fine(el); let e = $('.err', box);
  if (ok) { e?.remove(); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); return true; }
  if (!e) { e = document.createElement('p'); e.className = 'err'; e.id = el.id + '-err'; box.append(e); }
  e.textContent = el.dataset.msg; el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', e.id); return false;
};
form.addEventListener('input', (e) => { progress(); if (e.target.getAttribute('aria-invalid')) mark(e.target); });
form.addEventListener('focusout', (e) => { if (e.target.required && e.target.value) mark(e.target); });
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = need.filter((el) => !mark(el));
  if (bad.length) { bad[0].focus(); return; }
  const f = form.elements;
  const text = ['Property Enquiry', `Full Name: ${f.name.value.trim()}`, `Mobile Number: ${f.mobile.value}`, `Property Type: ${f.property.value}`, `Approx. Budget: ${f.budget.value}`, f.requirements.value.trim() && `Additional Requirements: ${f.requirements.value.trim()}`].filter(Boolean).join('\n');
  status_.textContent = '';
  const p = document.createElement('p'); status_.append(p);
  if (WHATSAPP) {
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
    p.textContent = 'Your enquiry is ready in WhatsApp. Press send there to deliver it. ';
    const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open WhatsApp again'; p.append(a);
  } else {
    p.textContent = 'Your enquiry has not been sent. This form is not connected to the business yet.';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'link'; b.textContent = 'Copy my enquiry';
    b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Copying is blocked in this browser'; } });
    status_.append(b);
  }
  status_.focus();
});
progress();
