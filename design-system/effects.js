/* LiamGuedes Design System · Effects: 3D tilt for .fx-tilt. No effect with reduced motion or touch. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  if (reduce || !fine) return;
  const MAX = 8;
  document.querySelectorAll('.fx-tilt').forEach(el => {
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
