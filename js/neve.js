/* ---------- Neve: due finestre da trascinare ---------- */
if ($('scena')) {
  const sc = $('scena'), fin = [...sc.querySelectorAll('.fin')], neve = creaNeve(sc.querySelector('canvas'), () => fin);
  let W = 0, H = 0;
  const misura = () => {
    const w0 = W; W = sc.clientWidth; H = sc.clientHeight; neve.misura(W, H);
    if (!w0) fin.forEach((f, i) => { f.style.zIndex = i + 1; f.style.width = Math.min(W * .56, [330, 280][i]) + 'px'; f.style.left = W * [.08, .46][i] + 'px'; f.style.top = H * [.26, .56][i] + 'px'; });
    for (const f of fin) f.style.left = Math.min(f.offsetLeft, W - 60) + 'px';
  };
  misura(); new ResizeObserver(() => { if (sc.clientWidth !== W || sc.clientHeight !== H) misura(); }).observe(sc);
  let presa = null, davanti = 2;
  const sposta = (f, x, y, vx) => { if (Math.abs(x - f.offsetLeft) + Math.abs(y - f.offsetTop) > 1) neve.stacca(f, vx); f.style.left = Math.max(-f.offsetWidth + 70, Math.min(W - 70, x)) + 'px'; f.style.top = Math.max(0, Math.min(H - 40, y)) + 'px'; };
  for (const f of fin) {
    f.addEventListener('pointerdown', e => { f.setPointerCapture(e.pointerId); f.style.zIndex = ++davanti; presa = { f, dx: e.clientX - f.offsetLeft, dy: e.clientY - f.offsetTop, x: e.clientX, t: e.timeStamp }; });
    f.addEventListener('pointermove', e => { if (presa?.f !== f) return; const vx = (e.clientX - presa.x) / Math.max(8, e.timeStamp - presa.t) * 1000; presa.x = e.clientX; presa.t = e.timeStamp; sposta(f, e.clientX - presa.dx, e.clientY - presa.dy, vx); });
    for (const t of ['pointerup', 'pointercancel']) f.addEventListener(t, () => { presa = null; });
    f.addEventListener('keydown', e => { const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { e.preventDefault(); sposta(f, f.offsetLeft + d[0], f.offsetTop + d[1], d[0] * 8); } });
  }
  if (calm.matches) neve.riempi();
  quandoVisibile(sc, neve.passo);
  $('ferma').onclick = e => { neve.cade = !neve.cade; e.currentTarget.textContent = ''; e.currentTarget.append(neve.cade ? due('Ferma la neve', 'Stop the snow') : due('Fai nevicare', 'Let it snow')); };
}
