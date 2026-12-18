/* LiamGuedes Design System · Projects carousel
   A native scroll-snap track (swipe, trackpad, keyboard) with extra life:
   - each slide scales/fades by how close it is to the front (--a) and shifts a
     little for parallax (--o), driven by the scroll position;
   - mouse drag, arrow buttons, dots and ← → keys;
   - the browser frame on the first slide shows a static screenshot (no zoom);
   - reduced motion: no scaling, parallax or cycling, jumps instead of gliding.
   Markup: .pj-car > ul.pj-track > li.pj-slide, plus .pj-dot, .pj-prev, .pj-next. */
(() => {
  const car = document.querySelector('.pj-car'); if (!car) return;
  const track = car.querySelector('.pj-track'), slides = [...track.children];
  const dots = [...car.querySelectorAll('.pj-dot')], prev = car.querySelector('.pj-prev'), next = car.querySelector('.pj-next');
  const count = car.querySelector('.pj-count b'), live = document.getElementById('pj-live');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let cur = -1, pos = [], gap = 1, raf = 0;

  const measure = () => {
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0, max = track.scrollWidth - track.clientWidth;
    pos = slides.map(s => Math.min(s.offsetLeft - pad, max));
    gap = slides.length > 1 ? Math.max(1, slides[1].offsetLeft - slides[0].offsetLeft) : 1;
  };
  const go = i => {
    i = clamp(i, 0, slides.length - 1);
    track.scrollTo({ left: pos[i], behavior: reduce ? 'auto' : 'smooth' });
  };
  const update = () => {
    raf = 0;
    const x = track.scrollLeft; let best = 0, bd = Infinity;
    slides.forEach((s, i) => {
      const d = (pos[i] - x) / gap, ad = Math.abs(d);
      if (!reduce) { s.style.setProperty('--a', (1 - clamp(ad)).toFixed(3)); s.style.setProperty('--o', clamp(d, -1, 1).toFixed(3)); }
      if (ad < bd) { bd = ad; best = i; }
    });
    if (best !== cur) {
      cur = best;
      slides.forEach((s, i) => s.classList.toggle('is-on', i === cur));
      dots.forEach((d, i) => { d.classList.toggle('on', i === cur); i === cur ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); });
      if (count) count.textContent = String(cur + 1).padStart(2, '0');
      prev.disabled = cur === 0; next.disabled = cur === slides.length - 1;
      const t = slides[cur].querySelector('h3'); if (live && t) live.textContent = (cur + 1) + ' / ' + slides.length + ': ' + t.textContent;
      cycle();
    }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
  track.addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { measure(); ask(); });
  prev.addEventListener('click', () => go(cur - 1)); next.addEventListener('click', () => go(cur + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  car.addEventListener('keydown', e => {
    if (e.target.closest('a,button') && !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const k = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: slides.length - 1 }[e.key];
    if (k === undefined) return; e.preventDefault(); go(k);
  });

  /* mouse drag (touch and trackpad already scroll natively) */
  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button')) return;
    drag = { x: e.clientX, l: track.scrollLeft, moved: false };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; track.classList.add('drag'); }
    if (drag.moved) track.scrollLeft = drag.l - dx;
  });
  const end = () => {
    if (!drag) return;
    const d = drag; drag = null; track.classList.remove('drag');
    if (d.moved) { const x = track.scrollLeft; go(pos.reduce((b, p, i) => Math.abs(p - x) < Math.abs(pos[b] - x) ? i : b, 0)); }
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);

  /* screenshots on the first slide */
  const shots = [...car.querySelectorAll('.pj-a .pj-shots img')];
  let si = 0, timer = 0, visible = false, hover = false;
  const show = i => { si = (i + shots.length) % shots.length; shots.forEach((im, k) => im.classList.toggle('on', k === si)); };
  function cycle() {
    clearInterval(timer); timer = 0;
    if (reduce || shots.length < 2 || !visible || hover || cur !== 0) return;
    timer = setInterval(() => show(si + 1), 3600);
  }
  const frame = car.querySelector('.pj-a .pj-frame');
  if (frame) { frame.addEventListener('pointerenter', () => { hover = true; cycle(); }); frame.addEventListener('pointerleave', () => { hover = false; cycle(); }); }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; car.classList.toggle('in-view', visible); cycle(); }, { threshold: .25 }).observe(car);
  document.addEventListener('visibilitychange', () => { visible = !document.hidden && visible; cycle(); });

  measure(); update();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); ask(); });
  addEventListener('load', () => { measure(); ask(); });
})();
