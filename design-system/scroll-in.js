/* LiamGuedes Design System · scroll slide-in
   Elements with [data-slide] enter from the left, bit by bit, as the page scrolls.
   Sets --p (0..1); the CSS uses the individual `translate` property so it never
   fights the 3D tilt. With reduced motion, they simply show. */
(() => {
  const els = [...document.querySelectorAll('[data-slide]')];
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let queued = false;
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = v => 1 - Math.pow(1 - v, 3);
  const run = () => {
    queued = false;
    const vh = innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      const p = ease(clamp((vh * 0.95 - r.top) / (vh * 0.42)));
      el.style.setProperty('--p', p.toFixed(3));
    });
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  document.documentElement.classList.add('slide-on');
  run();
})();
