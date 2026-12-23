/* ---------- Il laghetto: pesci e onde disegnati per questo sito. Lo usano koi.js e scrivania.js ---------- */
const creaLaghetto = cv => {
  const g = cv.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a), giro = a => Math.atan2(Math.sin(a), Math.cos(a));
  let W = 0, H = 0, onde = [], meta = null, tinta = [], tempo = 0;
  const CIELO = { moonlight: ['chiaro di luna', 'moonlight', '#16404f', '#061722', .55], mist: ['nebbia', 'mist', '#8fb0a8', '#4d7370', .8], sunny: ['soleggiato', 'sunny', '#2f9185', '#0c4548', 1], sunset: ['tramonto', 'sunset', '#b06a4c', '#3a2c3f', .85] };
  const preset = h => h >= 20 || h < 5 ? 'moonlight' : h < 8 ? 'mist' : h >= 17 ? 'sunset' : 'sunny';
  const COL = [['#fff', '#f0562b'], ['#f0562b', '#fff'], ['#fff', '#1c1c1c'], ['#f4b63f', '#fff'], ['#fff', '#e8432a'], ['#e9e3d5', '#f0562b'], ['#2a2d33', '#f4b63f']];
  const N = 12, pesci = COL.map(c => ({ c, x: 0, y: 0, a: rnd(-3, 3), v: rnd(26, 44), l: rnd(74, 108), fase: rnd(0, 6), s: rnd(0, 99), sp: null }));
  const muovi = (dt, t) => {
    for (const p of pesci) {
      let vx = Math.cos(p.a), vy = Math.sin(p.a); const w = Math.sin(t * .5 + p.s) * .9; vx += -Math.sin(p.a) * w; vy += Math.cos(p.a) * w;
      const m = 70; if (p.x < m) vx += (m - p.x) / 22; if (p.x > W - m) vx -= (p.x - W + m) / 22; if (p.y < m) vy += (m - p.y) / 22; if (p.y > H - m) vy -= (p.y - H + m) / 22;
      for (const q of pesci) if (q !== p) { const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy); if (d < 62 && d > .1) { vx += dx / d * (62 - d) / 40; vy += dy / d * (62 - d) / 40; } }
      let vel = p.v;
      if (meta && t < meta.fine) { const dx = meta.x - p.x, dy = meta.y - p.y, d = Math.hypot(dx, dy) || 1; if (d > 50) { vx += dx / d * 2.4; vy += dy / d * 2.4; vel *= 2; } }
      p.a += Math.max(-2.2, Math.min(2.2, giro(Math.atan2(vy, vx) - p.a) * 2.4)) * dt; p.x += Math.cos(p.a) * vel * dt; p.y += Math.sin(p.a) * vel * dt; p.fase += dt * (2.4 + vel / 14);
      const passo = p.l * p.k / N; p.sp[0] = [p.x, p.y]; for (let i = 1; i < N; i++) { const [ax, ay] = p.sp[i - 1], [bx, by] = p.sp[i], d = Math.hypot(bx - ax, by - ay) || 1; p.sp[i] = [ax + (bx - ax) / d * passo, ay + (by - ay) / d * passo]; }
    }
    onde = onde.filter(o => (o.e += dt) < 2.4);
  };
  const disegna = () => {
    const s = g.createRadialGradient(W * .6, H * .3, 20, W * .5, H * .5, W * .75); s.addColorStop(0, tinta[2]); s.addColorStop(1, tinta[3]); g.fillStyle = s; g.fillRect(0, 0, W, H);
    for (const p of pesci) {
      const L = p.l * p.k, dir = p.sp.map((q, i) => { const a = p.sp[Math.max(0, i - 1)], b = p.sp[Math.min(N - 1, i + 1)]; return Math.atan2(a[1] - b[1], a[0] - b[0]); });
      const c = p.sp.map(([x, y], i) => { const o = Math.sin(p.fase - i * .55) * L * .055 * (i / N) ** 1.5; return [x - Math.sin(dir[i]) * o, y + Math.cos(dir[i]) * o]; });
      const largo = i => L * .13 * Math.sin(Math.PI * Math.min(1, .16 + i / N * .84)) ** .8 * (1 - i / N * .35), lato = (i, k) => [c[i][0] - Math.sin(dir[i]) * largo(i) * k, c[i][1] + Math.cos(dir[i]) * largo(i) * k];
      const forma = () => { g.beginPath(); g.moveTo(c[0][0] + Math.cos(dir[0]) * L * .07, c[0][1] + Math.sin(dir[0]) * L * .07); for (let i = 0; i < N; i++) g.lineTo(...lato(i, 1)); for (let i = N - 1; i >= 0; i--) g.lineTo(...lato(i, -1)); g.closePath(); };
      g.save(); g.translate(5, 9); g.fillStyle = '#0003'; forma(); g.fill(); g.restore();
      g.globalAlpha = tinta[4]; g.fillStyle = p.c[0];
      const e = c[N - 1], d = dir[N - 1] + Math.sin(p.fase - 7) * .35, pinna = (o, a, len, w) => { g.beginPath(); g.moveTo(...o); g.quadraticCurveTo(o[0] - Math.cos(a - w) * len * .7, o[1] - Math.sin(a - w) * len * .7, o[0] - Math.cos(a - w * .6) * len, o[1] - Math.sin(a - w * .6) * len); g.quadraticCurveTo(o[0] - Math.cos(a) * len * .6, o[1] - Math.sin(a) * len * .6, ...o); g.fill(); };
      g.globalAlpha = tinta[4] * .75; pinna(e, d, L * .3, .6); pinna(e, d, L * .3, -.6); pinna(lato(3, 1), dir[3] - .75, L * .24, .4); pinna(lato(3, -1), dir[3] + .75, L * .24, -.4);
      g.globalAlpha = tinta[4]; forma(); g.fill(); g.save(); forma(); g.clip(); g.fillStyle = p.c[1]; for (const [i, k, r] of [[1, .3, .09], [4, -.4, .1], [7, .4, .08]]) { g.beginPath(); g.arc(c[i][0] - Math.sin(dir[i]) * largo(i) * k, c[i][1] + Math.cos(dir[i]) * largo(i) * k, L * r, 0, 7); g.fill(); } g.restore(); g.globalAlpha = 1;
    }
    g.lineWidth = 2; for (const o of onde) for (const r of [0, .3, .6]) { const e = o.e - r; if (e > 0) { g.strokeStyle = `rgba(255,255,255,${.5 * (1 - o.e / 2.4)})`; g.beginPath(); g.arc(o.x, o.y, e * 70, 0, 7); g.stroke(); } }
  };
  return {
    disegna,
    misura(w, h) {
      const r = Math.min(2, devicePixelRatio || 1); W = w; H = h; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
      for (const p of pesci) if (!p.sp || p.x > W || p.y > H) { p.x = rnd(60, W - 60); p.y = rnd(60, H - 60); p.k = Math.min(1, Math.max(.62, W / 900)); p.sp = Array.from({ length: N }, (_, i) => [p.x - Math.cos(p.a) * i * p.l * p.k / N, p.y - Math.sin(p.a) * i * p.l * p.k / N]); }
    },
    ora(h) { tinta = CIELO[preset(h)]; return due(tinta[0], tinta[1]); },
    chiama(x, y) { meta = { x, y, fine: tempo + 5 }; onde.push({ x, y, e: 0 }); },
    passo(dt) { tempo += dt; muovi(dt, tempo); disegna(); }
  };
};
/* quanto delle finestre copre lo sfondo, contando 960 riquadri come fa l'app (coverage(of:) in main.swift) */
const copertura = (W, H, fin) => { const R = 24, C = 40; let n = 0; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const px = (c + .5) / C * W, py = (r + .5) / R * H; if (fin.some(f => px >= f.offsetLeft && px < f.offsetLeft + f.offsetWidth && py >= f.offsetTop && py < f.offsetTop + f.offsetHeight)) n++; } return n / (R * C); };
