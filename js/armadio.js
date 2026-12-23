/* ---------- Armadio ---------- */
if ($('asti')) {
  const capi = [['Cappotto blu', 'Blue coat', 0], ['Maglione grigio', 'Grey jumper', 0], ['Scarponcini', 'Boots', 0], ['Jeans scuri', 'Dark jeans', 1], ['Camicia bianca', 'White shirt', 1], ['Sneakers', 'Sneakers', 1]];
  const mostra = fuoco => { ['asti', 'torino'].forEach((id, c) => { const u = $(id); u.textContent = ''; const qui = capi.filter(k => k[2] === c); $('n' + id).textContent = qui.length;
    for (const k of qui) { const li = el('li'), n = el('span'), b = el('button'); n.append(due(k[0], k[1])); b.type = 'button'; b.append(c ? due('Porta ad Asti', 'Take to Asti') : due('Porta a Torino', 'Take to Turin')); b.onclick = () => { k[2] = 1 - c; mostra(k); }; li.append(n, b); u.append(li); if (k === fuoco) b.focus(); } }); };
  mostra();
}
