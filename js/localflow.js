/* ---------- LocalFlow: tieni premuto, parla, rilascia (simulazione) ---------- */
if ($('premi')) {
  const b = $('premi'), out = $('scritto'), fase = $('fase'), onda = $('onda');
  for (let i = 0; i < 36; i++) { const s = el('i'); s.style.height = '6px'; onda.append(s); }
  let giu = 0, n = 0, code = [], vivo = 0;
  const F = { pronto: ['Pronto', 'Ready'], reg: ['Registrazione…', 'Recording…'], tra: ['Trascrizione…', 'Transcribing…'], pul: ['Pulizia…', 'Cleaning up…'], breve: ['Troppo breve: sotto 0,4 secondi l’app ignora il tocco.', 'Too short: under 0.4 seconds the app ignores the press.'] };
  const stato = k => { fase.textContent = ''; fase.append(due(...F[k])); };
  const grezzo = (f, tagli) => { out.textContent = ''; f.pezzi.forEach(([t, via], i) => out.append(i && !/^zh/.test(root.lang) ? ' ' : '', el(tagli && via ? 's' : 'span', '', t))); };
  const parti = () => { if (giu) return; code.forEach(clearTimeout); code = []; giu = performance.now(); b.classList.add('giu'); stato('reg'); };
  const lascia = () => {
    if (!giu) return; const ms = performance.now() - giu; giu = 0; b.classList.remove('giu');
    if (ms < 400) return stato('breve');
    const f = FRASI[n++ % FRASI.length]; stato('tra');
    code = [setTimeout(() => { grezzo(f, 0); stato('pul'); }, 700), setTimeout(() => grezzo(f, 1), 1500), setTimeout(() => { out.textContent = ''; out.append(f.fine); stato('pronto'); }, 2900)];
  };
  b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); parti(); });
  for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, lascia);
  b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); parti(); } });
  b.addEventListener('keyup', lascia); b.addEventListener('blur', lascia); b.addEventListener('contextmenu', e => e.preventDefault());
  grezzo(FRASI[0], 1); stato('pronto');
  quandoVisibile(onda, (_, t) => { if (giu || vivo) { vivo = giu; [...onda.children].forEach((s, i) => { s.style.height = (giu ? 8 + 48 * Math.abs(Math.sin(t * 6 + i * .55) * Math.sin(t * 2.3 + i * .21)) : 6) + 'px'; }); } });
}
