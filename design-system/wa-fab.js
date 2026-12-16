/* LiamGuedes Design System · WhatsApp FAB
   Keeps the pre-filled message and the label in the page language. */
(() => {
  const fab = document.querySelector('.wa-fab');
  if (!fab) return;
  const num = fab.dataset.phone || '5511960621061';
  const copy = {
    pt: { msg: 'Olá, Willian! Vi seu site e quero conversar sobre um projeto.', label: 'Conversar no WhatsApp' },
    en: { msg: 'Hi Willian! I saw your website and would like to talk about a project.', label: 'Chat on WhatsApp' }
  };
  const sync = () => {
    const c = (document.documentElement.lang || 'pt').toLowerCase().startsWith('en') ? copy.en : copy.pt;
    fab.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(c.msg);
    fab.setAttribute('aria-label', c.label);
    const l = fab.querySelector('.wa-fab-label'); if (l) l.textContent = c.label;
  };
  sync();
  if (window.LG && LG.on) LG.on(() => setTimeout(sync, 0));
  addEventListener('load', () => setTimeout(() => fab.classList.add('in'), 600));
})();
