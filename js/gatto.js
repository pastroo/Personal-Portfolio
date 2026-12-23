/* ---------- Il gatto arancione ----------
   Segue sempre lo stesso giro di 68 secondi: guarda il televisore dal tappeto, sale sulla tastiera e la accende, dorme sul letto, torna al tappeto.
   Quando c'è la valigia, al posto del letto sceglie quella; sotto esame dorme sui fogli.
   passo(t, dt, scelto, preda, dove) lo muove: preda è la posizione della carpa nel televisore, quando c'è; dove è 0 per il letto, 1 per la valigia, 2 per i fogli. */
const gatto = (o, dentro, nuvola) => {
  const { lim, tra } = Clip, { g, s, riq, cer, forma, riga, tr } = o, A = '#f08a2c', B = '#cf681c', C = '#fff1df', N = '#3a2114';
  const e = g(dentro); e.dataset.s = 'gatto'; riq(e, '#0000', -62, -108, 124, 116);
  /* muso, uguale in tutte le pose */
  const cappelli = [], cappello = m => { const c = g(m); c.style.display = 'none'; forma(c, '#1f45ff', 'M-13-18Q0-24 13-18L2-50Z'); cer(c, '#ffd66e', -3, -26, 2.6); cer(c, '#ff8fa8', 4, -31, 2.4); cer(c, '#ffd66e', 2, -50, 5); cappelli.push(c); };
  const muso = d => {
    const m = g(d); forma(m, A, 'M-25-6L-24-32-7-21ZM25-6L24-32 7-21Z'); forma(m, '#f7b7a3', 'M-21-13L-20.500-25-11-19ZM21-13L20.500-25 11-19Z'); s('ellipse', { rx: 27, ry: 22.500, fill: A }, m); riga(m, B, 3.6, 'M0-21V-12M-8-20L-6-13M8-20L6-13M-26 0H-19M26 0H19');
    s('ellipse', { cx: -6, cy: 9, rx: 9, ry: 7, fill: C }, m); s('ellipse', { cx: 6, cy: 9, rx: 9, ry: 7, fill: C }, m); forma(m, '#e8707a', 'M-3.500 3H3.500L0 7Z'); riga(m, N, 1.8, 'M0 7Q-1 12-5 11M0 7Q1 12 5 11'); riga(m, '#fff', 1.4, 'M-15 7L-34 4M-15 10L-33 12M15 7L34 4M15 10L33 12', { 'stroke-opacity': .85 });
    const occhi = g(m); for (const x of [-10.500, 10.500]) { s('ellipse', { cx: x, cy: -3, rx: 5, ry: 5.600, fill: '#d9f07a' }, occhi); s('ellipse', { cx: x, cy: -3, rx: 2, ry: 4.800, fill: N }, occhi); }
    const chiusi = riga(m, N, 2.2, 'M-15-3q4.500 4 9 0M6-3q4.500 4 9 0'); cappello(m); return { m, guarda: ap => { occhi.style.display = ap ? '' : 'none'; chiusi.style.display = ap ? 'none' : ''; } };
  };
  /* seduto di spalle, davanti al televisore */
  const seduto = g(e), codaS = riga(seduto, B, 10); forma(seduto, A, 'M-34 0C-42-40-24-72 0-72S42-40 34 0Q0 6-34 0Z'); riga(seduto, B, 4.5, 'M0-66V-20M-22-42Q0-34 22-42M-28-24Q0-16 28-24M-15-57Q0-51 15-57');
  const nuca = g(seduto); forma(nuca, A, 'M-25-6L-24-32-7-21ZM25-6L24-32 7-21Z'); s('ellipse', { rx: 27, ry: 22.500, fill: A }, nuca); riga(nuca, B, 4, 'M0-20V-6M-9-19L-7-8M9-19L7-8'); cappello(nuca); const davantiS = muso(seduto);
  /* cammina e salta, verso destra */
  const passi = g(e), codaP = riga(passi, B, 9), zampe = [0, 1, 2, 3].map(i => riga(passi, i % 2 ? A : B, 11)); riq(passi, A, -46, -58, 88, 34, 17); riga(passi, B, 4.5, 'M-26-57V-44M-12-58V-42M2-58V-42M16-57V-44'); const testaP = muso(passi);
  /* accovacciato sulla tastiera */
  const pagnotta = g(e), codaT = riga(pagnotta, B, 9); forma(pagnotta, A, 'M-46 0C-54-30-34-46 4-46S56-28 48 0Q0 5-46 0Z'); riga(pagnotta, B, 4.5, 'M10-45V-30M23-42V-28M35-35V-24'); for (const x of [-34, -14]) s('ellipse', { cx: x, cy: 0, rx: 9, ry: 5, fill: C }, pagnotta); const testaT = muso(pagnotta);
  /* acciambellato sul letto */
  const ciambella = g(e); s('ellipse', { cy: -19, rx: 44, ry: 21, fill: A }, ciambella); riga(ciambella, B, 4.5, 'M4-39V-28M17-37V-26M29-32V-23'); riga(ciambella, B, 11, 'M38-14Q28 2-4-1'); const testaC = muso(ciambella);
  const POSE = { seduto, passi, pagnotta, ciambella }, fumetti = { miao: nuvola(due('Miao!', 'Meow!')), fusa: nuvola(due('Prrr…', 'Purr…')) };

  /* il giro: da, a, posa, partenza, arrivo; con "salto" la strada è un arco */
  const TAPPETO = [1476, 838], TASTIERA = [902, 655], LETTO = [662, 652], VALIGIA = [462, 806], FOGLI = [972, 848], GIRO = 68, GIRI = [[
    [0, 18.5, 'seduto', TAPPETO, TAPPETO], [18.5, 22.5, 'passi', TAPPETO, [1000, 838]], [22.5, 23.2, 'salto', [1000, 838], TASTIERA], [23.2, 35, 'pagnotta', TASTIERA, TASTIERA], [35, 35.7, 'salto', TASTIERA, [830, 838]],
    [35.7, 36.4, 'passi', [830, 838], [765, 838]], [36.4, 37.1, 'salto', [765, 838], LETTO], [37.1, 61.8, 'ciambella', LETTO, LETTO], [61.8, 62.5, 'salto', LETTO, [770, 838]], [62.5, 68, 'passi', [770, 838], TAPPETO]]];
  GIRI.push([...GIRI[0].slice(0, 5), [35.7, 37.6, 'passi', [830, 838], [640, 838]], [37.6, 38.3, 'salto', [640, 838], VALIGIA], [38.3, 61.8, 'pagnotta', VALIGIA, VALIGIA], [61.8, 62.5, 'salto', VALIGIA, [640, 838]], [62.5, 68, 'passi', [640, 838], TAPPETO]]);
  GIRI.push([...GIRI[0].slice(0, 5), [35.7, 36.8, 'passi', [830, 838], FOGLI], [36.8, 63.6, 'ciambella', FOGLI, FOGLI], [63.6, 68, 'passi', FOGLI, TAPPETO]]);
  let ora = calm.matches ? 45 : 0, miao = -9, t = 0, acceso = 0, giro = null;
  const passo = (tempo, dt, scelto, preda, dove) => {
    /* la prima volta si fa trovare già in valigia; poi la valigia arriva o sparisce solo mentre lui è altrove */
    if (giro === null && dove === 1) ora = 44; if (giro === null || calm.matches || ora < 35) giro = dove;
    t = tempo; ora = (ora + dt) % GIRO; if (['tastiera', 'mac', 'telefono'].includes(scelto)) { if (ora > 18 && ora < 18.5) ora = 18; if (ora > 23.2 && ora < 35) ora = 35; } /* lascia libero quello che si sta guardando */
    const [da, a, tipo, P, Q] = GIRI[giro].find(x => ora < x[1]), u = (ora - da) / (a - da), salto = tipo === 'salto', posa = salto ? 'passi' : tipo, k = salto ? u : posa === 'passi' ? u : 0, x = P[0] + (Q[0] - P[0]) * k, y = P[1] + (Q[1] - P[1]) * k - (salto ? Math.sin(Math.PI * u) * 90 : 0), verso = Q[0] < P[0] ? -1 : 1;
    const dentroV = P === VALIGIA && Q === VALIGIA, dorme = posa === 'ciambella' || dentroV && ora > 52; 
    const f = (t - miao) / 1.9, si = f > 0 && f < 1, forza = si ? tra(f, 0, .12) * (1 - tra(f, .86, 1)) : 0, hop = si && !dorme && !salto ? Math.abs(Math.sin(f * 9)) * 9 * (1 - f) : 0;
    e.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - hop).toFixed(1)}) scale(${(posa === 'passi' ? verso : 1) * .95} .95)`); for (const n in POSE) POSE[n].style.display = n === posa ? '' : 'none';
    const batte = (t + .7) % 4.3 > .16, onda = Math.sin(t * 2.4);
    if (posa === 'seduto') { codaS.setAttribute('d', `M22-8Q${58 + onda * 6} ${-4 - onda * 4} ${56 + onda * 12} ${-34 - onda * 5}`); const lato = si ? 0 : preda ? lim((preda.x - x) / 170, -1, 1) : Math.sin(t * .5) * .4; for (const n of [nuca, davantiS.m]) tr(n, lato * 7, -84 - (preda ? 3 : 0), 1, lato * 9); nuca.style.display = si ? 'none' : ''; davantiS.m.style.display = si ? '' : 'none'; davantiS.guarda(batte); }
    if (posa === 'passi') { const w = ora * 11; codaP.setAttribute('d', `M-42-46Q-64-52 ${-62 + onda * 6}-84`); zampe.forEach((z, i) => { const x0 = i < 2 ? -32 : 28, d = salto ? (i < 2 ? -16 : 18) : Math.sin(w + [0, Math.PI, Math.PI, 0][i]) * 11; z.setAttribute('d', `M${x0 + (i % 2) * 6}-32L${(x0 + (i % 2) * 6 + d).toFixed(1)} ${salto ? -10 : -5 - Math.max(0, Math.cos(w + [0, Math.PI, Math.PI, 0][i])) * 5}`); }); testaP.m.setAttribute('transform', `translate(48 ${-66 + Math.sin(ora * 22) * 1.5}) scale(${verso} 1)`); testaP.guarda(batte); }
    if (posa === 'pagnotta') { codaT.setAttribute('d', `M42-8Q70-6 ${66 + onda * 5} ${16 + onda * 6}`); tr(testaT.m, -24, -47 + Math.sin(t * 1.5), 1, onda * 2); testaT.guarda(dentroV ? batte && !dorme || si && dorme && f > .15 && f < .8 : batte && ora < 33.5 || si); }
    if (posa === 'ciambella') { ciambella.setAttribute('transform', `scale(1 ${1 + .025 * Math.sin(t * 1.7)})`); tr(testaC.m, -25, -22, .88, -12); testaC.guarda(si && f > .15 && f < .8); }
    acceso = P === TASTIERA && Q === TASTIERA ? tra(ora, 23.2, 23.7) * (1 - tra(ora, 34.6, 35)) : 0;
    fumetti.miao(x - 62, y - 150, dorme ? 0 : forza); if (dentroV) fumetti.fusa(x - 62, y - 150, dorme ? forza : 0); else fumetti.fusa(x + 34, y - 110, dorme ? forza : 0, -1);
  };
  return { passo, tocca() { miao = t; }, acceso: () => acceso, bagaglio: () => giro === 1, festa(si) { for (const e of cappelli) e.style.display = si ? '' : 'none'; } };
};
