/* Northern Estates
   WHATSAPP: digits only with country code, e.g. '91XXXXXXXXXX'.
   While it is empty the form says plainly that nothing has been sent. */
const WHATSAPP = '';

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

/* ---------- Light that drifts by itself (footer sky) ---------- */
const drift = (t, r) => ({ x: r.left + r.width * (0.62 + 0.13 * Math.sin(t / 3800)), y: r.top + r.height * (0.3 + 0.09 * Math.sin(t / 2600 + 1)) });

/* ---------- The film: lit home, then drawn, built and lit again ---------- */
const film = $('[data-film]');
const F = {};
if (motion) {
  root.classList.add('is-film');
  for (const k of ['view', 'house', 'night', 'lit', 'lines', 'scaffold', 'scan', 'edge', 'shade', 'ticks']) F[k] = $(`[data-${k}]`, film);
  F.wins = $$('[data-win]', film); F.beats = {}; $$('[data-beat]', film).forEach((b) => { F.beats[b.dataset.beat] = b; });
  F.draw = (svg) => [$$('.halo path', svg), $$('.core path', svg)];
  F.l = F.draw(F.lines); F.s = F.draw(F.scaffold); F.u = 0;
}
const BEAT = 0.85, BEATS = 6.2;
const layout = () => {
  if (!motion) return;
  F.h = innerHeight; F.w = innerWidth; F.bw = F.house.offsetWidth; F.bh = F.house.offsetHeight;
  film.style.height = `${(BEAT * BEATS + 1) * 100}vh`;
  F.step = F.h * BEAT; $('[data-mark]').style.top = `${F.step * 1.35}px`;
  // Stand the house on top of the opening words, whatever the screen
  const o = F.beats.hero.getBoundingClientRect().top, text = Math.min(...[...F.beats.hero.children].map((c) => c.getBoundingClientRect().top - o));
  F.heroY = clamp(text - F.h / 2 - 0.265 * F.bh, -0.34 * F.bh, (F.bh - F.h) / 2);
};
const drawTo = ([halo, core], d) => core.forEach((p, i) => { const s = (i / core.length) * 0.62, v = (1 - clamp((d - s) / 0.38)).toFixed(3); if (p._d !== v) { p._d = v; p.style.strokeDashoffset = v; halo[i].style.strokeDashoffset = v; } });
const beat = (el, o, y = 0) => { set(el, 'opacity', o.toFixed(3)); set(el, 'visibility', o > 0.01 ? 'visible' : 'hidden'); set(el, 'transform', `translate3d(0,${y.toFixed(1)}px,0)`); };

