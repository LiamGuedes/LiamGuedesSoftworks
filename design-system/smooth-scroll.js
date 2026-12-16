/* LiamGuedes Design System · Smooth scroll
   Lenis (MIT, vendor/) adds inertia to wheel and trackpad scrolling.
   Touch keeps the native iOS/Android scroll. Keyboard, scrollbar and find-in-page
   still use native scrolling. Off when the visitor prefers reduced motion. */
(() => {
  if (!window.Lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lenis = new Lenis({ lerp: .1, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, autoRaf: true,
    prevent: node => node.closest && !!node.closest('[data-lenis-prevent], .gal') });
  window.LGScroll = lenis;
  lenis.scrollTo(0, { immediate: true, force: true }); // start at the hero

  // Anchors glide too, then move focus to the target so keyboard and screen reader users land there
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const id = a.getAttribute('href');
    const t = id === '#' ? document.body : document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    lenis.scrollTo(t, { offset: id === '#top' ? 0 : -16, duration: 1.1, easing: x => 1 - Math.pow(1 - x, 4) });
    if (!t.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
    try { history.pushState(null, '', id); } catch (err) {}
  });
})();
