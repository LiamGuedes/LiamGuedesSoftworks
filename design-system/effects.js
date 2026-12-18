/* LiamGuedes Design System · Effects: 3D tilt for .fx-tilt. No effect with reduced motion or touch. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  if (reduce || !fine) return;
  const MAX = 8;
  // [data-fx-with="selector"]: other elements in the same parent turn with the card (text that sits over it)
  const followers = el => el.dataset.fxWith ? [...el.parentElement.querySelectorAll(el.dataset.fxWith)] : [];
  const set = (el, x, y) => {
    followers(el).forEach(f => {
      f.style.setProperty('--fx-ry', `${(x - .5) * MAX * 2}deg`);
      f.style.setProperty('--fx-rx', `${(.5 - y) * MAX * 2}deg`);
      f.classList.add('is-active');
    });
    el.style.setProperty('--fx-ry', `${(x - .5) * MAX * 2}deg`);
    el.style.setProperty('--fx-rx', `${(.5 - y) * MAX * 2}deg`);
    el.style.setProperty('--fx-mx', `${x * 100}%`);
    el.style.setProperty('--fx-my', `${y * 100}%`);
    el.classList.add('is-active');
  };
  const rest = el => {
    followers(el).forEach(f => { f.style.setProperty('--fx-rx', '0deg'); f.style.setProperty('--fx-ry', '0deg'); f.classList.remove('is-active'); });
    el.style.setProperty('--fx-rx', '0deg'); el.style.setProperty('--fx-ry', '0deg');
    el.classList.remove('is-active');
  };
  // [data-fx-zone]: cards sitting under other content (their own text overlays them) follow the pointer by position
  const zones = [...document.querySelectorAll('.fx-tilt[data-fx-zone]')];
  if (zones.length) addEventListener('pointermove', e => {
    zones.forEach(el => {
      const r = el.getBoundingClientRect();
      const inside = r.width && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
        && el.checkVisibility({ visibilityProperty: true, opacityProperty: true });
      if (inside) set(el, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      else if (el.classList.contains('is-active')) rest(el);
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => zones.forEach(rest));
  document.querySelectorAll('.fx-tilt:not([data-fx-zone])').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--fx-ry', `${(x - .5) * MAX * 2}deg`);
      el.style.setProperty('--fx-rx', `${(.5 - y) * MAX * 2}deg`);
      el.style.setProperty('--fx-mx', `${x * 100}%`);
      el.style.setProperty('--fx-my', `${y * 100}%`);
      el.classList.add('is-active');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--fx-rx', '0deg'); el.style.setProperty('--fx-ry', '0deg');
      el.classList.remove('is-active');
    });
  });
})();
