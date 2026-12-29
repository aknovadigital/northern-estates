// Everything the site needs to work. Animation lives in motion.js and loads afterwards.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const body = document.body;

/* Header */
const head = $('[data-head]');
const dock = $('[data-dock]');
let dockBlocked = false;
const onScroll = () => {
  head.classList.toggle('is-solid', scrollY > 40);
  dock.classList.toggle('is-on', scrollY > innerHeight * 0.6 && !dockBlocked);
};
addEventListener('scroll', onScroll, { passive: true });
const blockers = $$('[data-hide-dock]');
if (blockers.length) {
  const seen = new Set();
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen[e.isIntersecting ? 'add' : 'delete'](e.target)); dockBlocked = seen.size > 0; onScroll(); });
  blockers.forEach((b) => io.observe(b));
}
onScroll();

/* Mobile menu */
const burger = $('[data-burger]');
const menu = $('[data-menu]');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  menu.inert = !open;
  body.classList.toggle('menu-open', open);
  $('.vh', burger).textContent = open ? 'Close menu' : 'Menu';
  $('#main').inert = open;
};
burger.addEventListener('click', () => setMenu(menu.inert));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
matchMedia('(min-width: 1080px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

/* Search sheet on phones */
const sheet = $('[data-sheet]');
const opener = $('[data-sheet-open]');
const setSheet = (open) => {
  if (!sheet || sheet.classList.contains('is-open') === open) return;
  sheet.classList.toggle('is-open', open);
  body.classList.toggle('sheet-open', open);
  opener.setAttribute('aria-expanded', open);
  (open ? $('select', sheet) : opener).focus({ preventScroll: true });
};
if (sheet) {
  opener.addEventListener('click', () => setSheet(true));
  $('[data-sheet-close]').addEventListener('click', () => setSheet(false));
  document.addEventListener('pointerdown', (e) => { if (sheet.classList.contains('is-open') && !sheet.contains(e.target)) { e.preventDefault(); setSheet(false); } });
  sheet.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !sheet.classList.contains('is-open')) return;
    const f = $$('button, select', sheet), first = f[0], last = f.at(-1);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Keep the address tidy: leave out anything not chosen
  sheet.addEventListener('submit', () => {
    const off = $$('select', sheet).filter((s) => !s.value);
    off.forEach((s) => { s.disabled = true; });
    setTimeout(() => off.forEach((s) => { s.disabled = false; }));
  });
}
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!menu.inert) { setMenu(false); burger.focus(); }
  setSheet(false);
  if (document.activeElement?.closest('.has-sub')) document.activeElement.blur();
});

/* Hero slideshow */
const hero = $('[data-hero]');
if (hero) {
  const slides = $$('[data-slide]', hero), dots = $$('[data-dot]', hero), pause = $('[data-pause]', hero);
  let i = 0, timer = 0, playing = !reduced.matches, visible = true;
  const load = (s) => { const t = $('template', s); if (t) { t.replaceWith(t.content); $$('img', s).forEach((m) => { m.loading = 'eager'; }); } return $('img', s); };
  const tick = () => { clearTimeout(timer); hero.classList.toggle('is-playing', playing); if (playing && visible && !document.hidden) timer = setTimeout(() => show(i + 1), 6500); };
  const show = async (n) => {
    n = (n + slides.length) % slides.length;
    const img = load(slides[n]);
    try { await img.decode(); } catch { /* show it anyway */ }
    i = n;
    slides.forEach((s, k) => s.classList.toggle('is-on', k === i));
    dots.forEach((d, k) => { d.classList.toggle('is-on', k === i); k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); });
    load(slides[(i + 1) % slides.length]);
    tick();
  };
  const setPlaying = (v) => { playing = v; pause.setAttribute('aria-label', v ? 'Pause slideshow' : 'Play slideshow'); hero.classList.toggle('is-paused', !v); tick(); };
  pause.addEventListener('click', () => setPlaying(!playing));
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  let x0 = null;
  hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60) show(i + (dx < 0 ? 1 : -1)); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; tick(); }).observe(hero);
  document.addEventListener('visibilitychange', tick);
  setPlaying(playing);
  addEventListener('load', () => setTimeout(() => load(slides[1]), 2500));
}

