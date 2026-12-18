/* v2 preview: navbar progress, toast, easter egg, mini habit app, image error states. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => (window.LG && LG.cur) || (document.documentElement.lang || 'pt').slice(0, 2);
  const T = {
    pt: { egg: 'Você achou o segredo. Esse site é feito à mão, com carinho.', err: 'Não consegui abrir os detalhes agora.', retry: 'Tentar de novo'  },
    en: { egg: 'You found the secret. This site is handmade, with care.', err: 'I could not open the details right now.', retry: 'Try again'  }
  };
  const t = () => T[lang()] || T.pt;

  /* ---- toast ---- */
  let toastEl = null, toastT = 0;
  window.LGToast = (msg, o = {}) => {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'lg-toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
    clearTimeout(toastT);
    toastEl.hidden = false; toastEl.textContent = '';
    const s = document.createElement('span'); s.textContent = msg; toastEl.append(s);
    if (o.action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = o.label; b.onclick = () => { toastEl.hidden = true; o.action(); }; toastEl.append(b); }
    toastT = setTimeout(() => { toastEl.hidden = true; }, o.ms || 5200);
  };
  window.LGT = () => t();

  /* ---- navbar progress ---- */
  const shell = document.querySelector('.ni-shell');
  if (shell) {
    const bar = document.createElement('i'); bar.className = 'ni-prog'; bar.setAttribute('aria-hidden', 'true'); shell.append(bar);
    let tick = false;
    const upd = () => { tick = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)).toFixed(4) : 0) + ')'; };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  }

  /* ---- image error state (any image on the page) ---- */
  document.addEventListener('error', e => { const i = e.target; if (i && i.tagName === 'IMG') i.classList.add('img-off'); }, true);

  /* ---- easter egg: five clicks on the logo ---- */
  const logo = document.querySelector('.logo');
  if (logo) {
    let n = 0, t0 = 0;
    logo.addEventListener('click', () => {
      const now = performance.now(); n = now - t0 < 1600 ? n + 1 : 1; t0 = now;
      if (n >= 5) { n = 0; burst(logo.getBoundingClientRect()); LGToast(t().egg, { ms: 6000 }); }
    });
  }
  function burst(r) {
    if (reduce) return;
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    Object.assign(cv.style, { position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 130 });
    const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.append(cv);
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    const cols = ['#a4ad5e', '#e3e7c4', '#697046', '#ffffff'];
    const ps = Array.from({ length: 110 }, () => { const a = Math.random() * 6.283, v = 3 + Math.random() * 9; return { x: r.left + 24, y: r.top + r.height / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, s: 2 + Math.random() * 4, c: cols[(Math.random() * 4) | 0], r: Math.random() * 6 }; });
    let f = 0;
    (function loop() {
      g.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += .12; g.globalAlpha = Math.max(0, 1 - f / 110); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillRect(-p.s, -p.s / 2, p.s * 2, p.s); g.restore(); });
      if (++f < 110) requestAnimationFrame(loop); else cv.remove();
    })();
  }

})();
