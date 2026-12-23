/* ---------- Mucchi di neve e distacco (da Pile e slideOff in main.swift). Lo usano neve.js e scrivania.js ----------
   superfici: funzione che restituisce gli elementi su cui la neve si posa; chi ha lo z-index più alto copre gli altri */
const creaNeve = (cv, superfici) => {
  const g = cv.getContext('2d'), B = 2, rnd = (a, b) => a + Math.random() * (b - a), mucchi = new Map(), suolo = {};
  let W = 0, H = 0, fiocchi = [], zolle = [], forme = [];
  const nuovo = y => ({ x: rnd(0, W), y, r: rnd(.8, 2.6), v: rnd(38, 95), f: rnd(0, 6) });
  const nuovoMucchio = (w, cap) => ({ h: new Float32Array(Math.max(2, Math.floor(w / B))), cap });
  const aggiungi = (m, x, q) => {
    const c = Math.floor(x / B), n = m.h.length;
    [.1, .2, .4, .2, .1].forEach((p, k) => { const i = c + k - 2; if (i >= 0 && i < n) { const bordo = Math.min(1, Math.min(i, n - 1 - i) / 9); m.h[i] = Math.min(m.cap * bordo, m.h[i] + q * p); } });
    const lo = Math.max(0, c - 10), hi = Math.min(n - 1, c + 10);
    for (let g2 = 0; g2 < 3; g2++) for (let i = lo; i < hi; i++) { const d = m.h[i] - m.h[i + 1]; if (Math.abs(d) > .45) { m.h[i] -= d / 3; m.h[i + 1] += d / 3; } }
  };
  /* posizione delle superfici, letta una volta per fotogramma */
  const leggi = () => {
    forme = superfici().filter(f => f.offsetWidth).map(f => {
      const w = f.offsetWidth; let m = mucchi.get(f); if (!m || m.h.length !== Math.max(2, Math.floor(w / B))) mucchi.set(f, m = nuovoMucchio(w, 20));
      return { f, m, x: f.offsetLeft, y: f.offsetTop, w, h: f.offsetHeight, z: +f.style.zIndex };
    });
  };
  /* la neve si posa solo sulle parti scoperte dei bordi */
  const coperto = (x, y, s) => forme.some(o => o !== s && o.z > s.z && x > o.x && x < o.x + o.w && y > o.y && y < o.y + o.h);
  const profilo = (m, x0, y0, f) => { g.beginPath(); let su = false; for (let i = 0; i < m.h.length; i += 2) { const x = x0 + i * B, h = m.h[i]; if (f && coperto(x, y0 + 1, f)) { if (su) { g.lineTo(x, y0 + 1); su = false; } continue; } if (!su) { g.moveTo(x, y0 + 1); su = true; } g.lineTo(x, y0 - h); } if (su) g.lineTo(x0 + m.h.length * B, y0 + 1); g.fill(); };
  const io = {
    cade: true,
    get quanti() { return fiocchi.filter(s => s.y <= H).length; },
    misura(w, h) {
      const r = Math.min(2, devicePixelRatio || 1); W = w; H = h; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
      mucchi.clear(); Object.assign(suolo, nuovoMucchio(W, 26)); fiocchi = Array.from({ length: Math.round(W / 6) }, () => nuovo(rnd(0, H)));
    },
    /* il mucchio di una finestra si spezza in zolle: restituisce quante */
    stacca(f, vx) {
      const m = mucchi.get(f), prima = zolle.length; if (!m) return 0;
      for (let i = 0; i < m.h.length; i += 5) { const hh = Math.max(...m.h.slice(i, i + 5)); if (hh > .8 && zolle.length < 400) zolle.push({ x: f.offsetLeft + i * B + 5, y: f.offsetTop - hh / 2, w: 10 + rnd(0, 3), h: hh * .9, vx: vx * rnd(.2, .5) + rnd(-25, 25), vy: rnd(-20, 10), a: 0, s: rnd(-3, 3) }); }
      m.h.fill(0); return zolle.length - prima;
    },
    /* mucchi già pronti, per chi preferisce meno movimento */
    riempi() { leggi(); for (let i = 0; i < 6000; i++) { for (const s of forme) aggiungi(s.m, rnd(0, s.w), .5); aggiungi(suolo, rnd(0, W), .5); } },
    passo(dt, t) {
      leggi(); g.clearRect(0, 0, W, H); g.fillStyle = '#fff';
      if (!calm.matches) {
        const vento = Math.sin(t * .13) * 6 + Math.sin(t * .41) * 8; g.beginPath();
        for (const s of fiocchi) { if (!io.cade && s.y > H) continue; s.y += s.v * dt; s.f += dt; s.x += (vento + Math.sin(s.f) * 9) * dt; if (s.y > H + 4 && io.cade) Object.assign(s, nuovo(-4)); g.moveTo(s.x + s.r, s.y); g.arc(s.x, s.y, s.r, 0, 7); }
        g.fill();
        if (io.cade) for (const s of [...forme, { m: suolo, w: W }]) { let n = s.w * .16 * dt; while (n > 0) { if (Math.random() < n) { const x = rnd(0, s.w); if (!s.f || !coperto(s.x + x, s.y + 1, s)) aggiungi(s.m, x, rnd(2, 4)); } n--; } }
      }
      if (!io.cade) for (const m of [...mucchi.values(), suolo]) for (let i = 0; i < m.h.length; i++) m.h[i] = Math.max(0, m.h[i] - dt * 5);
      for (const s of forme) profilo(s.m, s.x, s.y, s);
      profilo(suolo, 0, H, null);
      zolle = zolle.filter(z => z.y < H + 30);
      for (const z of zolle) { z.vy += 1400 * dt; z.x += z.vx * dt; z.y += z.vy * dt; z.a += z.s * dt; g.save(); g.translate(z.x, z.y); g.rotate(z.a); g.beginPath(); g.ellipse(0, 0, z.w / 2, Math.max(1.5, z.h / 2), 0, 0, 7); g.fill(); g.restore(); }
    }
  };
  return io;
};
