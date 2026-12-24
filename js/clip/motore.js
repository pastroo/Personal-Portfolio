/* Motore comune delle clip. Ogni scena disegna in base al tempo t: stesso t, stesso fotogramma. */
window.Clip = (() => {
const NS = 'http://www.w3.org/2000/svg';
const metti = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); return e; };
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const dolce = x => x * x * (3 - 2 * x);
const tra = (t, a, b) => dolce(lim((t - a) / (b - a)));
const fra = (t, a, b, m = .25) => tra(t, a, a + m) * (1 - tra(t, b - m, b));
const molla = x => { x = lim(x); return x === 0 || x === 1 ? x : 1 + Math.pow(2, -9 * x) * Math.sin((x * 9 - .75) * 2.1); };
const mix = (a, b, x) => a + (b - a) * x;
const tappe = (t, l) => { if (t <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (t < l[i][0]) { const x = tra(t, l[i - 1][0], l[i][0]), a = l[i - 1][1], b = l[i][1]; return Array.isArray(a) ? a.map((v, j) => mix(v, b[j], x)) : mix(a, b, x); } return l.at(-1)[1]; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const tinta = (a, b, x) => { a = rgb(a); b = rgb(b); return '#' + a.map((v, i) => Math.round(mix(v, b[i], x)).toString(16).padStart(2, '0')).join(''); };
const tappeCol = (t, l) => { if (t <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (t < l[i][0]) return tinta(l[i - 1][1], l[i][1], tra(t, l[i - 1][0], l[i][0])); return l.at(-1)[1]; };
const arcobaleno = x => { const c = ['#ff4d5e', '#ffb224', '#3ddc84', '#22c3e6', '#2f6bff', '#a855f7'], n = c.length, y = ((x % 1) + 1) % 1 * n, i = Math.floor(y); return tinta(c[i % n], c[(i + 1) % n], y - i); };
const arto = (a, b, l1, l2, verso) => { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || .01; const m = l1 + l2 - .5; if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = m; } const p = (d * d + l1 * l1 - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - p * p)) * verso; return { d: `M${a}L${a[0] + dx / d * p - dy / d * h} ${a[1] + dy / d * p + dx / d * h}L${b}`, b }; };
/* capelli del personaggio: ramati, uguali in tutte le scene */
const RAME = '#b9552b';
/* numeri "a caso" ma sempre uguali */
const caso = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const SIMB = {
  play: 'M-6-8L9 0-6 8Z', nota: 'M-3-9L8-11V4A4 4 0 1 1 5 1V-5L0-4V7A4 4 0 1 1-3 4Z', stella: 'M0-10L3-3 10-3 4.500 1.500 6.500 9 0 4.500-6.500 9-4.500 1.500-10-3-3-3Z', cuore: 'M0 9C-14-1-8-10 0-4 8-10 14-1 0 9Z',
  luna: 'M4-10A10 10 0 1 0 9 6 9 9 0 0 1 4-10Z', spunta: 'M-8 0L-5-3-2 0 6-8 9-5-2 6Z', croce: 'M-8-5L-5-8 0-3 5-8 8-5 3 0 8 5 5 8 0 3-5 8-8 5-3 0Z', pausa: 'M-7-9H-2V9H-7ZM2-9H7V9H2Z', freccia: 'M0 0L0 19 5 15 9 23 12.500 21.500 8.500 13.500 15 13Z',
  foglio: 'M-8-10H3L8-5V10H-8Z', nube: 'M-8 7A5 5 0 0 1-8-3 7 7 0 0 1 5-4 5.500 5.500 0 0 1 7 7Z'
};

/* ---- penna: tutto quello che serve a una scena ---- */
let conto = 0;
function penna(scena) {
  const n = ++conto, id = x => `c${n}-${x}`;
  const s = (tag, a, dentro) => { const e = metti(document.createElementNS(NS, tag), a || {}); (dentro || scena).append(e); return e; };
  const defs = s('defs');
  const o = { s, id, defs, scena };
  o.g = dentro => s('g', {}, dentro);
  o.forma = (dentro, fill, d, extra) => s('path', { d, fill, ...extra }, dentro);
  o.riq = (dentro, fill, x, y, width, height, rx = 0, extra) => s('rect', { x, y, width, height, rx, fill, ...extra }, dentro);
  o.cer = (dentro, fill, cx, cy, r, extra) => s('circle', { cx, cy, r, fill, ...extra }, dentro);
  o.riga = (dentro, stroke, w, d = '', extra) => s('path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, dentro);
  o.testo = (dentro, txt, x, y, d, fill = '#fff', extra) => { const e = s('text', { x, y, 'font-size': d, 'font-weight': 600, fill, 'font-family': 'Geist,system-ui,"PingFang SC","Noto Sans SC",sans-serif', 'text-anchor': 'middle', ...extra }, dentro); e.textContent = txt; return e; };
  o.radiale = (nome, cx, cy, r, passi) => { const g = s('radialGradient', { id: id(nome), gradientUnits: 'userSpaceOnUse', cx, cy, r }, defs); return { url: `url(#${id(nome)})`, passi: passi.map(p => s('stop', { offset: p[0], 'stop-color': p[1], 'stop-opacity': p[2] ?? 1 }, g)) }; };
  o.ritaglio = (nome, x, y, width, height, rx = 0) => ({ e: s('rect', { x, y, width, height, rx }, s('clipPath', { id: id(nome) }, defs)), url: `url(#${id(nome)})` });
  o.cam = o.g();
  o.sopra = o.g();
  o.vista = (t, v) => { const [x, y, z] = tappe(t, v); o.cam.setAttribute('transform', `translate(480 270) scale(${z}) translate(${-x} ${-y})`); };
  o.tr = (e, x, y, k = 1, r = 0, op) => { e.setAttribute('transform', `translate(${x} ${y}) rotate(${r}) scale(${k})`); if (op !== undefined) e.setAttribute('opacity', op); };
  return o;
}

/* ---- personaggio: di tre quarti, guarda a sinistra ---- */
function persona(o, dietro, davanti = dietro, c = {}) {
  const { s, riga } = o, maglia = c.maglia || '#1f45ff', chiara = c.chiara || '#3a5cff', scura = c.scura || '#1838d6';
  const braccioD = riga(dietro, scura, 25), manoD = s('circle', { r: 12, fill: '#d99f7a' }, dietro), gambaD = riga(dietro, '#171b2c', 31), calzaD = riga(dietro, '#dfe4f0', 19);
  const collo = riga(dietro, '#cf9470', 25), busto = riga(dietro, maglia, 72);
  const testa = o.g(dietro);
  s('ellipse', { cx: 30, cy: 8, rx: 8, ry: 11, fill: '#cf9470' }, testa); s('ellipse', { rx: 37, ry: 46, fill: '#e8b08b' }, testa);
  const viso = o.g(testa), occhi = [-13, 13].map(cx => s('ellipse', { cx, cy: -4, rx: 3.8, fill: '#2c1b15' }, viso)), ciglia = [0, 1].map(() => riga(viso, '#8c3d1d', 3.6));
  riga(viso, '#c07e58', 3, 'M-3 4Q-9 12-1 13'); const bocca = riga(viso, '#7a3d2c', 3.6);
  o.forma(testa, RAME, 'M-39 0C-46-58-20-62 4-60 36-58 48-40 40 8 35-12 31-27 8-32-12-35-33-33-39 0Z');
  const cappello = o.g(testa), gamba = riga(dietro, '#22273d', 33), calza = riga(dietro, '#fff', 20), grembo = o.g(dietro);
  const braccio = riga(davanti, chiara, 26), mano = s('circle', { r: 13, fill: '#e8b08b' }, davanti);
  const parti = { collo, busto, testa, viso, cappello, grembo, braccio, mano, manoD, braccioD };
  /* p: b bacino, s spalla, t testa, m1 mano vicina, m2 mano lontana, p1 e p2 piedi */
  return { ...parti, posa(t, p) {
    if (p.inPiedi) collo.before(gamba, calza); /* in piedi la felpa copre i fianchi */
    const r = Math.sin(t * 2.2) * 1.2, S = [p.s[0], p.s[1] + r], T = [p.t[0], p.t[1] + r * 1.3];
    busto.setAttribute('d', `M${p.b[0] - 5} ${p.b[1] - 6}L${S[0] + 4} ${S[1] + 6}`);
    testa.setAttribute('transform', `translate(${T}) rotate(${p.inc || 0})`); collo.setAttribute('d', `M${S[0] - 2} ${S[1] - 26}L${T[0] + 4} ${T[1] + 34}`);
    viso.setAttribute('transform', `translate(${p.gx ?? -12} ${p.gy || 0})`);
    const noia = p.noia || 0, idea = p.idea || 0, bat = (p.chiusi || 0) > .5 || (t + 1.3) % 3.1 < .13 ? .12 : 1;
    occhi.forEach(e => e.setAttribute('ry', 4.6 * bat * (1 - .4 * noia) * (1 + .3 * idea) * (1 - .55 * (p.sonno || 0))));
    const q = -16 - 6 * idea + 5 * noia; ciglia[0].setAttribute('d', `M-20 ${q - 3 * noia + 1}Q-13 ${q - 4 + 4 * noia}-6 ${q + 4 * noia}`); ciglia[1].setAttribute('d', `M6 ${q + 4 * noia}Q13 ${q - 4 + 4 * noia} 20 ${q - 3 * noia + 1}`);
    const y = p.riso ?? 5, a = p.aperta || 0; metti(bocca, { d: a > .03 ? `M-11 25Q0 ${25 + y * .6} 11 24Q0 ${25 + y * .6 + 17 * a}-11 25Z` : `M-12 25Q0 ${25 + y} 12 24`, fill: a > .03 ? '#7a3d2c' : 'none' });
    const G = p.lg || [105, 84], piede = (e, b, i) => { const [fx, fy] = p.punta || [-17, 5]; e.setAttribute('d', `M${b[0]} ${b[1] + 3}L${b[0] + fx} ${b[1] + fy}`); };
    if (p.p1) { const g1 = arto([p.b[0] - 6, p.b[1]], p.p1, ...G, p.gv ?? 1), g2 = arto([p.b[0], p.b[1] - 2], p.p2 || p.p1, ...G, p.gv ?? 1); gamba.setAttribute('d', g1.d); gambaD.setAttribute('d', g2.d); piede(calza, g1.b); piede(calzaD, g2.b); }
    const b1 = arto([S[0] - 6, S[1] + 2], p.m1, 60, 62, p.v1 ?? -1), b2 = arto([S[0] - 14, S[1] + 2], p.m2, 60, 62, p.v2 ?? -1);
    braccio.setAttribute('d', b1.d); braccioD.setAttribute('d', b2.d); metti(mano, { cx: b1.b[0], cy: b1.b[1] }); metti(manoD, { cx: b2.b[0], cy: b2.b[1] });
    return { m1: b1.b, m2: b2.b, T };
  } };
}
const parla = t => .12 + .8 * Math.abs(Math.sin(t * 10.5) * Math.sin(t * 3.7 + 1));

/* ---- mezzo busto di fronte, per i video dentro lo schermo ---- */
function mezzoBusto(o, dentro, maglia = '#1f45ff') {
  const g = o.g(dentro); o.forma(g, maglia, 'M-78 150C-76 62-46 40 0 40S76 62 78 150Z'); o.forma(g, '#cf9470', 'M-17 0H17V48C8 60-8 60-17 48Z'); o.s('ellipse', { cy: -34, rx: 37, ry: 47, fill: '#e8b08b' }, g);
  o.forma(g, RAME, 'M-40-34C-46-92-20-96 4-94 34-92 46-74 39-32 34-54 26-62 8-62-14-62-30-58-40-34Z');
  for (const x of [-14, 14]) o.cer(g, '#2c1b15', x, -35, 3.6); const b = o.riga(g, '#7a3d2c', 3.5);
  return { g, bocca: a => metti(b, { d: `M-13-12Q0-8 13-12Q0 ${-8 + 16 * a}-13-12Z`, fill: '#7a3d2c' }) };
}

/* ---- scrivania con schermo; lo schermo è sempre largo 500 e alto 281 ---- */
function postazione(o, c) {
  const { cam, forma, riq, riga, cer } = o, px = c.px || 0;
  const muro = forma(cam, c.muro, 'M-400-400H1400V472H-400Z'); forma(cam, c.pavimento, 'M-400 470H1400V900H-400Z'); forma(cam, c.zoccolo, 'M-400 463H1400V472H-400Z');
  const fondo = o.g(cam), sedia = o.g(cam); sedia.setAttribute('transform', `translate(${px} 0)`);
  riga(sedia, '#10131f', 9, 'M822 462V500M786 508L822 498 858 508'); for (const x of [786, 822, 858]) cer(sedia, '#10131f', x, 511, 6);
  riga(sedia, c.sediaScura, 10, 'M862 452C884 440 882 420 880 400'); riq(sedia, c.sedia, 862, 292, 28, 128, 14); riq(sedia, c.sedia, 762, 446, 112, 20, 10);
  const dietro = o.g(cam), tavolo = o.g(cam);
  riga(tavolo, c.gambe || '#10131f', 11, `M84 408V506M${650 + px} 408V506`); riq(tavolo, c.tavolo, 44, 392, 646 + px, 15, 5);
  const [sx, sy, k] = c.schermo || [100, 84, .9], su = o.g(cam), w = 500 * k, h = 281 * k;
  if (c.portatile) { riq(su, '#c4cad8', sx - 9, sy - 9, w + 18, h + 20, 11); forma(su, '#dfe4f0', `M${sx - 34} 384H${sx + w + 34}L${sx + w + 24} 393H${sx - 24}Z`); forma(su, '#aeb7cc', `M${sx + w / 2 - 34} 384H${sx + w / 2 + 34}L${sx + w / 2 + 28} 388H${sx + w / 2 - 28}Z`); }
  else { forma(su, '#aeb7cc', `M${sx + w / 2 - 34} ${sy + h}H${sx + w / 2 + 34}L${sx + w / 2 + 42} 386H${sx + w / 2 - 42}Z`); riq(su, '#c4cad8', sx + w / 2 - 74, 384, 148, 9, 4); riq(su, '#0b0e1a', sx - 10, sy - 10, w + 20, h + 20, 11); }
  const r = o.ritaglio('sch', 0, 0, 500, 281, 5), schermo = o.s('g', { transform: `translate(${sx} ${sy}) scale(${k})` }, su), dentro = o.s('g', { 'clip-path': r.url }, schermo);
  const cose = o.g(cam), davanti = o.g(cam), lu = o.radiale('lu', sx + w / 2, sy + h / 2, 620, [[0, '#fff', .6], [.45, '#fff', .28], [1, '#fff', 0]]);
  const velo = forma(cam, lu.url, 'M-400-400H1400V900H-400Z', { opacity: 0, 'pointer-events': 'none' });
  /* il velo di luce passa sulla stanza ma non sullo schermo */
  cam.append(su, davanti); su.before(cose);
  const seduto = { b: [812 + px, 426], s: [794 + px, 350], t: [778 + px, 266], p1: [702 + px, 494], p2: [722 + px, 492], m1: [676 + px, 378], m2: [664 + px, 378] };
  return { muro, sx, sy, w, h, fondo, dietro, tavolo, cose, davanti, dentro, su, seduto, sedia, luce: (col, op) => { lu.passi.forEach(p => p.setAttribute('stop-color', col)); velo.setAttribute('opacity', op); }, punto: (x, y) => [sx + x * k, sy + y * k], vicino: [sx + w / 2, sy + h / 2, 1.76 / k * .985] };
}
/* finestra del Mac: barra con i tre pallini */
function finestra(o, dentro, x, y, w, h, col = '#fff', barra = '#e4e7ee') {
  const g = o.g(dentro); o.riq(g, '#000', x + 3, y + 5, w, h, 8, { 'fill-opacity': .22 }); o.riq(g, col, x, y, w, h, 8); o.forma(g, barra, `M${x} ${y + 16}V${y + 8}A8 8 0 0 1 ${x + 8} ${y}H${x + w - 8}A8 8 0 0 1 ${x + w} ${y + 8}V${y + 16}Z`);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => o.cer(g, c, x + 11 + i * 10, y + 8, 3)); return g;
}
const cursore = (o, dentro, k = 1.25) => { const g = o.g(dentro); o.forma(g, '#111', SIMB.freccia, { stroke: '#fff', 'stroke-width': 1.6, transform: `scale(${k})` }); return g; };
/* finestra sulla parete */
function vetrata(o, dentro, x, y, w, h, telaio, cielo) {
  const g = o.g(dentro), r = o.ritaglio('v' + x, x, y, w, h, 3); o.riq(g, telaio, x - 9, y - 9, w + 18, h + 18, 6); const v = o.s('g', { 'clip-path': r.url }, g), c = o.riq(v, cielo, x, y, w, h), fuori = o.g(v);
  o.riq(g, telaio, x + w / 2 - 3, y, 6, h); return { g, cielo: c, fuori };
}

/* ---- lingue: le scene sono in italiano, le altre lingue stanno in TESTI_CLIP, scritto nella pagina ---- */
const T = s => { const v = window.TESTI_CLIP; if (!v) return s; if (!(s in v)) console.warn('Clip senza traduzione:', s); return v[s] ?? s; };
/* larghezza di un testo in lettere latine: un carattere cinese ne vale due */
const largo = s => [...s].reduce((n, c) => n + (c > '\u2e7f' ? 2 : 1), 0);

/* ---- riproduttore ---- */
const scene = {};
const elem = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
function avvia(figura, nome, fermo) {
  const q = scene[nome], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, svg = metti(document.createElementNS(NS, 'svg'), { viewBox: '0 0 960 540', role: 'img', 'aria-label': T(q.etichetta) });
  figura.classList.add('clip'); figura.append(svg);
  const disegna = q.crea(svg);
  if (fermo !== undefined) return disegna(fermo);
  const sotto = elem('figcaption'), via = elem('button'), did = elem('div', 'did'), parti = elem('div', 'parti'); via.type = 'button';
  via.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor"/></svg>'; sotto.append(via, did, parti); figura.append(sotto);
  if (q.nota) { const n = elem('p', 'nota'); n.textContent = T(q.nota); sotto.append(n); }
  /* le didascalie stanno una sopra l'altra: così lo spazio non cambia quando cambia il testo */
  const frasi = q.parti.map(p => { const e = elem('p'); e.textContent = T(p[1]); did.append(e); return e; });
  let t = calmo ? q.durata - 1.4 : 0, va = !calmo, prima = 0, vista = false, ora = -1;
  const barre = q.parti.map(([da, testo], i) => { const b = elem('button'), f = elem('i'), a = q.parti[i + 1]?.[0] ?? q.durata; b.type = 'button'; b.style.flex = a - da; b.setAttribute('aria-label', T(testo)); b.append(f); parti.append(b); b.onclick = () => { t = da + .01; mostra(); }; return { f, da, a }; });
  const mostra = () => { disegna(t); const k = q.parti.findLastIndex(p => t >= p[0]); if (k !== ora) { ora = k; frasi.forEach((e, i) => { e.style.visibility = i === k ? '' : 'hidden'; }); } for (const b of barre) b.f.style.width = 100 * lim((t - b.da) / (b.a - b.da)) + '%'; };
  const icona = () => { via.querySelector('path').setAttribute('d', va ? 'M6 4H10V20H6ZM14 4H18V20H14Z' : 'M7 4L20 12 7 20Z'); via.setAttribute('aria-label', T(va ? 'Pausa' : 'Riproduci')); };
  via.onclick = () => { va = !va; icona(); };
  const giro = n => { if (!vista) return; if (va) { t = (t + Math.min(.05, Math.max(0, n - prima) / 1000)) % q.durata; mostra(); } prima = n; requestAnimationFrame(giro); };
  new IntersectionObserver(([v]) => { const era = vista; vista = v.isIntersecting; if (vista && !era) { prima = performance.now(); requestAnimationFrame(giro); } }, { threshold: .35 }).observe(svg);
  icona(); mostra();
  return { vai: x => { va = false; t = x; icona(); mostra(); } };
}
const buio = (o, durata, col = '#10152a') => { const e = o.forma(o.sopra, col, 'M-4-4H964V544H-4Z'); return t => { e.setAttribute('opacity', Math.max(1 - tra(t, 0, .3), tra(t, durata - .4, durata - .05))); o.sopra.append(e); }; };
/* camminata verso sinistra: x, y del bacino e altezza del suolo */
const cammina = (t, x, y, suolo, v = 6.2) => { const w = t * v, pie = f => [x + Math.cos(w + f) * 38, suolo - Math.max(0, Math.sin(w + f)) * 24], su = Math.abs(Math.sin(w)) * 5; y -= su; return { b: [x, y], s: [x - 5, y - 74], t: [x - 16, y - 158], p1: pie(0), p2: pie(Math.PI), inPiedi: 1, lg: [77, 77], m1: [x - 14 + Math.cos(w) * 34, y + 28], m2: [x - 26 - Math.cos(w) * 34, y + 26], v1: -1, v2: -1 }; };
/* vestiti */
const CAPI = { maglione: 'M-14-30Q0-20 14-30L34-20 46 26 30 31 24 4V34H-24V4L-30 31-46 26-34-20Z', maglietta: 'M-12-28Q0-18 12-28L32-20 42 2 27 9 22 0V32H-22V0L-27 9-42 2-32-20Z', pantaloni: 'M-20-32H20L25 34H6L0-10-6 34H-25Z', giacca: 'M-14-32L0-12 14-32 34-22 45 30 29 34 24 8V38H-24V8L-29 34-45 30-34-22Z' };
const capo = (o, dentro, tipo, col, riga2) => { const g = o.g(dentro); o.forma(g, col, CAPI[tipo], { stroke: col, 'stroke-width': 4, 'stroke-linejoin': 'round' }); if (tipo === 'maglione') { o.riga(g, riga2 || '#fff', 4, 'M-22 2L-14-6-7 2 0-6 7 2 14-6 22 2', { 'stroke-opacity': .85 }); o.riga(g, '#000', 3, 'M-22 31H22', { 'stroke-opacity': .18 }); } if (tipo === 'giacca') o.riga(g, '#000', 3, 'M0-10V36', { 'stroke-opacity': .3 }); return g; };
/* carpa vista dall'alto, testa a destra */
const carpa = (o, dentro, c1, c2) => { const g = o.g(dentro), coda = o.forma(g, c1, 'M-40 0C-58-6-70-24-84-22-78-8-78 8-84 22-70 24-58 6-40 0Z', { 'fill-opacity': .75 }); o.forma(g, c1, 'M14-15C4-36-14-40-20-34-14-26-8-18-6-12ZM14 15C4 36-14 40-20 34-14 26-8 18-6 12Z', { 'fill-opacity': .75 }); o.forma(g, c1, 'M56 0C50-20 10-24-46 0 10 24 50 20 56 0Z'); o.forma(g, c2, 'M30-15C12-20-4-14-6-6 6 4 26 2 32-6ZM-14 9C-20 4-34 2-40 0-30 6-20 10-14 9Z'); o.forma(g, '#10131f', 'M43-9A2.600 2.600 0 1 1 42.900-9ZM43 9A2.600 2.600 0 1 1 42.900 9Z'); return { g, coda: a => coda.setAttribute('transform', `translate(-40 0) rotate(${a}) translate(40 0)`) }; };
/* ---- Bravia Home, la schermata del televisore: 500 x 281, con le misure del launcher vero (1920 x 1080). Serve alla clip e alla stanza ---- */
const CIELI = {
  mattina: [['#334e6f', '#4a617d', '#5f7388', '#7f8891', '#a79d94', '#bea894', '#c5ab94'], '#f0d9c6', .4], giorno: [['#183e71', '#234b7c', '#305988', '#446d97', '#7492af', '#88a1b8', '#8ea6bb'], '#e6eef6', .5],
  sera: [['#202146', '#372d54', '#503a62', '#7b4f64', '#bc7260', '#e2915d', '#e9985c'], '#a0567a', .45], notte: [['#090e1d', '#0c1326', '#131c33', '#18233e', '#293552', '#3c4969', '#435070'], '#6d7ca8', .3]
};
const fascia = h => h >= 6 && h < 11 ? 'mattina' : h >= 11 && h < 17 ? 'giorno' : h >= 17 && h < 21 ? 'sera' : 'notte';
const homeTv = (s, defs, dentro) => {
  const n = ++conto, tutto = s('g', {}, dentro), passi = s('linearGradient', { id: `cielotv${n}`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs), velo = s('radialGradient', { id: `nubitv${n}` }, defs);
  const st = Array.from({ length: 7 }, (_, i) => s('stop', { offset: i / 6 }, passi)), nubi = [1, .55, 0].map((o, i) => s('stop', { offset: i / 2, 'stop-opacity': o }, velo));
  s('path', { d: 'M0 0H500V281H0Z', fill: `url(#cielotv${n})` }, tutto);
  const strato = s('g', {}, tutto); for (const [cx, cy, rx, ry] of [[70, 92, 120, 9], [150, 101, 90, 7], [395, 66, 130, 8], [455, 76, 80, 6], [300, 128, 150, 10], [90, 158, 130, 11], [215, 168, 110, 8], [430, 150, 120, 10], [340, 184, 140, 9]]) s('ellipse', { cx, cy, rx, ry, fill: `url(#nubitv${n})` }, strato);
  const ombra = s('path', { d: 'M0 0H500V281H0Z', fill: '#04060a', opacity: 0 }, tutto), pagina = s('g', {}, tutto), testata = s('g', {}, pagina);
  const scritta = (y, d, peso) => s('text', { x: 20, y, 'font-size': d, 'font-weight': peso, fill: '#fff', 'font-family': 'Geist,system-ui,"PingFang SC","Noto Sans SC",sans-serif' }, testata);
  const ora = scritta(50, 41, 400), data = scritta(71, 13, 500); ora.setAttribute('letter-spacing', '-1.2'); data.setAttribute('fill-opacity', .88);
  for (const [i, x] of [420, 446, 472].entries()) {
    s('circle', { cx: x, cy: 28, r: 11, fill: '#fff', 'fill-opacity': .16 }, testata); const e = s('g', { transform: `translate(${x - 6.6} 21.400) scale(.55)`, fill: '#fff', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, testata);
    if (!i) { s('rect', { x: 2, y: 3.4, width: 20, height: 14, rx: 3, 'fill-opacity': .3 }, e); s('path', { d: 'M5.600 10.400H15M11.400 6.800L15 10.400 11.400 14M8 20.600H16', fill: 'none', stroke: '#fff', 'stroke-width': 2 }, e); }
    if (i === 1) { s('path', { d: 'M12 19.800L1.100 8.900A15.400 15.400 0 0 1 22.900 8.900Z', 'fill-opacity': .3 }, e); s('path', { d: 'M12 19.800L4.600 12.400A10.400 10.400 0 0 1 19.400 12.400Z' }, e); }
    if (i === 2) { s('path', { d: Array.from({ length: 80 }, (_, j) => { const a = Math.PI * j / 40, r = 9.5 + 1.15 * Math.tanh(2.4 * Math.cos(8 * a)); return `${j ? 'L' : 'M'}${(12 + r * Math.sin(a)).toFixed(2)} ${(12 - r * Math.cos(a)).toFixed(2)}`; }).join('') + 'Z', 'fill-opacity': .3 }, e); s('circle', { cx: 12, cy: 12, r: 4, fill: 'none', stroke: '#fff', 'stroke-width': 2.4 }, e); }
  }
  s('rect', { x: 11.5, y: 198, width: 477, height: 56.8, rx: 13.5, fill: '#fff', 'fill-opacity': .17, stroke: '#fff', 'stroke-opacity': .14 }, pagina);
  const lingua = document.documentElement.lang; data.textContent = new Date().toLocaleDateString(lingua === 'en' ? 'en-GB' : lingua || 'it', { weekday: 'long', day: 'numeric', month: 'long' });
  /* cielo(ore): il cielo di quell'ora. giu: 0 sulla barra delle app, 1 nella griglia */
  return { tutto, pagina, ora, data, cielo: h => { const [c, nube, op] = CIELI[fascia(h)]; st.forEach((e, i) => e.setAttribute('stop-color', c[i])); nubi.forEach(e => e.setAttribute('stop-color', nube)); strato.setAttribute('opacity', op); }, giu: k => { pagina.setAttribute('transform', `translate(0 ${-184.3 * k})`); ombra.setAttribute('opacity', .62 * k); testata.setAttribute('opacity', 1 - k); } };
};
addEventListener('DOMContentLoaded', () => { for (const f of document.querySelectorAll('figure[data-clip]')) avvia(f, f.dataset.clip); });
return { T, largo, carpa, cammina, capo, scene, avvia, penna, persona, mezzoBusto, postazione, finestra, cursore, vetrata, buio, parla, SIMB, metti, lim, tra, fra, molla, mix, tappe, tinta, tappeCol, arcobaleno, arto, caso, homeTv };
})();
