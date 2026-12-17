/* "Apps em que trabalhei": clicking an app opens the service-modal component
   with what I did there. Texts come from apps-content.js.
   Markup: ul#icons > li > button.app[data-app] > span.ic > img */
(function () {
  const list = document.getElementById('icons');
  if (!list || !window.LGApps || !window.LGModal) return;
  const A = window.LGApps;
  const L = () => A.text[(window.LG && LG.cur) || 'pt'] || A.text.pt;

  list.addEventListener('click', e => {
    const btn = e.target.closest('.app'); if (!btn) return;
    const k = btn.dataset.app, c = L(), d = c[k], cn = A.country[(window.LG && LG.cur) || 'pt'] || A.country.pt;
    const fl = A.c[k].map(x => `<span class="md-fl"><img src="${A.flag[x]}" alt="" width="24" height="17">${cn[x]}</span>`).join('');
    LGModal.open({
      from: btn.querySelector('.ic'),
      art: `<div class="md-app"><span class="md-ic"><img src="${A.img[k]}" alt="" width="160" height="160"></span><b>${d.t}</b><small>${d.role}</small><span class="md-fls">${fl}</span></div>`,
      data: { title: d.t, lead: d.p, how: [], getLabel: c.getLabel, get: d.get || [], tags: d.tags || [], closeLabel: c.close }
    });
  });
  if (window.LG) LG.on(() => { if (LGModal.isOpen) LGModal.close(); });
  const warm = () => LGModal.preload();
  'requestIdleCallback' in window ? requestIdleCallback(warm) : setTimeout(warm, 1500);
})();