/* Property stages: native swipe rail (motion.js upgrades it on desktop) */
const rail = $('[data-track]');
if (rail) {
  const stages = $$('[data-stage]', rail), bar = $('[data-bar]');
  const at = () => stages.reduce((b, s, k) => (Math.abs(s.offsetLeft - rail.scrollLeft - stages[0].offsetLeft) < Math.abs(stages[b].offsetLeft - rail.scrollLeft - stages[0].offsetLeft) ? k : b), 0);
  const go = (d) => {
    if (rail.goTo) return rail.goTo(d);
    const s = stages[Math.max(0, Math.min(stages.length - 1, at() + d))];
    rail.scrollTo({ left: s.offsetLeft - stages[0].offsetLeft, behavior: reduced.matches ? 'auto' : 'smooth' });
  };
  $('[data-prev]').addEventListener('click', () => go(-1));
  $('[data-next]').addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => { if (!rail.goTo) bar.style.transform = `scaleX(${Math.max(0.33, (rail.scrollLeft + rail.clientWidth) / rail.scrollWidth)})`; }, { passive: true });
}

/* Enquiry form */
const params = new URLSearchParams(location.search);
for (const form of $$('[data-enquiry]')) {
  const f = form.elements, out = $('[data-result]', form), name = form.dataset.name, visit = params.get('intent') === 'visit';
  for (const k of ['stage', 'type', 'location', 'budget']) {
    const v = params.get(k);
    if (v && [...f[k].options].some((o) => o.value === v || o.text === v)) f[k].value = v;
  }
  if (visit) {
    const h = $('[data-contact-h]');
    if (h) h.innerHTML = 'Schedule <em>a visit.</em>';
    f.message.placeholder = 'Days and times that suit you, and what you would like to see';
  }
  const fail = (el, msg) => {
    const box = el.closest('.field'); let p = $('.field__err', box);
    if (!msg) { p?.remove(); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); return; }
    if (!p) { p = document.createElement('p'); p.className = 'field__err'; p.id = `${el.id}-err`; box.append(p); }
    p.textContent = msg; el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', p.id);
  };
  const check = (el) => { const ok = el.checkValidity() && !(el.required && !el.value.trim()); fail(el, ok ? '' : el.dataset.msg); return ok; };
  form.addEventListener('focusout', (e) => { if (e.target.required && (e.target.value || e.target.getAttribute('aria-invalid'))) check(e.target); });
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) check(e.target); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = $$('[required]', form).filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    const row = (l, v) => (v.trim() ? `${l}: ${v.trim()}` : null);
    const text = [`Hello ${name}, ${visit ? 'I would like to schedule a property visit' : 'I would like to make a property enquiry'}.`, '', row('Name', f.name.value), row('Mobile', f.mobile.value), row('Property stage', f.stage.value), row('Requirement', f.type.value), row('Preferred location', f.location.value || 'Anywhere in Mohali'), row('Budget', f.budget.value), row('Message', f.message.value)].filter((l) => l !== null).join('\n');
    out.hidden = false; out.textContent = '';
    const p = document.createElement('p');
    const btn = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--line'; b.innerHTML = '<span></span>'; b.firstChild.textContent = label; b.addEventListener('click', () => fn(b.firstChild)); return b; };
    if (form.dataset.wa) {
      const url = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
      p.textContent = 'Your message is ready in WhatsApp. Press send there to deliver it. ';
      const a = document.createElement('a'); a.href = url; a.textContent = 'Open WhatsApp again'; a.target = '_blank'; a.rel = 'noopener';
      p.append(a); out.append(p);
    } else {
      p.textContent = `Your enquiry has not been sent. ${name} has not added a contact number to this website yet, so please copy the message and pass it on yourself.`;
      const pre = document.createElement('pre'); pre.textContent = text;
      out.append(p, pre, btn('Copy message', async (s) => { try { await navigator.clipboard.writeText(text); s.textContent = 'Copied'; } catch { getSelection().selectAllChildren(pre); s.textContent = 'Selected, press copy'; } }));
      if (navigator.share) out.append(btn('Share message', () => navigator.share({ text }).catch(() => {})));
    }
    out.focus();
  });
}

/* Motion, only where it is wanted. The page is complete without it. */
if (!reduced.matches) {
  const start = () => import('./motion.js').then((m) => m.default()).catch(() => {});
  'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200);
}
