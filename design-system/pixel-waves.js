/* LiamGuedes Design System · Pixel waves
   Draws a field of round dots that bends into flowing waves on any <canvas class="fx-waves">.
   Colors come from the --wave-colors token, read on the canvas, so any container can recolour its own water.
   data-fit on the canvas fits the waves to a wide, short box (the footer), leaves the middle calm and draws
   bigger, brighter dots, because there the water is the whole picture. The pointer pushes the dots aside.
   Clicks drop a stone in the water: a ripple spreads from the click point
   (also on demand: document.dispatchEvent(new CustomEvent('lg:ripple',{detail:{x,y}})) with client coords).
   Reduced motion: one still frame, no ripples. Pauses when off screen or when the tab is hidden. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hex = h => { h = h.trim().replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  document.querySelectorAll('canvas.fx-waves').forEach(cv => {
    const ctx = cv.getContext('2d'), fit = 'fit' in cv.dataset;
    /* palette and one sprite per stop: drawing images is much cheaper than arc().
       Rebuilt on the "lg:theme" event so a theme switch recolours the waves. */
    let pal = [], sprites = [], blend = 'lighter';
    const build = () => {
      const cs = getComputedStyle(cv);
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
    let w = 0, h = 0, dpr = 1, gap = 14, visible = true, raf = 0, q = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 ? 1.3 : 1, acc = 0, cnt = 0; // q: quality divider, raised if frames run slow
    const ptr = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4 };
    const ripples = []; // {x, y, t0}

    /* The grid and everything that depends only on a dot's position is computed once per resize,
       so each frame only pays for the moving parts. */
    let cols = 0, rows = 0, N = 0, G = null, colX = null, rowY = null, colW = null, rowW = null;
    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* denser field, capped at about 11k dots so it holds 60 fps */
      gap = Math.max(w < 600 ? 8.5 : 10.5, Math.sqrt(w * h / 11000)) * q;
      cols = Math.ceil((w + 2 * gap) / gap); rows = Math.ceil((h + 2 * gap) / gap); N = cols * rows;
      colX = new Float32Array(cols); rowY = new Float32Array(rows); colW = new Float32Array(cols); rowW = new Float32Array(rows);
      for (let i = 0; i < cols; i++) colX[i] = -gap + i * gap;
      for (let j = 0; j < rows; j++) rowY[j] = -gap + j * gap;
      G = new Float32Array(N * 6); // a, ring, sin a, cos a, a*2-d*7, a*3-d*9
      const cx = w * .5, cy = h * .47, R = Math.max(w, h) * .55, RY = fit ? h * .56 : R * .62;
      for (let j = 0, n = 0; j < rows; j++) for (let i = 0; i < cols; i++, n += 6) {
        const dx = (colX[i] - cx) / R, dy = (rowY[j] - cy) / RY;
        const d = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
        G[n] = an;
        G[n + 1] = Math.exp(-((d - .85) ** 2) / .12) * Math.min(1, Math.max(0, (d - .5) / .3));
        G[n + 2] = Math.sin(an); G[n + 3] = Math.cos(an);
        G[n + 4] = an * 2 - d * 7; G[n + 5] = an * 3 - d * 9;
      }
    };

    const frame = time => {
      const t = time * .00022;
      ptr.x += (ptr.tx - ptr.x) * .08; ptr.y += (ptr.ty - ptr.y) * .08;
      const ha = t * 1.4, t3 = t * 3, t26 = t * 2.6, offK = gap * 1.6;
      for (let i = ripples.length - 1; i >= 0; i--) { const r = ripples[i]; r.s = (time - r.t0) / 1000; r.rr = r.s * r.v; r.amp = r.k * (1 - Math.exp(-r.s * 9)) * Math.exp(-r.s * r.decay); r.w2 = r.wd + r.s * 30; if (r.s > r.life) ripples.splice(i, 1); }
      const live = ripples.filter(r => r.amp >= .01), nr = live.length;
      for (let i = 0; i < cols; i++) colW[i] = Math.sin(colX[i] * .004 + t * 2.2) * .6;
      for (let j = 0; j < rows; j++) rowW[j] = Math.cos(rowY[j] * .005 - t * 1.7) * .6;
      const pOn = ptr.x > -5e3;
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = blend;
      const last = sprites.length - 1;
      for (let j = 0, n = 0; j < rows; j++) {
        const y = rowY[j], rw = rowW[j];
        for (let i = 0; i < cols; i++, n += 6) {
          const x = colX[i], ring = G[n + 1];
          let px = x, py = y, e = 0, arm = 0;
          if (ring > .02) {
            /* swirling arms around a calm centre, warped by a slow travelling wave */
            arm = Math.sin(G[n + 4] + colW[i] + rw + t3) * .5 + .5;
            e = arm ** 2.4 * ring + .05 * ring;
            /* dots slide along the wave, so rows bend instead of sitting on a grid */
            const off = Math.sin(G[n + 5] + t26) * offK * ring;
            px -= G[n + 2] * off; py += G[n + 3] * off;
          }
          if (pOn) {
            const pdx = px - ptr.x, pdy = py - ptr.y;
            if (pdx > -120 && pdx < 120 && pdy > -120 && pdy < 120) {
              const pd = Math.sqrt(pdx * pdx + pdy * pdy);
              if (pd < 120) { const k = (1 - pd / 120) ** 2; px += pdx / (pd || 1) * k * 12; py += pdy / (pd || 1) * k * 12; e += k * .25; }
            }
          }
          for (let q = 0; q < nr; q++) {
            const r = live[q], rdx = px - r.x, rdy = py - r.y, lim = r.rr + r.reach;
            if (rdx > lim || rdx < -lim || rdy > lim || rdy < -lim) continue;
            const rd = Math.sqrt(rdx * rdx + rdy * rdy), diff = rd - r.rr;
            if (diff > -r.reach && diff < r.reach) {
              const wv = Math.sin(diff * r.f) * Math.exp(-((diff / r.w2) ** 2)) * r.amp;
              px += rdx / (rd || 1) * wv * 13; py += rdy / (rd || 1) * wv * 13; e += Math.abs(wv) * 1.1;
            }
          }
          if (e < .04) continue;
          const an = G[n];
          const c1 = Math.cos(an - ha - 3.6), c2 = Math.cos(an - ha - .5);
          const hot = (c1 > 0 ? c1 ** 6 : 0) + (c2 > 0 ? c2 ** 6 * .6 : 0);
          const k = Math.min(1, .1 + arm * .45 + hot * .45 + (e > .7 ? .35 : 0));
          /* calm base: dots stay dim so the ripple reads as light moving across water */
          ctx.globalAlpha = fit ? Math.min(1, .16 + e * 1.05) : Math.min(.85, .1 + e * .5);
          const rad = fit ? .7 + Math.min(e, 1.2) * 2.9 : .6 + Math.min(e, 1.2) * 1.9;
          ctx.drawImage(sprites[(k * last + .5) | 0], px - rad, py - rad, rad * 2, rad * 2);
        }
      }
    };

    let last = 0;
    const loop = time => {
      if (time - last > 15) {
        const t0 = performance.now(); frame(time); last = time;
        /* slow device: after 24 frames, if drawing costs more than 7 ms on average, use fewer dots (up to 1.9x) */
        acc += performance.now() - t0;
        if (++cnt === 24) { if (acc / cnt > 7 && q < 1.9) { q *= 1.3; size(); } acc = 0; cnt = 0; }
      } raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };

    size();
    document.addEventListener('lg:theme', () => { build(); if (reduce) frame(4000); });
    if (reduce) { frame(4000); addEventListener('resize', () => { size(); frame(4000); }); return; }
    addEventListener('resize', size);
    /* the lower part of the canvas fades out, so stop drawing once only a sliver is left on screen */
    new IntersectionObserver(([en]) => { visible = en.intersectionRatio > (fit ? .02 : .3); if (visible) start(); }, { threshold: [0, .02, .3, 1] }).observe(cv);
    document.addEventListener('visibilitychange', start);
    const host = cv.parentElement;
    host.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top; if (e.pointerType === 'mouse' || e.buttons) touchWater(e.clientX, e.clientY); }, { passive: true });
    host.addEventListener('pointerleave', () => { ptr.tx = ptr.ty = -1e4; });
    /* A click is a stone: big, slow, long. A moving pointer is a fingertip: small rings that trail behind it. */
    const MAX = 16;
    const add = rp => { ripples.push(rp); while (ripples.length > MAX) { const i = ripples.findIndex(q => q.trail); ripples.splice(i < 0 ? 0 : i, 1); } start(); };
    const drop = (cx, cy) => { const r = cv.getBoundingClientRect(); add({ x: cx - r.left, y: cy - r.top, t0: performance.now(), s: 0, rr: 0, amp: 0, k: 1, v: 430, decay: 1.05, life: 3.4, f: .05, wd: 70, reach: 170 }); };
    let lx = -1e4, ly = -1e4, lt = 0;
    const touchWater = (cx, cy) => {
      const r = cv.getBoundingClientRect(), x = cx - r.left, y = cy - r.top, now = performance.now();
      if (Math.hypot(x - lx, y - ly) < 26 || now - lt < 34) return;
      lx = x; ly = y; lt = now;
      add({ x, y, t0: now, s: 0, rr: 0, amp: 0, k: .8, v: 210, decay: 2, life: 1.7, f: .08, wd: 32, reach: 90, trail: true });
    };
    host.addEventListener('pointerdown', e => drop(e.clientX, e.clientY));
    host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('a,button')) { const b = e.target.getBoundingClientRect(); drop(b.left + b.width / 2, b.top + b.height / 2); } });
    document.addEventListener('lg:ripple', e => drop(e.detail.x, e.detail.y));
    start();
  });
})();
