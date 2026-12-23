/* ---------- La sessione d'esami ----------
   Gennaio (dopo l'Epifania) e febbraio, giugno e luglio, settembre: libri, appunti e tazze di caffè in giro per la stanza.
   Quando studia e quando dorme lo decide giornata.js; il gatto che dorme sui fogli è in gatto.js. */
const inSessione = d => { const m = d.getMonth(); return m === 0 ? d.getDate() > 6 : [1, 5, 6, 8].includes(m); };
const esami = (o, posti) => {
  const { g, s, riq, forma, riga } = o, parti = [g(posti.parete), g(posti.terra), g(posti.suTavolo)], [muro, terra, tavolo] = parti;
  /* foglietti sul muro, sotto il tabellone */
  [[884, 356, '#ffe27a', -5], [932, 360, '#ffb3c8', 3], [980, 355, '#a9d4ff', -2], [1028, 361, '#ffe27a', 6], [908, 402, '#a9d4ff', 4], [957, 401, '#ffe27a', -4], [1005, 404, '#b9ecc4', 2]].forEach(([x, y, c, a], i) => {
    const e = s('g', { transform: `translate(${x} ${y}) rotate(${a})` }, muro); riq(e, c, -19, 0, 38, 36, 2); riq(e, '#0002', -19, 0, 38, 6, 2); riga(e, '#2a3150', 2, ['M-12 14H11M-12 21H6M-12 28H9', 'M-11 27L-3 14 4 24 12 13', 'M-12 15H-2M-12 23H-2M4 14h8v10h-8z'][i % 3], { 'stroke-opacity': .7 });
  });
  /* pila di libri per terra, sotto la scrivania */
  [['#e2554f', 804, 116], ['#1f45ff', 812, 104], ['#23867b', 800, 112], ['#ffce54', 816, 92], ['#8a5cf5', 808, 98]].forEach(([c, x, w], i) => { const y = 772 - i * 16; riq(terra, c, x, y, w, 16, 3); riq(terra, '#fff', x + w - 7, y + 3, 7, 10, 1); riq(terra, '#fff8', x + 12, y + 6, 26, 4, 2); });
  /* fogli sparsi sul pavimento */
  for (const [x, y, a] of [[902, 836, -14], [1040, 832, 12], [946, 850, 5], [998, 846, -7]]) { const e = s('g', { transform: `translate(${x} ${y}) rotate(${a}) skewX(-24)` }, terra); riq(e, '#fff', -36, -15, 72, 30, 2); riga(e, '#9aa8d8', 2, 'M-27-7H26M-27 0H18M-27 7H22'); }
  /* tazze di caffè accanto al Mac */
  for (const [x, y, c] of [[1076, 616, '#fff'], [1100, 622, '#ff8a5c']]) { riga(tavolo, c, 4, `M${x + 9} ${y - 18}q10 0 9 7t-10 5`); riq(tavolo, c, x - 11, y - 24, 22, 24, 4); riq(tavolo, '#5a3825', x - 8, y - 24, 16, 3.500, 1.500); }
  const fumo = [-4, 4].map(x => riga(tavolo, '#fff', 2.200, `M${1100 + x} 594q-4-5 0-10t0-10`, { 'stroke-opacity': .7 }));
  let ora = null;
  return { passo(t, si) { if (si !== ora) { ora = si; for (const e of parti) e.style.display = si ? '' : 'none'; } if (si) fumo.forEach((e, i) => e.setAttribute('transform', `translate(${(Math.sin(t * 1.6 + i) * 2).toFixed(2)} ${(Math.sin(t * 1.1 + i * 2) * 2).toFixed(2)})`)); } };
};
