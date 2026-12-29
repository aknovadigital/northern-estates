import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const below = (el) => el.getBoundingClientRect().top > innerHeight * 0.92;

export default function motion() {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const mm = gsap.matchMedia();
  let lenis;

  // Momentum scrolling for mouse users only. Touch scrolling stays native.
  mm.add('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 } });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Gold buttons lean slightly towards the pointer
    const off = [...document.querySelectorAll('main .btn--gold')].map((b) => {
      const x = gsap.quickTo(b, 'x', { duration: 0.4 }), y = gsap.quickTo(b, 'y', { duration: 0.4 });
      const move = (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.12); y((e.clientY - r.top - r.height / 2) * 0.2); };
      const out = () => { x(0); y(0); };
      b.addEventListener('pointermove', move); b.addEventListener('pointerleave', out);
      return () => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', out); };
    });
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenis = null; off.forEach((f) => f()); };
  });

  // The showcase: scrolling down walks sideways from plan, to structure, to finished home
  mm.add('(min-width: 1024px) and (min-height: 600px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
    const sec = document.querySelector('[data-stages]');
    if (!sec) return;
    const pin = sec.firstElementChild, track = sec.querySelector('[data-track]'), stages = [...track.children], bar = sec.querySelector('[data-bar]');
    sec.classList.add('is-pinned');
    track.scrollLeft = 0;
    const dist = () => track.scrollWidth - innerWidth;
    const walk = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pin, pin: true, scrub: 0.5, start: 'top top', end: () => `+=${dist() * 1.15}`, invalidateOnRefresh: true, onUpdate: (s) => { bar.style.transform = `scaleX(${0.33 + s.progress * 0.67})`; } } });
    const [a, b] = stages.map((s) => s.querySelectorAll('.lines path'));
    const extra = (s) => s.querySelectorAll('.labels, .north, .col');
    const draw = (paths, st) => gsap.fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', stagger: { amount: 1.4 }, duration: 0.8, scrollTrigger: st });
    draw(a, { trigger: pin, start: 'top 75%', end: 'top 5%', scrub: 0.6 });
    gsap.from(extra(stages[0]), { opacity: 0, scrollTrigger: { trigger: pin, start: 'top 30%', end: 'top top', scrub: true } });
    draw(b, { trigger: stages[1], containerAnimation: walk, start: 'left 80%', end: 'left 12%', scrub: true });
    const photo = stages[2].querySelector('picture');
    gsap.fromTo(photo, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: stages[2], containerAnimation: walk, start: 'left 85%', end: 'left 30%', scrub: true } });
    gsap.fromTo(photo.querySelector('img'), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: stages[2], containerAnimation: walk, start: 'left 85%', end: 'left 10%', scrub: true } });

    const to = (k) => {
      const st = walk.scrollTrigger, y = st.start + (st.end - st.start) * Math.min(1, (stages[k].offsetLeft - stages[0].offsetLeft) / dist());
      lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: 'smooth' });
    };
    const now = () => { const x = -gsap.getProperty(track, 'x'); return stages.reduce((m, s, k) => (Math.abs(s.offsetLeft - stages[0].offsetLeft - x) < Math.abs(stages[m].offsetLeft - stages[0].offsetLeft - x) ? k : m), 0); };
    track.goTo = (d) => to(Math.max(0, Math.min(stages.length - 1, now() + d)));
    // Tabbing to a link in an off-screen stage brings that stage into view
    const focus = (e) => { pin.scrollLeft = 0; track.scrollLeft = 0; if (e.target.matches(':focus-visible')) to(stages.findIndex((s) => s.contains(e.target))); };
    track.addEventListener('focusin', focus);
    return () => { sec.classList.remove('is-pinned'); delete track.goTo; track.removeEventListener('focusin', focus); bar.style.transform = ''; };
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Headings rise line by line. Only those still below the fold, so nothing on screen jumps.
    document.querySelectorAll('[data-lines]').forEach((h) => {
      if (below(h)) gsap.from(h.querySelectorAll('.ln > span'), { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    document.querySelectorAll('[data-mask]').forEach((m, i) => {
      if (!below(m)) return;
      const from = i % 2 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)';
      const st = { trigger: m, start: 'top 82%', once: true };
      gsap.fromTo(m, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: st, clearProps: 'clipPath' });
      const img = m.querySelector('img');
      if (img) gsap.from(img, { scale: 1.2, duration: 1.8, ease: 'power3.out', scrollTrigger: st, clearProps: 'transform' });
    });
    document.querySelectorAll('[data-rule]').forEach((r) => { if (below(r)) gsap.from(r, { scaleX: 0, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: r, start: 'top 90%', once: true } }); });
    document.querySelectorAll('[data-draw]').forEach((d) => gsap.fromTo(d.querySelectorAll('.lines path'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, stagger: { amount: 1.2 }, ease: 'power1.inOut' }));
  });

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll('[data-parallax]').forEach((p) => gsap.fromTo(p, { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    const h = document.querySelector('.hero__slides');
    if (h) gsap.to(h, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
