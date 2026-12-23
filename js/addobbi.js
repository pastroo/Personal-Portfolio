/* ---------- Gli addobbi delle feste ----------
   aggiorna(feste) riceve le feste in corso (vedi feste.js) e disegna solo quello che serve.
   Se una festa mette qualcosa sul davanzale, prende il posto dell'oggetto di stagione. */
const addobbi = (o, posti) => {
  const { caso, SIMB, lim } = Clip, { s, riq, cer, forma, riga, testo, tr } = o;
  /* i gruppi messi in giro per una festa vengono tolti quando la festa finisce */
  const creati = []; const g = dentro => { const e = o.g(dentro); creati.push(e); return e; };
  let torta = null, mossi = [], colpi = [], note = [], palline = [], lumi = [], fiamme = [], soffio = -99, ora = 0, attive = new Set();
  /* il filo teso lungo la parete e i punti a cui appendere le cose */
  const filo = 'M30 62' + Array.from({ length: 7 }, (_, k) => `Q${152 + k * 245} 142 ${275 + k * 245} 62`).join(''), punti = n => Array.from({ length: 7 * n }, (_, i) => { const u = (i % n + 1) / (n + 1); return [30 + Math.floor(i / n) * 245 + 245 * u, 62 + 160 * u * (1 - u)]; });
  const festone = (n, fai, filoCol = 'var(--ferro)') => { const e = g(posti.parete); riga(e, filoCol, 3, filo); punti(n).forEach(([x, y], i) => { const p = g(e); fai(p, i); mossi.push([p, x, y, i]); }); return e; };
  /* sul davanzale c'è posto per una festa sola */
  let occupato = false; const sulDavanzale = () => { const e = g(posti.davanzale); tr(e, 604, 421); if (occupato) e.style.display = 'none'; occupato = true; return e; };
  const rosso = '#e0333f', oro = '#ffd66e', verde = '#3c9250';
  const zucca = (e, k) => { const z = s('g', { transform: `scale(${k})` }, e); for (const [x, r] of [[-15, 15], [15, 15], [0, 15]]) s('ellipse', { cx: x, cy: 0, rx: r, ry: 19, fill: x ? '#e87722' : '#ff9440' }, z); riga(z, '#4a7a3a', 5, 'M0-18q1-7 7-9'); return z; };
  const lanterne = (col, bordo) => { const e = g(posti.parete); [[352, 66], [600, 40], [790, 74], [1120, 44], [1262, 84], [1470, 50], [1660, 78]].forEach(([x, y], i) => { riga(e, 'var(--ferro)', 2.5, `M${x}-900V${y}`); const p = g(e); lumi.push(cer(p, col, 0, 36, 62, { 'fill-opacity': .25 })); riq(p, bordo, -13, 0, 26, 8, 2); s('ellipse', { cy: 36, rx: 38, ry: 30, fill: col }, p); riga(p, bordo, 2, 'M0 7V65M-17 9Q-32 36-17 63M17 9Q32 36 17 63', { 'stroke-opacity': .6 }); riq(p, bordo, -13, 63, 26, 8, 2); riga(p, bordo, 3, 'M0 71V88M-5 74V94M5 74V94'); mossi.push([p, x, y, i, 2]); }); };

  const FAI = {
    natale() {
      const COL = ['#ff4d5e', oro, '#3ddc84', '#6f8bff'], e = g(posti.parete); riga(e, 'var(--ferro)', 3, filo);
      punti(6).forEach(([x, y], i) => palline.push([cer(e, COL[i % 4], x, y + 9, 17), s('ellipse', { cx: x, cy: y + 9, rx: 5, ry: 7.5, fill: COL[i % 4] }, e), i]));
      const c = g(posti.io.cappello); forma(c, rosso, 'M-40-34C-40-66-14-90 20-92 46-93 64-74 66-50L52-46C48-58 42-56 38-34Z'); riq(c, '#fff', -45, -44, 90, 16, 8); cer(c, '#fff', 60, -46, 10);
      const a = sulDavanzale(); riq(a, '#7a4a30', -4, -12, 8, 12); for (const [y, w] of [[-10, 26], [-30, 21], [-48, 15]]) forma(a, '#2f8f57', `M${-w} ${y}H${w}L0 ${y - 34}Z`); forma(a, oro, SIMB.stella, { transform: 'translate(0 -84) scale(.9)' });
      [[-14, -15, 0], [10, -17, 1], [-5, -28, 3], [9, -37, 0], [-7, -48, 1], [3, -60, 3]].forEach(([x, y, k], i) => palline.push([null, cer(a, COL[k], x, y, 3.2), i * 2]));
    },
    /* notte di Capodanno: fuochi sopra i tetti */
    capodanno() { const e = g(posti.fuochi); for (let i = 0; i < 6; i++) { const col = ['#ffd66e', '#ff6f91', '#7fe3ff', '#ffffff', '#9dff9a', '#c9a2ff'][i]; colpi.push({ scia: riga(e, col, 2), raggi: riga(e, col, 2.4), punte: riga(e, '#fff', 3.4), i }); } },
    epifania() { const e = g(posti.parete); cer(e, 'var(--ferro)', 0, 0, 4); forma(e, '#c08d5d', 'M-10 8L-4-12 6-14 4 8ZM8 8L16-8 22-4 18 10Z'); riga(e, '#fff', 4, 'M14 6V-12q0-8 8-6'); forma(e, rosso, 'M-18 6H18V58Q19 68 32 73 48 80 42 96 35 108 14 105-18 102-18 72Z'); riq(e, '#fff', -23, 2, 46, 18, 8); forma(e, '#fff', SIMB.stella, { transform: 'translate(0 50)' }); mossi.push([e, 802, 204, 1, 2.5]); },
    cinese() {
      lanterne('#d9262e', oro); const e = g(posti.parete); riq(e, '#d9262e', -44, -44, 88, 88, 4, { transform: 'translate(1290 268) rotate(45)' }); riq(e, 'none', -37, -37, 74, 74, 2, { transform: 'translate(1290 268) rotate(45)', stroke: oro, 'stroke-width': 2.5 });
      testo(e, '福', 0, 21, 58, oro, { transform: 'translate(1290 268) rotate(180)' }); /* capovolto: "la fortuna è arrivata" */
      const a = sulDavanzale(); for (const [x, y] of [[-15, -14], [15, -14], [0, -14], [-8, -31], [8, -31], [0, -46]]) { cer(a, '#ff9a2e', x, y, 10.5); riga(a, verde, 3, `M${x} ${y - 9}l5-4`); } forma(a, '#fff', 'M-32-10H32L22 0H-22Z');
    },
    valentino() { if (!attive.has('cinese')) festone(4, (p, i) => { riga(p, 'var(--ferro)', 2, 'M0 0V10'); forma(p, ['#e0333f', '#ff8fa8', '#c81e4a', '#ffc2cf'][i % 4], SIMB.cuore, { transform: `translate(0 25) scale(${1.75 + .5 * (i % 2)})` }); }); const a = sulDavanzale(); riga(a, verde, 4, 'M0-26V-66'); forma(a, verde, 'M0-44Q14-58 20-46 12-38 0-44Z'); cer(a, rosso, 0, -74, 13); riga(a, '#ff8f98', 2.4, 'M-6-74q6-9 11-1t-9 5'); forma(a, '#fff', 'M-11-30H11L8 0H-8Z', { 'fill-opacity': .85 }); },
    donna() { const a = sulDavanzale(); riga(a, verde, 3.4, 'M0-26Q-6-46-18-62M0-26Q0-52 2-76M0-26Q8-46 20-58'); for (let i = 0; i < 34; i++) { const [x, y] = [[-18, -62], [2, -78], [20, -60], [-2, -54]][i % 4]; cer(a, i % 3 ? '#ffd21f' : '#ffe566', x + (caso(i) - .5) * 24, y + (caso(i + 50) - .5) * 24, 4.6); } forma(a, '#6f8bff', 'M-13-30H13L9 0H-9Z'); festone(5, (p, i) => { riga(p, verde, 2, 'M0 0V12'); for (const [x, y] of [[0, 14], [-6, 19], [6, 19], [0, 24]]) cer(p, i % 2 ? '#ffd21f' : '#ffe566', x, y, 5.6); }, verde); },
    pasqua() { const C = ['#ff8fa8', '#7fb8ff', '#ffd66e', '#8fdc9c', '#c9a2ff'], uovo = (p, i, k = 1) => { const e = s('g', { transform: `scale(${k})` }, p); forma(e, C[i % 5], 'M0-18C9-18 14-4 14 4A14 14 0 0 1-14 4C-14-4-9-18 0-18Z'); riga(e, '#fff', 3, i % 2 ? 'M-13 1l5-5 5 5 5-5 5 5 5-5' : 'M-12-3Q0 3 12-3M-13 7Q0 13 13 7'); return e; }; festone(4, (p, i) => { riga(p, 'var(--ferro)', 2, 'M0 0V12'); uovo(p, i).setAttribute('transform', 'translate(0 30)'); }); const a = sulDavanzale(); [[-17, -22, 0], [17, -22, 1], [0, -27, 2]].forEach(([x, y, i]) => uovo(a, i).setAttribute('transform', `translate(${x} ${y})`)); forma(a, '#c08d5d', 'M-36-18H36Q32 0 20 0H-20Q-32 0-36-18Z'); riga(a, '#98683c', 2.4, 'M-33-11H33M-28-5H28'); },
    maggio() { const a = sulDavanzale(); forma(a, verde, 'M-4-22C-30-34-28-66-20-78-8-62-2-42 0-22ZM4-22C30-34 28-60 22-72 8-60 2-42 0-22Z'); riga(a, '#5fae6b', 2.6, 'M0-22Q-2-66 16-84'); for (const [x, y] of [[1, -52], [4, -62], [8, -71], [14, -78]]) { cer(a, '#fff', x + 6, y + 6, 4.6); } forma(a, rosso, 'M-15-26H15L11 0H-11Z'); festone(5, (p, i) => { for (let k = 0; k < 5; k++) { const w = k * 1.257; cer(p, i % 2 ? '#ff6f61' : '#fff', Math.cos(w) * 7, 13 + Math.sin(w) * 7, 6); } cer(p, oro, 0, 13, 5); }, verde); },
    musica() { const c = g(posti.io.cappello); riga(c, '#22273d', 9, 'M30-2C44-44 24-70-2-68-22-67-32-58-36-44'); s('ellipse', { cx: 30, cy: 6, rx: 13, ry: 18, fill: '#ff8a5c' }, c); const e = g(posti.sopra); e.setAttribute('pointer-events', 'none'); for (let i = 0; i < 5; i++) note.push([forma(e, ['#1f45ff', '#ff8a5c', '#23b26d', '#e0333f', '#8a5cf5'][i], SIMB.nota), i]); },
    amicizia() { const C = ['#ff8a5c', '#1f45ff', '#23b26d', '#ffce54', '#e2554f', '#8a5cf5'], e = g(posti.parete); punti(5).forEach(([x, y], i) => { const p = g(e), col = C[i % 6]; riga(p, col, 7, 'M-20 16L0 24 20 16M0 24V38M0 38L-8 54M0 38L8 54'); cer(p, col, 0, 9, 9.5); mossi.push([p, x, y - 8, i, 2]); }); e.prepend(riga(e, 'var(--ferro)', 2, filo)); },
    autunno() { lanterne('#f2a02c', '#b5432a'); const a = sulDavanzale(); for (const [x, y] of [[-17, -10], [17, -10], [0, -25]]) { riq(a, '#c9802f', x - 16, y - 7, 32, 14, 5); s('ellipse', { cx: x, cy: y - 6, rx: 15, ry: 4.5, fill: '#e6a24a' }, a); riga(a, '#a8641f', 1.8, `M${x - 7} ${y - 6}h14`); } riq(a, '#fff', -38, -4, 76, 5, 2.5); },
    /* compleanno: torta e palloncini; bandierine e cappellino solo se la parete e la testa sono libere */
    compleanno() {
      const C = ['#1f45ff', '#ffd66e', '#ff8fa8', '#23b26d', '#ff8a5c']; if (attive.size === 1) festone(4, (p, i) => forma(p, C[i % 5], 'M-17-2H17L0 32Z'));
      if (!attive.has('natale') && !attive.has('musica')) { const c = g(posti.io.cappello); forma(c, '#1f45ff', 'M-20-42Q6-58 32-44L10-106Z'); for (const [x, y, k] of [[2, -60, 1], [16, -58, 2], [8, -78, 1]]) cer(c, C[k], x, y, 4); cer(c, oro, 10, -106, 9); }
      const b = g(posti.parete); [[-66, -412, 0], [34, -398, 2], [-14, -470, 1]].forEach(([x, y, k], i) => { const p = g(b); riga(p, 'var(--ferro)', 2, `M${x} ${y + 44}Q${x * .2} ${y / 2} 0 0`); forma(p, C[k], `M${x - 6} ${y + 48}L${x} ${y + 38} ${x + 6} ${y + 48}Z`); s('ellipse', { cx: x, cy: y, rx: 34, ry: 41, fill: C[k] }, p); riga(p, '#fff', 5, `M${x - 19} ${y - 6}Q${x - 18} ${y - 22} ${x - 8} ${y - 27}`, { 'stroke-opacity': .6 }); mossi.push([p, 1384, 664, i * 2, 1.4]); });
      const e = g(posti.suTavolo); e.dataset.s = 'torta'; tr(e, 792, 650); riq(e, '#0000', -44, -76, 88, 86); torta = e; s('ellipse', { rx: 42, ry: 10, fill: '#fff' }, e); riq(e, '#9a5f3c', -31, -34, 62, 33, 5); riq(e, '#fff1df', -31, -20, 62, 6); forma(e, '#ff8fa8', 'M-31-30Q-31-38-23-38H23Q31-38 31-30V-26Q26-19 21-26 15-18 9-26 3-19-3-26-9-18-15-26-21-19-26-26-31-20-31-26Z'); for (const x of [-22, 0, 22]) cer(e, rosso, x, -39, 4.500);
      lumi.push(cer(e, '#ffb04a', 0, -58, 54, { 'fill-opacity': .3 })); [-12, 1, 13].forEach((x, i) => { riga(e, C[[0, 3, 0][i]], 4, `M${x}-38V-54`); fiamme.push([forma(e, '#ffb52e', 'M0-12Q6-3 0 0-6-3 0-12Z'), riga(e, '#aeb7cc', 2, 'M0 0q-4-6 0-11t0-11'), x, i]); });
    },
    halloween() {
      festone(4, (p, i) => { riga(p, 'var(--ferro)', 2, 'M0 0V12'); if (i % 2) { const z = zucca(p, .72); z.setAttribute('transform', 'translate(0 30) scale(.72)'); forma(z, '#2a1608', 'M-12-4L-7-11-3-4ZM12-4L7-11 3-4ZM-12 4H12Q6 12 0 12T-12 4Z'); } else { const e = s('g', { transform: 'translate(0 24)' }, p); forma(e, '#7d63c4', 'M0-7L4-12 6-5C16-14 26-12 32-4 24-4 22 2 20 7 14 2 8 4 0 13-8 4-14 2-20 7-22 2-24-4-32-4-26-12-16-14-6-5L-4-12Z'); cer(e, oro, -3, -2, 1.5); cer(e, oro, 3, -2, 1.5); } });
      const a = sulDavanzale(); lumi.push(cer(a, '#ff9a2e', 0, -24, 70, { 'fill-opacity': .35 })); const z = zucca(a, 1.25); z.setAttribute('transform', 'translate(0 -23) scale(1.25)'); forma(z, oro, 'M-16-4L-9-13-3-4ZM16-4L9-13 3-4ZM0-2L-3 3H3ZM-17 5L-11 7-8 4-3 8 2 4 7 8 11 5 17 5Q10 16 0 16T-17 5Z');
    }
  };
  const SILL = new Set(['natale', 'cinese', 'valentino', 'donna', 'pasqua', 'maggio', 'autunno', 'halloween']);
  const aggiorna = feste => {
    if (feste.size === attive.size && [...feste].every(k => attive.has(k))) return; attive = feste; mossi = []; colpi = []; note = []; palline = []; lumi = []; fiamme = []; torta = null;
    for (const e of creati.splice(0)) e.remove(); occupato = false; for (const k of [...feste].sort((a, b) => (b === 'valentino') - (a === 'valentino'))) FAI[k]();
  };
  return { attive: () => attive, spegni() { soffio = ora; }, sill: () => [...attive].some(k => SILL.has(k)), aggiorna, passo(t, buio, testa, veglione, scelto) {
    /* le candeline si spengono al tocco e si riaccendono dopo un po'; la torta si sposta se copre il telefono scelto */
    ora = t; if (torta) { const f = t - soffio, accese = f > 7; torta.style.display = scelto === 'telefono' ? 'none' : ''; for (const [a, b, x, i] of fiamme) { tr(a, x, -54, accese ? 1 + .12 * Math.sin(t * 13 + i * 2) : 0, Math.sin(t * 5 + i) * 7); tr(b, x, -56 - Math.min(2, Math.max(0, f)) * 14, 1, 0, accese ? 0 : lim(1 - f / 2.2) * .8); } }
    for (const [e, x, y, i, amp = 5] of mossi) tr(e, x, y, 1, Math.sin(t * 1.3 + i * 1.7) * amp);
    for (const [alone, bulbo, i] of palline) { const l = .5 + .5 * Math.sin(t * 1.8 + i * 1.57); alone?.setAttribute('opacity', l * (.12 + .28 * buio)); bulbo.setAttribute('opacity', .5 + .5 * l); }
    for (const e of lumi) e.setAttribute('opacity', buio * (.85 + .15 * Math.sin(t * 7)));
    for (const [e, i] of note) { const u = (t * .22 + i / 5) % 1; tr(e, testa.x + (testa.verso * 60) + Math.sin(u * 8 + i) * 22, testa.y - 40 - u * 150, 1.5, Math.sin(u * 6 + i) * 18, testa.nascosta ? 0 : Math.sin(Math.PI * u)); }
    for (const { scia, raggi, punte, i } of colpi) {
      const p = t / 2.4 + i / 6, n = Math.floor(p), u = p - n, x = 350 + caso(n * 7 + i) * 270, y = 176 + caso(n * 3 + i * 5) * 90, R = 26 + caso(n + i * 11) * 26, b = lim((u - .3) / .7), vivo = veglione && (veglione > 1 || (n + i) % 3 === 0);
      scia.setAttribute('d', `M${x} ${390 - (390 - y) * lim(u / .3)}v14`); scia.setAttribute('opacity', vivo && u < .3 ? .8 : 0);
      const r2 = R * (1 - (1 - b) ** 3), r1 = r2 * (.35 + .5 * b), giro = Array.from({ length: 14 }, (_, k) => [Math.cos(k * .4488), Math.sin(k * .4488)]), cade = 16 * b * b;
      raggi.setAttribute('d', giro.map(([c, d]) => `M${(x + c * r1).toFixed(1)} ${(y + d * r1 + cade * .6).toFixed(1)}L${(x + c * r2).toFixed(1)} ${(y + d * r2 + cade).toFixed(1)}`).join('')); punte.setAttribute('d', giro.map(([c, d]) => `M${(x + c * r2).toFixed(1)} ${(y + d * r2 + cade).toFixed(1)}h.1`).join(''));
      for (const e of [raggi, punte]) e.setAttribute('opacity', vivo && u >= .3 ? (1 - b) ** .7 : 0);
    }
  } };
};
