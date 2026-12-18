/* LiamGuedes Design System · Work steps
   Drives .ws: the segmented toggle picks a way of working, and its steps play one by one.
   - The line after the current step is the clock: when it is full, the next step opens.
   - It only runs on screen, waits while the mouse is over the steps or details, and stops at the last step.
   - Choosing a step, or previous and next, pauses it. The play button starts it again.
   - Reduced motion: nothing plays by itself and changes are instant. */
(() => {
  const ws = document.querySelector('.ws'); if (!ws) return;
  const STEP = 6000;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seg = ws.querySelector('.seg'), tabs = [...seg.querySelectorAll('[role=tab]')];
  const live = ws.querySelector('.ws-live');
  const t = k => window.LG ? LG.t(k) : '';
  let side = 0, playing = !reduce, visible = false, hover = false, raf = 0, last = 0;

  const panels = [...ws.querySelectorAll('.ws-panel')].map((el, p) => {
    const P = { el, steps: [...el.querySelectorAll('.ws-steps>li')], cur: 0, time: 0,
      count: el.querySelector('.ws-count'), play: el.querySelector('.ws-play'), prev: el.querySelector('.ws-prev'), next: el.querySelector('.ws-next') };
    el.style.setProperty('--side', p ? 1 : -1);
    P.steps.forEach((li, i) => li.querySelector('.ws-tab').addEventListener('click', () => pick(i)));
    P.prev.addEventListener('click', () => pick(P.cur - 1));
    P.next.addEventListener('click', () => pick(P.cur + 1));
    P.play.addEventListener('click', () => {
      if (!playing && P.cur === P.steps.length - 1) show(0);
      playing = !playing; sync();
    });
    const stage = el.querySelector('.ws-stage');
    stage.addEventListener('pointerover', e => { hover = e.pointerType === 'mouse' && !e.target.closest('.ws-ctl'); });
    stage.addEventListener('pointerleave', () => { hover = false; });
    return P;
  });
  const now = () => panels[side];
  const label = P => t('wsOf').replace('{n}', P.cur + 1).replace('{t}', P.steps.length);

  function show(i) {
    const P = now();
    P.el.style.setProperty('--dir', i < P.cur ? -1 : 1);
    P.cur = i; P.time = 0;
    P.steps.forEach((li, k) => {
      const b = li.querySelector('.ws-tab');
      li.classList.toggle('is-on', k === i); li.classList.toggle('is-done', k < i);
      li.style.setProperty('--f', k < i ? 1 : 0);
      k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
    });
    sync();
  }
  function pick(i) {
    const P = now();
    if (i < 0 || i >= P.steps.length) return;
    playing = false; show(i);
    live.textContent = label(P) + ': ' + P.steps[i].querySelector('h3').textContent;
  }
  function sync() {
    const P = now();
    ws.classList.toggle('is-playing', playing);
    P.count.textContent = label(P);
    P.play.setAttribute('aria-label', t(playing ? 'wsPause' : 'wsPlay'));
    /* aria-disabled, not disabled: the button keeps the keyboard focus at either end */
    P.prev.setAttribute('aria-disabled', String(P.cur === 0));
    P.next.setAttribute('aria-disabled', String(P.cur === P.steps.length - 1));
    if (playing && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function tick(ts) {
    raf = 0;
    if (!playing || !visible) return;
    const P = now(), dt = Math.max(0, Math.min(64, ts - last)); last = ts;
    if (!hover) {
      P.time += dt;
      P.steps[P.cur].style.setProperty('--f', Math.min(1, P.time / STEP).toFixed(4));
      if (P.time >= STEP) show(P.cur + 1);
      if (P.cur === P.steps.length - 1) { playing = false; sync(); return; }
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function choose(p, focus) {
    if (p !== side) {
      side = p; hover = false; playing = !reduce;
      seg.style.setProperty('--at', p);
      panels.forEach((P, k) => P.el.classList.toggle('is-on', k === p));
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === p)); b.tabIndex = k === p ? 0 : -1; });
      show(0);
    }
    if (focus) tabs[p].focus();
  }
  tabs.forEach((b, p) => b.addEventListener('click', () => choose(p)));
  seg.addEventListener('keydown', e => {
    const p = { ArrowLeft: (side + tabs.length - 1) % tabs.length, ArrowRight: (side + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (p === undefined) return;
    e.preventDefault(); choose(p, true);
  });

  new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; sync(); }, { threshold: .35 }).observe(ws);
  if (window.LG) LG.on(sync);
  show(0);
})();
