/* ---------- NotchIsland ---------- */
if ($('notch')) {
  const no = $('notch'), tab = $('schede'), pan = $('pannello'); let fineTimer = 0, scheda = 'musica';
  const righe = (forte, it, en) => { pan.textContent = ''; const s = el('strong'); s.append(typeof forte === 'string' ? forte : due(...forte)); const p = el('p'); p.append(due(it, en)); pan.append(s, p); };
  const resta = () => { const s = Math.max(0, Math.ceil((fineTimer - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const PAN = {
    musica: () => righe(['Brano in riproduzione', 'Now playing'], 'Copertina, comandi e testo sincronizzato.', 'Artwork, controls and synced lyrics.'),
    appunti: () => righe(['Ultimi elementi copiati', 'Recently copied'], 'Testo, link e immagini. Le password copiate dai gestori vengono ignorate.', 'Text, links and images. Passwords copied from managers are ignored.'),
    agenda: () => righe(['Prossimo impegno', 'Next event'], 'Letto dal Calendario di macOS.', 'Read from the macOS Calendar.'),
    timer: () => { if (fineTimer < Date.now()) fineTimer = Date.now() + 25 * 60e3; righe(resta(), 'Timer in corso: resta visibile anche a notch chiuso.', 'Timer running: it stays visible when the notch is closed.'); } };
  const bottone = no.querySelector(':scope > button');
  const apri = v => { no.classList.toggle('ap', v); bottone.setAttribute('aria-expanded', v); no.dispatchEvent(new CustomEvent('notch', { detail: v })); };
  bottone.onclick = () => apri(!no.classList.contains('ap'));
  for (const b of tab.children) b.onclick = () => { scheda = b.dataset.s; premuto(tab, b); PAN[scheda](); };
  /* la scrivania sostituisce alcuni pannelli e parte con il notch chiuso */
  no.demo = { PAN, apri, righe, rifai: () => PAN[scheda]() };
  PAN.musica(); apri(!no.hasAttribute('data-chiuso'));
  setInterval(() => { if (fineTimer > Date.now()) { bottone.textContent = no.classList.contains('ap') ? '' : resta(); if (scheda === 'timer') pan.firstChild.textContent = resta(); } }, 500);
  /* ShakeDetector: 4 inversioni di direzione entro 0,7 secondi, passi da almeno 14 punti */
  const f = $('file'), mac = f.parentElement, cesto = $('cesto'); let p = null, lastX = 0, dir = 0, giri = [], aperto = false;
  const cestoTesto = (it, en) => { cesto.textContent = ''; cesto.append(due(it, en)); };
  const scossa = x => { const dx = x - lastX; if (Math.abs(dx) <= 14) return false; lastX = x; const d = dx > 0 ? 1 : -1; let si = false; if (dir && d !== dir) { const ora = performance.now(); giri = [...giri, ora].filter(t => ora - t <= 700); if (giri.length >= 4) { giri = []; si = true; } } dir = d; return si; };
  const mostraCesto = () => { aperto = true; cestoTesto('Lascia qui il file', 'Drop the file here'); cesto.classList.add('ap'); };
  const dentro = () => { const a = f.getBoundingClientRect(), b = cesto.getBoundingClientRect(); return a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom; };
  const raccolto = () => { no.dispatchEvent(new Event('cesto')); cestoTesto('Un file nel cestino di passaggio', 'One file in the basket'); f.style.left = f.style.top = f.style.bottom = ''; setTimeout(() => { cesto.classList.remove('ap'); aperto = false; }, 1800); };
  f.addEventListener('pointerdown', e => { f.setPointerCapture(e.pointerId); p = { x: e.clientX - f.offsetLeft, y: e.clientY - f.offsetTop }; lastX = e.clientX; dir = 0; giri = []; });
  f.addEventListener('pointermove', e => { if (!p) return; f.style.bottom = 'auto'; f.style.left = Math.max(0, Math.min(mac.clientWidth - f.offsetWidth, e.clientX - p.x)) + 'px'; f.style.top = Math.max(44, Math.min(mac.clientHeight - f.offsetHeight, e.clientY - p.y)) + 'px'; if (!aperto && scossa(e.clientX)) mostraCesto(); });
  for (const t of ['pointerup', 'pointercancel']) f.addEventListener(t, () => { if (p && aperto && dentro()) raccolto(); p = null; });
  f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (aperto) raccolto(); else mostraCesto(); } });
}
