/* ---------- R4 Launcher: riconoscimento e scelta del metodo (da main.cpp) ---------- */
if ($('ds')) {
  const FILE = [['calcolatrice.nds', '####', 0, 0x200], ['gioco-dsi.nds', 'DXXE', 3, 0x4000], ['gioco-grande.nds', 'IRBI', 0, 0x4000], ['gioco-piccolo.nds', 'A2DE', 0, 0x4000], ['rovinato.nds', null]];
  const alto = $('dsalto'), basso = $('dsbasso'), by = $('ds').querySelector('[data-t=y]');
  let sel = 0, y = false, avvio = null;
  const homebrew = (c, a) => a < 0x4000 || c === '####' || c === 'PASS';
  const avvia = ([n, c, unita, arm9]) => {
    if (!c) return ["Can't read this file.", 'It may be damaged.'];
    if (unita === 3) return ['This is a DSi-only game.', "It can't run on a DS / DS Lite."];
    if (homebrew(c, arm9)) return ['Starting homebrew:', n];
    let pico = !['IRB', 'IRA', 'IRE', 'IRD'].includes(c.slice(0, 3)); if (y) pico = !pico;
    return ['Game: ' + n, 'Code: ' + c, 'Loader: ' + (pico ? 'Pico Loader' : 'nds-bootstrap') + (y ? ' (Y)' : ''), '', pico ? 'Starting Pico Loader...' : 'Starting nds-bootstrap...'];
  };
  const mostra = () => {
    const [n, c, u, a] = FILE[sel]; alto.textContent = basso.textContent = '';
    alto.append(el('b', '', n.replace('.nds', '')), el('p', '', c ? 'game code  ' + c : 'game code  ?'), el('p', '', c ? 'ARM9 offset  0x' + a.toString(16).toUpperCase() : 'ARM9 offset  ?'), el('p', '', c ? 'unit code  ' + u : 'unit code  ?'));
    if (avvio) { for (const r of avvio) basso.append(el('p', '', r || '\u00a0')); basso.append(el('p', 'fondo', 'Press A to continue.')); return; }
    basso.append(el('p', '', 'R4 Lite Launcher 2.0'), el('p', '', '/Games'));
    FILE.forEach((f, i) => { const p = el('p', i === sel ? 'su' : '', (i === sel ? '>' : '\u00a0') + f[0]); p.onclick = () => { sel = i; mostra(); }; basso.append(p); });
    basso.append(el('p', 'fondo', 'A:start Y+A:other loader'));
  };
  $('ds').addEventListener('click', e => {
    const k = e.target.closest('[data-t]')?.dataset.t; if (!k) return;
    if (k === 'y') { y = !y; by.setAttribute('aria-pressed', y); by.classList.toggle('alt', !y); return; }
    if (k === 'a') { avvio = avvio ? null : avvia(FILE[sel]); if (!avvio && y) by.click(); } else { avvio = null; sel = (sel + (k === 'giu' ? 1 : FILE.length - 1)) % FILE.length; }
    mostra();
  });
  mostra();
}
