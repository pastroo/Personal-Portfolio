/* NotchIsland: in biblioteca, tutto dentro il notch. */
Clip.scene.notchisland = { durata: 14.4, etichetta: 'Animazione: il notch del Mac si apre e mostra musica, appunti, agenda e timer; poi raccoglie un file trascinato e scosso.', parti: [
  [0, 'In cima allo schermo del Mac c’è il notch, e occupa spazio.'],
  [3.3, 'Con NotchIsland lo clicco e si apre: musica, appunti, agenda e timer.'],
  [7.9, 'Se trascino un file e lo scuoto, compare un cestino in cui appoggiarlo.'],
  [11.4, 'Poi si richiude, e sembra di nuovo il notch di prima.']],
crea(svg) {
  const { tra, fra, molla, mix, tappe, lim, metti, SIMB } = Clip, o = Clip.penna(svg), { cam, forma, riq, cer, riga, testo, tr } = o;
  const P = Clip.postazione(o, { muro: '#cdc3f0', pavimento: '#8f82c4', zoccolo: '#e9e3fb', tavolo: '#5c3f7d', gambe: '#452d61', sedia: '#ffb224', sediaScura: '#cf8707', portatile: true, schermo: [236, 176, .72], px: -40 }), f = P.fondo;
  /* scaffali */
  const COL = ['#e0526e', '#1f45ff', '#ffb224', '#2f8f6b', '#fff', '#ff7a5c', '#5c3f7d']; for (const [x0, w] of [[-60, 270], [560, 460]]) { riq(f, '#8a6bb0', x0 - 10, -60, w + 20, 300, 5); for (let r = 0; r < 4; r++) { riq(f, '#735593', x0, -48 + r * 72, w, 62, 2); let x = x0 + 6, k = 0; while (x < x0 + w - 22) { const n = r * 31 + k + (x0 > 0 ? 50 : 0), l = 10 + Clip.caso(n) * 12, h = 34 + Clip.caso(n + 9) * 22; if (Clip.caso(n + 3) > .12) riq(f, COL[Math.floor(Clip.caso(n + 5) * 7)], x, 14 + r * 72 - h, l, h, 2); x += l + 2.5; k++; } } }
  riga(f, '#4a3566', 4, 'M390-60V44'); forma(f, '#2f8f6b', 'M340 76C344 38 436 38 440 76Z'); cer(f, '#fff0c2', 390, 78, 9);
  riq(P.cose, '#1f45ff', 84, 378, 110, 14, 3); riq(P.cose, '#ff7a5c', 92, 366, 96, 12, 3);
  const io = Clip.persona(o, P.dietro, P.davanti); riga(io.cappello, '#fff', 8, 'M30 0C40-78-34-84-36-22'); riq(io.cappello, '#e0526e', 20, -10, 21, 36, 9);
  const note = [0, 1, 2].map(i => forma(cam, ['#fff', '#ffb224', '#1f45ff'][i], SIMB.nota));
  /* schermo */
  const d = P.dentro; riq(d, '#6f55d8', 0, 0, 500, 281); forma(d, '#8d74ee', 'M0 281V150C120 80 250 220 500 110V281Z'); forma(d, '#ff8f7a', 'M0 281V230C160 170 300 290 500 200V281Z'); riq(d, '#fff', 0, 0, 500, 20, 0, { 'fill-opacity': .25 }); [14, 34, 62, 86].forEach((x, i) => riq(d, '#fff', x, 8, [8, 20, 16, 22][i], 5, 2.5)); [420, 442, 462].forEach(x => riq(d, '#fff', x, 8, [14, 12, 26][[420, 442, 462].indexOf(x)], 5, 2.5));
  const icona = (x, y, c) => { const g = o.g(d); forma(g, c, 'M-16-20H8L18-10V20H-16Z'); forma(g, '#000', 'M8-20V-10H18Z', { 'fill-opacity': .2 }); riga(g, c === '#fff' ? '#e0526e' : '#fff', 3, 'M-9-6H8M-9 2H10M-9 10H4'); tr(g, x, y); return g; }; icona(456, 62, '#ffd45c'); icona(456, 126, '#8fe0b4');
  const is = o.g(d), iso = forma(is, '#000', ''), alone = riga(is, '#ffe04a', 3), dentro = o.g(is);
  const T = [0, 1, 2, 3].map(() => o.g(dentro)), q = T[0];
  riq(q, '#ff7a5c', 122, 34, 62, 62, 10); cer(q, '#fff', 153, 65, 19, { 'fill-opacity': .9 }); cer(q, '#ff7a5c', 153, 65, 6); riq(q, '#fff', 200, 42, 100, 8, 4); riq(q, '#8a8a93', 200, 58, 66, 6, 3); riq(q, '#3a3a42', 200, 84, 178, 5, 2.5); const br = riq(q, '#fff', 200, 84, 20, 5, 2.5), eq = Array.from({ length: 6 }, (_, i) => riq(q, '#ffb224', 344 + i * 6.5, 40, 4, 10, 2));
  [[0, 226], [1, 180], [2, 206]].forEach(([i, w]) => { riq(T[1], '#22222a', 122, 32 + i * 24, 256, 20, 6); riq(T[1], ['#fff', '#8ea2ff', '#fff'][i], 132, 39 + i * 24, w * .8, 6, 3, { 'fill-opacity': .85 }); }); const lume = riq(T[1], 'none', 122, 56, 256, 20, 6, { stroke: '#8ea2ff', 'stroke-width': 2.4 });
  riq(T[2], '#fff', 122, 32, 56, 64, 10); riq(T[2], '#ff5c4d', 122, 32, 56, 18, 9); testo(T[2], '23', 150, 84, 27, '#111'); [['#1f8fff', 150, 44], ['#3ddc84', 116, 74]].forEach(([c, w, y]) => { riq(T[2], c, 194, y - 8, 5, 22, 2.5); riq(T[2], '#fff', 208, y - 5, w, 7, 3.5); riq(T[2], '#8a8a93', 208, y + 7, w * .55, 5, 2.5); });
  cer(T[3], 'none', 160, 64, 28, { stroke: '#3a3a42', 'stroke-width': 7 }); const arco = riga(T[3], '#ffb224', 7), conta = testo(T[3], '25:00', 282, 78, 40, '#fff');
  const lin = [SIMB.nota, 'M-7-9H7V10H-7ZM-4-12H4V-7H-4Z', 'M-9-7H9V9H-9ZM-6-11H-3V-6H-6ZM3-11H6V-6H3Z', 'M0-9A9.500 9.500 0 1 0 .1-9ZM-3-14H3V-10H-3Z'].map((p, i) => forma(dentro, '#fff', p, { transform: `translate(${196 + i * 36} 116) scale(.72)` }));
  const cesta = o.g(is); riq(cesta, 'none', 180, 32, 140, 62, 11, { stroke: '#8ea2ff', 'stroke-width': 2.6, 'stroke-dasharray': '8 6' }); const file = o.g(d); forma(file, '#fff', 'M-17-22H8L19-11V22H-17Z'); forma(file, '#c9cede', 'M8-22V-11H19Z'); riq(file, '#e0526e', -17, 2, 36, 13, 0); testo(file, 'PDF', 1, 12, 10); const cur = Clip.cursore(o, d, 1.15), scia = [0, 1].map(() => riga(d, '#fff', 3));
  const fine = Clip.buio(o, 14.4, '#e9e3fb'), A = P.seduto, V = P.vicino, Z = [V[0], V[1] - 42, V[2] * 1.32], TAB = [[3.65, 0], [4.75, 1], [5.75, 2], [6.7, 3]];
  const VISTE = [[0, [505, 270, 1.05]], [1.3, [505, 270, 1.07]], [2.1, Z], [7.7, Z], [8.3, V], [11.2, V], [12, [530, 262, 1.16]], [14.4, [520, 266, 1.1]]];
  return t => {
    o.vista(t, VISTE);
    const ap = t < 7.55 ? molla((t - 3.5) / .5) : 1 - tra(t, 7.55, 7.8), ce = t < 10.85 ? molla((t - 9.45) / .45) : 1 - tra(t, 10.85, 11.1), a = Math.max(0, ap), b = Math.max(0, ce), w = 48 + 98 * a + 42 * b, h = 20 + 112 * a + 86 * b, r = Math.min(20, 8 + 12 * (a + b));
    iso.setAttribute('d', `M${250 - w - 6} 0Q${250 - w} 0 ${250 - w} 6V${h - r}Q${250 - w} ${h} ${250 - w + r} ${h}H${250 + w - r}Q${250 + w} ${h} ${250 + w} ${h - r}V6Q${250 + w} 0 ${250 + w + 6} 0Z`);
    const pul = fra(t, 1.9, 3.4, .3); metti(alone, { d: 'M195 0V18Q195 27 204 27H296Q305 27 305 18V0', opacity: pul * (.55 + .45 * Math.sin(t * 8)) });
    dentro.setAttribute('opacity', tra(t, 3.7, 3.9) * (1 - tra(t, 7.45, 7.55))); let ora = 0; for (const [x, i] of TAB) if (t >= x) ora = i; T.forEach((g, i) => { const da = TAB[i][0]; g.setAttribute('opacity', i === ora ? tra(t, da, da + .2) : 0); g.setAttribute('transform', `translate(${i === ora ? 16 * (1 - tra(t, da, da + .25)) : 0} 0)`); }); lin.forEach((e, i) => e.setAttribute('fill', i === ora ? '#ffb224' : '#77777f'));
    eq.forEach((e, i) => { const k = 4 + 16 * Math.abs(Math.sin(t * 7 + i * 1.3)); metti(e, { y: 56 - k / 2, height: k }); }); br.setAttribute('width', 30 + Math.max(0, t - 3.6) * 14); lume.setAttribute('y', 32 + 24 * Math.min(2, Math.max(0, Math.floor((t - 4.9) / .28))));
    const co = 1500 - Math.max(0, Math.floor((t - 6.9) * 6)), fr = 1 - lim((t - 6.7) / 1.4) * .35, an = fr * 2 * Math.PI; conta.textContent = `${Math.floor(co / 60)}:${String(co % 60).padStart(2, '0')}`; arco.setAttribute('d', `M160 36A28 28 0 ${an > Math.PI ? 1 : 0} 1 ${160 + 28 * Math.sin(Math.min(an, 6.27))} ${64 - 28 * Math.cos(Math.min(an, 6.27))}`);
    /* file trascinato e scosso */
    const sc = t > 8.75 && t < 9.5 ? Math.sin((t - 8.75) / .75 * Math.PI * 5) * 46 : 0; let F = tappe(t, [[8.2, [92, 200]], [8.7, [236, 176]], [9.75, [236, 176]], [10.3, [250, 64]]]); F = [F[0] + sc, F[1] - Math.abs(sc) * .06];
    tr(file, F[0], F[1], 1 - .06 * fra(t, 10.3, 10.55, .1), sc * .25, t > 10.85 ? 1 - tra(t, 10.85, 11) : 1); cesta.setAttribute('opacity', tra(t, 9.6, 9.8) * (1 - tra(t, 10.7, 10.85))); scia.forEach((e, i) => metti(e, { d: i ? 'M316 150q10 22 0 46M330 142q14 30 0 62' : 'M158 150q-10 22 0 46M144 142q-14 30 0 62', opacity: fra(t, 8.8, 9.6, .12) }));
    const pc = tappe(t, [[2.4, [330, 170]], [3.4, [262, 12]], [3.6, [262, 12]], [4.55, [232, 116]], [4.8, [232, 116]], [5.55, [268, 116]], [5.8, [268, 116]], [6.5, [304, 116]], [6.75, [304, 116]], [7.35, [262, 12]], [7.6, [262, 12]], [8.15, [98, 206]], [8.2, [98, 206]]]), tr2 = t > 8.2 && t < 10.45; tr(cur, tr2 ? F[0] + 6 : t >= 10.45 ? mix(256, 340, tra(t, 10.45, 11)) : pc[0], tr2 ? F[1] + 6 : t >= 10.45 ? mix(70, 180, tra(t, 10.45, 11)) : pc[1], 1, 0, t > 2.3 ? 1 : 0);
    const fel = tra(t, 11.8, 12.3), bat = Math.sin(t * 7); io.posa(t, { ...A, t: [A.t[0] - 0, A.t[1] + bat * 2.5 * (.4 + .6 * fel)], inc: bat * (2 + 4 * fel), riso: mix(4, 12, fel), chiusi: t > 12.6 && t < 13.6 ? 1 : 0, m1: [mix(642, 646, fel), 376 - Math.max(0, bat) * 9 * fel], m2: [632, 376] });
    note.forEach((n, i) => { const p = ((t * .5 + i / 3) % 1), v = Math.max(fel, 1 - tra(t, 1.2, 1.5)); tr(n, 800 + i * 22 + Math.sin(p * 6 + i) * 12, 262 - p * 130, 1.2, Math.sin(t * 3 + i) * 14, v * Math.sin(p * Math.PI)); });
    fine(t);
  };
} };
