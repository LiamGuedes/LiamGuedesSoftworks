/* LiamGuedes Design System · Nav island
   Pill navbar that becomes a Dynamic Island after the first screen.
   The island names the section in view and opens on hover, focus or tap. */
(() => {
  const hd = document.querySelector('header.nav-island');
  if (!hd) return;
  const shell = hd.querySelector('.ni-shell');
  const btn = hd.querySelector('.ni-compact');
  const label = hd.querySelector('.ni-label');
  const links = [...hd.querySelectorAll('nav a[href^="#"]')];
  const measure = document.createElement('span');
  measure.className = 'ni-measure'; measure.setAttribute('aria-hidden', 'true');
  document.body.appendChild(measure);

  let island = false, open = false, current = null, closeT = 0, openY = 0;
  const threshold = () => Math.min(innerHeight * .55, 420);

  const render = () => {
    hd.classList.toggle('is-island', island && !open);
    hd.classList.toggle('is-open', island && open);
    btn.setAttribute('aria-expanded', String(open));
    btn.tabIndex = island && !open ? 0 : -1;
  };

  // Island width follows its label, like the real one resizing for each activity
  const fit = text => {
    measure.textContent = text;
    shell.style.setProperty('--ni-iw', Math.ceil(measure.offsetWidth + 24 + 10 + 7 + 10 + 28) + 'px');
  };
  const setLabel = text => {
    if (label.textContent === text) return;
    label.classList.add('swap');
    label.textContent = text;
    fit(text);
    requestAnimationFrame(() => requestAnimationFrame(() => label.classList.remove('swap')));
  };
  const home = () => hd.querySelector('.logo').textContent.trim();
  const refreshLabel = () => setLabel(current ? current.textContent.trim() : home());

  // Section in view drives the label; sections without a nav link keep the last one
  const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      current = links.find(a => a.getAttribute('href') === '#' + e.target.id) || null;
      links.forEach(a => a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      refreshLabel();
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  targets.forEach(t => io.observe(t));
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < (targets[0] ? targets[0].offsetTop - innerHeight * .5 : 0) && current) { current = null; refreshLabel(); }
    const next = y > threshold();
    if (next !== island) { island = next; if (!island) open = false; render(); }
    if (open && !shell.matches(':hover') && Math.abs(y - openY) > 60) { open = false; render(); }
  }, { passive: true });

  const openIt = () => { clearTimeout(closeT); if (!island || open) return; open = true; openY = scrollY; render(); };
  const closeIt = (delay = 0) => { clearTimeout(closeT); closeT = setTimeout(() => { open = false; render(); }, delay); };

  btn.addEventListener('click', () => { openIt(); const f = hd.querySelector('.bar a'); f && f.focus({ preventScroll: true }); });
  shell.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') openIt(); });
  shell.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && open) closeIt(280); });
  hd.addEventListener('focusin', e => { if (e.target !== btn) openIt(); });
  hd.addEventListener('focusout', e => { if (!hd.contains(e.relatedTarget)) closeIt(); });
  hd.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { open = false; render(); btn.focus(); } });
  links.forEach(a => a.addEventListener('click', () => { if (island) closeIt(); }));
  document.addEventListener('pointerdown', e => { if (open && !hd.contains(e.target)) closeIt(); });

  // Language switch rewrites the nav text; keep the label in sync
  if (window.LG && LG.on) LG.on(() => setTimeout(refreshLabel, 0));
  document.fonts && document.fonts.ready.then(() => fit(label.textContent));

  fit(home()); label.textContent = home();
  island = scrollY > threshold();
  render();
})();
