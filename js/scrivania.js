/* ---------- La mia scrivania: Koi Desktop, Neve, NotchIsland e LocalFlow accese insieme ----------
   Pesci in laghetto.js, neve in neve-motore.js, notch e cestino in notch.js, frasi in frasi.js. */
if ($('scrivania')) {
  const sc = $('scrivania'), area = $('finestre'), dock = $('dock'), notch = $('notch'), nota = $('nota'), premi = $('premi'), voce = $('voce');
  const fin = [...area.querySelectorAll('.fin')], lago = creaLaghetto($('acqua')), neve = creaNeve($('fiocchi'), () => [...fin, dock]);
  const acceso = { koi: true, neve: true, notch: true, localflow: true }, piccolo = () => W < 700;
  let W = 0, H = 0, davanti = 10, smontata = false, coperta = 0, fermo = false;
  const scrivi = (e, t) => { if (e.textContent !== t) e.textContent = t; };

  /* cose da provare: si spuntano da sole */
  const fatto = k => { const li = area.querySelector(`[data-fai=${k}]`); if (li && !li.classList.contains('si')) { li.classList.add('si'); li.append(el('span', 'fuori', ` (${due('fatto', 'done')})`)); } };

  /* finestre */
  const POSTI = { note: [.055, .13, 410], prove: [.655, .15, 350], quinte: [.40, .55, 340] }, POSTI_M = { note: [.03, .54, 300], prove: [.07, .065, 300] };
  const ordina = () => { for (const f of fin) { const p = (piccolo() ? POSTI_M : POSTI)[f.dataset.f]; f.classList.remove('piena'); if (!p) continue; f.style.width = Math.min(p[2], W * .9) + 'px'; f.style.left = W * p[0] + 'px'; f.style.top = H * p[1] + 'px'; f.style.zIndex = ++davanti; } };
  const sposta = (f, x, y, vx) => {
    if (f.classList.contains('piena')) return;
    if (Math.abs(x - f.offsetLeft) + Math.abs(y - f.offsetTop) > 1 && neve.stacca(f, vx) > 3) fatto('finestra');
    f.style.left = Math.max(-f.offsetWidth + 90, Math.min(W - 90, x)) + 'px'; f.style.top = Math.max(30, Math.min(H - 60, y)) + 'px';
  };
  let presa = null;
  for (const f of fin) {
    const capo = f.querySelector('.titolo'), pieno = capo.querySelector('button');
    f.addEventListener('pointerdown', () => { f.style.zIndex = ++davanti; });
    capo.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; capo.setPointerCapture(e.pointerId); presa = { f, dx: e.clientX - f.offsetLeft, dy: e.clientY - f.offsetTop, x: e.clientX, t: e.timeStamp }; });
    capo.addEventListener('pointermove', e => { if (presa?.f !== f) return; const vx = (e.clientX - presa.x) / Math.max(8, e.timeStamp - presa.t) * 1000; presa.x = e.clientX; presa.t = e.timeStamp; sposta(f, e.clientX - presa.dx, e.clientY - presa.dy, vx); });
    for (const t of ['pointerup', 'pointercancel']) capo.addEventListener(t, () => { presa = null; });
    f.addEventListener('keydown', e => { if (e.target !== f) return; const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { e.preventDefault(); sposta(f, f.offsetLeft + d[0], f.offsetTop + d[1], d[0] * 8); } });
    const ingrandisci = () => { neve.stacca(f, 0); f.style.zIndex = ++davanti; pieno.setAttribute('aria-pressed', f.classList.toggle('piena')); };
    pieno.onclick = ingrandisci; capo.addEventListener('dblclick', e => { if (!e.target.closest('button')) ingrandisci(); });
  }

  /* Koi Desktop */
  $('livkoi').addEventListener('click', e => { if (!acceso.koi || fermo || smontata) return; const r = sc.getBoundingClientRect(); lago.chiama(e.clientX - r.left, e.clientY - r.top); fatto('acqua'); });
  const luce = () => { const h = +$('ora').value; scrivi($('cielo'), `${Math.floor(h)}:${h % 1 ? '30' : '00'}, ${lago.ora(h)}`); if (calm.matches && W) lago.disegna(); };
  const adesso = new Date(); $('ora').value = adesso.getHours() + (adesso.getMinutes() >= 30 ? .5 : 0); $('ora').oninput = luce;

  /* NotchIsland: un brano finto e gli appunti copiati dalla nota */
  const { PAN, apri, righe, rifai } = notch.demo, copiati = []; let suona = true, brano = 48; const DURATA = 192;
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const pan = $('pannello');
  PAN.musica = () => {
    pan.textContent = ''; const r = el('div', 'brano'), testo = el('div'), b = el('button', 'suona'), barra = el('i', 'corsa'), tempi = el('p', 'tempi');
    b.type = 'button'; const aggiorna = () => { b.setAttribute('aria-label', suona ? due('Pausa', 'Pause') : due('Riproduci', 'Play')); b.classList.toggle('va', suona); notch.classList.toggle('musica', suona); };
    b.onclick = () => { suona = !suona; aggiorna(); }; aggiorna();
    testo.append(el('strong', '', due('Notte in aula studio', 'Late in the study room')), el('p', '', due('Brano inventato, senza audio', 'Made-up track, no sound')), barra, tempi); r.append(el('i', 'copertina'), testo, b); pan.append(r); corsa();
  };
  const corsa = () => { const c = pan.querySelector('.corsa'); if (c) { c.style.setProperty('--p', brano / DURATA); scrivi(pan.querySelector('.tempi'), `${mmss(brano)} / ${mmss(DURATA)}`); } };
  PAN.appunti = () => { if (!copiati.length) return righe(['Ancora niente', 'Nothing yet'], 'Copia una parola dalla nota: comparirà qui. Resta in questa pagina.', 'Copy a word from the note: it will show up here. It stays on this page.'); pan.textContent = ''; const l = el('ul', 'copiati'); for (const c of copiati) l.append(el('li', '', c)); pan.append(l); };
  PAN.agenda = () => righe(['Ripasso di reti, alle 16', 'Networks revision, 4 pm'], 'Impegno di esempio.', 'Sample event.');
  rifai();
  nota.addEventListener('copy', () => { const c = nota.value.slice(nota.selectionStart, nota.selectionEnd).trim(); if (!c || !acceso.notch) return; copiati.unshift(c.slice(0, 60)); copiati.length = Math.min(3, copiati.length); rifai(); });
  notch.addEventListener('notch', e => { if (e.detail) fatto('notch'); });
  notch.addEventListener('cesto', () => fatto('file'));

  /* LocalFlow: tieni premuto il pulsante o l'Opzione destra */
  const F = { pronto: ['Pronto', 'Ready'], reg: ['Registrazione…', 'Recording…'], tra: ['Trascrizione…', 'Transcribing…'], pul: ['Pulizia…', 'Cleaning up…'], breve: ['Troppo breve', 'Too short'], spento: ['Spento', 'Off'] };
  const onda = voce.querySelector('.onda'), detto = voce.querySelector('p'); let giu = 0, giro = 0, code = [], fase = 'pronto', cursore = nota.value.length;
  for (let i = 0; i < 18; i++) onda.append(el('i'));
  const passa = k => { fase = k; voce.dataset.fase = k; scrivi($('statolf'), due(...F[k])); };
  const vuota = () => { code.forEach(clearTimeout); code = []; };
  const grezzo = (f, tagli) => { detto.textContent = ''; f.pezzi.forEach(([t, via], i) => detto.append(i && !/^zh/.test(root.lang) ? ' ' : '', el(tagli && via ? 's' : 'span', '', t))); };
  const parti = () => { if (giu || !acceso.localflow || smontata) return; vuota(); giu = performance.now(); detto.textContent = ''; premi.classList.add('giu'); passa('reg'); };
  const incolla = testo => {
    const v = nota.value, prima = v.slice(0, cursore), dopo = v.slice(cursore), sp = prima && !/\s$/.test(prima) ? '\n' : ''; nota.value = prima + sp + testo + dopo; cursore = (prima + sp + testo).length;
    nota.setSelectionRange(cursore, cursore); nota.scrollTop = nota.scrollHeight; fatto('detta');
  };
  const lascia = () => {
    if (!giu) return; const ms = performance.now() - giu; giu = 0; premi.classList.remove('giu');
    if (ms < 400) { passa('breve'); code = [setTimeout(() => passa('pronto'), 1600)]; return; }
    const f = FRASI[giro++ % FRASI.length]; passa('tra');
    code = [setTimeout(() => { grezzo(f, 0); passa('pul'); }, 700), setTimeout(() => grezzo(f, 1), 1600), setTimeout(() => { incolla(f.fine); passa('pronto'); }, 3000)];
  };
  for (const t of ['keyup', 'pointerup', 'input']) nota.addEventListener(t, () => { cursore = nota.selectionStart; });
  premi.addEventListener('pointerdown', e => { premi.setPointerCapture(e.pointerId); parti(); });
  for (const t of ['pointerup', 'pointercancel', 'blur']) premi.addEventListener(t, lascia);
  premi.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); parti(); } }); premi.addEventListener('keyup', lascia); premi.addEventListener('contextmenu', e => e.preventDefault());
  let visibile = false; new IntersectionObserver(([v]) => { visibile = v.isIntersecting; if (!visibile) lascia(); }, { threshold: .3 }).observe(sc);
  addEventListener('keydown', e => { if (e.code === 'AltRight' && visibile && !e.repeat) parti(); });
  addEventListener('keyup', e => { if (e.code === 'AltRight') lascia(); }); addEventListener('blur', lascia);

  /* Dock: accende e spegne */
  const CAMBIA = {
    koi: v => { sc.classList.toggle('senzakoi', !v); },
    neve: v => { neve.cade = v; },
    notch: v => { if (!v) apri(false); notch.classList.toggle('spento', !v); notch.querySelector(':scope>button').disabled = !v; },
    localflow: v => { vuota(); giu = 0; premi.classList.remove('giu'); premi.disabled = !v; passa(v ? 'pronto' : 'spento'); } };
  for (const b of dock.querySelectorAll('button')) b.onclick = () => { const k = b.dataset.app, v = acceso[k] = !acceso[k]; b.setAttribute('aria-pressed', v); CAMBIA[k](v); quinte(); };

  /* dietro le quinte: numeri veri della simulazione */
  const quinte = () => {
    const viste = fin.filter(f => f.offsetWidth); coperta = copertura(W, H, viste); fermo = coperta >= .97; const p = Math.floor(coperta * 100), spento = due('spento', 'off');
    scrivi($('qkoi'), !acceso.koi ? spento : `${p}% ${fermo ? due('coperto: laghetto in pausa', 'covered: pond paused') : due('coperto: il laghetto si muove', 'covered: the pond is moving')}`);
    scrivi($('qneve'), acceso.neve ? `${neve.quanti} ${due('fiocchi in volo', 'flakes in the air')}` : due('si scioglie', 'melting'));
    scrivi($('qnotch'), !acceso.notch ? spento : notch.classList.contains('ap') ? due('aperto', 'open') : due('chiuso, in ascolto', 'closed, waiting'));
    scrivi($('qlf'), due(...F[fase]));
  };
  const orologio = () => scrivi($('orologio'), new Date().toLocaleTimeString(root.lang, { hour: '2-digit', minute: '2-digit' }));
  setInterval(() => { if (!visibile || document.hidden) return; if (suona && acceso.notch) { brano = (brano + .5) % DURATA; corsa(); } orologio(); quinte(); }, 500);

  /* livelli separati: l'ordine è quello vero delle finestre in macOS */
  const angoli = [...sc.querySelectorAll('.angolo')], eti = [...sc.parentElement.querySelectorAll('.eti')];
  const etichette = () => { const p = sc.parentElement.getBoundingClientRect(); eti.forEach((e, i) => { const a = angoli[i].getBoundingClientRect(); e.style.translate = `${Math.min(a.left - p.left + 14, p.width - e.offsetWidth - 10)}px ${a.top - p.top - e.offsetHeight / 2}px`; e.classList.toggle('su', smontata); }); };
  $('livelli').onclick = e => {
    smontata = !smontata; sc.classList.toggle('smontata', smontata); lascia(); apri(false); for (const l of [area, $('livnotch')]) l.inert = smontata;
    e.currentTarget.setAttribute('aria-pressed', smontata); scrivi(e.currentTarget, smontata ? due('Rimetti insieme i livelli', 'Put the layers back') : due('Separa i livelli', 'Pull the layers apart')); fatto('livelli');
    for (const x of eti) x.classList.remove('su'); if (smontata) setTimeout(etichette, calm.matches ? 0 : 950);
  };
  $('riordina').onclick = () => { for (const f of fin) { neve.stacca(f, 0); f.querySelector('.titolo button').setAttribute('aria-pressed', false); } ordina(); quinte(); };

  const misura = () => { const prima = W, stretto = piccolo(); W = sc.clientWidth; H = sc.clientHeight; lago.misura(W, H); neve.misura(W, H); sc.style.setProperty('--w', W); if (!prima || stretto !== piccolo()) ordina(); else for (const f of fin) f.style.left = Math.min(f.offsetLeft, W - 90) + 'px'; if (calm.matches) { neve.riempi(); lago.disegna(); } quinte(); if (smontata) setTimeout(etichette, 950); };
  luce(); orologio(); passa('pronto'); misura();
  new ResizeObserver(() => { if (sc.clientWidth !== W || sc.clientHeight !== H) misura(); }).observe(sc);
  quandoVisibile(sc, (dt, t) => {
    if (acceso.koi && !fermo && !calm.matches) lago.passo(dt);
    neve.passo(dt, t);
    if (giu) [...onda.children].forEach((s, i) => { s.style.height = 5 + 21 * Math.abs(Math.sin(t * 6 + i * .55) * Math.sin(t * 2.3 + i * .21)) + 'px'; });
  });
}
