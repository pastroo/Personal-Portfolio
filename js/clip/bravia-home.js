/* Bravia Home: la sera, davanti al televisore. */
(() => {
const { metti, lim, tra, molla, mix, tappe, tinta, tappeCol, arto } = Clip;
Clip.scene['bravia-home'] = { durata: 15, etichetta: 'Animazione: una persona accende il televisore, trova una schermata affollata, la sistema dal computer e si gode un film.', parti: [
  [0, 'Accendo il televisore: la Home è piena di cose che non uso.'],
  [4.7, 'Mi collego dal computer e spengo 28 componenti, senza cancellarne nessuno.'],
  [7.7, 'Al loro posto metto una Home scritta da me. Tengo premuto OK e sposto la mia app preferita al primo posto.'],
  [12.4, 'Ora accendo e trovo subito quello che voglio vedere.']
],
crea(scena) {
const NS = 'http://www.w3.org/2000/svg';
const n = Clip.copie = (Clip.copie || 0) + 1;
/* nomi interni diversi per ogni copia della scena */
const s = (tag, a = {}, dentro) => { a = { ...a }; if (a.id) a.id = `b${n}-${a.id}`; for (const k in a) a[k] = String(a[k]).replace('url(#', `url(#b${n}-`); const e = metti(document.createElementNS(NS, tag), a); (dentro || scena).append(e); return e; };
/* ---- simboli delle app, inventati ---- */
const SIMB = {
  play: 'M-6-8L9 0-6 8Z', nota: 'M-3-9L8-11V4A4 4 0 1 1 5 1V-5L0-4V7A4 4 0 1 1-3 4Z', stella: 'M0-10L3-3 10-3 4.500 1.500 6.500 9 0 4.500-6.500 9-4.500 1.500-10-3-3-3Z',
  lampo: 'M2-11L-7 2H-1L-3 11 7-3H1Z', cuore: 'M0 9C-14-1-8-10 0-4 8-10 14-1 0 9Z', griglia: 'M-9-9H-1V-1H-9ZM1-9H9V-1H1ZM-9 1H-1V9H-9ZM1 1H9V9H1Z',
  dono: 'M-9-4H-1V9H-8V0H-9ZM1-4H9V0H8V9H1ZM-6-10L0-6 6-10 8-6H-8Z', onda: 'M-11 2C-6-6-3-6 0 0S6 6 11-2V3C6 11 3 11 0 5S-6-1-11 7Z', luna: 'M4-10A10 10 0 1 0 9 6 9 9 0 0 1 4-10Z',
  pesce: 'M-10 0C-6-7 3-7 6-1L11-6V6L6 1C3 7-6 7-10 0Z', nube: 'M-7 7A5 5 0 0 1-7-3 7 7 0 0 1 6-4 5.500 5.500 0 0 1 7 7Z', punti: 'M-9-2H-5V2H-9ZM-2-2H2V2H-2ZM5-2H9V2H5Z'
};
const NOMI = Object.keys(SIMB);
/* ---- stanza ---- */
const defs = s('defs');
const grad = (id, tipo, attr, passi) => { const g = s(tipo, { id, ...attr }, defs); return passi.map(p => s('stop', { offset: p[0], 'stop-color': p[1], 'stop-opacity': p[2] ?? 1 }, g)); };
const luce = grad('luce', 'radialGradient', { gradientUnits: 'userSpaceOnUse', cx: 298, cy: 205, r: 620 }, [[0, '#fff', .62], [.45, '#fff', .3], [1, '#fff', 0]]);
grad('lampada', 'radialGradient', { gradientUnits: 'userSpaceOnUse', cx: 893, cy: 176, r: 230 }, [[0, '#ffd58a', .5], [1, '#ffd58a', 0]]);
s('rect', { width: 500, height: 281, rx: 3 }, s('clipPath', { id: 'schermo' }, defs));
s('rect', { x: 600, y: 46, width: 128, height: 150, rx: 3 }, s('clipPath', { id: 'vetro' }, defs));
const cam = s('g');
s('path', { d: 'M-300-300H1300V440H-300Z', fill: '#2a3358' }, cam);
s('path', { d: 'M-300 440H1300V900H-300Z', fill: '#1a2140' }, cam);
s('path', { d: 'M-300 434H1300V442H-300Z', fill: '#36406b' }, cam);
/* finestra con la città di notte */
s('rect', { x: 592, y: 38, width: 144, height: 166, rx: 6, fill: '#46517f' }, cam);
const vetro = s('g', { 'clip-path': 'url(#vetro)' }, cam);
s('path', { d: 'M600 46H728V196H600Z', fill: '#121a3a' }, vetro);
s('circle', { cx: 694, cy: 82, r: 15, fill: '#f4ecd2' }, vetro); s('circle', { cx: 687, cy: 77, r: 13, fill: '#121a3a' }, vetro);
s('path', { d: 'M600 160H622V142H648V168H668V150H676V128H696V150H704V164H728V196H600Z', fill: '#080d22' }, vetro);
s('path', { d: 'M628 150H633V156H628ZM638 164H643V170H638ZM681 138H686V144H681ZM681 156H686V162H681ZM708 172H713V178H708ZM610 172H615V178H610Z', fill: '#ffd58a' }, vetro);
s('path', { d: 'M661 46H667V196H661Z', fill: '#46517f' }, cam);
/* lampada */
s('path', { d: 'M893 186V452', stroke: '#11172f', 'stroke-width': 6 }, cam); s('ellipse', { cx: 893, cy: 455, rx: 30, ry: 6, fill: '#11172f' }, cam);
s('path', { d: 'M868 132H918L934 188H852Z', fill: '#ffd58a' }, cam);
const alone = s('path', { d: 'M640-100H1200V480H640Z', fill: 'url(#lampada)' }, cam);
s('ellipse', { cx: 730, cy: 476, rx: 200, ry: 24, fill: '#27305a' }, cam);
/* mobile */
s('path', { d: 'M120 452H134V470H120ZM462 452H476V470H462Z', fill: '#0d1228' }, cam);
s('rect', { x: 92, y: 396, width: 412, height: 58, rx: 5, fill: '#c98f5c' }, cam);
s('path', { d: 'M297 400H299V450H297ZM238 422H262V427H238ZM334 422H358V427H334Z', fill: '#8c5c36' }, cam);
s('path', { d: 'M262 352H334L346 396H250Z', fill: '#0b0f20' }, cam);
/* pianta */
s('path', { d: 'M520 452L514 410H562L556 452Z', fill: '#e9edf7' }, cam);
s('path', { d: 'M536 412C500 396 500 356 508 342 530 356 540 384 538 412ZM540 412C536 370 548 336 562 326 574 356 562 392 542 412Z', fill: '#2f8f6b' }, cam);
/* poltrona, dietro */
s('path', { d: 'M752 458V474M856 458V474', stroke: '#0d1228', 'stroke-width': 9, 'stroke-linecap': 'round' }, cam);
s('path', { d: 'M812 262C812 236 872 236 872 266L866 440H800Z', fill: '#cfd6e8' }, cam);
s('rect', { x: 706, y: 404, width: 160, height: 52, rx: 16, fill: '#b9c2da' }, cam);
/* poggiapiedi */
s('path', { d: 'M592 452V470M646 452V470', stroke: '#0d1228', 'stroke-width': 7, 'stroke-linecap': 'round' }, cam);
s('rect', { x: 578, y: 414, width: 82, height: 42, rx: 13, fill: '#cfd6e8' }, cam);
/* persona */
const riga = (c, w) => s('path', { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cam);
const braccioD = riga('#1838d6', 25), gambaD = riga('#171b2c', 31), calzaD = riga('#e9edf7', 19);
const collo = riga('#cf9470', 25), busto = riga('#1f45ff', 72);
const testa = s('g', {}, cam);
s('ellipse', { cx: 30, cy: 8, rx: 8, ry: 11, fill: '#cf9470' }, testa);
s('ellipse', { rx: 37, ry: 46, fill: '#e8b08b' }, testa);
const viso = s('g', {}, testa);
const occhi = [s('ellipse', { cx: -13, rx: 3.8, fill: '#2c1b15' }, viso), s('ellipse', { cx: 13, rx: 3.8, fill: '#2c1b15' }, viso)];
const ciglia = [0, 1].map(() => s('path', { fill: 'none', stroke: '#8c3d1d', 'stroke-width': 3.6, 'stroke-linecap': 'round' }, viso));
s('path', { d: 'M-3 4Q-9 12-1 13', fill: 'none', stroke: '#c07e58', 'stroke-width': 3, 'stroke-linecap': 'round' }, viso);
const bocca = s('path', { stroke: '#7a3d2c', 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, viso);
s('path', { d: 'M-39 0C-46-58-20-62 4-60 36-58 48-40 40 8 35-12 31-27 8-32-12-35-33-33-39 0Z', fill: '#b9552b' }, testa);
const gamba = riga('#22273d', 33), calza = riga('#fff', 20);
/* computer */
const pc = s('g', {}, cam);
const pcSchermo = s('path', { d: 'M0 0V-52', stroke: '#dfe4f0', 'stroke-width': 6, 'stroke-linecap': 'round' }, pc);
s('path', { d: 'M0 0H74', stroke: '#aeb7cc', 'stroke-width': 7, 'stroke-linecap': 'round' }, pc);
const telec = s('g', {}, cam); s('rect', { x: -30, y: -6, width: 42, height: 12, rx: 5, fill: '#0b0f20' }, telec); s('circle', { cx: -20, r: 2.6, fill: '#ff5a5a' }, telec); s('path', { d: 'M-12-2H-8V2H-12ZM-4-2H0V2H-4Z', fill: '#8f9ab8' }, telec);
const braccio = riga('#3a5cff', 26), mano = s('circle', { r: 13, fill: '#e8b08b' }, cam);
/* bracciolo davanti */
s('path', { d: 'M744 396C744 378 762 376 778 376H846C864 376 872 384 872 398V446C872 456 866 460 856 460H760C750 460 744 456 744 446Z', fill: '#dfe4f1' }, cam);
/* luce del televisore su tutta la stanza */
const bagliore = s('path', { d: 'M-300-300H1300V900H-300Z', fill: 'url(#luce)' }, cam);
/* segnali: telecomando e computer */
const archi = [0, 1, 2].map(() => riga('#fff', 4));
const pacchi = Array.from({ length: 7 }, () => s('rect', { x: -5, y: -5, width: 10, height: 10, rx: 2.5, fill: '#fff' }, cam));
/* ---- televisore ---- */
const tv = s('g', { transform: 'translate(48 64)' }, cam);
s('rect', { x: -9, y: -9, width: 518, height: 299, rx: 9, fill: '#05070f' }, tv);
const dentro = s('g', { 'clip-path': 'url(#schermo)' }, tv);
s('path', { d: 'M0 0H500V281H0Z', fill: '#080a12' }, dentro);
const acceso = s('g', {}, dentro);
const nuova = s('g', {}, acceso), casa = Clip.homeTv(s, defs, nuova);
casa.cielo(20); casa.ora.textContent = '20:30'; casa.data.textContent += '\u2003' + Clip.T('8°, sereno');
/* seconda riga di app, che spunta sotto la barra */
['#23283a', '#0f3b46', '#d9573f', '#5b3cc4', '#1d2536', '#2a3350'].forEach((c, i) => s('rect', { x: 20.8 + i * 78.1, y: 265, width: 67.7, height: 38, rx: 5.7, fill: c, stroke: '#fff', 'stroke-opacity': .14 }, casa.pagina));
const ombra = s('rect', { rx: 8, fill: '#000' }, nuova);
/* riquadri della vecchia Home: 8 righe da 6; sei restano */
const VIVI = [[4, 0, 'play', '#ff4d5e'], [2, 1, 'nota', '#2f6bff'], [4, 2, 'stella', '#ffb224'], [3, 3, 'pesce', '#14b8a6'], [1, 4, 'luna', '#8b5cf6'], [5, 5, 'lampo', '#ff7a2f']];
const COL = ['#9b1c1c', '#3f7d20', '#4b5063', '#6d3fc4', '#e58f8f', '#1769e0', '#c9d3dc', '#a4b83a', '#d9c400', '#c2410c', '#0e7490', '#8a8f9c'];
const Z = [], L = 72, A = 42, xC = c => 19 + c * 78, yR = r => 18 + (r - 1) * 51;
for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) {
  const v = VIVI.findIndex(q => q[0] === r && q[1] === c), n = r * 6 + c;
  const g = s('g', {}, acceso), col = v >= 0 ? VIVI[v][3] : COL[(n * 7 + r * 5) % COL.length], chiaro = /c9d3dc|d9c400|e58f8f|a4b83a/.test(col);
  const f = s('rect', { x: -L / 2, y: -A / 2, width: L, height: A, rx: 5, fill: col }, g);
  const i = s('g', { fill: chiaro ? '#14161f' : '#fff' }, g);
  s('path', { d: SIMB[v >= 0 ? VIVI[v][2] : NOMI[(n * 5 + r) % 12]], transform: v >= 0 ? '' : 'translate(-19 0) scale(.8)' }, i);
  if (v < 0) s('path', { d: `M-5-4H${14 + n * 7 % 13}V0H-5ZM-5 4H${6 + n * 5 % 15}V7H-5Z`, opacity: .75 }, i);
  Z.push({ g, f, i, v, r, c, col });
}
acceso.append(Z.find(q => q.v === 3).g); /* l'app che si sposta passa sopra alle altre */
const cornice = s('rect', { fill: 'none', stroke: '#fff', 'stroke-width': 3.5, rx: 8 }, acceso);
/* avvisi e promozioni */
const AVV = [[250, 66, 210, 62, '#ffd400', 'dono', 2.05], [366, 178, 190, 70, '#ff5fa2', 'stella', 2.45], [126, 190, 200, 64, '#ffffff', 'punti', 2.8], [262, 134, 236, 74, '#3ddc84', 'dono', 3.1]].map(([x, y, w, h, c, i, da]) => {
  const g = s('g', {}, acceso); s('rect', { x: -w / 2 + 4, y: -h / 2 + 6, width: w, height: h, rx: 9, fill: '#000', 'fill-opacity': .45 }, g); s('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 9, fill: c }, g);
  s('path', { d: SIMB[i], fill: '#14161f', transform: `translate(${-w / 2 + 34} 0) scale(1.7)` }, g);
  s('path', { d: `M${-w / 2 + 66}-12H${w / 2 - 34}M${-w / 2 + 66} 4H${w / 2 - 60}`, stroke: '#14161f', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  s('path', { d: `M${w / 2 - 19} ${-h / 2 + 9}l8 8m0-8l-8 8`, stroke: '#14161f', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g); return { g, x, y, da };
});
/* menu di un'app: si apre tenendo premuto OK */
const menu = s('g', {}, acceso); s('rect', { x: 0, y: 0, width: 104, height: 88, rx: 9, fill: '#242b39', stroke: '#fff', 'stroke-opacity': .1 }, menu);
const scelto = s('rect', { x: 4, width: 96, height: 20, rx: 6, fill: '#fff' }, menu);
const voci = ['Apri', 'Sposta', 'Nascondi', 'Info app'].map((v, i) => { const e = s('text', { x: 12, y: 18 + i * 20, 'font-size': 12, 'font-weight': 500, 'font-family': 'Geist,system-ui,"PingFang SC","Noto Sans SC",sans-serif' }, menu); e.textContent = Clip.T(v); return e; });
/* film: due carpe in uno stagno */
const film = s('g', {}, dentro);
const riqFilm = s('rect', { rx: 4 }, s('clipPath', { id: 'film' }, defs)); film.setAttribute('clip-path', `url(#b${n}-film)`);
s('path', { d: 'M0 0H500V281H0Z', fill: '#0c6f78' }, film);
const cerchi = [[120, 90], [380, 200], [300, 60]].map(([cx, cy]) => s('ellipse', { cx, cy, fill: 'none', stroke: '#8fe3da', 'stroke-width': 2.5 }, film));
const carpa = (c1, c2) => { const g = s('g', {}, film), coda = s('path', { d: 'M-40 0C-58-6-70-24-84-22-78-8-78 8-84 22-70 24-58 6-40 0Z', fill: c1, 'fill-opacity': .75 }, g); s('path', { d: 'M14-15C4-36-14-40-20-34-14-26-8-18-6-12ZM14 15C4 36-14 40-20 34-14 26-8 18-6 12Z', fill: c1, 'fill-opacity': .75 }, g); s('path', { d: 'M56 0C50-20 10-24-46 0 10 24 50 20 56 0Z', fill: c1 }, g); s('path', { d: 'M30-15C12-20-4-14-6-6 6 4 26 2 32-6ZM-14 9C-20 4-34 2-40 0-30 6-20 10-14 9Z', fill: c2 }, g); s('path', { d: 'M43-9A2.600 2.600 0 1 1 42.900-9ZM43 9A2.600 2.600 0 1 1 42.900 9Z', fill: '#10131f' }, g); return { g, coda }; };
const k1 = carpa('#fff6ea', '#ff6a2b'), k2 = carpa('#ff7a2f', '#fff6ea');
const foglia = (x, y, r) => s('path', { d: `M${x} ${y}L${x + r} ${y - r * .35}A${r} ${r} 0 1 0 ${x + r * .9} ${y + r * .5}Z`, fill: '#2f8f6b' }, film);
foglia(66, 232, 40); foglia(118, 262, 26); foglia(450, 44, 34);
const lampo = s('path', { d: 'M0 0H500V281H0Z', fill: '#fff' }, dentro);
s('path', { d: 'M0 0H190L70 281H0Z', fill: '#fff', 'fill-opacity': .035 }, dentro);
const buio = s('path', { d: 'M-4-4H964V544H-4Z', fill: '#10152a' });

/* ---- regia ---- */
const VISTE = [[0, [480, 270, 1]], [1.45, [480, 270, 1]], [2, [298, 204, 1.72]], [3.5, [298, 204, 1.78]], [3.9, [742, 262, 2.25]], [4.65, [736, 266, 2.3]], [5.15, [480, 270, 1]], [7.4, [474, 266, 1.03]], [7.95, [298, 204, 1.76]], [11.35, [298, 204, 1.8]], [12.1, [480, 270, 1]], [14.4, [478, 270, 1.02]]];
const SCELTE = [[8.6, 0], [8.8, 1], [9, 2], [9.2, 3]];
/* la nuova Home va più piano del resto: dai 8.4 secondi un secondo vero vale 0.75 della scena */
const scena_ = t => t < 8.4 ? t : t < 12.4 ? 8.4 + (t - 8.4) * .75 : t - 1;
/* posto di ogni app nella barra: la quarta passa davanti alle altre, un passo alla volta */
const PASSI = [10.15, 10.37, 10.59], posto = (v, t) => { const p = PASSI.map(q => tra(t, q, q + .17)); return v === 3 ? 3 - p[0] - p[1] - p[2] : v < 3 ? v + p[2 - v] : v; };
const spento = n => 5.75 + n * .055;
function disegna(vero) {
  const t = scena_(vero);
  const [cx, cy, z] = tappe(t, VISTE);
  cam.setAttribute('transform', `translate(480 270) scale(${z}) translate(${-cx} ${-cy})`);
  /* televisore acceso e riquadri */
  const su = tra(t, .95, 1.25);
  acceso.setAttribute('opacity', su);
  lampo.setAttribute('opacity', t < .95 ? 0 : .7 * (1 - tra(t, .95, 1.4)));
  const scorri = tappe(t, [[1.7, 0], [2.3, 2], [2.6, 2], [3.1, 1], [3.5, 0]]);
  const riordina = t => tra(t, 7.75, 8.5), nuovo = tra(t, 8.1, 8.6), sposta = tra(t, 10.05, 10.15) * (1 - tra(t, 10.85, 10.97));
  let sel = -1, da = 0; for (const [q, i] of SCELTE) if (t >= q) { sel = i; da = q; }
  let k4 = 4; if (sel < 0) ombra.setAttribute('fill-opacity', 0);
  for (const q of Z) {
    let x = xC(q.c) + L / 2, y = yR(q.r) + A / 2 - scorri * 51, op = lim((y + 24) / 14), sc = 1;
    if (q.v >= 0) {
      const p = riordina(t - q.v * .05);
      x = mix(x, 54.7 + 78.1 * posto(q.v, t), p); y = mix(y, 226.2, p) - Math.sin(p * Math.PI) * 16;
      const att = sel === q.v ? molla((t - da) / .3) : 0;
      sc = (1 - .06 * p) * (1 + .13 * att + (sel === q.v ? .07 : -.05) * sposta);
      if (sel === q.v && t > 11) sc -= .08 * Math.sin(lim((t - 11) / .22) * Math.PI);
      if (sel === q.v) metti(ombra, { x: x - L * sc / 2 - 1, y: y - A * sc / 2 + 4, width: L * sc + 2, height: A * sc + 1, 'fill-opacity': .34 * att });
    } else if (q.r >= 1 && q.r <= 5) {
      const o = tra(t, spento(k4), spento(k4) + .22); k4++;
      q.f.setAttribute('fill', tinta(q.col, '#10131d', o)); q.f.setAttribute('stroke', '#3a4055'); q.f.setAttribute('stroke-width', o * 1.5);
      q.i.setAttribute('opacity', 1 - .82 * o); sc = 1 - .1 * Math.sin(o * Math.PI); op *= 1 - tra(t, 7.6, 8);
    } else op *= 1 - tra(t, 5.2, 5.6);
    q.g.setAttribute('opacity', op); q.g.setAttribute('transform', `translate(${x} ${y}) scale(${sc})`);
  }
  /* selezione: salta qua e là, poi va dritta */
  const GIRO = [[1.35, 1, 1], [1.75, 3, 2], [2, 2, 3], [2.25, 5, 4], [2.5, 4, 4], [2.75, 1, 3], [3, 3, 2], [3.25, 0, 3]];
  { let g = GIRO[0]; for (const q of GIRO) if (t >= q[0]) g = q; metti(cornice, { x: xC(g[1]) - 4, y: yR(g[2]) - 4 - scorri * 51, width: L + 8, height: A + 8, opacity: 1 - tra(t, 5.2, 5.6) }); }
  AVV.forEach((a, i) => { const e = molla((t - a.da) / .45), o = tra(t, spento(i) - .1, spento(i) + .15), k = t < a.da ? 0 : e * (1 - o); metti(a.g, { transform: `translate(${a.x} ${a.y}) scale(${Math.max(0, k)}) rotate(${[-2, 3, -3, 2][i]})`, opacity: k > .01 ? 1 : 0 }); });
  /* nuova Home: cielo, orologio, barra delle app e menu */
  nuova.setAttribute('opacity', nuovo);
  const ap4 = tra(t, 9.42, 9.55) * (1 - tra(t, 10, 10.08)), voce = t < 9.78 ? 0 : 1, km = .94 + .06 * ap4;
  metti(menu, { transform: `translate(${255 - 8 * (1 - ap4)} ${192 - 88 * km}) scale(${km})`, opacity: ap4 }); scelto.setAttribute('y', 4 + voce * 20); voci.forEach((e, i) => e.setAttribute('fill', i === voce ? '#0a0d14' : '#fff'));
  /* film */
  const ap = tra(t, 11.2, 11.75), fx = 54.7 - L / 2, fy = 226.2 - A / 2;
  metti(riqFilm, { x: mix(fx, 0, ap), y: mix(fy, 0, ap), width: mix(L, 500, ap), height: mix(A, 281, ap) }); film.setAttribute('opacity', tra(t, 11.2, 11.3));
  const m = t - 11.2;
  const nuota = (k, x, y, ang, f) => { k.g.setAttribute('transform', `translate(${x} ${y}) rotate(${ang + Math.sin(t * 5 + f) * 4}) scale(1.25)`); k.coda.setAttribute('transform', `translate(-40 0) rotate(${Math.sin(t * 7 + f) * 16}) translate(40 0)`); };
  nuota(k1, 90 + m * 82, 196 - m * 5 + Math.sin(t * 2) * 6, -4, 0); nuota(k2, 420 - m * 76, 88 - m * 3 + Math.sin(t * 1.7) * 6, 182, 2);
  cerchi.forEach((c, i) => { const p = (t * .45 + i * .37) % 1; metti(c, { rx: 10 + p * 60, ry: 6 + p * 38, opacity: (1 - p) * .6 }); });
  /* luce nella stanza */
  const colLuce = t < 5 ? tappeCol(t, [[1, '#ffffff'], [1.5, '#9db4ff'], [2.6, '#ffd08a'], [3.7, '#ff9ccf'], [4.6, '#9fe0b4'], [5, '#9db4ff']]) : t < 8.1 ? tappeCol(t, [[5, '#9db4ff'], [7.4, '#5a6fb8']]) : tappeCol(t, [[8.1, '#5a6fb8'], [8.7, '#e2915d'], [11.2, '#d98a6a'], [12, '#3fd6c8']]);
  luce.forEach(x => x.setAttribute('stop-color', colLuce)); bagliore.setAttribute('opacity', su * tappe(t, [[1, .7], [5.5, .6], [7.4, .28], [8.8, .5], [12, .62]]) * (1 + .04 * Math.sin(t * 3)));
  alone.setAttribute('opacity', 1 - .35 * tra(t, 11.6, 12.4));
  /* persona */
  const relax = tra(t, 11.9, 12.7), resp = Math.sin(t * 2.2) * 1.2;
  const spalla = [784 + relax * 9, 322 + resp + relax * 5];
  busto.setAttribute('d', `M803 394L${spalla[0] + 4} ${spalla[1] + 6}`);
  const tx = tappe(t, [[3.6, 768], [4.2, 762], [4.7, 768], [11.9, 768], [12.7, 782]]), ty = 238 + resp * 1.3 + relax * 6;
  const inclina = tappe(t, [[1.4, 0], [2, -4], [3.7, -5], [4.25, 5], [4.75, 0], [5.4, -7], [7.4, -7], [7.9, 0], [11.9, 0], [12.7, 7]]);
  testa.setAttribute('transform', `translate(${tx} ${ty}) rotate(${inclina})`);
  collo.setAttribute('d', `M${spalla[0] - 2} ${spalla[1] - 26}L${tx + 4} ${ty + 34}`);
  const gx = tappe(t, [[0, -12], [4.2, -12], [4.4, -13], [12, -13]]), giu = tappe(t, [[4.35, 0], [4.55, 7], [5, 5], [5.5, 6], [7.4, 6], [7.7, 0]]);
  viso.setAttribute('transform', `translate(${gx} ${giu})`);
  const bat = [.5, 3.75, 6.6, 12.9].some(b => t > b && t < b + .13) ? .12 : 1, idea = tra(t, 4.12, 4.3) * (1 - tra(t, 5.2, 5.6)), noia = tra(t, 1.9, 2.6) * (1 - tra(t, 4.08, 4.25));
  occhi.forEach(o => metti(o, { ry: 4.6 * bat * (1 - .4 * noia) * (1 + .3 * idea), cy: -4 }));
  const cg = -16 - 6 * idea + 5 * noia; ciglia[0].setAttribute('d', `M-20 ${cg - 3 * noia + 1}Q-13 ${cg - 4 + 4 * noia}-6 ${cg + 4 * noia}`); ciglia[1].setAttribute('d', `M6 ${cg + 4 * noia}Q13 ${cg - 4 + 4 * noia} 20 ${cg - 3 * noia + 1}`);
  const riso = tappe(t, [[1.4, 5], [2.2, -5], [4.1, -7], [4.35, 9], [5.4, 3], [7.4, 6], [11.9, 6], [12.6, 14]]), aperta = tra(t, 12.3, 12.7);
  metti(bocca, { d: `M-12 25Q0 ${25 + riso} 12 24${aperta ? `Q0 ${25 + riso + 9 * aperta}-12 25Z` : ''}`, fill: aperta ? '#7a3d2c' : 'none' });
  /* gambe: alla fine sul poggiapiedi */
  const g1 = arto([800, 400], [mix(684, 610, relax), mix(462, 402, relax)], 112, 82, mix(1, 1, 0)), g2 = arto([804, 398], [mix(704, 622, relax), mix(460, 398, relax)], 112, 82, 1);
  const piede = (c, b) => c.setAttribute('d', `M${b[0]} ${b[1] + mix(3, 0, relax)}L${b[0] - mix(17, 9, relax)} ${b[1] + mix(5, -15, relax)}`);
  gamba.setAttribute('d', g1.d); gambaD.setAttribute('d', g2.d); piede(calza, g1.b); piede(calzaD, g2.b);
  /* computer: dal poggiapiedi alle gambe, poi a terra mentre si guarda lo schermo */
  let P = tappe(t, [[4.55, [582, 409]], [5.15, [664, 362]]]), apri = tappe(t, [[5.05, 86], [5.5, -20]]);
  if (t > 8.2) { P = [664, 484]; apri = 86; }
  pc.setAttribute('transform', `translate(${P})`); pcSchermo.setAttribute('transform', `rotate(${apri})`);
  /* braccia */
  const batti = t > 5.55 && t < 7.4, tic = f => batti ? Math.abs(Math.sin(t * 13 + f)) * 6 : 0;
  let M = tappe(t, [[.25, [724, 366]], [.75, [700, 312]], [3.7, [702, 318]], [4.1, [706, 322]], [4.4, [768, 394]], [4.5, [768, 394]], [4.8, [664, 398]], [5.15, [716, 352]], [5.5, [702, 350]], [7.6, [702, 350]], [8.1, [702, 318]], [11.9, [702, 318]], [12.7, [742, 366]]]);
  M = [M[0], M[1] - tic(0) - (t > .85 && t < 1.05 ? 3 : 0)];
  const b1 = arto([spalla[0] - 6, spalla[1] + 2], M, 52, 56, -1), b2 = arto([spalla[0] - 14, spalla[1] + 2], tappe(t, [[4.6, [726, 378]], [5.2, [690, 352]], [7.6, [690, 352]], [8.1, [726, 378]]]).map((v, i) => i ? v - tic(1.6) : v), 52, 56, -1);
  braccio.setAttribute('d', b1.d); braccioD.setAttribute('d', b2.d); metti(mano, { cx: b1.b[0], cy: b1.b[1] });
  const conTel = t < 4.46 || t > 8.1; metti(telec, { transform: `translate(${b1.b[0] - 6} ${b1.b[1] - 5}) rotate(${tappe(t, [[.25, -8], [.75, 14], [11.9, 14], [12.7, 0]])})`, opacity: conTel ? 1 : 0 });
  archi.forEach((a, i) => { const p = (t - .82 - i * .09) / .42, r = 14 + i * 13, X = b1.b[0] - 44, Y = b1.b[1] - 16; metti(a, { d: `M${X - r * .8} ${Y + r * .45}A${r} ${r} 0 0 1 ${X - r * .55} ${Y - r * .85}`, opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0 }); });
  pacchi.forEach((q, i) => { const p = ((t - 5.6) * .95 + i / 7) % 1, a = [640, 318], c = [612, 220], b = [556, 214], u = 1 - p, vis = tra(t, 5.6, 5.8) * (1 - tra(t, 7.3, 7.5)); metti(q, { transform: `translate(${u * u * a[0] + 2 * u * p * c[0] + p * p * b[0]} ${u * u * a[1] + 2 * u * p * c[1] + p * p * b[1]}) scale(${.4 + .7 * Math.sin(p * Math.PI)})`, opacity: vis * Math.sin(p * Math.PI) }); });
  buio.setAttribute('opacity', Math.max(1 - tra(vero, 0, .3), tra(vero, 14.6, 14.95)));
}

return disegna;
} };
})();
