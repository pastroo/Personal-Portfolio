/* ---------- filtri dell'archivio ---------- */
if ($('filtri')) for (const b of $('filtri').children) b.onclick = () => { premuto($('filtri'), b); for (const v of document.querySelectorAll('.voce')) v.hidden = b.dataset.f !== 'tutti' && !v.dataset.t.split(' ').includes(b.dataset.f); };
