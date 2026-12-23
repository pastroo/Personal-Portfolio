/* ---------- pagina di errore: una carpa persa segue il puntatore fino al suo gruppo ---------- */
if ($('perso')) {
  const { penna, carpa, tra } = Clip, svg = document.querySelector('#perso svg'), o = penna(svg), { cam, s, tr, cer, riga, forma } = o, [prima, dopo] = document.querySelectorAll('.perso figcaption span');
  const R = Math.PI / 180, stretto = $('perso').clientWidth < 700, casa = stretto ? [410, 205] : [1000, 250], via = stretto ? [180, 400] : [330, 290], largo = stretto ? 90 : 150, passo = [90];
  if (stretto) svg.setAttribute('viewBox', '0 0 620 540');
  /* luci sul fondo, sassi e foglie di ninfea */
  for (let i = 0; i < 7; i++) s('ellipse', { cx: 90 + i * 190, cy: 110 + Clip.caso(i) * 320, rx: 150 + Clip.caso(i + 5) * 90, ry: 60, fill: '#2d958a', 'fill-opacity': .4 }, cam);
  const sotto = o.g(cam), pesci = o.g(cam), sopra = o.g(cam);
  const ninfea = (x, y, k, r, fiore) => { const e = o.g(sopra); tr(e, x, y, k, r); forma(e, '#0f4f4a', 'M4 8L62-14A60 60 0 1 0 62 30Z', { 'fill-opacity': .35 }); forma(e, '#4fae5f', 'M0 0L58-22A60 60 0 1 0 58 22Z'); riga(e, '#3c9250', 3, 'M-10 0H-46M-8-8L-34-34M-8 8L-34 34M0-12V-46M0 12V46'); if (fiore) for (let i = 0; i < 6; i++) forma(e, i % 2 ? '#ffd3e0' : '#fff', 'M0 0C-10-12-8-26 0-32 8-26 10-12 0 0Z', { transform: `translate(-6 0) rotate(${i * 60})` }); };
  if (stretto) { ninfea(90, 80, .95, 200, 1); ninfea(185, 40, .6, 30); ninfea(560, 470, 1, 110, 1); ninfea(478, 520, .6, 250); }
  else { ninfea(830, 90, 1, 200, 1); ninfea(925, 52, .7, 30); ninfea(1210, 420, 1.15, 110, 1); ninfea(1120, 482, .75, 250); ninfea(70, 470, .9, 320); ninfea(330, 40, .6, 80); }
  const gruppo = [['#f0562b', '#fff'], ['#f4b63f', '#fff'], ['#fff', '#1c1c1c'], ['#fff', '#e8432a']].map(([a, b], i) => ({ c: carpa(o, pesci, a, b), f: i * 90 * R })); let base = 0;
  const lei = { c: carpa(o, pesci, '#fff', '#f0562b'), x: via[0], y: via[1], a: 200 * R, v: 40 }; let guida = null, trovata = 0, t = 0, onde = [];
  const giro = a => Math.atan2(Math.sin(a), Math.cos(a));
  const nuota = (p, x, y, a, k, vel) => { tr(p.c.g, x, y, k, a / R); p.c.coda(Math.sin(t * vel + (p.f || 0)) * 18); };
  const onda = (x, y) => { const e = cer(sotto, 'none', x, y, 4, { stroke: '#fff', 'stroke-width': 2.5 }); onde.push({ e, t: 0 }); };
  const disegna = dt => {
    t += dt; base += dt * .42; passo[0] += ((trovata ? 72 : 90) - passo[0]) * Math.min(1, dt * 1.2); /* in cinque si stringono per farle posto */
    gruppo.forEach((p, i) => { p.f = base + i * passo[0] * R; const g = p.f, w = Math.cos(g) * 125, h = Math.sin(g) * 88; nuota(p, casa[0] + w, casa[1] + h, Math.atan2(Math.cos(g) * 88, -Math.sin(g) * 125), .82, 5); });
    let mx, my, vel;
    if (trovata) { const g = base + 4 * passo[0] * R - (passo[0] - 72) * 2.5 * R + .12; mx = casa[0] + Math.cos(g) * 125; my = casa[1] + Math.sin(g) * 88; vel = Math.min(170, 45 + Math.hypot(mx - lei.x, my - lei.y) * 1.4); }
    else if (guida) { [mx, my] = guida; const d = Math.hypot(mx - lei.x, my - lei.y); vel = d < 50 ? 12 : Math.min(230, 60 + d * .7); }
    else { mx = via[0] + Math.cos(t * .45) * largo; my = via[1] + Math.sin(t * .9) * 80; vel = 55; }
    lei.a += giro(Math.atan2(my - lei.y, mx - lei.x) - lei.a) * Math.min(1, dt * 3.2); lei.v += (vel - lei.v) * Math.min(1, dt * 3);
    lei.x += Math.cos(lei.a) * lei.v * dt; lei.y += Math.sin(lei.a) * lei.v * dt; nuota(lei, lei.x, lei.y, lei.a, .95, 4 + lei.v / 28);
    if (!trovata && dt && Math.hypot(casa[0] - lei.x, casa[1] - lei.y) < 175) { trovata = t; prima.hidden = true; dopo.hidden = false; for (let i = 0; i < 3; i++) setTimeout(onda, i * 260, ...casa); }
    onde = onde.filter(q => { q.t += dt; q.e.setAttribute('r', 6 + q.t * 130); q.e.setAttribute('opacity', .6 * (1 - tra(q.t, 0, 1.6))); if (q.t < 1.6) return true; q.e.remove(); });
  };
  const punto = e => { const m = svg.getScreenCTM(); return [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; };
  if (!calm.matches) {
    svg.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') guida = punto(e); }); svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') guida = null; });
    svg.addEventListener('pointerdown', e => { guida = punto(e); onda(...guida); }); quandoVisibile($('perso'), disegna);
  }
  disegna(0);
}