function drawFilm() {
  const r = film.getBoundingClientRect();
  if (r.bottom < 0 || r.top > F.h) return false;
  const goal = clamp(-r.top / F.step, 0, BEATS), gap = goal - F.u;
  F.u = Math.abs(gap) < 0.0008 ? goal : F.u + gap * 0.13;
  const u = F.u, m = small.matches, B = F.beats;

  // Where the house stands: full screen at first, then beside the words (above them on phones)
  const k = seg(u, 0.35, 1.25), heroY = F.heroY;
  const s = mix(1 + 0.03 * (1 - seg(u, 0, 0.5)), m ? 0.52 : 0.78, k), x = mix(0, m ? 0 : 0.17 * F.w, k), y = mix(heroY, m ? -0.2 * F.h : 0, k);
  set(F.house, 'transform', `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`);
  set(F.edge, 'opacity', k.toFixed(3));
  set(F.shade, 'opacity', (1 - seg(u, 0.3, 0.9)).toFixed(3));

  // Photograph: night, gone, rising from the ground, complete
  const built = u > 2.8, up = 0.42 * seg(u, 3.0, 3.8) + 0.58 * seg(u, 4.15, 4.75);
  set(F.night, 'opacity', (built ? 1 : 1 - seg(u, 0.55, 1.1)).toFixed(3));
  const cut = built ? mix(94, -8, up) : -8;
  set(F.night, '--cut', cut.toFixed(2) + '%');
  set(F.scan, 'transform', `translate3d(0,${((cut / 100) * F.bh).toFixed(1)}px,0)`);
  set(F.scan, 'opacity', built ? (seg(u, 2.95, 3.1) * (1 - seg(u, 4.6, 4.78))).toFixed(3) : '0');

  // Windows go out one at a time, and come back on once the home is ready
  F.wins.forEach((w, i) => set(w, 'opacity', (built ? seg(u, 4.7 + i * 0.07, 4.78 + i * 0.07) : 1 - seg(u, 0.12 + i * 0.05, 0.2 + i * 0.05)).toFixed(3)));
  set(F.lit, 'opacity', (0.9 * seg(u, 5.3, 5.9)).toFixed(3));

  // Lines
  drawTo(F.l, u > 5.2 ? 0 : seg(u, 0.55, 2.6)); set(F.lines, 'opacity', (1 - seg(u, 4.4, 4.95)).toFixed(3));
  drawTo(F.s, seg(u, 2.85, 3.7)); set(F.scaffold, 'opacity', (1 - seg(u, 4.1, 4.45)).toFixed(3));

  // Words
  const o = 1 - seg(u, 0.12, 0.5); beat(B.hero, o, -(1 - o) * 60);
  const show = (el, a, b, c, d) => { const i = seg(u, a, b), e = c ? seg(u, c, d) : 0; beat(el, i * (1 - e), (1 - i) * 40 - e * 40); };
  show(B.head, 0.8, 1.15, 1.75, 1.98); show(B.s1, 2.02, 2.25, 2.85, 3.03); show(B.s2, 3.1, 3.35, 4.05, 4.22); show(B.s3, 4.4, 4.7);
  [...F.ticks.children].forEach((i, n) => set(i, '--on', seg(u, [2.0, 3.1, 4.4][n], [2.95, 4.2, 5.6][n]).toFixed(3)));
  set(F.ticks, 'opacity', seg(u, 1.9, 2.1).toFixed(3));
  return F.u !== goal;
}

/* ---------- Living room ---------- */
const scenes = motion ? $$('[data-scene]').map((el) => { const box = $('[data-box]', el); return { box, on: $('[data-on]', box) }; }).filter((s) => s.on) : [];
const benefits = $$('[data-benefits] > div');
function drawScene(s) {
  const r = s.box.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const q = clamp((innerHeight - r.top) / (innerHeight + r.height));
  set(s.on, 'opacity', (0.9 * seg(q, 0.34, 0.5)).toFixed(3));
  benefits.forEach((b, i) => b.classList.toggle('on', b.getBoundingClientRect().top < innerHeight * (0.9 - i * 0.03)));
}

/* ---------- Footer: a glow drifts across the sky, and windows come on as it gets near ---------- */
const foot = $('[data-foot]'), glow = $('[data-glow]'), fhouse = $('.foot-house'), fwins = $$('[data-win]', foot).map((el) => ({ el, c: el.dataset.win.split(' ').map(Number), v: 0 }));
function drawFoot(t) {
  const f = foot.getBoundingClientRect();
  if (f.top > innerHeight || f.bottom < 0) return false;
  const r = fhouse.getBoundingClientRect(), G = drift(t, { left: 0, top: r.top + r.height * 0.2, width: innerWidth, height: r.height * 0.55 });
  glow.style.transform = `translate3d(${G.x.toFixed(1)}px,${(G.y - f.top).toFixed(1)}px,0)`;
  const reach = Math.max(230, r.width * 0.3);
  for (const w of fwins) {
    const d = Math.hypot(G.x - (r.left + w.c[0] * r.width), G.y - (r.top + w.c[1] * r.height)), goal = 1 - seg(d, reach * 0.3, reach);
    w.v += (goal - w.v) * 0.1;
    set(w.el, 'opacity', w.v.toFixed(3));
  }
  return true;
}

/* ---------- Frame loop: runs only while something is moving ---------- */
let frame = 0;
function tick(t) {
  frame = 0;
  if (document.hidden) return;
  let busy = drawFilm();
  scenes.forEach(drawScene);
  busy = drawFoot(t) || busy;
  if (busy) wake();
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
function progress() { porch.style.opacity = (need.filter(fine).length / need.length) * 0.78; need.forEach((el) => el.closest('.field').classList.toggle('done', fine(el))); }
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
