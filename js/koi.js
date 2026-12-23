/* ---------- Koi Desktop: area coperta e pausa ---------- */
if ($('laghetto')) {
  const sc = $('laghetto'), f = sc.querySelector('.fin'), lago = creaLaghetto(sc.querySelector('canvas'));
  let W = 0, H = 0, fermo = false;
  const stato = () => { const c = copertura(W, H, [f]), p = Math.floor(c * 100); fermo = c >= .97; const o = $('coperta'); o.textContent = ''; o.append(`${p}% `, fermo ? due('coperto: laghetto in pausa', 'covered: pond paused') : due('coperto: il laghetto si muove', 'covered: the pond is moving')); };
  const metti = (x, y) => { f.style.left = Math.max(0, Math.min(W - f.offsetWidth, x)) + 'px'; f.style.top = Math.max(0, Math.min(H - f.offsetHeight, y)) + 'px'; stato(); };
  const grandezza = () => { const v = +$('copri').value; f.style.width = v + '%'; f.style.height = v + '%'; metti(f.offsetLeft, f.offsetTop); };
  const ora = () => { const h = +$('ora').value, nome = lago.ora(h), o = $('cielo'); o.textContent = `${Math.floor(h)}:${h % 1 ? '30' : '00'}, ${nome}`; if (calm.matches && W) lago.disegna(); };
  const misura = () => {
    const prima = W; W = sc.clientWidth; H = sc.clientHeight; lago.misura(W, H);
    if (!prima) { f.style.left = W * .5 + 'px'; f.style.top = H * .12 + 'px'; }
    grandezza(); if (calm.matches) lago.disegna();
  };
  let presa = null;
  f.addEventListener('pointerdown', e => { e.stopPropagation(); f.setPointerCapture(e.pointerId); presa = [e.clientX - f.offsetLeft, e.clientY - f.offsetTop]; });
  f.addEventListener('pointermove', e => { if (presa) metti(e.clientX - presa[0], e.clientY - presa[1]); });
  for (const t of ['pointerup', 'pointercancel']) f.addEventListener(t, () => { presa = null; });
  f.addEventListener('keydown', e => { const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { e.preventDefault(); metti(f.offsetLeft + d[0], f.offsetTop + d[1]); } });
  sc.addEventListener('pointerdown', e => { if (fermo) return; const r = sc.getBoundingClientRect(); lago.chiama(e.clientX - r.left, e.clientY - r.top); });
  $('copri').oninput = grandezza; $('ora').oninput = ora; ora(); misura();
  new ResizeObserver(() => { if (sc.clientWidth !== W || sc.clientHeight !== H) misura(); }).observe(sc);
  quandoVisibile(sc, dt => { if (!fermo && !calm.matches) lago.passo(dt); });
}
