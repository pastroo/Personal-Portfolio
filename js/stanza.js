/* ---------- La mia stanza: ogni oggetto è un progetto ----------
   Penna, personaggio, vestiti e carpe arrivano dal motore delle clip (clip/motore.js). Schede e pulsanti sono nella pagina.
   Ogni oggetto ha un'area (x, y, w, h) e una funzione passo(t, a): a va da 0 a 1 quando l'oggetto è scelto. */
if ($('stanza')) {
  const { penna, persona, capo, carpa, mezzoBusto, SIMB, lim, tra, arcobaleno } = Clip;
  const palco = $('stanza'), zona = palco.closest('.stanza'), svg = palco.querySelector('svg'), LW = 1760, LH = 900;
  const o = penna(svg), { cam, g, riq, cer, forma, riga, testo, s, tr, ritaglio } = o, oggetti = {};
  const T = 24; /* momento fermo, per chi preferisce meno movimento */

  /* muro, pavimento, finestra con la Mole */
  riq(cam, 'var(--muro)', -1800, -900, 5400, 1630); riq(cam, 'var(--terra)', -1800, 730, 5400, 1100); riq(cam, 'var(--zoccolo)', -1800, 716, 5400, 14);
  const vetro = ritaglio('vetro', VETRO.x, VETRO.y, VETRO.w, VETRO.h, 4), fin = g(cam), fuori = s('g', { 'clip-path': vetro.url }, fin);
  riq(fin, 'var(--telaio)', 318, 138, 334, 288, 8); fin.append(fuori); { const c = s('linearGradient', { id: o.id('cielo'), x1: 0, y1: 0, x2: 0, y2: 1 }, o.defs); s('stop', { offset: .1, 'stop-color': 'var(--cielo)' }, c); s('stop', { offset: .95, 'stop-color': 'var(--oriz)' }, c); riq(fuori, `url(#${o.id('cielo')})`, VETRO.x, VETRO.y, VETRO.w, VETRO.h); }
  const posti = { cielo: g(fuori) };
  const nubi = [[380, 200, 1.5], [580, 232, 1.1]].map(([x, y, k]) => { const e = g(fuori); forma(e, 'var(--nube)', 'M-26 8A9 9 0 0 1-22-9 14 14 0 0 1 4-13 11 11 0 0 1 22-5 7 7 0 0 1 24 8Z', { transform: `scale(${k})` }); return [e, x, y]; });
  posti.fuochi = g(fuori); posti.citta = {}; for (const [nome, disegnaCitta] of [['torino', torino], ['asti', asti]]) { const e = g(fuori); posti.citta[nome] = { e, neve: disegnaCitta(o, e) }; }
 
  posti.meteo = g(fuori);
  riq(fin, 'var(--telaio)', 481, 150, 8, 264); riq(fin, 'var(--telaio)', 308, 420, 354, 13, 4); posti.davanzale = g(fin); posti.parete = g(cam); fin.dataset.s = 'finestra';
  s('ellipse', { cx: 1540, cy: 842, rx: 250, ry: 34, fill: 'var(--tappeto)' }, cam); s('ellipse', { cx: 1540, cy: 842, rx: 205, ry: 25, fill: 'none', stroke: 'var(--muro)', 'stroke-width': 4, 'stroke-opacity': .6 }, cam);

  /* contenitore di un oggetto: area cliccabile, contorno e punto che lo segnala */
  const cose = { armadio: 0, ds: 0, calendario: 0, telefono: 0, mac: 0, tastiera: 0, tv: 0 };
  const oggetto = (k, x, y, w, h, zoom, dentro = cam) => {
    const e = s('g', { class: 'ogg', role: 'button', tabindex: 0, 'data-o': k, 'aria-label': zona.querySelector(`.scelte [data-o=${k}]`).textContent }, dentro), d = g(e);
    riq(e, 'none', x - 8, y - 8, w + 16, h + 16, 14, { class: 'contorno' }); riq(e, '#0000', x - 12, y - 12, w + 24, h + 24);
    return oggetti[k] = { k, e, d, x, y, w, h, zoom, a: 0, passo() {} };
  };

  /* Armadio */
  {
    const q = oggetto('armadio', 40, 170, 250, 606, 1.45), d = q.d;
    riq(d, 'var(--legno2)', 60, 762, 24, 26, 3); riq(d, 'var(--legno2)', 246, 762, 24, 26, 3); riq(d, 'var(--legno2)', 40, 170, 250, 602, 10); riq(d, '#1a2140', 52, 182, 226, 578, 4);
    riq(d, '#2a3463', 161, 182, 8, 578); riq(d, '#2a3463', 52, 440, 226, 9); riq(d, '#2a3463', 52, 640, 226, 9);
    for (const [y, x] of [[226, 58], [226, 171], [484, 58], [484, 171]]) riga(d, '#8e9ac6', 4, `M${x} ${y}h100`);
    const dentro = s('g', { 'clip-path': ritaglio('arm', 52, 182, 226, 578, 4).url }, d), capi = [['maglione', '#e2554f', 89, 292], ['giacca', '#3f8f6b', 126, 292], ['maglietta', '#ffce54', 205, 292], ['giacca', '#8f7bff', 241, 292], ['pantaloni', '#c08d5d', 89, 550], ['pantaloni', '#4a62b8', 126, 550], ['maglione', '#1f45ff', 205, 550], ['maglietta', '#fff', 241, 550]].map(([t, c, x, y], i) => { const w = g(dentro); riga(w, '#8e9ac6', 3, 'M0-66V-54L-14-38M0-54L14-38'); const v = capo(o, w, t, c); v.setAttribute('transform', 'translate(0 8) scale(.76 1.3)'); return [w, x, y, i]; });
    const nomi = [['Asti', 107], ['Torino', 223]].map(([n, x]) => { riq(d, '#fff', x - 32, 654, 64, 24, 12); return testo(d, n, x, 671, 15, '#10152a'); });
    for (const [x, c] of [[70, '#ff8a5c'], [184, '#6f8bff']]) { riq(d, c, x, 700, 78, 54, 7); riga(d, c, 5, `M${x + 28} 698v-9h22v9`); riq(d, '#0002', x + 14, 700, 6, 54); riq(d, '#0002', x + 58, 700, 6, 54); }
    const ante = [[52, 1], [278, -1]].map(([x, v]) => { const a = g(d); riq(a, 'var(--legno)', 0, 182, 113, 578, 3); riq(a, 'none', 12, 198, 89, 546, 3, { stroke: 'var(--legno2)', 'stroke-width': 3 }); riq(a, '#fff', 97, 450, 6, 44, 3); return [a, x, v]; });
    q.passo = (t, a) => { const z = 1 - .86 * a; for (const [e, x, v] of ante) e.setAttribute('transform', `translate(${x} 0) scale(${v * z} 1)`); for (const [e, x, y, i] of capi) tr(e, x, y, 1, a * Math.sin(t * 2.2 + i) * 3.5); };
  }

  /* letto e Nintendo DS */
  {
    riq(cam, 'var(--legno2)', 322, 520, 20, 268, 8); riq(cam, 'var(--legno2)', 690, 640, 16, 148, 6); riq(cam, 'var(--legno)', 330, 700, 370, 44, 6);
    riq(cam, '#f4f6fd', 338, 650, 356, 60, 14); forma(cam, '#fff', 'M346 652C344 620 360 612 392 614 424 610 440 622 438 652Z'); forma(cam, '#1f45ff', 'M430 646C470 634 560 640 696 642V712C696 722 690 726 682 726H438C426 726 424 716 424 706Z'); forma(cam, '#4767ff', 'M430 646C470 634 560 640 696 642V660C600 656 500 656 426 668Z');
    posti.letto = g(cam); posti.letto.dataset.s = 'sonno';
    const q = oggetto('ds', 508, 524, 124, 126, 2.5), d = q.d;
    riq(d, '#c3cbdd', 510, 524, 120, 64, 9); riq(d, '#dfe4f0', 510, 588, 120, 62, 9); riq(d, '#9aa5bf', 524, 583, 92, 10, 4);
    riq(d, '#0b0e1a', 534, 531, 72, 48, 3); riq(d, '#0b0e1a', 534, 597, 72, 46, 3); for (const x of [521, 619]) for (const y of [548, 555, 562]) cer(d, '#8894b2', x, y, 1.7);
    forma(d, '#5d6888', 'M518 613h4v-4h4v4h4v4h-4v4h-4v-4h-4Z'); for (const [x, y] of [[620, 609], [620, 621], [614, 615], [626, 615]]) cer(d, '#5d6888', x, y, 2.4);
    const su = g(d), r1 = ritaglio('ds1', 534, 531, 72, 48, 3), r2 = ritaglio('ds2', 534, 597, 72, 46, 3); su.setAttribute('clip-path', r1.url); riq(su, '#1f45ff', 534, 531, 72, 48);
    const logo = g(su); riq(logo, '#fff', -9, -9, 18, 18, 4); forma(logo, '#1f45ff', 'M-3-5L5 0-3 5Z'); const scritta = testo(su, 'R4 Launcher', 570, 572, 7);
    const giu = s('g', { 'clip-path': r2.url }, d), barra = riq(giu, '#1f45ff', 536, 599, 68, 9, 1.5); [46, 34, 52, 40].forEach((w, i) => { riq(giu, '#fff', 547, 602 + i * 10.5, w, 3.2, 1); riq(giu, ['#ff6a3d', '#3ddc84', '#ffce54', '#a88bff'][i], 539, 600.5 + i * 10.5, 5.5, 5.5, 1.2); });
    q.passo = (t, a) => { su.setAttribute('opacity', a); giu.setAttribute('opacity', a); scritta.setAttribute('opacity', a); tr(logo, 570, 551, .7 + .3 * a, 0); const n = [0, 1, 2, 3, 2, 1], p = t * 1.1, i = Math.floor(p) % 6, f = tra(p % 1, .6, 1); barra.setAttribute('y', 599 + 10.5 * (n[i] + (n[(i + 1) % 6] - n[i]) * f)); };
  }

  posti.lettoSopra = g(cam);

  /* lampada */
  const lu = o.radiale('lampada', 728, 400, 330, [[0, '#ffd58a', .55], [.5, '#ffc46b', .16], [1, '#ffc46b', 0]]); posti.alone = cer(cam, lu.url, 728, 400, 330, { 'pointer-events': 'none' });
  const lampada = g(cam); lampada.dataset.s = 'lampada'; riq(lampada, '#0000', 672, 342, 112, 450);
  riga(lampada, 'var(--ferro)', 6, 'M728 420V778'); s('ellipse', { cx: 728, cy: 782, rx: 36, ry: 7, fill: 'var(--ferro)' }, lampada); forma(lampada, 'var(--paralume)', 'M700 350H756L776 424H680Z');

  /* tabellone di Diario: giorni che mancano alla prossima festa */
  {
    const q = oggetto('calendario', 868, 212, 184, 128, 2.2), d = q.d; riga(d, 'var(--ferro)', 3, 'M900 212L960 180 1020 212'); cer(d, 'var(--ferro)', 960, 179, 4);
    riq(d, '#12172b', 868, 212, 184, 128, 12); const sotto = testo(d, '', 960, 327, 15, '#aebcff'); let scritto = '';
    const cifre = [0, 1].map(i => { const x = 888 + i * 74, c = g(d); riq(c, '#2b345c', x, 226, 70, 82, 8); const n = testo(c, '', x + 35, 288, 62); const lembo = riq(c, '#3a4678', x, 226, 70, 41, 8); riq(c, '#12172b', x, 266, 70, 2.5); return { n, lembo, x, v: -1 }; });
    let da = null; q.passo = (t, a) => {
      const festa = prossimaFesta(); if (festa.testo !== scritto) { sotto.textContent = scritto = festa.testo; sotto.setAttribute('font-size', 15); sotto.setAttribute('font-size', Math.min(15, 15 * 168 / (sotto.getComputedTextLength() || 1)).toFixed(2)); }
      /* quando ci si avvicina le palette girano e si fermano di nuovo sul numero giusto */
      if (a < .05) da = null; else da ??= t; const p = da === null ? 0 : Math.max(0, t - da - .4) / .2, giorno = festa.giorni + (p < 1 ? 0 : Math.max(0, 9 - Math.floor(p))), f = p < 1 || p >= 10 ? 1 : lim((p % 1) * 1.5);
      [Math.floor(giorno / 10), giorno % 10].forEach((v, i) => { const c = cifre[i]; if (c.v !== v) { c.gira = c.v >= 0; c.v = v; c.n.textContent = v; } if (f >= 1) c.gira = false; c.lembo.setAttribute('visibility', c.gira ? 'visible' : 'hidden'); c.lembo.setAttribute('transform', `translate(0 267) scale(1 ${1 - f}) translate(0 -267)`); });
    };
  }

  posti.terra = g(cam);

  /* sedia, personaggio e scrivania */
  const K = 1.35, sedia = s('g', { transform: `translate(140 100) scale(${K})` }, cam), corpo = s('g', { transform: `translate(140 100) scale(${K})` }, cam);
  riga(sedia, 'var(--ferro)', 9, 'M822 462V500M786 508L822 498 858 508'); for (const x of [786, 822, 858]) cer(sedia, 'var(--ferro)', x, 511, 6); riga(sedia, '#8e9ac6', 10, 'M862 452C884 440 882 420 880 400'); riq(sedia, '#c9d2f2', 862, 292, 28, 128, 14); riq(sedia, '#c9d2f2', 762, 446, 112, 20, 10);
  const tavolo = g(cam); riga(tavolo, 'var(--ferro)', 12, 'M768 664V784M1098 664V784'); forma(tavolo, 'var(--tavolo)', 'M764 604H1096L1122 662H738Z'); riq(tavolo, 'var(--tavolo2)', 738, 660, 384, 14, 4);
  const suTavolo = g(cam), braccia = s('g', { transform: `translate(140 100) scale(${K})` }, cam), io = persona(o, corpo, braccia); corpo.dataset.s = braccia.dataset.s = 'io'; Object.assign(posti, { io, sedia, corpo, braccia, suTavolo });

  /* Mac: pesci, neve, notch e una nota */
  {
    const q = oggetto('mac', 826, 440, 236, 184, 1.9, suTavolo), d = q.d, r = ritaglio('mac', 834, 448, 220, 134, 4);
    forma(d, '#aeb7cc', 'M926 586H962L968 616H920Z'); riq(d, '#c4cad8', 900, 612, 88, 8, 4); riq(d, '#0b0e1a', 826, 440, 236, 150, 9);
    const v = s('g', { 'clip-path': r.url }, d); riq(v, '#1f7a72', 834, 448, 220, 134); s('ellipse', { cx: 960, cy: 500, rx: 110, ry: 70, fill: '#2d958a' }, v);
    const pesci = [['#fff', '#f0562b', 0], ['#f4b63f', '#fff', 2.1], ['#f0562b', '#fff', 4.2]].map(([a, b, f]) => ({ c: carpa(o, v, a, b), f }));
    const nota = g(v); riq(nota, '#000', 852, 487, 92, 62, 5, { 'fill-opacity': .2 }); riq(nota, '#fff', 850, 484, 92, 62, 5); riq(nota, '#e4e7ee', 850, 484, 92, 10, 4); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => cer(nota, c, 856 + i * 5.5, 489, 1.7)); const righe = [70, 56, 64].map((w, i) => riq(nota, i ? '#c5cbd9' : '#1f45ff', 858, 502 + i * 11, w, 4.5, 1.5)); const orlo = forma(nota, '#fff', 'M850 485C858 479 872 477 886 479S922 476 942 485Z');
    const tacca = g(v), fiocchi = Array.from({ length: 34 }, (_, i) => [cer(v, '#fff', 0, 0, .8 + Clip.caso(i) * .9), Clip.caso(i + 9) * 220, Clip.caso(i + 70) * 134, 12 + Clip.caso(i + 30) * 16]);
    const nero = riq(tacca, '#000', 0, 448, 10, 8, 3), disco = cer(tacca, '#ff6a3d', 0, 0, 2.2), onda = [0, 1, 2].map(i => riq(tacca, '#ffb48f', 0, 0, 1.6, 4, .6));
    q.passo = (t, a) => {
      for (const { c, f } of pesci) { const w = t * .28 + f; tr(c.g, 948 + Math.cos(w) * 78, 520 + Math.sin(w * 1.3) * 40, .3, Math.atan2(Math.cos(w * 1.3) * 52, -Math.sin(w) * 78) * 57.3); c.coda(Math.sin(t * 5 + f) * 16); }
      const w = 44 + 46 * a, h = 8 + 14 * a; nero.setAttribute('x', 944 - w / 2); nero.setAttribute('width', w); nero.setAttribute('height', h); nero.setAttribute('y', 446); disco.setAttribute('cx', 944 - w / 2 + 6 + 4 * a); disco.setAttribute('cy', 446 + h / 2 + .8); disco.setAttribute('r', 2.2 + 2.4 * a);
      onda.forEach((e, i) => { const k = 2 + (2 + 5 * a) * Math.abs(Math.sin(t * 5 + i * 1.7)); e.setAttribute('x', 944 + w / 2 - 12 + i * 2.8); e.setAttribute('y', 446.8 + h / 2 - k / 2); e.setAttribute('height', k); });
      for (const [e, x, y, vel] of fiocchi) { e.setAttribute('cx', 834 + (x + Math.sin(t + x) * 4 + 220) % 220); e.setAttribute('cy', 448 + (y + t * vel) % 134); e.setAttribute('opacity', .35 + .65 * a); }
      orlo.setAttribute('opacity', .4 + .6 * a); righe.forEach((e, i) => e.setAttribute('width', [70, 56, 64][i] * (a < .02 ? 1 : lim((t % 5) * 1.3 - i * .8))));
    };
  }

  /* telefono di ClipPilot */
  {
    const q = oggetto('telefono', 766, 526, 48, 92, 3.2, suTavolo), d = q.d, r = ritaglio('tel', 770, 530, 40, 78, 5);
    forma(d, '#aeb7cc', 'M780 606H800L806 620H774Z'); riq(d, '#0b0e1a', 766, 526, 48, 86, 8); const v = s('g', { 'clip-path': r.url }, d); riq(v, '#ffd9b0', 770, 530, 40, 78); cer(v, '#ffbf87', 798, 546, 12);
    const m = mezzoBusto(o, v), spento = riq(v, '#141a33', 770, 530, 40, 78), pl = forma(v, '#fff', SIMB.play, { transform: 'translate(791 568) scale(.9)' }), parole = [0, 1, 2].map(i => riq(v, '#fff', 0, 594, 9, 4, 1.3)), avanti = riq(v, '#1f45ff', 770, 605, 0, 3);
    q.passo = (t, a) => { tr(m.g, 790 + Math.sin(t * .9) * 2, 572, .3); m.bocca(a > .1 ? Clip.parla(t) : 0); spento.setAttribute('opacity', 1 - a); pl.setAttribute('opacity', 1 - a); const p = Math.floor(t * 2.4) % 3; parole.forEach((e, i) => { e.setAttribute('x', 774.5 + i * 11); e.setAttribute('fill', i === p ? '#ffe14d' : '#fff'); e.setAttribute('y', i === p ? 592.8 : 594); e.setAttribute('opacity', a); }); avanti.setAttribute('width', 40 * (t % 6) / 6 * a); };
  }

  /* RK Keyboard */
  {
    const q = oggetto('tastiera', 846, 626, 174, 32, 2.1, suTavolo), d = q.d, tasti = [];
    forma(d, '#1c1f2e', 'M858 625H1008L1020 656C1020 658 1018 659 1016 659H850C848 659 846 658 846 656Z');
    for (let r = 0; r < 4; r++) { const y = 628.5 + r * 7.2, x0 = 860.5 - r * 2.9, x1 = 1005.5 + r * 2.9, n = 14, w = (x1 - x0) / n; for (let c = 0; c < n; c++) { if (r === 3 && c > 3 && c < 9) { if (c === 4) tasti.push([riq(d, '#5a6180', x0 + c * w, y, w * 5 - 1.4, 5.8, 1.2), 6, r]); continue; } tasti.push([riq(d, '#5a6180', x0 + c * w, y, w - 1.4, 5.8, 1.2), c, r]); } }
    q.passo = (t, a) => { for (const [e, c, r] of tasti) e.setAttribute('fill', a < .02 ? '#5a6180' : Clip.tinta('#5a6180', arcobaleno(c / 14 + r * .06 - t * .28), a)); };
  }

  /* televisore con Bravia Home */
  {
    riq(cam, 'var(--legno)', 1392, 664, 336, 104, 8); riq(cam, 'var(--legno2)', 1558, 676, 4, 82); for (const x of [1412, 1696]) riq(cam, 'var(--ferro)', x, 768, 12, 20, 2); for (const x of [1520, 1576]) riq(cam, '#fff', x, 708, 24, 5, 2);
    const q = oggetto('tv', 1384, 428, 352, 224, 1.75), d = q.d, r = ritaglio('tv', 1392, 436, 336, 190, 3);
    riga(d, '#0b0e1a', 7, 'M1450 632L1436 660M1670 632L1684 660'); riq(d, '#0b0e1a', 1384, 428, 352, 206, 7);
    const v = s('g', { 'clip-path': r.url }, d); riq(v, '#161b30', 1392, 436, 336, 190); forma(v, '#fff', 'M1392 436H1480L1420 626H1392Z', { 'fill-opacity': .05 });
    posti.tv = g(v); const casa = g(v); riq(casa, '#0d1230', 1392, 436, 336, 190); const fondo = riq(casa, '#1f45ff', 1392, 436, 336, 112), ore = posti.ora = testo(casa, '', 1706, 455, 11); posti.saluto = testo(casa, '', 1408, 455, 11, '#fff', { 'text-anchor': 'start' });
    riq(casa, '#fff', 1408, 486, 92, 13, 3); riq(casa, '#fff', 1408, 506, 128, 5, 2, { 'fill-opacity': .6 }); riq(casa, '#fff', 1408, 520, 46, 15, 7.5); forma(casa, '#10152a', SIMB.play, { transform: 'translate(1431 527.5) scale(.45)' });
    const COL = ['#e0483e', '#2f8bff', '#ff8a3d', '#23b26d', '#8a5cf5', '#e2a51f'], ICO = ['play', 'nube', 'stella', 'nota', 'luna', 'cuore'];
    const app = COL.map((c, i) => { const e = g(casa); riq(e, c, -23, -15, 46, 30, 5); forma(e, '#fff', SIMB[ICO[i]], { transform: 'scale(.72)' }); return e; }), scelta = riq(casa, 'none', 0, 566, 52, 36, 7, { stroke: '#fff', 'stroke-width': 2.5 });
    const lampo = riq(v, '#fff', 1392, 530, 336, 2), led = cer(d, '#e0483e', 1560, 630, 1.8);
    q.passo = (t, a) => {
      const luce = tra(a, .35, .8); casa.setAttribute('opacity', luce); const l = tra(a, .02, .3); lampo.setAttribute('width', 336 * l); lampo.setAttribute('x', 1560 - 168 * l); lampo.setAttribute('height', 2 + 188 * tra(a, .2, .5)); lampo.setAttribute('y', 531 - (1 + 94 * tra(a, .2, .5))); lampo.setAttribute('opacity', a > .02 ? 1 - luce : 0); led.setAttribute('fill', a > .3 ? '#fff' : '#e0483e');
      const p = t * .8, i = Math.floor(p) % 6, j = (i + 1) % 6, f = tra(p % 1, .65, 1), x = n => 1425 + n * 54; app.forEach((e, n) => tr(e, x(n), 584, n === (f > .5 ? j : i) ? 1.1 : .94)); scelta.setAttribute('x', x(i) + (x(j) - x(i)) * f - 26); fondo.setAttribute('fill', Clip.tinta(Clip.tinta('#0d1230', COL[i], .62), Clip.tinta('#0d1230', COL[j], .62), f));
    };
  }

  posti.valigia = g(cam); posti.gatto = g(cam); posti.valigiaDavanti = g(cam); posti.sopra = g(cam);

  /* punti che segnalano gli oggetti, sopra a tutto */
  const punti = Object.values(oggetti).map(q => { const p = s('g', { class: 'punto', 'pointer-events': 'none' }, cam); const y = { armadio: 470, mac: 520, tv: 530, calendario: 212, tastiera: 643, telefono: 550, ds: 556 }[q.k]; p.setAttribute('transform', `translate(${q.x + q.w / 2} ${y})`); cer(p, '#1f45ff', 0, 0, 19, { class: 'eco' }); cer(p, '#fff', 0, 0, 11); cer(p, '#1f45ff', 0, 0, 6.5); return p; });

  /* camera: il riquadro visibile si sposta verso l'oggetto scelto */
  let scelto = null, vista = [0, 0, LW], tempo = calm.matches ? T : 0;
  const schede = [...zona.querySelectorAll('.scheda')], pulsanti = zona.querySelector('.scelte');
  const forma_ = () => palco.clientHeight / palco.clientWidth || LH / LW;
  const meta = () => { if (!scelto) return [0, (LH - LW * forma_()) * .62, LW]; const q = oggetti[scelto], r = forma_(), w = Math.max(q.w, q.h / r) * q.zoom, largo = matchMedia('(min-width:940px)').matches, h = w * r; return [q.x + q.w / 2 - w * (largo ? .64 : .5), q.y + q.h / 2 - h / 2, w]; };
  const inquadra = () => svg.setAttribute('viewBox', `${vista[0].toFixed(2)} ${vista[1].toFixed(2)} ${vista[2].toFixed(2)} ${(vista[2] * forma_()).toFixed(2)}`);
  const disegna = dt => {
    const m = meta(), k = calm.matches ? 1 : 1 - Math.exp(-dt * 5.5); vista = vista.map((v, i) => v + (m[i] - v) * k); inquadra(); viva.passo(tempo, dt, scelto);
    for (const q of Object.values(oggetti)) { const a = q.k === scelto ? 1 : 0; q.a = calm.matches ? a : q.a + lim(a - q.a, -dt * 2.2, dt * 1.5); q.passo(tempo, Math.max(tra(q.a, 0, 1), viva.acceso(q.k))); }
    nubi.forEach(([e, x, y], i) => tr(e, 330 + (x - 330 + tempo * (3 + i * 2)) % 370 - 30, y));
    const vis = scelto ? 0 : 1; for (const e of punti) e.setAttribute('opacity', vis);
  };
  const viva = stanzaViva(o, palco, posti, () => disegna(0));
  const scegli = (k, muovi) => {
    scelto = k; palco.classList.toggle('vicino', !!k); for (const c of schede) c.hidden = c.dataset.o !== (k || 'tutto');
    for (const b of pulsanti.children) { const si = b.dataset.o === (k || 'tutto'); b.setAttribute('aria-pressed', si); if (si) pulsanti.scrollTo({ left: b.offsetLeft - pulsanti.offsetLeft - 60, behavior: calm.matches ? 'auto' : 'smooth' }); } for (const q of Object.values(oggetti)) q.e.classList.toggle('su', q.k === k);
    if (calm.matches) disegna(0); if (muovi && k) schede.find(c => c.dataset.o === k).querySelector('a').focus({ preventScroll: true });
  };
  svg.addEventListener('click', e => { const q = e.target.closest('.ogg'), sorpresa = e.target.closest('[data-s]'); if (sorpresa) { viva.tocca(sorpresa.dataset.s); return; } scegli(q && q.dataset.o !== scelto ? q.dataset.o : null); });
  svg.addEventListener('keydown', e => { const q = e.target.closest('.ogg'); if (q && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); scegli(q.dataset.o, true); } });
  for (const b of pulsanti.children) b.onclick = () => scegli(b.dataset.o === 'tutto' ? null : b.dataset.o);
  for (const b of zona.querySelectorAll('.torna')) b.onclick = () => { const k = scelto; scegli(null); oggetti[k]?.e.focus({ preventScroll: true }); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && scelto) scegli(null); });
  scegli(null); disegna(0); quandoVisibile(palco, dt => { if (calm.matches) return; tempo += dt; disegna(dt); });
}
