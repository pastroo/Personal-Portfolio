/* ClipPilot: da un video lungo a tre clip verticali. */
Clip.scene.clippilot = { durata: 14, etichetta: 'Animazione: un video lunghissimo viene trascritto, tagliato nei momenti migliori e trasformato in clip verticali con i sottotitoli.', parti: [
  [0, 'Ho registrato un video lungo un’ora. Riguardarlo tutto è una noia.'],
  [3.2, 'ClipPilot trascrive le parole e sceglie i momenti migliori.'],
  [6.9, 'L’inquadratura verticale segue il mio volto, senza tremare.'],
  [10.2, 'Escono clip verticali, già con i sottotitoli.']],
crea(svg) {
  const { tra, fra, molla, mix, tappe, lim, metti, caso } = Clip, o = Clip.penna(svg), { cam, forma, riq, cer, riga, testo, tr } = o;
  const P = Clip.postazione(o, { muro: '#f2c9b6', pavimento: '#c58a76', zoccolo: '#fbe6dc', tavolo: '#3b4568', sedia: '#2f8f6b', sediaScura: '#1f6a4e' }), f = P.fondo;
  /* studio */
  cer(f, '#fff', 690, 116, 44); cer(f, '#3b4568', 690, 116, 44, { fill: 'none', stroke: '#3b4568', 'stroke-width': 7 }); const ore = riga(f, '#3b4568', 6), minuti = riga(f, '#ff5c4d', 4.5);
  riga(f, '#3b4568', 6, 'M916 190V470M916 470L892 508M916 470L940 508'); cer(f, 'none', 916, 142, 42, { stroke: '#fff6e0', 'stroke-width': 13 }); riq(f, '#22283f', 902, 122, 28, 42, 5);
  riq(P.cose, '#ffd9a0', 588, 372, 26, 20, 4); riga(P.cose, '#ffd9a0', 4, 'M614 377Q624 382 614 388');
  const io = Clip.persona(o, P.dietro, P.davanti);
  /* app */
  const d = P.dentro; riq(d, '#14171f', 0, 0, 500, 281); const rv = o.ritaglio('video', 20, 14, 460, 172, 8), vid = o.s('g', { 'clip-path': rv.url }, d); riq(vid, '#bfd3e6', 20, 14, 460, 172); riq(vid, '#e9f1f8', 60, 30, 90, 84, 4); riq(vid, '#9db7cf', 350, 52, 104, 7, 2); ['#ff7a5c', '#1f45ff', '#ffb224', '#2f8f6b'].forEach((c, i) => riq(vid, c, 360 + i * 17, 24 + i % 2 * 6, 12, 28 - i % 2 * 6, 2)); riq(vid, '#a9bfd4', 20, 160, 460, 30);
  const attore = Clip.mezzoBusto(o, vid), scuro = [0, 1].map(() => riq(vid, '#05070d', 0, 14, 10, 172, 0, { 'fill-opacity': .68 })), quadro = riq(vid, 'none', 0, 16, 96, 168, 5, { stroke: '#fff', 'stroke-width': 4 }), volto = riga(vid, '#ffd400', 3.5);
  const N = 58, SEG = [[5, 14, 87, '#ff7a5c'], [22, 33, 93, '#ffb224'], [42, 52, 81, '#22c3e6']], bx = i => 23 + i * 7.9;
  const barre = Array.from({ length: N }, (_, i) => { const h = 7 + 27 * caso(i) * (.4 + .6 * Math.abs(Math.sin(i * .31))); return riq(d, '#4b556f', bx(i), 218 - h / 2, 4.6, h, 2.3); });
  let x = 23, k = 0; const parole = []; while (x < 470) { const w = 10 + caso(k + 90) * 24; parole.push({ e: riq(d, '#8f9ab8', x, 250, w, 7, 3.5), x }); x += w + 5; k++; }
  const punta = riq(d, '#fff', 0, 192, 2.5, 76, 1);
  const scelte = SEG.map(([a, b, v, c]) => { const w = bx(b) - bx(a) + 4.6, g = o.g(d); riq(g, c, bx(a) - 4, 194, w + 8, 70, 7, { 'fill-opacity': .16, stroke: c, 'stroke-width': 2.5 }); const t = o.g(g); riq(t, c, -19, -11, 38, 22, 11); testo(t, v, 0, 5.5, 15, '#14171f'); return { g, t, a, b, c, x: bx(a) + w / 2 }; });
  /* telefoni */
  const FRASI = [['oggi', 'vi', 'racconto'], ['la', 'prima', 'regola'], ['e', 'poi', 'funziona']].map(f => Clip.T(f.join(' ')).split(' ')), tel = [['#ff7a5c', 122], ['#ffb224', 300], ['#22c3e6', 478]].map(([c, X], i) => {
    const g = o.g(cam); riq(g, '#000', -70, -124, 148, 262, 24, { 'fill-opacity': .18 }); riq(g, '#0b0e1a', -74, -130, 148, 262, 24); const r = o.ritaglio('tel' + i, -67, -123, 134, 248, 18), m = o.s('g', { 'clip-path': r.url }, g); riq(m, c, -67, -123, 134, 248); cer(m, '#fff', 40, -80, 60, { 'fill-opacity': .18 }); const a = Clip.mezzoBusto(o, m); riq(g, '#0b0e1a', -20, -118, 40, 9, 4.5);
    let l = 0; const larg = FRASI[i].map(w => Clip.largo(w) * 8 + 5), tot = larg.reduce((p, q) => p + q), sot = o.g(g); riq(sot, '#0b0e1a', -tot / 2 - 7, 64, tot + 14, 26, 8); const w = FRASI[i].map((t, j) => { const e = testo(sot, t, -tot / 2 + l + larg[j] / 2, 82, 14.5); l += larg[j]; return e; }); return { g, a, w, X };
  });
  const fine = Clip.buio(o, 14, '#fbe6dc'), A = P.seduto, V = P.vicino;
  const VISTE = [[0, [480, 270, 1]], [2.9, [500, 262, 1.1]], [3.6, V], [6.6, V], [7.1, [V[0], V[1] - 34, V[2] * 1.12]], [9.9, [V[0], V[1] - 34, V[2] * 1.12]], [10.7, [480, 270, 1]], [14, [480, 268, 1.03]]];
  const passi = [[6.8, 250], [7.6, 165], [7.8, 165], [8.9, 335], [9.1, 335], [9.8, 245], [10, 250]];
  return t => {
    o.vista(t, VISTE); const ang = t < 3.3 ? t * 420 : 1386; metti(ore, { d: `M690 116L${690 + 20 * Math.sin(ang / 12 * Math.PI / 180)} ${116 - 20 * Math.cos(ang / 12 * Math.PI / 180)}` }); metti(minuti, { d: `M690 116L${690 + 31 * Math.sin(ang * Math.PI / 180)} ${116 - 31 * Math.cos(ang * Math.PI / 180)}` });
    const X = tappe(t, passi) + (t < 6.8 ? Math.sin(t * 1.3) * 8 : 0), Y = 122 + (t > 6.8 && t < 10 ? Math.sin(t * 9) * 2.5 : 0); tr(attore.g, X, Y, .92, Math.sin(t * 2) * 2); attore.bocca(Clip.parla(t));
    /* il riquadro insegue con una media, quindi arriva più dolce */
    let F = 0; for (let i = 0; i < 6; i++) F += tappe(t - .02 - i * .03, passi) / 6; const q = tra(t, 6.9, 7.3); metti(quadro, { x: F - 48, opacity: q }); metti(scuro[0], { x: 20, width: Math.max(0, F - 68), opacity: q }); metti(scuro[1], { x: F + 48, width: Math.max(0, 432 - F), opacity: q });
    const c = 38, y0 = Y - 78, y1 = Y + 14; volto.setAttribute('d', `M${X - c} ${y0 + 13}V${y0}H${X - c + 13}M${X + c - 13} ${y0}H${X + c}V${y0 + 13}M${X + c} ${y1 - 13}V${y1}H${X + c - 13}M${X - c + 13} ${y1}H${X - c}V${y1 - 13}`); volto.setAttribute('opacity', q);
    /* trascrizione e scelta */
    const p = t < 3.4 ? 20 + t * 4 : mix(34, 482, tra(t, 3.5, 5.1)); punta.setAttribute('x', p); punta.setAttribute('opacity', 1 - tra(t, 5.1, 5.3)); parole.forEach(w => { w.e.setAttribute('opacity', t > 3.4 && w.x < p ? 1 : 0); });
    barre.forEach((e, i) => { const s = scelte.findIndex(z => i >= z.a && i <= z.b), on = s >= 0 ? tra(t, 5.1 + s * .3, 5.35 + s * .3) : 0; e.setAttribute('fill', on ? Clip.tinta('#8fa0d0', scelte[s].c, on) : bx(i) < p ? '#8fa0d0' : '#4b556f'); });
    scelte.forEach((z, i) => { const e = molla((t - 5.1 - i * .3) / .45); z.g.setAttribute('opacity', t > 5.1 + i * .3 ? 1 : 0); tr(z.t, z.x, 194, Math.max(0, e)); });
    tel.forEach((z, i) => { const da = 10.35 + i * .22, e = molla((t - da) / .6), m = tra(t, da, da + .5); tr(z.g, mix(P.punto(z.X * .9, 218)[0], z.X, m), mix(P.punto(0, 218)[1], 214, m) + Math.sin(t * 1.8 + i) * 3, Math.max(.05, mix(.1, 1, e)), mix(-14, [-4, 0, 4][i], m), t > da ? 1 : 0); tr(z.a.g, Math.sin(t * 1.4 + i * 2) * 5, 22, .92, Math.sin(t * 2 + i) * 2); z.a.bocca(Clip.parla(t + i)); const ora = Math.floor((t * 2.6 + i) % 3); z.w.forEach((w, j) => w.setAttribute('fill', j === ora ? '#ffe04a' : '#fff')); });
    const son = tra(t, .4, 1.6) * (1 - tra(t, 3, 3.3)), su = tra(t, 10.9, 11.5), cion = son * (4 + 4 * Math.sin(t * 2.4));
    io.posa(t, { ...A, t: [A.t[0] - son * 4, A.t[1] + son * 7], inc: -cion * 1.6 + su * 4, sonno: son, noia: son * .45, gy: son * 3, riso: mix(mix(5, -3, son), 13, su), aperta: su * .8, m1: [mix(676, 700, su), mix(son ? mix(378, 380, son) : 378, 262 + Math.sin(t * 9) * 6 * su, su)], m2: [mix(664, 676, su), mix(378, 270 - Math.sin(t * 9) * 6 * su, su)], v1: -1 });
    fine(t);
  };
} };
