/* ---------- ClipPilot: inquadratura (media esponenziale) e scelta dei momenti (euristica) ---------- */
if ($('sposta')) {
  let x = 60, cam = 60, run = 0;
  const metti = () => { $('sog').setAttribute('transform', `translate(${x * 6.4} 0)`); $('crop').style.left = Math.max(0, Math.min(68.36, cam - 15.82)) + '%'; };
  const segui = () => { cam += (x - cam) * (calm.matches ? 1 : .09); metti(); run = Math.abs(x - cam) > .05 ? requestAnimationFrame(segui) : 0; };
  $('sposta').oninput = e => { x = +e.target.value; if (!run) run = requestAnimationFrame(segui); };
  metti();
}
if ($('testo')) {
  const GANCI = ['come', 'perché', 'perche', 'segreto', 'errore', 'mai', 'sempre', 'nessuno', 'incredibile', 'storia', 'soldi', 'problema', 'unico', 'attenzione', 'why', 'how', 'secret', 'never', 'mistake', 'story', 'truth'];
  const ESEMPI = {
    it: 'Oggi parliamo di come ho iniziato a programmare. Il primo anno scrivevo tutto in C. Perché un programma che funziona a volte smette di funzionare? Ho passato una sera intera su un errore che non riuscivo a vedere. Il problema era una sola lettera fuori posto! Da quel giorno leggo ogni riga ad alta voce. Poi ho continuato con altri esercizi. Alla fine il corso è andato avanti come previsto.',
    en: 'Today I want to talk about my first year of coding. Back then I wrote everything in C. Why does a program that works suddenly stop working? I spent a whole evening on a mistake I could not see. The problem was a single character in the wrong place! Since that day I read every line out loud. Then I moved on to other exercises. In the end the course went on as planned.' };
  const MIN = 8, MAX = 16, PAROLE_S = 2.6, area = $('testo'), esiti = $('esiti');
  const scegli = testo => {
    let t = 0; const frasi = (testo.match(/[^.?!…]+[.?!…]*/g) || []).map(s => s.trim()).filter(Boolean).map(text => { const start = t; t += text.split(/\s+/).length / PAROLE_S; return { start, end: t, text }; });
    const cand = [];
    frasi.forEach((f, i) => {
      let j = i; while (j < frasi.length - 1 && frasi[j].end - f.start < MIN) j++;
      while (j < frasi.length - 1 && frasi[j + 1].end - f.start <= MAX) j++;
      const dur = frasi[j].end - f.start; if (dur < MIN || dur > MAX) return;
      const testoClip = frasi.slice(i, j + 1).map(s => s.text).join(' '), primo = f.text.toLowerCase(), perche = [];
      let punti = 40 + Math.min(20, testoClip.split(/\s+/).length / dur * 6) + (testoClip.split('?').length - 1) * 4 + (testoClip.split('!').length - 1) * 3;
      const gancio = GANCI.find(g => primo.includes(g)); if (gancio) { punti += 12; perche.push(due('parola che attira', 'attention word') + ' “' + gancio + '”'); }
      if (f.text.includes('?')) { punti += 8; perche.push(due('apre con una domanda', 'opens with a question')); }
      if (primo.split(' ').length <= 18) { punti += 5; perche.push(due('apertura breve', 'short opening')); }
      cand.push({ start: f.start, end: frasi[j].end, testo: testoClip, punti: Math.floor(Math.min(95, punti)), perche });
    });
    const tenuti = []; for (const c of cand.sort((a, b) => b.punti - a.punti)) if (!tenuti.some(k => c.start < k.end && c.end > k.start)) tenuti.push(c);
    return tenuti.slice(0, 3);
  };
  const mostra = () => {
    esiti.textContent = ''; const r = scegli(area.value);
    if (!r.length) { const li = el('li'); li.style.display = 'block'; li.append(due('Serve un po’ più di testo: almeno otto secondi di parlato, circa 21 parole.', 'Add a little more text: at least eight seconds of speech, about 21 words.')); esiti.append(li); return; }
    for (const c of r) { const li = el('li'), d = el('div'), p = el('p', 'tech'); p.append([Math.round(c.end - c.start) + ' ' + due('secondi', 'seconds'), ...c.perche].join(', ')); d.append(el('p', '', c.testo), p); li.append(el('b', '', c.punti), d); esiti.append(li); }
  };
  area.value = ESEMPI[root.lang] || ESEMPI.en; mostra();
  area.oninput = mostra;
}
