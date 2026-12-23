/* ---------- La giornata del personaggio ----------
   A ogni ora un'attività: imposta(nome) prepara gli oggetti e il posto, posa(t, ciao, attento) lo muove.
   Le posizioni alla scrivania e davanti al televisore usano le stesse misure delle clip; sul letto partono dal bacino. */
/* sotto esame il pomeriggio e la sera tardi si studia; il sabato sera no */
const sottoEsame = (h, sera) => h >= 14 && h < 20 || sera && (h >= 22 || h < 1);
const attivita = (h, veglione, esame, sera) => veglione ? 'brindisi' : esame && sottoEsame(h, sera) ? 'studio' : h < .5 ? 'tv' : h < 6.5 ? 'dorme' : h < 8.5 ? 'colazione' : h < 13 ? 'computer' : h < 14 ? 'pranzo' : h < 18 ? 'libro' : h < 20 ? 'computer' : h < 21 ? 'cena' : h < 22.5 ? 'ds' : 'tv';
const giornata = (o, posti) => {
  const { tappe } = Clip, { g, s, riq, cer, forma, riga, tr } = o, { io, sedia, corpo, braccia } = posti;
  const SCRIVANIA = 'translate(140 100) scale(1.35)', TELEVISORE = 'translate(2330 100) scale(-1.35 1.35)', LETTO = 'translate(462 672) scale(-1.05 1.05)';
  const casa = corpo.nextSibling, casaB = braccia.nextSibling, padre = corpo.parentNode, seduto = { b: [812, 426], s: [794, 350], t: [778, 266], p1: [702, 494], p2: [722, 492], gx: -14, gy: 4 };

  /* cose in mano: stanno sotto alla mano, che le tiene */
  const mano = {}, inMano = k => { const e = g(braccia); braccia.prepend(e); return mano[k] = e; };
  { const e = inMano('colazione'); riga(e, '#fff', 5, 'M-8-10q14 0 12 10t-14 8'); riq(e, '#fff', -36, -20, 30, 34, 6); riq(e, '#1f45ff', -36, -8, 30, 7); }
  { const e = inMano('pranzo'); riga(e, '#aeb7cc', 4.5, 'M4 6L-22-12'); riga(e, '#aeb7cc', 2.6, 'M-20-15L-32-20M-22-12L-34-15M-24-9L-35-10'); cer(e, '#ffce54', -33, -15, 7); riga(e, '#f0b43c', 2.4, 'M-38-17q5-5 10 0M-38-12q5 4 10-1'); }
  { const e = inMano('cena'); forma(e, '#e9a94f', 'M-44-6L4-22Q10-8 4 6Z'); forma(e, '#ffd66e', 'M-42-6L-2-18Q3-8-2 3Z'); cer(e, '#d8412f', -9, -9, 4.5); cer(e, '#d8412f', -22, -7, 3.4); }
  { const e = inMano('brindisi'); forma(e, '#fff', 'M-20-46H-2L-6-14Q-11-8-16-14Z', { 'fill-opacity': .55 }); forma(e, '#ffd66e', 'M-18.500-36H-3.500L-6-14Q-11-8-16-14Z'); riga(e, '#fff', 2.6, 'M-11-10V10M-18 11H-4', { 'stroke-opacity': .8 }); mano.bolle = [0, 1, 2].map(i => cer(e, '#fff', -11, -20, 1.5)); }
  { const e = inMano('libro'); forma(e, '#fff', 'M-62-62L-30-54 6-62V-4L-30 4-62-4Z'); mano.pagina = forma(e, '#e8ecf6', ''); forma(e, '#ff8a5c', 'M-66-58L-30-49 10-58V2L-30 11-66 2Z'); riga(e, '#d9663a', 3, 'M-30-49V11'); riq(e, '#fff', -20, -34, 20, 5, 2, { transform: 'rotate(-12 -20 -34)' }); }
  { const e = inMano('studio'); riga(e, '#1f45ff', 5, 'M8-22L-9 9'); riga(e, '#10152a', 3, 'M-9 9L-11 13'); }
  /* popcorn in grembo, davanti alla televisione */
  const popcorn = g(io.grembo); forma(popcorn, '#e0483e', 'M722 372H768L760 410H730Z'); forma(popcorn, '#fff', 'M733 372H740L741 410H736ZM750 372H757L754 410H749Z'); [[728, 370], [737, 364], [746, 369], [754, 363], [762, 370], [745, 361]].forEach(([x, y]) => cer(popcorn, '#fff3c9', x, y, 6));
  /* piatti sulla scrivania */
  const piatto = {}, tavola = k => piatto[k] = g(posti.suTavolo), tondo = (e, x, y, r) => { s('ellipse', { cx: x, cy: y, rx: r, ry: r * .27, fill: '#fff' }, e); s('ellipse', { cx: x, cy: y - 1, rx: r * .72, ry: r * .18, fill: '#dfe4f0' }, e); };
  { const e = tavola('colazione'); tondo(e, 796, 645, 36); forma(e, '#d98e3f', 'M770 642C772 624 786 616 797 616S822 624 824 642C816 646 812 636 797 636S778 646 770 642Z'); riga(e, '#b46c28', 2.6, 'M783 622L787 637M797 617V635M811 622L807 637'); }
  { const e = tavola('pranzo'); tondo(e, 1066, 645, 40); forma(e, '#ffce54', 'M1040 643C1042 624 1056 618 1066 618S1090 624 1092 643Z'); riga(e, '#f0b43c', 2.6, 'M1046 638q10-12 20-4t20-6M1052 630q10-8 26 0'); cer(e, '#d8412f', 1066, 621, 6.5); forma(e, '#3c9250', 'M1066 616q8-8 13-3-5 6-13 3Z'); }
  { const e = tavola('cena'); tondo(e, 1062, 646, 46); s('ellipse', { cx: 1062, cy: 641, rx: 38, ry: 10, fill: '#e9a94f' }, e); s('ellipse', { cx: 1062, cy: 640, rx: 33, ry: 8, fill: '#ffd66e' }, e); for (const [x, y] of [[1042, 639], [1060, 636], [1078, 641], [1058, 644]]) s('ellipse', { cx: x, cy: y, rx: 5.5, ry: 2.4, fill: '#d8412f' }, e); }
  { const e = tavola('studio'); piatto.studio = e; forma(e, '#fff', 'M1016 634H1092L1106 658H1010Z'); forma(e, '#e8ecf6', 'M1054 634H1057L1060 658H1055Z'); for (const [x, y, w] of [[1021, 640, 28], [1019, 646, 22], [1018, 652, 30]]) riga(e, '#9aa8d8', 1.800, `M${x} ${y}h${w}`); mano.riga = riga(e, '#1f45ff', 1.800, ''); }
  /* a letto con il DS: una coperta sopra le gambe */
  const coperta = g(posti.letto); forma(coperta, '#1f45ff', 'M424 684C428 650 460 630 512 628 580 626 640 640 696 642V712C696 722 690 726 682 726H438C426 726 424 716 424 706Z'); forma(coperta, '#4767ff', 'M424 686C428 650 460 630 512 628 580 626 640 640 696 642V660C600 654 500 654 424 686Z');

  let ora = '';
  const mostra = (e, si) => { e.style.display = si ? '' : 'none'; };
  const imposta = (nome, torta) => {
    if (piatto.colazione) mostra(piatto.colazione, nome === 'colazione' && !torta); if (nome === ora) return; ora = nome; const letto = nome === 'ds', girato = nome === 'tv' ? TELEVISORE : SCRIVANIA;
    for (const k of ['colazione', 'pranzo', 'cena', 'brindisi', 'libro', 'studio']) { mostra(mano[k], nome === k); if (piatto[k] && k !== 'colazione') mostra(piatto[k], nome === k); } mostra(popcorn, nome === 'tv'); mostra(coperta, letto);
    if (letto) { coperta.before(corpo); posti.lettoSopra.append(braccia); } else { padre.insertBefore(corpo, casa); padre.insertBefore(braccia, casaB); }
    sedia.setAttribute('transform', girato); corpo.setAttribute('transform', letto ? LETTO : girato); braccia.setAttribute('transform', letto ? LETTO : girato); mostra(corpo, nome !== 'dorme'); mostra(braccia, nome !== 'dorme');
  };
  /* dove sta la testa nella stanza, per fumetto e note */
  const testa = () => ora === 'ds' ? { x: 393, y: 523, verso: 1 } : ora === 'tv' ? { x: 1280, y: 459, verso: -1 } : { x: 1190, y: 459, verso: -1 };
  const posa = (t, ciao, attento) => {
    if (ora === 'dorme') return; const via = (a, b) => a.map((v, i) => v + (b[i] - v) * ciao), onda = Math.sin(t * 11) * 9 * ciao, mossa = attento ? 0 : 1; let p = { ...seduto, riso: 6 }, m1, m2, su = [706, 255], gira = 0;
    if (ora === 'computer') { m1 = [662, 397 + Math.sin(t * 9) * 2.4 * mossa]; m2 = [644, 396 + Math.sin(t * 11 + 1) * 2.4 * mossa]; }
    if (ora === 'colazione') { const b = tappe(t % 8, [[3, 0], [4, 1], [5.4, 1], [6.4, 0]]); m1 = [684 + 90 * b, 372 - 58 * b]; m2 = [654, 396]; gira = 22 * b; p.gy = 4 - 3 * b; p.chiusi = b > .8 ? 1 : 0; }
    if (ora === 'pranzo') { const b = tappe(t % 5, [[1, 0], [1.8, 1], [2.3, 1], [3.2, 0]]); m1 = [704 + 92 * b, 384 - 82 * b + Math.sin(t * 5) * 3 * (1 - b)]; m2 = [654, 396]; gira = -28 + 30 * b; p.aperta = b > .5 ? b * .7 : .16 * Math.abs(Math.sin(t * 6)) * (t % 5 > 2.6 ? 1 : 0); }
    if (ora === 'cena') { const b = tappe(t % 6, [[1.2, 0], [2.1, 1], [2.9, 1], [3.8, 0]]); m1 = [708 + 92 * b, 364 - 62 * b]; m2 = [654, 396]; gira = -8 + 10 * b; p.aperta = b > .5 ? b * .8 : .16 * Math.abs(Math.sin(t * 6)) * (t % 6 > 3.1 ? 1 : 0); }
    if (ora === 'brindisi') { m1 = [694, 300 + Math.sin(t * 1.8) * 7]; m2 = [654, 396]; p.riso = 11; p.gy = -2; gira = Math.sin(t * 1.8) * 5; mano.bolle.forEach((e, i) => { const u = (t * .7 + i / 3) % 1; e.setAttribute('cy', -14 - 20 * u); e.setAttribute('cx', -11 + Math.sin(u * 9 + i) * 3); }); }
    /* scrive tre righe, poi si ferma a pensare; ogni tanto sbadiglia */
    if (ora === 'studio') { const c = t % 9, n = Math.min(2, Math.floor(c / 2.2)), u = Math.min(1, c / 2.2 - n), pensa = tappe(c, [[6.6, 0], [7.2, 1], [8.5, 1], [9, 0]]), sb = tappe(t % 27, [[21, 0], [21.8, 1], [23.2, 1], [24, 0]]); m1 = [684 + 24 * u + 8 * pensa, 387 + n * 4 - 18 * pensa + Math.sin(t * 17) * 1.6 * (1 - pensa) * mossa]; m2 = [656, 397]; p.gy = 10 - 14 * pensa; p.inc = -4 * (1 - pensa); p.riso = 2; p.aperta = sb * .9; p.chiusi = sb > .5 ? 1 : 0; mano.riga.setAttribute('d', Array.from({ length: n + 1 }, (_, i) => `M1064 ${640 + i * 6}h${(30 * (i < n ? 1 : u)).toFixed(1)}`).join('')); }
    if (ora === 'libro') { m1 = [708, 372 + Math.sin(t * .9) * 2]; m2 = [668, 376 + Math.sin(t * .9) * 2]; p.gy = 9; p.inc = -4; p.riso = 3; const u = Clip.tra(t % 7, 5.8, 6.7), x = 6 - 68 * u; mano.pagina.setAttribute('d', `M-30-54L${x} ${-62 - 16 * Math.sin(Math.PI * u)}V-10L-30 4Z`); }
    if (ora === 'tv') { const b = tappe(t % 6.5, [[2, 0], [2.8, 1], [3.2, 1], [4, 0]]); p = { ...p, s: [802, 350], t: [792, 266], p1: [712, 494], p2: [734, 492], gy: 0, riso: 8 }; m1 = [748 + 44 * b, 372 - 66 * b]; m2 = [716, 398]; p.aperta = b > .6 ? b * .6 : 0; }
    if (ora === 'ds') { p = { b: [0, 0], s: [50, -60], t: [62, -140], p1: [-150, 4], p2: [-150, 8], gx: -13, gy: 7, inc: -3, riso: 7 + 2 * Math.sin(t * .7) }; m1 = [-52, -40 + Math.sin(t * 8) * 1.4 * mossa]; m2 = [-58, -36]; su = [-22, -146]; }
    p.m1 = via(m1, su); p.m1[0] += onda; p.m2 = m2; if (attento) p.idea = .7; if (ciao > .02) { p.idea = Math.max(p.idea || 0, ciao); p.riso = 6 + 5 * ciao; p.aperta = 0; p.chiusi = 0; p.gy = 4; }
    const r = io.posa(t, p), e = mano[ora]; if (e) { tr(e, r.m1[0], r.m1[1], 1, gira); mostra(e, ciao < .15); }
  };
  return { imposta, posa, testa };
};
