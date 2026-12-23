/* LocalFlow: a colazione, una mano sola libera. */
Clip.scene.localflow = { durata: 14, etichetta: 'Animazione: a colazione, una persona tiene premuto un tasto, parla e il messaggio compare già corretto.', parti: [
  [0, 'Con una mano faccio colazione. Con l’altra tengo premuto un tasto.'],
  [3.1, 'Parlo come mi viene, con gli «ehm» e i ripensamenti.'],
  [6.4, 'Rilascio il tasto. Il Mac trascrive e toglie quello che non serve, senza internet.'],
  [9.3, 'Il testo compare già corretto nell’app che sto usando.']],
crea(svg) {
  const { tra, fra, molla, mix, tappe, lim, metti, SIMB } = Clip, o = Clip.penna(svg), { cam, forma, riq, cer, riga, testo, tr } = o;
  const P = Clip.postazione(o, { muro: '#b9dcd8', pavimento: '#7fa9a8', zoccolo: '#eef6f5', tavolo: '#d89a62', gambe: '#a86c3c', sedia: '#ef7d57', sediaScura: '#c25a38', portatile: true, schermo: [236, 176, .72], px: -40 });
  /* cucina */
  const f = P.fondo; for (let i = 0; i < 15; i++) for (let r = 0; r < 3; r++) riq(f, (i + r) % 2 ? '#c8e5e1' : '#d6ecea', -40 + i * 44, 300 + r * 44 + 30, 42, 42, 3);
  const v = Clip.vetrata(o, f, 800, 60, 130, 160, '#fff', '#bfe6ff'); cer(v.fuori, '#ffe08a', 842, 104, 20); const nubi = o.g(v.fuori); forma(nubi, '#fff', SIMB.nube, { transform: 'scale(3.2)' });
  riq(f, '#a86c3c', 40, 150, 200, 9, 3); [['#ff7a5c', 64], ['#fff', 104], ['#1f45ff', 144]].forEach(([c, x]) => { riq(f, c, x, 122, 28, 28, 5); riga(f, c, 5, `M${x + 28} 129Q${x + 40} 136 ${x + 28} 143`); }); forma(f, '#2f8f6b', 'M208 128C188 116 190 92 196 84 208 96 214 112 210 128ZM210 128C210 104 220 88 230 82 236 100 228 120 214 130Z'); forma(f, '#fff', 'M194 126H226L222 150H198Z');
  riga(f, '#4a5a66', 4, 'M470-60V50'); forma(f, '#ff7a5c', 'M438 78C438 40 502 40 502 78Z'); cer(f, '#ffe9b0', 470, 80, 9);
  /* tavola */
  riq(P.cose, '#fff', 78, 384, 96, 8, 4); forma(P.cose, '#d9964e', 'M96 384C92 356 156 356 152 384Z'); forma(P.cose, '#f4c98a', 'M103 382C101 364 147 364 145 382Z');
  forma(P.cose, '#ff9d3c', 'M196 392C186 362 222 356 226 376 230 392 212 394 196 392Z'); riga(P.cose, '#2f8f6b', 4, 'M212 364Q214 354 222 352');
  const tazza = o.g(P.davanti); riq(tazza, '#fff', -28, -20, 30, 32, 6); riga(tazza, '#fff', 5, 'M-28-12Q-40-4-28 5'); const vapore = [0, 1].map(i => riga(tazza, '#fff', 3.5, `M${-20 + i * 13}-28q-5-7 0-13t0-13`));
  const io = Clip.persona(o, P.dietro, P.davanti);
  /* schermo: un'app di messaggi */
  const d = P.dentro; riq(d, '#fff', 0, 0, 500, 281); riq(d, '#eef1f6', 0, 0, 128, 281); ['#ff9d3c', '#8b5cf6', '#14b8a6', '#ff5fa2'].forEach((c, i) => { if (!i) riq(d, '#dbe2ff', 8, 16, 112, 40, 8); cer(d, c, 28, 36 + i * 48, 12); riq(d, '#9aa3b5', 48, 28 + i * 48, 56 - i * 6, 6, 3); riq(d, '#c8cedb', 48, 40 + i * 48, 38 + i * 5, 5, 2.5); });
  cer(d, '#ff9d3c', 158, 26, 11); riq(d, '#4b5468', 178, 22, 74, 8, 4); riq(d, '#e4e7ee', 140, 46, 348, 1.5);
  /* a destra i messaggi inviati, a sinistra quelli ricevuti */
  const nuvola = (x, y, c, t, ct) => { const w = Clip.largo(t) * 6.8 + 26,  g = o.g(d); riq(g, c, 0, 0, w, 30, 15); testo(g, t, w / 2, 20, 13.5, ct); g.dataset.x = x; g.dataset.y = y; return g; };
  const dom = nuvola(144, 60, '#e9ecf3', Clip.T('A che ora ci vediamo?'), '#1a1f2e'), FRASE = Clip.T('Ci vediamo alle quattro in aula studio.'), inv = nuvola(488 - Clip.largo(FRASE) * 6.8 - 26, 104, '#1f45ff', FRASE, '#fff'), ris = nuvola(144, 148, '#e9ecf3', Clip.T('Perfetto!'), '#1a1f2e');
  riq(d, '#fff', 142, 242, 346, 30, 15, { stroke: '#c8cedb', 'stroke-width': 1.5 }); const scritto = testo(d, FRASE, 158, 262, 13.5, '#1a1f2e', { 'text-anchor': 'start' }), punta = riq(d, '#1f45ff', 156, 249, 2, 16);
  /* pannello con l'onda e le parole */
  const pan = o.g(d); riq(pan, '#0d0f14', 142, 112, 346, 118, 14); const onda = Array.from({ length: 30 }, (_, i) => riq(pan, '#6f88ff', 158 + i * 7, 128, 3.5, 6, 1.7));
  const senza = o.s('g', { transform: 'translate(466 134)' }, pan); riga(senza, '#8f9ab8', 2.4, 'M-10-3Q0-12 10-3M-6 2Q0-4 6 2'); cer(senza, '#8f9ab8', 0, 6, 2); riga(senza, '#ff6b6b', 2.6, 'M-10 8L10-11');
  const PAROLE = [['ehm allora', 1, 0], ['ci vediamo', 0, 0], ['alle tre', 1, 0], ['no, anzi', 1, 0], ['alle quattro', 0, 1], ['cioè', 1, 1], ['in aula studio', 0, 1]].map(([t, ...x]) => [Clip.T(t), ...x]);
  /* due file di fumetti, centrate */
  const largA = PAROLE.map(p => Clip.largo(p[0]) * 9.2 + 26), fila = (da, a, centro, spazio) => { const v = largA.slice(da, a); let x = centro - (v.reduce((p, q) => p + q) + spazio * (v.length - 1)) / 2; return v.map(w => { x += w + spazio; return x - spazio - w / 2; }); }, AX = [...fila(0, 3, 474, 26), ...fila(3, 7, 474, 8)];
  const riga0 = [151, 151]; let fx = 160;
  const targhe = PAROLE.map(([t, via, r], i) => {
    const w = Clip.largo(t) * 6.9 + 16, x = riga0[r] + w / 2; riga0[r] += w + 5;
    const g = o.g(d); riq(g, via ? '#3a2430' : '#24305e', -w / 2, -13, w, 26, 8); testo(g, t, 0, 4.8, 13, '#fff'); const sbarra = riga(g, '#ff6b6b', 2.6, 'M0 0H0');
    const w2 = Clip.largo(t) * 6.4, X = fx + w2 / 2; if (!via) fx += w2 + 4;
    /* la stessa parola quando esce dalla bocca */
    const a = o.g(cam), W = largA[i]; riq(a, via ? '#ff7a5c' : '#fff', -W / 2, -17, W, 34, 17); testo(a, t, 0, 6, 17, via ? '#fff' : '#14182a');
    return { g, a, sbarra, w, via, x, y: 166 + r * 36, X, ax: AX[i], ay: [84, 78, 88, 130, 124, 132, 136][i] };
  });
  /* primo piano del tasto */
  const ins = o.g(o.sopra); riq(ins, '#24357f', -4, -4, 968, 548); const anelli = [0, 1].map(() => riq(ins, 'none', 0, 0, 10, 10, 40, { stroke: '#8ea2ff', 'stroke-width': 6 }));
  riq(ins, '#31459a', -20, 60, 1000, 520, 30); const tasti = [[110, 'cmd'], [368, 'option'], [626, '']].map(([x, t], i) => { const g = o.g(ins); riq(g, '#0f1738', x, 190, 226, 226, 28); const h = o.g(g), c = riq(h, '#f3f5fb', x, 172, 226, 226, 28), n = testo(h, t, x + 113, 360, 30, '#1a2140'); if (i === 1) h.n = riga(h, '#1a2140', 9, `M${x + 148} 210H${x + 168}L${x + 188} 246H${x + 206}M${x + 182} 210H${x + 206}`); if (i === 2) forma(h, '#1a2140', `M${x + 96} 285L${x + 128} 264V306Z`); return { h, c, n }; });
  const dito = o.g(ins); riga(dito, '#3a5cff', 170, 'M330 330L560 560'); riga(dito, '#e8b08b', 130, 'M190 190L250 250'); riga(dito, '#e8b08b', 74, 'M20 20L150 150'); riga(dito, '#e8b08b', 60, 'M150 90L90 26M110 170L40 120'); riga(dito, '#f7cdb2', 34, 'M12 12L26 26');
  const fine = Clip.buio(o, 14, '#dcefed'), A = P.seduto;
  const VISTE = [[0, [500, 270, 1.04]], [1.7, [520, 275, 1.1]], [3.1, [545, 250, 1.32]], [6.3, [540, 250, 1.36]], [7, P.vicino], [10.9, P.vicino], [11.6, [530, 262, 1.16]], [14, [515, 268, 1.08]]];
  return t => {
    o.vista(t, VISTE); nubi.setAttribute('transform', `translate(${890 - t * 5} 100)`);
    const premi = tra(t, 1.55, 1.7) * (1 - tra(t, 6.25, 6.4)), par = t > 3.2 && t < 6.15;
    /* tasto */
    const mostra = tra(t, 1.8, 2) * (1 - tra(t, 3, 3.2)), giu = tra(t, 2.25, 2.4); ins.setAttribute('opacity', mostra);
    tasti[1].h.setAttribute('transform', `translate(0 ${giu * 15})`); tasti[1].c.setAttribute('fill', Clip.tinta('#f3f5fb', '#1f45ff', giu)); tasti[1].n.setAttribute('fill', giu > .5 ? '#fff' : '#1a2140'); tasti[1].h.n.setAttribute('stroke', giu > .5 ? '#fff' : '#1a2140');
    tr(dito, mix(620, 470, tra(t, 1.9, 2.3)), mix(420, 268, tra(t, 1.9, 2.3)) + giu * 15); anelli.forEach((a, i) => { const p = lim((t - 2.4 - i * .22) / .7), k = p * 60; ins.append(a, dito); metti(a, { x: 368 - k, y: 187 - k, width: 226 + 2 * k, height: 226 + 2 * k, rx: 28 + k, opacity: p > 0 ? 1 - p : 0 }); });
    /* parole */
    targhe.forEach((q, i) => {
      const n = 3.35 + i * .4, p = tra(t, n, n + .45), via = tra(t, 6.35 + i * .04, 6.75 + i * .04); tr(q.a, mix(mix(700, q.ax, p), 416, via), mix(mix(292, q.ay, p) + Math.sin(t * 2.4 + i * 1.7) * 4, 270, via), mix(mix(.2, 1, p), .1, via), mix(0, (i % 2 ? 3 : -3), p), t < n || via >= 1 ? 0 : 1);
      const e = molla((t - 7.05 - i * .07) / .4), tag = tra(t, 7.9 + i * .06, 8.2 + i * .06), cade = q.via ? tra(t, 8.5 + i * .05, 9 + i * .05) : 0, va = q.via ? 0 : tra(t, 9.15 + i * .04, 9.65 + i * .04);
      if (q.via) q.sbarra.setAttribute('d', `M${-q.w / 2 + 5} 0H${-q.w / 2 + 5 + (q.w - 10) * tag}`), q.sbarra.setAttribute('opacity', tag ? 1 : 0); else q.sbarra.setAttribute('opacity', 0);
      tr(q.g, mix(q.x, q.X, va), mix(q.y, 257, va) + cade * cade * 90, Math.max(0, e), cade * (i % 2 ? 40 : -35), t < 7.05 + i * .07 ? 0 : (1 - cade) * (1 - tra(t, 9.6, 9.75)));
    });
    pan.setAttribute('opacity', tra(t, 1.6, 1.8) * (1 - tra(t, 9.7, 10))); onda.forEach((e, i) => { const h = par ? 5 + 17 * Math.abs(Math.sin(t * 7 + i * .6) * Math.sin(t * 2.4 + i * .25)) : 4; metti(e, { y: 134 - h / 2, height: h }); });
    const inviato = tra(t, 10.75, 11.05); scritto.setAttribute('opacity', tra(t, 9.6, 9.75) * (1 - inviato)); punta.setAttribute('opacity', t % 1 < .55 && (t < 9.6 || t > 11) ? 1 : 0);
    const mo = (g, da, dx = 0) => { const e = molla((t - da) / .45); tr(g, +g.dataset.x, +g.dataset.y + 26 * (1 - lim(e)), 1, 0, t < da ? 0 : tra(t, da, da + .15)); }; mo(dom, -1); mo(inv, 10.8); mo(ris, 12);
    /* persona */
    const sorso = Math.max(fra(t, .3, 1.3, .35), fra(t, 12.1, 13.3, .35)), a = par ? Clip.parla(t) : 0;
    const q = io.posa(t, { ...A, t: [738 + (par ? Math.sin(t * 3) * 3 : 0), 266 - sorso * 3], inc: sorso * 9 + (par ? Math.sin(t * 2.6) * 3 : 0), gy: premi && !par ? 5 : 0, chiusi: sorso > .8 ? 1 : 0, riso: tappe(t, [[2, 6], [11.6, 6], [12, 12]]), aperta: a, idea: par ? .25 : 0, m1: [mix(680, 700, sorso) + (par ? Math.sin(t * 4) * 6 : 0), mix(356, 306, sorso) + (par ? Math.sin(t * 5.3) * 5 : 0)], v1: -1, m2: [640, 374 + premi * 4], v2: -1 });
    tr(tazza, q.m1[0] - 2, q.m1[1] - 2, 1, sorso * 26); vapore.forEach((e, i) => e.setAttribute('opacity', (.35 + .3 * Math.sin(t * 3 + i * 2)) * (1 - sorso)));
    fine(t);
  };
} };
