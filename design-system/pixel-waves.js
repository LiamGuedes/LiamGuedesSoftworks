/* LiamGuedes Design System · Pixel waves
   Draws a field of round dots that bends into flowing waves on any <canvas class="fx-waves">.
   Colors come from the theme's --wave-colors token. The pointer pushes the dots aside.
   Clicks drop a stone in the water: a ripple spreads from the click point
   (also on demand: document.dispatchEvent(new CustomEvent('lg:ripple',{detail:{x,y}})) with client coords).
   Reduced motion: one still frame, no ripples. Pauses when off screen or when the tab is hidden. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hex = h => { h = h.trim().replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  document.querySelectorAll('canvas.fx-waves').forEach(cv => {
    const ctx = cv.getContext('2d');
    /* palette and one sprite per stop: drawing images is much cheaper than arc().
       Rebuilt on the "lg:theme" event so a theme switch recolours the waves. */
    let pal = [], sprites = [], blend = 'lighter';
    const build = () => {
      const cs = getComputedStyle(document.documentElement);
      blend = cs.getPropertyValue('--wave-blend').trim() || 'lighter';
      const v = cs.getPropertyValue('--wave-colors');
      pal = (v.trim() || '#2a35ff,#5a6bff,#a66cff,#ff7a6b,#ffffff').split(',').map(hex);
      sprites = pal.map(c => {
        const sp = document.createElement('canvas'); sp.width = sp.height = 32;
        const g = sp.getContext('2d'); g.fillStyle = `rgb(${c[0]} ${c[1]} ${c[2]})`;
        g.beginPath(); g.arc(16, 16, 15, 0, 6.2832); g.fill(); return sp;
      });
    };
    build();
    let w = 0, h = 0, dpr = 1, gap = 14, visible = true, raf = 0;
    const ptr = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4 };
    const ripples = []; // {x, y, t0}

    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 600 ? 12 : 15;
    };

    const frame = time => {
      const t = time * .00022;
      ptr.x += (ptr.tx - ptr.x) * .12; ptr.y += (ptr.ty - ptr.y) * .12;
      const cx = w * .5, cy = h * .47, R = Math.max(w, h) * .55;
      const ha = t * 1.4;
      for (let i = ripples.length - 1; i >= 0; i--) { const r = ripples[i]; r.s = (time - r.t0) / 1000; r.rr = r.s * 520; r.amp = Math.exp(-r.s * 1.3); if (r.s > 2.8) ripples.splice(i, 1); }
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = blend;
      for (let y = -gap; y < h + gap; y += gap) {
        for (let x = -gap; x < w + gap; x += gap) {
          const dx = (x - cx) / R, dy = (y - cy) / (R * .62);
          const d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
          /* swirling arms around a calm centre, warped by a slow travelling wave */
          const warp = Math.sin(x * .004 + t * 2.2) * .6 + Math.cos(y * .005 - t * 1.7) * .6;
          const arm = Math.sin(a * 2 - d * 7 + warp + t * 3) * .5 + .5;
          const ring = Math.exp(-((d - .85) ** 2) / .12) * Math.min(1, Math.max(0, (d - .5) / .3));
          let e = arm ** 2.4 * ring;
          /* dots slide along the wave, so rows bend instead of sitting on a grid */
          const off = Math.sin(a * 3 - d * 9 + t * 2.6) * gap * 1.6 * ring;
          let px = x - Math.sin(a) * off, py = y + Math.cos(a) * off;
          const pdx = px - ptr.x, pdy = py - ptr.y, pd = Math.hypot(pdx, pdy);
          if (pd < 160) { const k = (1 - pd / 160) ** 2; px += pdx / (pd || 1) * k * 30; py += pdy / (pd || 1) * k * 30; e += k * .5; }
          for (const r of ripples) {
            const rdx = px - r.x, rdy = py - r.y, rd = Math.hypot(rdx, rdy), diff = rd - r.rr;
            if (diff > -170 && diff < 170) {
              const wv = Math.sin(diff * .055) * Math.exp(-((diff / 75) ** 2)) * r.amp;
              px += rdx / (rd || 1) * wv * 16; py += rdy / (rd || 1) * wv * 16; e += Math.abs(wv) * .95;
            }
          }
          e += .05 * ring;
          if (e < .04) continue;
          const hot = Math.max(0, Math.cos(a - ha - 3.6)) ** 6 + Math.max(0, Math.cos(a - ha - .5)) ** 6 * .6;
          const k = Math.min(1, .1 + arm * .45 + hot * .45 + (e > .7 ? .35 : 0));
          ctx.globalAlpha = Math.min(1, .25 + e);
          const r = .8 + e * 2.4;
          ctx.drawImage(sprites[Math.round(k * (sprites.length - 1))], px - r, py - r, r * 2, r * 2);
        }
      }
    };

    let last = 0;
    const loop = time => { if (time - last > 24) { frame(time); last = time; } raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };

    size();
    document.addEventListener('lg:theme', () => { build(); if (reduce) frame(4000); });
    if (reduce) { frame(4000); addEventListener('resize', () => { size(); frame(4000); }); return; }
    addEventListener('resize', size);
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }).observe(cv);
    document.addEventListener('visibilitychange', start);
    const host = cv.parentElement;
    host.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top; });
    host.addEventListener('pointerleave', () => { ptr.tx = ptr.ty = -1e4; });
    const drop = (cx, cy) => { const r = cv.getBoundingClientRect(); ripples.push({ x: cx - r.left, y: cy - r.top, t0: performance.now(), s: 0, rr: 0, amp: 1 }); if (ripples.length > 5) ripples.shift(); start(); };
    host.addEventListener('pointerdown', e => drop(e.clientX, e.clientY));
    host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('a,button')) { const b = e.target.getBoundingClientRect(); drop(b.left + b.width / 2, b.top + b.height / 2); } });
    document.addEventListener('lg:ripple', e => drop(e.detail.x, e.detail.y));
    start();
  });
})();
