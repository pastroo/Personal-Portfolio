/* Diario: dai foglietti sparsi a una sola pagina. */
Clip.scene.diario = { durata: 14, etichetta: 'Animazione: foglietti, calendari e scadenze sparsi finiscono in un’unica pagina del computer, poi il protagonista esce di casa tranquillo.', parti: [
  [0, 'Esami, progetti, impegni: ognuno stava in un posto diverso.'],
  [3.5, 'Diario li riunisce in una sola pagina, quella di oggi.'],
  [6.9, 'Vedo quanti giorni mancano all’esame e segno quello che ho già fatto.'],
  [10.6, 'Così la mattina so già da dove cominciare.']],
crea(svg) {
  const { tra, fra, molla, mix, tappe, lim, metti, SIMB } = Clip, o = Clip.penna(svg), { cam, forma, riq, cer, riga, testo, tr } = o;
  const P = Clip.postazione(o, { muro: '#fbe3ad', pavimento: '#d6ac66', zoccolo: '#fff4d6', tavolo: '#8b573a', gambe: '#6b3f28', sedia: '#7557d3', sediaScura: '#553bad' }), f = P.fondo;
  const v = Clip.vetrata(o, f, 636, 46, 130, 140, '#fff', '#a9def5'); cer(v.fuori, '#ffd45c', 670, 160, 34); forma(v.fuori, '#e07a4f', 'M700 186V136L724 116 748 136V186ZM748 186V150H790V186Z');
  riq(f, '#8b573a', 836, 128, 200, 9, 3); [['#e0526e', 852, 46], ['#1f45ff', 872, 54], ['#2f8f6b', 893, 40], ['#ffb224', 913, 50]].forEach(([c, x, h]) => riq(f, c, x, 128 - h, 17, h, 2));
  riq(P.cose, '#e0526e', 588, 372, 60, 10, 2); riq(P.cose, '#2f8f6b', 594, 362, 52, 10, 2); riq(P.cose, '#ffb224', 586, 382, 66, 10, 2);
  const io = Clip.persona(o, P.dietro, P.davanti);
  /* foglietti */
  const fogli = [['#ffe04a', 0], ['#ff8fb8', 1], ['#fff', 2], ['#8fe0b4', 0], ['#fff', 3], ['#9ec5ff', 1], ['#ffb27a', 0], ['#fff', 2], ['#ffe04a', 1], ['#c9b3ff', 0]].map(([c, tipo], i) => {
    const g = o.g(cam); riq(g, '#7a4d1c', -25, -23, 54, 54, 4, { 'fill-opacity': .2 }); riq(g, c, -28, -28, 56, 56, 4);
    if (tipo === 0) riga(g, '#2a2440', 4, 'M-17-13H15M-17-1H17M-17 11H4', { 'stroke-opacity': .7 }); if (tipo === 1) { testo(g, '!', 0, 13, 38, '#2a2440'); } if (tipo === 2) { riq(g, '#ff5c4d', -28, -28, 56, 15, 4); for (let k = 0; k < 9; k++) riq(g, k === 5 ? '#ff5c4d' : '#c9cede', -20 + k % 3 * 15, -8 + Math.floor(k / 3) * 11, 9, 7, 1.5); } if (tipo === 3) { riga(g, '#1f45ff', 4, 'M-18 14L-8-2 3 6 18-15'); riga(g, '#c9cede', 3, 'M-20-18V20H20'); }
    return { g, a: i / 10 * Math.PI * 2, r: i % 2 };
  });
  /* pagina Oggi */
  const d = P.dentro; riq(d, '#f6f1e6', 0, 0, 500, 281); riq(d, '#ebe2cf', 0, 0, 94, 281); riq(d, '#2a2622', 8, 14, 78, 22, 6); riq(d, '#fff', 30, 22, 36, 6, 3); ['#ffb224', '#1f45ff', '#e0526e', '#2f8f6b', '#7557d3'].forEach((c, i) => { cer(d, c, 20, 56 + i * 24, 5); riq(d, '#b3a78e', 32, 53 + i * 24, 40 - i * 5 % 13, 6, 3); });
  testo(d, Clip.T('Oggi'), 110, 38, 27, '#2a2622', { 'text-anchor': 'start' });
  const carta = (x, y, w, h, titolo) => { const g = o.g(d), q = o.s('g', { transform: `translate(${-w / 2} ${-h / 2})` }, g); riq(q, '#fff', 0, 0, w, h, 9); testo(q, Clip.T(titolo), 12, 21, 12.5, '#2a2622', { 'text-anchor': 'start' }); return { g, q, x: x + w / 2, y: y + h / 2 }; };
  const A1 = carta(110, 52, 184, 106, 'Da fare'), B1 = carta(306, 52, 182, 106, 'Prossimo esame'), C1 = carta(110, 168, 184, 102, 'Agenda'), D1 = carta(306, 168, 182, 102, 'Abitudini'), carte = [A1, B1, C1, D1];
  const voci = [0, 1, 2].map(i => { const y = 42 + i * 21, b = riq(A1.q, '#fff', 13, y - 7, 14, 14, 4, { stroke: '#b3a78e', 'stroke-width': 1.6 }), s = forma(A1.q, '#fff', SIMB.spunta, { transform: `translate(20 ${y}) scale(.55)` }), r = riq(A1.q, '#4b4438', 36, y - 3, [110, 84, 98][i], 6, 3), z = riga(A1.q, '#c65a32', 2); return { b, s, r, z, y, w: [110, 84, 98][i] }; });
  const palette = [0, 1].map(i => { const g = o.g(B1.q); riq(g, '#2a2622', -17, -22, 34, 44, 5); const n = testo(g, '2', 0, 12, 33, '#fff'); riga(g, '#f6f1e6', 1.4, 'M-17 0H17', { 'stroke-opacity': .45 }); return { g, n, x: 30 + i * 37 }; });
  testo(B1.q, Clip.T('giorni'), 90, 62, 17, '#2a2622', { 'text-anchor': 'start' }); riq(B1.q, '#e7dfcd', 13, 86, 156, 8, 4); const avanti = riq(B1.q, '#1f45ff', 13, 86, 60, 8, 4), pomo = cer(B1.q, '#fff', 73, 90, 7, { stroke: '#1f45ff', 'stroke-width': 3 });
  ['#1f45ff', '#1f45ff', '#2f8f6b'].forEach((c, i) => { riq(C1.q, '#b3a78e', 13, 37 + i * 21, 26, 6, 3); cer(C1.q, c, 52, 40 + i * 21, 5); riq(C1.q, '#4b4438', 65, 37 + i * 21, [92, 74, 56][i], 6, 3); });
  const quadri = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) quadri.push(riq(D1.q, '#e7dfcd', 13 + c * 23, 33 + r * 21, 17, 16, 4)); const cur = Clip.cursore(o, d, .95);
  /* fuori: si va a lezione */
  const st = o.g(o.sopra); riq(st, '#a9def5', -4, -4, 968, 548); cer(st, '#ffd45c', 790, 96, 46); const lontano = o.g(st), vicino = o.g(st); ['#8cc4e0', '#7bb6d6'].forEach((c, j) => { for (let i = 0; i < 9; i++) riq(lontano, c, -300 + i * 190 + j * 80, 190 + (i * 37 + j * 60) % 90, 130, 300, 4); });
  const CASE = ['#ef8d66', '#f6c667', '#e0a58a', '#f3e2c0', '#d9785c']; for (let i = 0; i < 8; i++) { const x = -640 + i * 230, h = 220 + (i * 53) % 70; riq(vicino, CASE[i % 5], x, 446 - h, 214, h, 3); riq(vicino, '#a5533b', x - 6, 446 - h - 12, 226, 14, 3); for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) { riq(vicino, '#fff6e0', x + 24 + c * 62, 446 - h + 24 + r * 74, 38, 50, 3); riq(vicino, '#5c86a5', x + 28 + c * 62, 446 - h + 28 + r * 74, 30, 42, 2); } }
  riq(st, '#e9ddc6', 0, 444, 960, 100); riq(st, '#cfc0a2', 0, 444, 960, 8); const zaino = o.g(st), tu = Clip.persona(o, st);
  forma(zaino, '#ff7a5c', 'M-4-64C34-70 50-40 48 6 47 26 40 34 24 34H-4Z'); riq(zaino, '#d95a3f', 8, -12, 34, 34, 8);
  const fine = Clip.buio(o, 14, '#fff4d6'), A = P.seduto, V = P.vicino, pB = P.punto(390, 106), pA = P.punto(214, 108);
  const VISTE = [[0, [560, 262, 1.1]], [3.3, [560, 262, 1.14]], [4.7, V], [6.7, V], [7.3, [...pB, 3.5]], [9, [...pB, 3.6]], [9.5, [...pA, 3.5]], [10.7, [...pA, 3.6]]];
  return t => {
    o.vista(t, VISTE);
    fogli.forEach((q, i) => { const a = q.a + t * .55, e = molla((t - .15 - i * .07) / .5), via = tra(t, 3.5 + i * .07, 4.2 + i * .07), R = q.r ? 1 : .74, x = 706 + Math.cos(a) * 200 * R, y = 236 + Math.sin(a) * 158 * R; const [mx, my] = P.punto(110 + (i % 4) * 100, 90 + (i % 3) * 60); tr(q.g, mix(x, mx, via), mix(y, my, via) - Math.sin(via * Math.PI) * 50, Math.max(0, e) * mix(1, .25, via), Math.sin(t * 2 + i) * 9 + via * 200, via >= 1 || t < .15 + i * .07 ? 0 : 1); });
    carte.forEach((c, i) => { const e = molla((t - 4.3 - i * .22) / .5); tr(c.g, c.x, c.y, Math.max(0, e), 0, t > 4.3 + i * .22 ? 1 : 0); });
    quadri.forEach((q, i) => q.setAttribute('fill', Clip.caso(i + 4) > .35 && t > 5.4 + (i % 7) * .09 ? '#c65a32' : '#e7dfcd'));
    /* conto alla rovescia: 23 diventa 22 */
    const gira = lim((t - 7.6) / .5); palette[0].n.textContent = '2'; palette[1].n.textContent = gira < .5 ? '3' : '2'; palette.forEach((p, i) => p.g.setAttribute('transform', `translate(${p.x} 56) scale(1 ${i ? Math.max(.04, Math.abs(Math.cos(gira * Math.PI))) : 1})`));
    const w = 60 + 34 * tra(t, 8.35, 8.85); avanti.setAttribute('width', w); pomo.setAttribute('cx', 13 + w);
    voci.forEach((q, i) => { const on = tra(t, 9.7 + i * .4, 9.85 + i * .4) * (i < 2 ? 1 : 0); q.b.setAttribute('fill', on ? '#c65a32' : '#fff'); q.b.setAttribute('stroke', on ? '#c65a32' : '#b3a78e'); q.s.setAttribute('opacity', on); q.r.setAttribute('opacity', 1 - .5 * on); metti(q.z, { d: `M34 ${q.y}H${34 + (q.w + 4) * on}`, opacity: on ? 1 : 0 }); });
    const pc = tappe(t, [[7.3, [440, 170]], [8.2, [380, 143]], [8.35, [380, 143]], [8.85, [414, 143]], [9.05, [414, 143]], [9.6, [131, 96]], [9.8, [131, 96]], [10.05, [131, 117]], [10.4, [131, 117]], [10.8, [170, 150]]]); tr(cur, pc[0], pc[1], 1, 0, t > 7.2 ? 1 : 0);
    const ansia = tra(t, .3, 1) * (1 - tra(t, 3.6, 4.2)); io.posa(t, { ...A, t: [A.t[0] + Math.sin(t * 2.6) * 5 * ansia, A.t[1]], inc: Math.sin(t * 2.6) * 7 * ansia, gx: -12 + Math.sin(t * 2.6) * 5 * ansia, gy: -4 * ansia, noia: ansia * .35, idea: ansia * .5, riso: mix(6, -6, ansia), m1: [mix(676, 742, ansia), mix(378, 284, ansia)], v1: -1 });
    /* strada */
    const e = tra(t, 10.6, 11); st.setAttribute('opacity', e); const T = t - 10.6; lontano.setAttribute('transform', `translate(${T * 24} 0)`); vicino.setAttribute('transform', `translate(${T * 105} 0)`);
    const X = mix(640, 470, tra(t, 10.6, 14)), c = Clip.cammina(t, X, 356, 504); tu.posa(t, { ...c, riso: 12, inc: Math.sin(t * 3) * 3, m1: [X - 20, 322], v1: -1 }); tr(zaino, c.s[0] + 26, c.s[1] + 40, 1, 2);
    fine(t);
  };
} };
