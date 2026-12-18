/* Service rail: one card per service (icon, title, text, tags), running slowly
   from right to left. The rail stops on hover, keyboard focus and touch.
   Under the mouse a card tilts in 3D, with the same
   border and spotlight as the other cards (effects.css).
   Texts come from service-content.js.
   Markup: section.rail > .rl[data-rail] > .rl-track */
(function () {
  const rail = document.querySelector('[data-rail]');
  if (!rail || !window.LGServices) return;
  const track = rail.querySelector('.rl-track');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const SV = window.LGServices, KEYS = SV.keys;
  const ICON = {
    ios: '<rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M10.5 18.5h3"/>',
    ipad: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.4"/><path d="M11 16.8h2"/>',
    mac: '<rect x="2.5" y="4" width="19" height="12.5" rx="1.8"/><path d="M8.5 20.5h7M12 16.5v4"/>',
    watch: '<rect x="6" y="6" width="12" height="12" rx="3.5"/><path d="M9 6l.6-3.5h4.8L15 6M9 18l.6 3.5h4.8L15 18M12 9.5V12l1.6 1"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/>',
    sys: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5M4.5 12v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12"/>',
    sheet: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9h17M3.5 14.5h17M9.5 3.5v17"/>',
    auto: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
    ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    mentor: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5"/><path d="M16 4.5a3.2 3.2 0 0 1 0 6.3M18.5 14.8c1.4.9 2.3 2.6 2.5 5.2"/>'
  };

  let lang = (window.LG && LG.cur) || 'pt';
  const L = () => SV.text[lang] || SV.text.pt;

  function cardHtml(k, c, clone) {
    const d = c[k];
    return `<li class="rl-slot"${clone ? ' aria-hidden="true"' : ''}><article class="rl-card fx-neon fx-tilt">
      <span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="a">${ICON[k]}</g>${ICON[k]}</svg></span>
      <h3>${d.t}</h3><p>${d.p}</p><div class="tags">${d.tags.map(x => `<span>${x}</span>`).join('')}</div></article></li>`;
  }

  let half = 0, pos = 0;
  /* the length of one full set of cards, so the loop restarts without a jump */
  function measure() { const a = track.children[0], b = track.children[KEYS.length]; half = a && b ? b.offsetLeft - a.offsetLeft : 0; }
  function paint() {
    const c = L(), keep = rail.scrollLeft;
    track.innerHTML = KEYS.map(k => cardHtml(k, c, false)).join('') + KEYS.map(k => cardHtml(k, c, true)).join('');
    measure(); rail.scrollLeft = keep; pos = keep;
  }

  /* the slow run */
  const SPEED = 46; // px per second
  let hover = false, touch = false, focused = false, visible = false, touchT = 0, last = 0, raf = 0;
  const running = () => !reduce && !hover && !touch && !focused && visible;
  function tick(t) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(64, t - last); last = t;
    if (!running()) { pos = rail.scrollLeft; return; }
    pos += SPEED * dt / 1000;
    if (pos >= half) pos -= half;
    rail.scrollLeft = pos;
  }
  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? start() : stop(); }, { threshold: .05 }).observe(rail);

  /* wrap around when the person scrolls by hand */
  rail.addEventListener('scroll', () => {
    if (!half) return;
    if (rail.scrollLeft >= half) rail.scrollLeft -= half;
    else if (rail.scrollLeft <= 0 && touch) rail.scrollLeft += half;
    if (Math.abs(rail.scrollLeft - pos) > 2) pos = rail.scrollLeft;
  }, { passive: true });
  if (fine) { rail.addEventListener('pointerenter', () => hover = true); rail.addEventListener('pointerleave', () => hover = false); }
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { touch = true; clearTimeout(touchT); } });
  const release = () => { clearTimeout(touchT); touchT = setTimeout(() => touch = false, 2500); };
  rail.addEventListener('pointerup', release); rail.addEventListener('pointercancel', release);
  rail.addEventListener('focusin', e => { focused = !!(e.target.matches && e.target.matches(':focus-visible')); });
  rail.addEventListener('focusout', () => { focused = false; });
  addEventListener('resize', measure);

  /* 3D tilt: the slot holds the pointer and never moves, only the card inside turns */
  if (fine && !reduce) {
    let cur = null, raf2 = 0, px = .5, py = .5;
    const MAX = 8;
    const apply = () => {
      raf2 = 0; if (!cur) return;
      cur.style.setProperty('--fx-ry', ((px - .5) * MAX * 2).toFixed(2) + 'deg');
      cur.style.setProperty('--fx-rx', ((.5 - py) * MAX * 2).toFixed(2) + 'deg');
      cur.style.setProperty('--fx-mx', (px * 100).toFixed(1) + '%'); cur.style.setProperty('--fx-my', (py * 100).toFixed(1) + '%');
    };
    function reset() {
      if (!cur) return; cancelAnimationFrame(raf2); raf2 = 0;
      cur.style.setProperty('--fx-rx', '0deg'); cur.style.setProperty('--fx-ry', '0deg'); cur.classList.remove('is-active'); cur = null;
    }
    track.addEventListener('pointermove', e => {
      const s = e.target.closest('.rl-slot'); if (!s) return;
      const card = s.firstElementChild;
      if (card !== cur) { reset(); cur = card; card.classList.add('is-active'); }
      const r = s.getBoundingClientRect(); px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height;
      if (!raf2) raf2 = requestAnimationFrame(apply);
    });
    track.addEventListener('pointerleave', reset);
    track.addEventListener('pointerout', e => { if (cur && !cur.parentElement.contains(e.relatedTarget)) reset(); });
  }

  paint();
  if (document.fonts) document.fonts.ready.then(measure);
  if (window.LG) LG.on(l => { lang = l; paint(); });
})();
