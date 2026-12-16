/* LiamGuedes Design System · Liquid glass
   Builds the SVG lens used to refract the backdrop (Chromium only: other engines
   do not accept url() in backdrop-filter), and lets each .lq rim follow the pointer. */
(() => {
  const root = document.documentElement;
  const ua = navigator.userAgent;
  const chromium = /Chrome\/|Edg\//.test(ua) && !/CriOS|FxiOS|Firefox/.test(ua);
  const lowTransparency = matchMedia('(prefers-reduced-transparency: reduce)').matches;

  if (chromium && !lowTransparency) {
    /* Displacement map: a squircle lens. Near the edge, samples are pulled inward,
       so the backdrop bends like light through the rim of a glass drop. */
    const S = 128, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d'), img = g.createImageData(S, S), band = .38;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const nx = (x + .5) / S * 2 - 1, ny = (y + .5) / S * 2 - 1;
      const q = (nx ** 4 + ny ** 4) ** .25, d = 1 - q;
      let dx = 0, dy = 0;
      if (d < band && q > 0) {
        const gx = Math.sign(nx) * Math.abs(nx) ** 3, gy = Math.sign(ny) * Math.abs(ny) ** 3, gl = Math.hypot(gx, gy) || 1;
        const s = (1 - Math.max(0, d) / band) ** 2;
        dx = -gx / gl * s; dy = -gy / gl * s;
      }
      const i = (y * S + x) * 4;
      img.data[i] = 128 + dx * 127; img.data[i + 1] = 128 + dy * 127; img.data[i + 2] = 128; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    svg.innerHTML = `<filter id="lq-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feImage href="${cv.toDataURL()}" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map"/>
      <feDisplacementMap in="SourceGraphic" in2="map" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    document.body.appendChild(svg);
    root.classList.add('lq-refract');
  }

  /* Rim light follows the pointer */
  const track = el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
  };
  document.querySelectorAll('.lq').forEach(track);
})();
