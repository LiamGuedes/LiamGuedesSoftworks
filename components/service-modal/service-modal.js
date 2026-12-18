/* Service modal: a window that grows out of the element that opened it.
   The markup lives in service-modal.html (a <template>), the style in
   service-modal.css. This file only fills it, animates it and handles keys.

   LGModal.preload()            fetch the markup ahead of time (optional)
   LGModal.open({ from, art, data, onOpen, onClose })
   LGModal.close()
   data: { title, lead, howLabel, how[], getLabel, get[], tags[], cta:{label,href}, closeLabel }
         (how, get and tags may be empty: that part is hidden)

   It needs http(s) because it loads the HTML with fetch. */
(function () {
  const SRC = document.currentScript && document.currentScript.src;
  const URL_HTML = new URL('service-modal.html', SRC || location.href).href;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_IN = 'cubic-bezier(.28,.84,.32,1)', EASE_OUT = 'cubic-bezier(.4,0,.3,1)';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let tpl = null, loading = null, root = null, win = null, back = null;
  let state = null, anims = [];

  function load() {
    if (tpl) return Promise.resolve(tpl);
    if (!loading) loading = fetch(URL_HTML).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(t => { tpl = new DOMParser().parseFromString(t, 'text/html').getElementById('lg-modal'); if (!tpl) throw new Error('template'); return tpl; })
      .catch(e => { loading = null; throw e; });
    return loading;
  }
  function mount() {
    if (root) return;
    root = tpl.content.firstElementChild.cloneNode(true);
    document.body.append(root);
    win = root.querySelector('.md-win'); back = root.querySelector('.md-back');
    back.addEventListener('click', () => LGModal.close());
    win.addEventListener('click', e => { if (e.target.closest('.md-x')) LGModal.close(); });
    root.addEventListener('keydown', onKey);
    addEventListener('resize', () => { if (state && !state.closing) place(); });
  }
  const slot = n => win.querySelector(`[data-slot="${n}"]`);
  function fill(art, d) {
    slot('art').innerHTML = art;
    slot('art').querySelectorAll('img').forEach(img => {
      const box = img.parentElement, fail = () => { box.classList.remove('is-wait'); img.remove(); const f = document.createElement('span'); f.className = 'md-imgfail'; f.setAttribute('aria-hidden', 'true'); f.textContent = (d.title || '?').trim().charAt(0); box.append(f); };
      if (img.complete) { if (!img.naturalWidth) fail(); return; }
      box.classList.add('is-wait'); img.addEventListener('load', () => box.classList.remove('is-wait'), { once: true }); img.addEventListener('error', fail, { once: true });
    });
    slot('title').textContent = d.title; slot('lead').textContent = d.lead;
    slot('howLabel').textContent = d.howLabel; slot('getLabel').textContent = d.getLabel;
    const list = (n, labelN, arr) => { arr = arr || []; slot(n).innerHTML = arr.map(x => `<li>${esc(x)}</li>`).join(''); const show = arr.length ? '' : 'none'; slot(n).style.display = show; if (labelN) slot(labelN).style.display = show; };
    list('how', 'howLabel', d.how); list('get', 'getLabel', d.get);
    slot('tags').innerHTML = (d.tags || []).map(x => `<span>${esc(x)}</span>`).join(''); slot('tags').style.display = (d.tags || []).length ? '' : 'none';
    const cta = slot('cta'); if (d.cta) { cta.style.display = ''; cta.textContent = d.cta.label; cta.href = d.cta.href; } else cta.style.display = 'none';
    slot('close').setAttribute('aria-label', d.closeLabel);
    win.querySelector('.md-body').scrollTop = 0;
  }
  function target() {
    const small = innerWidth < 720;
    const w = Math.min(960, innerWidth * (small ? .94 : .92)), h = Math.min(small ? 720 : 640, innerHeight * (small ? .9 : .86));
    return { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2, width: w, height: h };
  }
  function place() { const t = target(); Object.assign(win.style, { left: t.left + 'px', top: t.top + 'px', width: t.width + 'px', height: t.height + 'px' }); return t; }
  /* the clip that makes the window look as small as the card */
  function clipFrom(el, t) {
    const r = el.getBoundingClientRect(), m = v => Math.max(0, Math.round(v));
    return `inset(${m(r.top - t.top)}px ${m(t.left + t.width - r.right)}px ${m(t.top + t.height - r.bottom)}px ${m(r.left - t.left)}px round 24px)`;
  }
  const FULL = 'inset(0px 0px 0px 0px round 24px)';
  const run = (el, kf, o) => { const a = el.animate(kf, o); anims.push(a); return a; };
  const stopAll = () => { anims.forEach(a => a.cancel()); anims = []; };

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); LGModal.close(); return; }
    if (e.key !== 'Tab') return;
    const f = [...win.querySelectorAll('a[href],button')];
    const first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === first || a === win)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }

  const LGModal = {
    preload() { return load().catch(() => {}); },
    get isOpen() { return !!state; },
    async open(opts) {
      if (state && state.closing) state.done();
      if (state) return;
      const busy = !tpl && opts.from && opts.from.closest ? opts.from.closest('button,article,a') : null;
      if (busy) { busy.setAttribute('aria-busy', 'true'); busy.classList.add('is-loading'); }
      try { await load(); }
      catch (e) {
        console.warn('service-modal: could not load service-modal.html (needs http/https)', e);
        if (window.LGToast) LGToast(LGT().err, { label: LGT().retry, action: () => LGModal.open(opts) });
        return;
      }
      finally { if (busy) { busy.removeAttribute('aria-busy'); busy.classList.remove('is-loading'); } }
      if (state && state.closing) state.done();
      if (state) return;
      mount();
      state = { from: opts.from, opener: document.activeElement, onClose: opts.onClose, closing: false };
      fill(opts.art, opts.data);
      root.hidden = false; root.classList.remove('closing');
      document.documentElement.classList.add('md-lock'); if (window.LGScroll) LGScroll.stop();
      const t = place();
      const parts = [slot('art'), win.querySelector('.md-in'), slot('close')];
      if (opts.onOpen) opts.onOpen();
      if (reduce || !opts.from || !opts.from.isConnected) {
        run(back, [{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); run(win, [{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
      } else {
        run(back, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
        run(win, [{ clipPath: clipFrom(opts.from, t) }, { clipPath: FULL }], { duration: 820, easing: EASE_IN });
        parts.forEach((el, i) => run(el, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 300 + i * 60, easing: EASE_IN, fill: 'backwards' }));
      }
      win.focus({ preventScroll: true });
      setTimeout(() => { if (state && !state.closing) slot('close').focus({ preventScroll: true }); }, reduce ? 0 : 320);
    },
    close() {
      if (!state || state.closing) return;
      state.closing = true;
      const s = state, t = target();
      const done = () => {
        stopAll(); root.hidden = true; slot('art').innerHTML = '';
        document.documentElement.classList.remove('md-lock'); if (window.LGScroll) LGScroll.start();
        state = null;
        if (s.opener && s.opener.isConnected) s.opener.focus({ preventScroll: true });
        if (s.onClose) s.onClose();
      };
      s.done = done;
      stopAll();
      if (reduce || !s.from || !s.from.isConnected) { run(win, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' }).onfinish = done; run(back, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' }); return; }
      win.querySelectorAll('.md-in,.md-art,.md-x').forEach(el => run(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' }));
      run(back, [{ opacity: 1 }, { opacity: 0 }], { duration: 460, easing: 'ease-in', fill: 'forwards' });
      run(win, [{ clipPath: FULL }, { clipPath: clipFrom(s.from, t) }], { duration: 560, easing: EASE_OUT, fill: 'forwards' }).onfinish = done;
    }
  };
  window.LGModal = LGModal;
})();
