/* RK Keyboard: dal programma per Windows all'app per Mac. */
Clip.scene['rk-keyboard'] = { durata: 14, etichetta: 'Animazione: la tastiera spenta, lo studio dei messaggi che si scambia con il computer, l’app per Mac e infine i tasti che si illuminano.', parti: [
  [0, 'Il programma per la mia tastiera era fatto per Windows. Io uso il Mac.'],
  [3.2, 'Ho studiato i messaggi che la tastiera scambia con il computer, un byte alla volta.'],
  [6.9, 'Poi ho scritto un’app mia: scelgo un colore…'],
  [9.7, '…e la tastiera risponde.']],
crea(svg) {
  const { tra, fra, molla, mix, tappe, lim, metti, SIMB, arcobaleno, tinta } = Clip, o = Clip.penna(svg), { cam, forma, riq, cer, riga, testo, tr } = o;
  const P = Clip.postazione(o, { muro: '#2b2f5c', pavimento: '#1b1e42', zoccolo: '#3b4078', tavolo: '#6a72b0', sedia: '#e0526e', sediaScura: '#a83750' }), f = P.fondo;
  const v = Clip.vetrata(o, f, 640, 50, 116, 130, '#444a86', '#141838'); [[660, 70], [690, 94], [728, 66], [738, 118], [668, 132]].forEach(([x, y]) => cer(v.fuori, '#fff', x, y, 1.8)); forma(v.fuori, '#f4ecd2', SIMB.luna, { transform: 'translate(722 96) scale(1.5)' });
  riq(f, '#444a86', 890, 150, 200, 8, 2); ['#ff7a5c', '#ffb224', '#14b8a6'].forEach((c, i) => riq(f, c, 902 + i * 18, 108 + i * 6, 14, 42 - i * 6, 2));
  /* tastiera sul tavolo, vista di lato */
  riga(P.cose, '#10131f', 4, 'M592 390C560 390 566 378 520 386'); riq(P.cose, '#e8ebf3', 590, 382, 100, 10, 4); const strisce = Array.from({ length: 11 }, (_, i) => riq(P.cose, '#5a6180', 595 + i * 8.5, 377, 6.5, 6, 1.5));
  const io = Clip.persona(o, P.dietro, P.davanti);
  /* 81 tasti: 6 file da 14 meno i tre posti dello schermino */
  const tastiera = (g, L, passo, col) => { const l = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 14; c++) if (r || c < 11) l.push({ e: riq(g, col, c * passo, r * passo + (r ? passo * .18 : 0), L, L, L * .2), c, r }); return l; };
  /* schermo: prima l'errore, poi la mia app */
  const d = P.dentro; riq(d, '#5b7fd6', 0, 0, 500, 281); forma(d, '#7f9fe8', 'M0 281C120 150 260 260 500 120V281Z');
  const err = o.g(d); Clip.finestra(o, err, -130, -70, 260, 140); riq(err, '#dfe3ec', -112, -38, 58, 58, 8); testo(err, '.exe', -83, -2, 19, '#4b5468'); riga(err, '#4b5468', 9, 'M-34-24H92M-34-4H60', { 'stroke-opacity': .35 }); riq(err, '#ff5c4d', -34, 24, 126, 28, 14); forma(err, '#fff', SIMB.croce, { transform: 'translate(29 38)' });
  const app = o.g(d); Clip.finestra(o, app, 34, 16, 432, 250, '#f6f7fb'); riq(app, '#d8dde9', 74, 44, 352, 158, 10); const ga = o.s('g', { transform: 'translate(82 51)' }, app), mini = tastiera(ga, 20.5, 24.1, '#8d95ad'); riq(ga, '#14171f', 11 * 24.1, 0, 2 * 24.1 + 20.5, 20.5, 4);
  const TINTE = ['#ff4d5e', '#ffb224', '#3ddc84', '#22c3e6', '#2f6bff', '#a855f7'], camp = TINTE.map((c, i) => { const g = o.g(app); cer(g, 'none', 0, 0, 18, { stroke: c, 'stroke-width': 3 }); cer(g, c, 0, 0, 13); return g; }), cur = Clip.cursore(o, d, 1.4);
  const pacchi = Array.from({ length: 6 }, () => riq(cam, '#fff', -5, -5, 10, 10, 2.5));
  /* primo piano dei byte */
  const by = o.g(o.sopra); riq(by, '#161a3a', -4, -4, 968, 548); riga(by, '#343b78', 46, 'M-40 270H1000'); riga(by, '#4a5298', 5, 'M-40 254H1000');
  const BYTE = ['04', '1F', '00', '5A', 'A5', '03', '7E', '00', '2C', '00', '11', '40', '06', '00', '08'], cas = BYTE.map((b, i) => { const g = o.g(by), r = riq(g, '#dfe4f5', -30, -30, 60, 60, 11), x = testo(g, b, 0, 9, 26, '#161a3a'); return { g, r, x, i, ok: i === 3 || i === 4 }; });
  const lente = o.g(by); cer(lente, '#8ea2ff', 0, 0, 158, { 'fill-opacity': .13 }); riga(lente, '#c98f5c', 34, 'M128 128L216 216'); cer(lente, 'none', 0, 0, 158, { stroke: '#e8ebf7', 'stroke-width': 17 }); riga(lente, '#fff', 9, 'M-112-62A128 128 0 0 1-62-112', { 'stroke-opacity': .5 });
  const si = o.g(by); cer(si, '#3ddc84', 0, 0, 40); forma(si, '#fff', SIMB.spunta, { transform: 'scale(2.2)' });
  /* primo piano della tastiera */
  const kb = o.g(o.sopra), sf = riq(kb, '#15183a', -4, -4, 968, 548), kg = o.g(kb), al = riq(kg, '#fff', -44, -42, 836, 410, 44, { 'fill-opacity': .16 }); riga(kg, '#0a0c1c', 9, 'M120-26C120-90 60-60 40-150'); riq(kg, '#eceff6', -26, -24, 800, 374, 24); riq(kg, '#22273f', -12, -10, 772, 346, 14); const gr = tastiera(kg, 46, 54, '#3b4266'); riq(kg, '#05070d', 11 * 54, 0, 154, 46, 9); const cuori = [0, 1, 2].map(i => forma(kg, '#ff5fa2', SIMB.cuore));
  const fine = Clip.buio(o, 14), A = P.seduto, V = P.vicino;
  const VISTE = [[0, [480, 270, 1]], [1.1, [480, 270, 1]], [1.7, [420, 230, 1.5]], [3.2, [440, 235, 1.55]], [6.7, V], [9, V], [9.7, [560, 300, 1.7]], [12.2, [500, 270, 1.03]], [14, [480, 270, 1]]];
  const CLIC = [[7.5, 4], [8.15, 1], [8.8, 5]];
  return t => {
    o.vista(t, VISTE);
    const colpo = t > 1.5 && t < 2.1 ? Math.sin((t - 1.5) * 42) * 6 * (1 - (t - 1.5) / .6) : 0; tr(err, 250 + colpo, 140, Math.max(0, molla((t - .7) / .45)), 0, t > .7 && t < 6 ? 1 : 0);
    /* byte sotto la lente */
    by.setAttribute('opacity', tra(t, 3.1, 3.35) * (1 - tra(t, 6.65, 6.9))); const sc = tappe(t, [[3, 640], [5.2, 60], [5.9, 20], [6.9, -260]]); let trovati = tra(t, 5.25, 5.45);
    cas.forEach(b => { const x = sc + b.i * 126, dx = (x - 480) / 120, k = 1 + .95 * Math.exp(-dx * dx); tr(b.g, x + dx * 40 * Math.exp(-dx * dx), 270, k); b.r.setAttribute('fill', b.ok ? tinta('#dfe4f5', '#3ddc84', trovati) : '#dfe4f5'); b.g.setAttribute('opacity', b.ok ? 1 : 1 - .5 * trovati); });
    tr(lente, 480 + Math.sin(t * 1.7) * 6, 270 + Math.cos(t * 1.4) * 5); tr(si, 480, 84, Math.max(0, molla((t - 5.4) / .45)), 0, t > 5.4 ? 1 : 0);
    /* app */
    app.setAttribute('opacity', t > 6 ? 1 : 0); let ora = -1, da = 0; for (const [q, i] of CLIC) if (t >= q) { ora = i; da = q; } const pre = CLIC.map(q => q[1])[CLIC.findIndex(q => q[0] === da) - 1];
    const cx = i => 135 + i * 46; mini.forEach(k => { const dist = Math.hypot(k.c - 6.5, k.r - 3), on = ora < 0 ? 0 : tra(t, da + dist * .04, da + dist * .04 + .15); k.e.setAttribute('fill', tinta(pre === undefined ? '#8d95ad' : TINTE[pre], ora < 0 ? '#8d95ad' : TINTE[ora], on)); });
    camp.forEach((g, i) => tr(g, cx(i), 234, i === ora ? 1 + .22 * molla((t - da) / .4) : 1)); const pc = tappe(t, [[6.9, [380, 150]], [7.4, [cx(4) + 3, 236]], [7.6, [cx(4) + 3, 236]], [8.05, [cx(1) + 3, 236]], [8.25, [cx(1) + 3, 236]], [8.7, [cx(5) + 3, 236]]]); tr(cur, pc[0], pc[1], CLIC.some(q => t > q[0] - .05 && t < q[0] + .1) ? .85 : 1, 0, t > 6.7 ? 1 : 0);
    pacchi.forEach((q, i) => { const p = ((t - 9) * 1.5 + i / 6) % 1; tr(q, mix(560, 640, p), 336 + p * p * 44, .5 + .5 * Math.sin(p * Math.PI), 0, fra(t, 9.15, 9.95, .15) * Math.sin(p * Math.PI)); q.setAttribute('fill', '#a855f7'); });
    /* la tastiera si accende */
    kb.setAttribute('opacity', tra(t, 9.85, 10.05) * (1 - tra(t, 12.1, 12.35))); tr(kg, 126, 132 + Math.sin(t * 1.5) * 3, .95, -3); const T = t - 10; al.setAttribute('fill', arcobaleno(T * .25)); sf.setAttribute('fill', tinta('#15183a', arcobaleno(T * .25), .16 * tra(t, 10, 11)));
    gr.forEach(k => { const on = tra(T, k.c * .045, k.c * .045 + .2); k.e.setAttribute('fill', tinta('#3b4266', arcobaleno(k.c * .055 + k.r * .03 - T * .55), on)); }); cuori.forEach((e, i) => tr(e, 11 * 54 + 34 + i * 43, 24, (1.25 + .2 * Math.sin(t * 6 - i)) * tra(T, .6 + i * .12, .8 + i * .12)));
    const acc = tra(t, 9.8, 10.1); strisce.forEach((e, i) => e.setAttribute('fill', tinta('#5a6180', arcobaleno(i * .07 - T * .55), acc))); P.luce(acc > .5 ? arcobaleno(T * .3) : '#9db4ff', mix(.35, .62, acc));
    const noia = fra(t, 1.2, 3.5, .3), fel = tra(t, 11.9, 12.5); io.posa(t, { ...A, noia, inc: noia * -4 + fel * (4 + 3 * Math.sin(t * 6)), riso: mix(mix(5, -7, noia), 13, fel), aperta: fel * .75, gy: t > 6 && t < 11 ? 5 : fel * 4, idea: fel * .7, m1: [676 + (fel ? Math.sin(t * 13) * 5 : 0), 372 - Math.abs(Math.sin(t * 13)) * 5 * fel], m2: [660, 372 - Math.abs(Math.cos(t * 13)) * 5 * fel] });
    fine(t);
  };
} };
