/* ---------- tastiera ed effetti luce (da LightPreview.swift) ---------- */
if ($('kb')) {
  const kb = $('kb'), uno = s => [...s].map(c => [c, 1]);
  const righe = [
    [['esc', 1, 'Escape'], ...Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), 1, 'F' + (i + 1), 'f']), ['', 2, '', 'scr']],
    [...uno("\\1234567890'ì"), ['⌫', 2, 'Backspace']],
    [['⇥', 1.5, 'Tab'], ...uno('qwertyuiopè+'), ['ù', 1.5]],
    [['⇪', 1.8, 'CapsLock'], ...uno('asdfghjklòà'), ['↵', 2.2, 'Enter']],
    [['⇧', 2.3, 'Shift'], ...uno('zxcvbnm,.-'), ['↑', 1, 'ArrowUp'], ['⇧', 1.7, 'Shift']],
    [['ctrl', 1.3, 'Control'], ['⌥', 1.3, 'Alt'], ['⌘', 1.3, 'Meta'], ['', 6, ' '], ['fn', 1.1, 'Fn'], ['←', 1, 'ArrowLeft'], ['↓', 1, 'ArrowDown'], ['→', 1, 'ArrowRight']]];
  for (const r of righe) {
    const d = el('div');
    for (const [t, w, k, c] of r) { const i = el('i', c || '', t.length === 1 ? t.toUpperCase() : t); i.dataset.k = (k ?? t).toLowerCase(); i.style.flexGrow = w; d.append(i); }
    kb.append(d);
  }
  const tasti = [...kb.querySelectorAll('i:not(.scr)')], timer = new Map();
  let pos = [];
  const misura = () => { const b = kb.getBoundingClientRect(); pos = tasti.map(k => { const r = k.getBoundingClientRect(); return [(r.left + r.width / 2 - b.left) / b.width, (r.top + r.height / 2 - b.top) / b.height]; }); };
  const roKb = new ResizeObserver(misura); roKb.observe(kb);
  const accendi = (k, ms = 220) => { k.classList.add('on'); clearTimeout(timer.get(k)); timer.set(k, setTimeout(() => k.classList.remove('on'), ms)); };
  addEventListener('keydown', e => { if (/^(TEXTAREA|SELECT)$/.test(e.target.tagName)) return; for (const k of tasti) if (k.dataset.k === e.key.toLowerCase()) accendi(k); });
  kb.addEventListener('pointerdown', e => { const k = e.target.closest('i:not(.scr)'); if (k) { accendi(k); kb.dispatchEvent(new CustomEvent('tasto', { detail: k })); } });
  kb.addEventListener('pointermove', e => { const k = e.target.closest('i:not(.scr)'); if (k) accendi(k); });

  const S = { modo: 18, vel: 3, base: [31, 69, 255] };
  const fr = v => v - Math.floor(v), rumore = i => fr(Math.sin(i * 12.9898 + 4.1) * 43758.5453), { sin, exp, abs, max, hypot, atan2, PI } = Math;
  const arco = h => { h = fr(h) * 6; const x = 1 - abs(h % 2 - 1); return [[1, x, 0], [x, 1, 0], [0, 1, x], [0, x, 1], [x, 0, 1], [1, 0, x]][Math.floor(h)]; };
  const sc = (c, k) => [c[0] * k, c[1] * k, c[2] * k], pressione = (t, s) => max(0, 1 - fr(t * .22 + s * 13) * 4) ** 2;
  const colore = (m, x, y, i, n, tempo) => {
    const t = tempo * (.4 + .35 * S.vel), s = rumore(i), dx = x - .5, dy = (y - .5) * .45, dist = hypot(dx, dy), ang = atan2(dy, dx) / (2 * PI), b = S.base.map(v => v / 255);
    switch (m) {
      case 0: return b;
      case 1: return sc(b, sin(t * 1.5) ** 2);
      case 2: return arco(x - t * .25);
      case 3: return sc(b, max(0, 1 - fr(t * .7 + s) * 3));
      case 4: return sc(b, max(0, 1 - fr(t * .35 + s * 7) * 2.2) ** 2);
      case 5: return arco(ang - t * .3);
      case 6: return sc(b, exp(-(((dist - fr(t * .35) * .75) / .07) ** 2)));
      case 7: return sc(b, max(0, sin(t * 1.6 + s * 40)) ** 10);
      case 8: return sc(b, 1 - pressione(t, s));
      case 9: { const d = fr((t * 11 - i) / n) * n; return sc(b, d < 9 ? 1 - d / 9 : 0); }
      case 10: return arco(t * .12 + x * .18);
      case 11: return sc(b, pressione(t, s));
      case 12: return sc(b, exp(-(((y - (.5 + .34 * sin(2 * PI * x * 1.2 - t * 2))) / .14) ** 2)));
      case 13: return sc(b, exp(-(((x - abs(fr(t * .3) * 2 - 1)) / .07) ** 2)));
      case 14: return sin(6 * PI * ang - t * 2) > 0 ? arco(ang - t * .1) : [0, 0, 0];
      case 15: return arco(y * .9 - t * .3);
      case 16: return sc(arco(dist * 1.3 - t * .4), .55 + .45 * sin(dist * 16 - t * 3));
    }
    return [0, 0, 0];
  };
  const GRIGIO = [66, 68, 74];
  const dipingi = t => tasti.forEach((k, i) => {
    if (S.modo === 18) { k.style.backgroundColor = ''; return; }
    const c = colore(S.modo, pos[i][0], pos[i][1], i, tasti.length, t);
    k.style.backgroundColor = `rgb(${c.map((v, j) => Math.round(GRIGIO[j] * .55 + v * (255 - GRIGIO[j] * .55)))})`;
  });
  const EFF = [[0, 'Fisso', 'Fixed on'], [1, 'Respiro', 'Respire'], [2, 'Arcobaleno', 'Rainbow'], [3, 'Lampi', 'Flash away'], [4, 'Pioggia', 'Raindrops'], [5, 'Ruota', 'Rainbow wheel'], [6, 'Cerchi', 'Ripples'], [7, 'Stelle', 'Stars twinkle'], [8, 'Ombra', 'Shadow disappear'], [9, 'Serpente', 'Retro snake'], [10, 'Neon', 'Neon stream'], [11, 'Reazione', 'Reaction'], [12, 'Onda', 'Sine wave'], [13, 'Scansione', 'Scanning'], [14, 'Mulino', 'Rotating windmill'], [15, 'Cascata', 'Colorful waterfall'], [16, 'Fioritura', 'Blossoming'], [18, 'Spento', 'Off']];
  const barra = $('effetti');
  for (const [m, it, en] of EFF) {
    const b = el('button'); b.type = 'button'; b.append(due(it, en)); b.setAttribute('aria-pressed', m === S.modo);
    b.onclick = () => { S.modo = m; premuto(barra, b); if (calm.matches || m === 18) dipingi(2.3); };
    barra.append(b);
  }
  if ($('colore')) $('colore').oninput = e => { S.base = [1, 3, 5].map(i => parseInt(e.target.value.slice(i, i + 2), 16)); if (calm.matches) dipingi(2.3); };
  if ($('velocita')) $('velocita').oninput = e => { S.vel = +e.target.value; };
  quandoVisibile(kb, (_, t) => { if (S.modo !== 18 && !calm.matches && pos.length) dipingi(t); });
  barra.children[2].click();

  /* costruttore del valore a 4 byte (KeyAction.encoded e RKProtocol.packet in Protocol.swift) */
  if ($('funzione')) {
    const FUN = [['Esc', 'Esc', 0x29, 0], ['⌘ C', '⌘ C', 0x06, 8], ['⌘ V', '⌘ V', 0x19, 8], ['⌘ ⇧ 4', '⌘ ⇧ 4', 0x21, 10], ['Volume +', 'Volume up', 0xE9, -1], ['Volume −', 'Volume down', 0xEA, -1], ['Play / pausa', 'Play / pause', 0xCD, -1], ['Lettera A', 'Letter A', 0x04, 0], ['Invio', 'Return', 0x28, 0]];
    const sel = $('funzione'); FUN.forEach((f, i) => { const o = el('option', '', due(f[0], f[1])); o.value = i; sel.append(o); }); sel.value = 1;
    let tasto = tasti.find(k => k.dataset.k === 'capslock');
    const hex = n => n.toString(16).toUpperCase().padStart(2, '0');
    const mostra = () => {
      const [, , cod, mod] = FUN[+sel.value], consumo = mod < 0;
      const byte = consumo ? [[2, 'classe', 'class'], [0, '', ''], [0, '', ''], [cod, 'comando', 'usage']] : [[0, 'classe', 'class'], [mod, 'modificatori', 'modifiers'], [0, 'tasto 2', 'key 2'], [cod, 'tasto', 'key']];
      for (const k of tasti) k.classList.toggle('sel', k === tasto);
      $('tastoscelto').textContent = tasto.textContent || due('Spazio', 'Space');
      const scrivi = (id, lista) => { const c = $(id); c.textContent = ''; for (const [v, it, en, caldo] of lista) { const s = el('span', caldo ? 'hot' : ''); s.append(el('b', '', hex(v))); if (it) s.append(due(it, en)); c.append(s); } };
      scrivi('valore', byte.map(b => [b[0], b[1], b[2], b[0] > 0]));
      scrivi('intestazione', [[6, 'report', 'report'], [3, 'comando', 'command', 1], [0, 'livello', 'layer'], [0, '', ''], [1, 'pacchetti', 'packets'], [0, 'indice', 'index'], [504 & 255, 'lunghezza', 'length'], [504 >> 8, '', '']]);
    };
    mostra(); sel.onchange = mostra;
    kb.addEventListener('tasto', e => { tasto = e.detail; mostra(); });
  }
}
