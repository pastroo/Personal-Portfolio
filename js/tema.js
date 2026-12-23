/* Tema: senza una scelta decide il dispositivo (lo fa il CSS). Sta nell'head e non è differito, così la pagina non lampeggia. */
(() => {
  const r = document.documentElement;
  const letto = () => { try { return localStorage.getItem('tema'); } catch { return null; } };
  const barra = { light: '#ffffff', dark: '#000000' };
  let scelta = letto();
  const applica = () => {
    if (barra[scelta]) r.dataset.theme = scelta; else delete r.dataset.theme;
    for (const m of document.querySelectorAll('meta[name=theme-color]')) m.content = barra[scelta] || barra[m.media.includes('dark') ? 'dark' : 'light'];
    for (const b of document.querySelectorAll('#tema button')) b.setAttribute('aria-pressed', b.value === (barra[scelta] ? scelta : 'auto'));
  };
  if (barra[scelta]) applica();
  document.addEventListener('DOMContentLoaded', () => {
    applica();
    document.getElementById('tema').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      scelta = b.value;
      try { if (barra[scelta]) localStorage.setItem('tema', scelta); else localStorage.removeItem('tema'); } catch { /* senza memoria la scelta vale solo per questa pagina */ }
      applica(); b.parentElement.parentElement.hidePopover();
    });
  });
  /* stessa scelta nelle altre schede e tornando indietro */
  addEventListener('storage', e => { if (e.key === 'tema' || e.key === null) { scelta = letto(); applica(); } });
  addEventListener('pageshow', e => { if (e.persisted) { scelta = letto(); applica(); } });
})();
