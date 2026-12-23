/* ---------- La stanza viva: ora, stagione, feste e sorprese ----------
   La stanza capisce da sola ora e stagione dall'orologio, dal calendario e dal fuso orario di chi guarda.
   La vita del personaggio è in giornata.js, le feste in feste.js e addobbi.js, il gatto in gatto.js, la valigia in valigia.js, la sessione in esami.js, i panorami in torino.js e asti.js.
   posti: i gruppi in cui disegnare, preparati da stanza.js. passo(t, dt) va chiamato a ogni fotogramma. */
const stanzaViva = (o, palco, posti, ridisegna) => {
  const { lim, tra, tinta, carpa, caso, SIMB } = Clip, { g, s, riq, cer, forma, riga, testo, tr } = o;
  /* colori nei quattro momenti del giorno */
  const NOMI = 'muro terra zoccolo telaio cielo oriz nube monti citta luci tappeto legno legno2 tavolo tavolo2 ferro paralume'.split(' ');
  const [NOTTE, ALBA, GIORNO, TRAMONTO] = [
    '262f5c 1b2145 38427a 4a5694 121a40 2a3570 24306a 1b2553 0b1130 ffd66e 3a4a96 8a6a58 674c42 b9c3e6 8e9ac6 0f1430 ffe2a0',
    'd9cfe8 c7ada3 f4e9f0 f6ecf2 8fa6e0 ffc9a8 ffe3da 9a9fd0 4f5da8 ffe0a0 8791dc b98a6c 98694f eeeaf4 c3c2dc 2a2d50 ffcf7a',
    'dde5fb d9c6b0 ffffff ffffff 9fd0ff d8ecff ffffff c3dbf5 5f7fd0 b8cdf8 8ea6f5 c79a70 a97c55 f7f8fd cdd6ee 2a3150 ffcf70',
    'e6c9c4 c09a88 f8e3da f9e6dc 6f74c4 ff9a5c ffc0a0 8a5f95 4a3a78 ffd88a 8a7ed0 b57d58 935e42 f6e6e0 d0b8bc 2c2546 ffd07a'
  ].map(r => r.split(' ').map(c => '#' + c));
  /* stagione: alba e tramonto a Torino, tinta dei monti di giorno, quanto è grigio il cielo */
  const STAG = { inverno: [8, 16.9, '#ffffff', .6, .5], primavera: [6.6, 20.1, '#93c98f', .45, 0], estate: [5.8, 21.2, '#7fb58a', .5, 0], autunno: [7.4, 18.6, '#cf8f5e', .4, .4] };
  /* a sud dell'equatore le stagioni sono invertite: lo si capisce dal fuso orario */
  const sud = /^(Australia|Antarctica)\/|^America\/(Argentina|Sao_Paulo|Santiago|Punta_Arenas|Coyhaique|Montevideo|Asuncion|La_Paz|Lima|Buenos_Aires|Bahia|Campo_Grande|Cuiaba|Porto_Velho|Rio_Branco|Recife|Maceio|Fortaleza|Araguaina)|^Africa\/(Johannesburg|Maputo|Harare|Windhoek|Gaborone|Lusaka|Luanda|Maseru|Mbabane|Lubumbashi|Blantyre)|^Indian\/(Antananarivo|Mauritius|Reunion)|^Pacific\/(Auckland|Chatham|Fiji|Noumea|Tongatapu|Apia|Tahiti)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  const adesso = () => { const d = new Date(), m = d.getMonth(), gg = d.getDate(), veglione = m === 11 && gg === 31 && d.getHours() >= 20 ? 1 : m === 0 && gg === 1 && d.getHours() < 3 ? 2 : 0; return { h: d.getHours() + d.getMinutes() / 60, veglione, luogo: d.getDay() % 6 ? 'torino' : 'asti', parte: d.getHours() < 18 ? '' : { 5: 'asti', 0: 'torino' }[d.getDay()] || '', esame: inSessione(d), sera: (d.getHours() < 6 ? (d.getDay() + 6) % 7 : d.getDay()) !== 6, st: ['inverno', 'primavera', 'estate', 'autunno'][Math.floor(((m + 1) % 12 + (sud ? 6 : 0)) % 12 / 3)] }; };
  let { h, st, veglione, luogo, parte, esame, sera } = adesso(), meta = parte, vista = h, disegnata = '', buio = 0, lampada = null, accesa = false, dorme = false, fa = '', auguri = false, t = 0, scia = -9, ciao = -9, occhio = -9;

  /* cielo: sole, luna e stelle */
  const sole = cer(posti.cielo, '#ffe08a', 0, 0, 15), notte = g(posti.cielo), luna = forma(notte, '#ffe9a8', SIMB.luna);
  for (let i = 0; i < 14; i++) cer(notte, '#ffe9a8', 338 + caso(i) * 296, 156 + caso(i + 40) * 128, .8 + caso(i + 8) * .9);
  const stella = riga(posti.meteo, '#fff', 2.5), stormo = g(posti.meteo); for (let i = 0; i < 5; i++) forma(stormo, '#2a3150', 'M-10-3Q-5-8 0 0 5-8 10-3 5-5 0 3-5-5-10-3Z', { transform: `translate(${-Math.abs(i - 2) * 17} ${(i - 2) * 12}) scale(.8)` });
  const cade = g(posti.meteo); let particelle = [];

  /* neve sui tetti e sul bordo della finestra */
  const neve = g(posti.meteo); neve.before(cade);
  for (const c of Object.values(posti.citta)) { c.bianco = g(neve); c.neve(c.bianco); }

  /* davanzale: ogni stagione ha il suo oggetto */
  const dav = {}; for (const k of Object.keys(STAG)) { dav[k] = g(posti.davanzale); tr(dav[k], 604, 421); }
  const vapore = [-5, 5].map(x => riga(dav.inverno, '#fff', 2.5, `M${x}-34q-5-6 0-12t0-12`, { 'stroke-opacity': .8 })); riga(dav.inverno, '#1f45ff', 4.5, 'M14-20q12 0 11 8t-13 6'); riq(dav.inverno, '#1f45ff', -16, -28, 31, 28, 5); riq(dav.inverno, '#7a4a30', -13, -28, 25, 4, 2);
  for (const [x, y, c] of [[-13, -62, '#ff6f91'], [12, -58, '#ffce54'], [0, -74, '#ff8a5c']]) { riga(dav.primavera, '#3c9250', 3, `M0-20Q${x * .4}-40 ${x} ${y + 8}`); forma(dav.primavera, c, `M${x - 9} ${y - 8}L${x - 4} ${y - 3} ${x} ${y - 11} ${x + 4} ${y - 3} ${x + 9} ${y - 8}Q${x + 10} ${y + 10} ${x} ${y + 10}T${x - 9} ${y - 8}Z`); } forma(dav.primavera, '#fff', 'M-13-28H13L9 0H-9Z'); riq(dav.primavera, '#c9d2f2', -13, -28, 26, 6, 2);
  riga(dav.estate, '#3c9250', 13, 'M0-24V-56'); riga(dav.estate, '#3c9250', 7, 'M-2-34H-15V-46M2-40H15V-54'); cer(dav.estate, '#ff6f91', 0, -64, 5); forma(dav.estate, '#e07a4a', 'M-17-26H17L12 0H-12Z');
  for (const [x, r] of [[-12, 13], [12, 13], [0, 12]]) s('ellipse', { cx: x, cy: -15, rx: r, ry: 15, fill: x ? '#e87722' : '#ff9440' }, dav.autunno); riga(dav.autunno, '#4a7a3a', 5, 'M0-30q1-7 7-9');

  /* ventilatore da soffitto */
  const ventola = g(posti.parete); riga(ventola, 'var(--ferro)', 8, 'M1190-900V88'); const pale = [0, 1, 2, 3].map(() => forma(ventola, 'var(--legno)', '', { stroke: 'var(--legno2)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' })); s('ellipse', { cx: 1190, cy: 94, rx: 27, ry: 13, fill: 'var(--ferro)' }, ventola);

  /* di notte il personaggio dorme */
  const sonno = g(posti.letto), coperta = forma(sonno, '#4767ff', 'M424 676C420 640 436 612 474 608 500 606 516 634 542 644 600 640 650 638 696 642V672Z'), testa = g(sonno); testa.setAttribute('transform', 'translate(402 606) rotate(-74)');
  s('ellipse', { rx: 27, ry: 33, fill: '#e8b08b' }, testa); const chiusi = riga(testa, '#2c1b15', 3, 'M-15-2q5 5 10 0M5-2q5 5 10 0'), aperto = cer(testa, '#2c1b15', 10, -1, 3.2); riga(testa, '#7a3d2c', 3, 'M-6 15q6 4 12 0'); forma(testa, '#b9552b', 'M-29 2C-34-42-14-46 2-45 26-44 34-28 29 4 26-10 22-20 6-22-10-24-24-24-29 2Z');
  const zeta = [0, 1, 2].map(() => testo(sonno, 'z', 0, 0, 38, '#dfe5ff'));

  /* fumetti: la punta va verso chi parla */
  const nuvola = scritta => { const n = g(posti.sopra), f = forma(n, '#fff', 'M-58-27A16 16 0 0 1-42-43H42A16 16 0 0 1 58-27V-3A16 16 0 0 1 42 13H40L56 32 16 13H-42A16 16 0 0 1-58-3Z'); n.setAttribute('pointer-events', 'none'); testo(n, scritta, 0, -5, 30, '#10152a'); return (x, y, su, verso = 1) => { f.setAttribute('transform', `scale(${verso} 1)`); tr(n, x, y, .7 + .3 * su, 0, su); }; };
  const nomi = { torino: nuvola(due('Torino', 'Turin')), asti: nuvola(due('Asti', 'Asti')) }, saluto = nuvola(due('Ciao!', 'Hi!')), vita = giornata(o, posti), feste = addobbi(o, posti), micio = gatto(o, posti.gatto, nuvola), bagaglio = valigia(o, posti), studio = esami(o, posti), grazie = nuvola(due('Grazie!', 'Thank you!'));

  /* ogni tanto una carpa attraversa il televisore spento */
  const acqua = riq(posti.tv, '#1f7a72', 1392, 436, 336, 190), ospite = carpa(o, posti.tv, '#fff', '#f0562b');

  const nuovaStagione = () => {
    for (const k in dav) dav[k].style.display = k === st && !feste.sill() ? '' : 'none'; const freddo = st === 'inverno';
    neve.style.display = freddo ? '' : 'none'; ventola.style.display = st === 'estate' ? '' : 'none'; cade.replaceChildren(); particelle = [];
    const pezzi = (n, fai, vx, vy, amp, gira = 0) => { for (let i = 0; i < n; i++) { const k = particelle.length; particelle.push({ e: fai(i), x: caso(k + 3) * 340, y: caso(k + 60) * 290, vx: vx * (.7 + caso(k + 90) * .6), vy: vy * (.7 + caso(k + 120) * .6), amp, gira: gira * (caso(k) - .5), f: k * 1.7 }); } };
    if (freddo) pezzi(44, i => cer(cade, '#fff', 0, 0, 1.3 + caso(i) * 1.8), 5, 30, 6);
    if (st === 'primavera') pezzi(10, i => forma(cade, i % 3 ? '#ffb3c8' : '#fff', 'M0-5C5-3 5 3 0 5-5 3-5-3 0-5Z'), 22, 15, 12, 200);
    if (st === 'autunno') { pezzi(20, () => riga(cade, '#fff', 1.4, 'M0 0L-3 12', { 'stroke-opacity': .5 }), -34, 210, 0); pezzi(9, i => forma(cade, ['#e87722', '#c8452e', '#e2a51f'][i % 3], 'M0-7C6-4 6 3 0 7-6 3-6-4 0-7Z'), 26, 26, 14, 260); }
    if (st === 'estate') pezzi(4, () => forma(cade, '#2a3150', 'M-9-3Q-4-7 0 0 4-7 9-3 4-4 0 3-4-4-9-3Z', { 'fill-opacity': .8 }), 46, 0, 10);
  };
  const colora = () => {
    /* in settimana Torino, il sabato e la domenica Asti */
    for (const k in posti.citta) for (const e of [posti.citta[k].e, posti.citta[k].bianco]) e.style.display = k === luogo ? '' : 'none';
    const [A, Z, monte, quanto, grigio] = STAG[st]; fa = attivita(vista, veglione && (vista > 20 && vista >= 22.5 || vista < 3), esame, sera); dorme = fa === 'dorme'; vita.imposta(fa, feste.attive().has('compleanno'));
    const [a, b, x] = vista < A - .1 ? [NOTTE, ALBA, tra(vista, A - 1, A - .1)] : vista < A + 1.3 ? [ALBA, GIORNO, tra(vista, A - .1, A + 1.3)] : vista < Z - .3 ? [GIORNO, TRAMONTO, tra(vista, Z - 1.6, Z - .3)] : [TRAMONTO, NOTTE, tra(vista, Z - .3, Z + .9)];
    buio = a === NOTTE ? 1 - x : b === NOTTE ? x : 0; accesa = lampada ?? (buio > .45 && !dorme);
    const c = Object.fromEntries(NOMI.map((n, i) => [n, tinta(a[i], b[i], x)])); c.monti = tinta(c.monti, monte, quanto * (1 - buio * .75)); c.cielo = tinta(c.cielo, '#b9c6d8', grigio * (a === GIORNO ? 1 - x : b === GIORNO ? x : 0)); 
    c.cime = tinta(c.monti, '#ffffff', st === 'estate' ? .45 : .75 - .35 * buio); c.colli = tinta(c.monti, c.citta, .38); c.citta2 = tinta(c.citta, c.monti, .42); c.mole = tinta(c.citta, '#ffd98a', .5 * buio); c.acqua = tinta(c.oriz, c.citta, .4); c.alpi = tinta(c.oriz, c.citta, .3); const cotto = 1 - .5 * buio; c.mattone = tinta(tinta(c.citta, '#c0603f', .8 * cotto), '#ffb070', .16 * buio); c.mattone2 = tinta(c.mattone, c.monti, .3); c.tetti = tinta(c.citta, '#93432f', .82 * cotto); c.pietra = tinta(c.mattone, '#fff1df', .62 - .2 * buio); if (!accesa) c.paralume = tinta(c.paralume, c.muro, .55 * buio);
    for (const n in c) palco.style.setProperty('--' + n, c[n]);
    const u = (vista - A) / (Z - A), v = ((vista - Z + 24) % 24) / (24 - Z + A); sole.setAttribute('cx', 344 + 282 * u); sole.setAttribute('cy', 368 - Math.sin(Math.PI * lim(u)) * 188); sole.setAttribute('fill', tinta('#ff8a4c', '#ffe08a', lim(Math.sin(Math.PI * lim(u)) * 2.2))); sole.setAttribute('visibility', u > -.02 && u < 1.02 ? 'visible' : 'hidden');
    luna.setAttribute('d', feste.attive().has('autunno') ? 'M0-13A13 13 0 1 1 0 13 13 13 0 1 1 0-13Z' : SIMB.luna); tr(luna, 360 + 250 * lim(v), 320 - Math.sin(Math.PI * lim(v)) * 138, 1.7); notte.setAttribute('opacity', buio);
    posti.alone.setAttribute('opacity', accesa ? .25 + .75 * buio : 0); sonno.style.display = dorme ? '' : 'none';
    const hh = Math.floor(vista) % 24, mm = Math.floor(vista % 1 * 60 + .01); posti.ora.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; posti.saluto.textContent = hh < 5 || hh >= 18 ? due('Buonasera', 'Good evening') : hh < 13 ? due('Buongiorno', 'Good morning') : due('Buon pomeriggio', 'Good afternoon');
  };
  const passo = (tempo, dt, scelto) => {
    t = tempo; let d = h - vista; if (dt && Math.abs(d) > 12) d -= 24 * Math.sign(d); vista = calm.matches || Math.abs(d) < .01 ? h : (vista + d * Math.min(1, dt * 3.5) + 24) % 24;
    const firma = `${vista.toFixed(3)} ${st} ${luogo} ${lampada} ${veglione} ${esame} ${sera} ${[...feste.attive()]}`; if (firma !== disegnata) { disegnata = firma; colora(); }
    for (const p of particelle) tr(p.e, 316 + ((p.x + p.vx * t + Math.sin(t * .9 + p.f) * p.amp) % 340 + 340) % 340, 138 + (p.y + p.vy * t + (p.vy ? 0 : Math.sin(t + p.f) * 8)) % 290, 1, p.gira ? p.f * 60 + p.gira * t : 0, st === 'estate' ? 1 - buio : 1);
    if (st === 'inverno') vapore.forEach((e, i) => { e.setAttribute('transform', `translate(${Math.sin(t * 1.6 + i) * 2} ${Math.sin(t * 1.1 + i * 2) * 2})`); });
    if (st === 'estate') pale.forEach((e, i) => { const a = t * 3.2 + i * Math.PI / 2, q = (ang, r) => `${(1190 + Math.cos(ang) * r).toFixed(1)} ${(94 + Math.sin(ang) * r * .15).toFixed(1)}`; e.setAttribute('d', `M${q(a - .3, 26)}L${q(a - .13, 168)} ${q(a + .13, 168)} ${q(a + .3, 26)}Z`); });
    if (dorme) { const r = Math.sin(t * 1.4); coperta.setAttribute('transform', `translate(0 ${672 * -.012 * r}) scale(1 ${1 + .012 * r})`); zeta.forEach((e, i) => { const u = (t * .28 + i / 3) % 1; tr(e, 448 + u * 34 + Math.sin(u * 7) * 6, 578 - u * 74, .5 + u * .7, 8, Math.sin(Math.PI * u)); }); const sveglio = t - occhio < 1.6; aperto.setAttribute('opacity', sveglio ? 1 : 0); chiusi.setAttribute('d', sveglio ? 'M-15-2q5 5 10 0' : 'M-15-2q5 5 10 0M5-2q5 5 10 0'); }
    const u = calm.matches || fa === 'tv' || scelto === 'tv' ? -1 : (t % 34 - 9) / 8, qui = u > 0 && u < 1; posti.tv.style.display = qui ? '' : 'none'; if (qui) { acqua.setAttribute('opacity', .55 * Math.sin(Math.PI * u)); tr(ospite.g, 1310 + u * 500, 534 + Math.sin(u * 9) * 22, 1.05, Math.cos(u * 9) * 14); ospite.coda(Math.sin(t * 6) * 18); }
    micio.passo(t, dt, scelto, qui ? { x: 1310 + u * 500 } : fa === 'tv' ? { x: 1560 + Math.sin(t) * 110 } : null, parte ? 1 : esame ? 2 : 0); studio.passo(t, esame);
    /* venerdì sera si parte per Asti, domenica sera per Torino */
    if (parte) meta = parte; bagaglio.passo(t, micio.bagaglio() ? meta : '');
    const k = (t - scia) / .9; stella.setAttribute('opacity', k > 0 && k < 1 ? 1 - k : 0); if (k > 0 && k < 1) stella.setAttribute('d', `M${370 + k * 220} ${168 + k * 74}l${-60 * (1 - k * .5)} ${-23 * (1 - k * .5)}`);
    const z = (t - scia) / 3.4; stormo.setAttribute('visibility', z > 0 && z < 1 && buio < .5 ? 'visible' : 'hidden'); if (z > 0 && z < 1) { tr(stormo, 310 + z * 370, 250 - z * 60 + Math.sin(z * 14) * 5, 1, -6); if (buio < .5) stella.setAttribute('opacity', 0); }
    /* chi tocca la finestra scopre anche quale città sta guardando */
    const w = (t - scia) / 2.8, mostra = w > 0 && w < 1 ? tra(w, 0, .1) * (1 - tra(w, .88, 1)) : 0; for (const k in nomi) nomi[k](256, 196, k === luogo ? mostra : 0);
    const f = (t - ciao) / 2.6, su = f > 0 && f < 1 && !dorme ? tra(f, 0, .12) * (1 - tra(f, .86, 1)) : 0, testa_ = vita.testa(); for (const n of [saluto, grazie]) n(testa_.x + testa_.verso * (testa_.verso > 0 ? 122 : 118), testa_.y - 61, (n === grazie) === auguri ? su : 0, -testa_.verso);
    feste.passo(t, buio, { ...testa_, nascosta: dorme }, buio > .6 ? veglione : 0, scelto); vita.posa(t, su, !!scelto);
  };

  /* sorprese: lampada, finestra e personaggio rispondono al clic */
  const tocca = k => { if (k === 'lampada') lampada = !accesa; if (k === 'finestra') scia = t; if (k === 'io' || k === 'torta') { ciao = t; auguri = k === 'torta'; if (auguri) feste.spegni(); } if (k === 'sonno') occhio = t; if (k === 'gatto') micio.tocca(); if (k === 'valigia') bagaglio.tocca(); if (calm.matches) ridisegna(); };

  /* l'ora scorre anche a pagina aperta */
  setInterval(() => { const n = adesso(), prima = [...feste.attive()].join(); h = n.h; veglione = n.veglione; luogo = n.luogo; parte = n.parte; esame = n.esame; sera = n.sera; feste.aggiorna(festeInCorso()); micio.festa(feste.attive().has('compleanno')); if (n.st !== st || prima !== [...feste.attive()].join()) { st = n.st; nuovaStagione(); } if (calm.matches) ridisegna(); }, 20000);
  feste.aggiorna(festeInCorso()); micio.festa(feste.attive().has('compleanno')); nuovaStagione();
  /* oggetti accesi anche se nessuno li ha scelti */
  const acceso = k => k === fa ? 1 : k === 'tastiera' ? micio.acceso() : 0;
  return { passo, tocca, acceso };
};
