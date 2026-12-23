/* ---------- La valigia ----------
   Il venerdì sera è pronta per Asti, la domenica sera per Torino: lo dice l'etichetta.
   È in due parti, dietro e davanti, così il gatto ci può stare dentro. passo(t, dove): dove è 'asti', 'torino' oppure vuoto. */
const valigia = (o, posti) => {
  const { g, s, riq, cer, forma, riga, testo } = o, V = '#23867b', V2 = '#17645c', FODERA = '#d8ece4', ROSSO = '#e2554f', ROSSO2 = '#bf3f3c', parti = [posti.valigia, posti.valigiaDavanti];
  const [dietro, davanti] = parti.map(p => { p.dataset.s = 'valigia'; return s('g', { transform: 'translate(468 848)' }, p); });
  /* coperchio aperto, con la fodera e le cinghie */
  riq(dietro, V, -100, -138, 200, 104, 14); riq(dietro, FODERA, -90, -128, 180, 96, 8); riga(dietro, '#a9cdc1', 5, 'M-66-128L-28-40M66-128L28-40'); riq(dietro, V2, -98, -48, 196, 14, 3);
  /* dentro: un libro e il maglione piegato */
  forma(dietro, '#3557d6', 'M-84-38L-78-70-46-64-50-38Z'); riga(dietro, '#fff', 3, 'M-73-60L-56-57'); forma(dietro, ROSSO, 'M-46-34C-50-58-30-62 0-60S74-68 82-54Q88-42 84-34Z'); riga(dietro, ROSSO2, 3, 'M-34-48Q10-54 72-50');
  /* fianco davanti, con una manica che esce */
  riq(davanti, V, -100, -44, 200, 44, 10); riq(davanti, V2, -100, -44, 200, 8, 4); for (const x of [-92, 78]) riq(davanti, V2, x, -14, 14, 14, 4); riga(davanti, V2, 6, 'M-20-20V-12Q-20-8-16-8H16Q20-8 20-12V-20');
  forma(davanti, ROSSO, 'M44-47H72L76-16Q76-10 69-10H57Q51-10 50-16Z'); riga(davanti, ROSSO2, 4, 'M52-17H74');
  const cartello = g(davanti); riga(cartello, '#fff', 2.500, 'M0 0V9'); riq(cartello, '#fff', -36, 8, 72, 26, 6); const nome = testo(cartello, '', 0, 27, 18, '#10152a');
  const NOMI = { asti: due('Asti', 'Asti'), torino: due('Torino', 'Turin') }; let ora = null, colpo = -9, t = 0;
  return {
    passo(tempo, dove) {
      t = tempo; if (dove !== ora) { ora = dove; for (const p of parti) p.style.display = dove ? '' : 'none'; if (dove) nome.textContent = NOMI[dove]; }
      if (dove) { const f = t - colpo; cartello.setAttribute('transform', `translate(-52 -40) rotate(${(-4 + (f < 2.4 ? Math.sin(f * 11) * 20 * Math.exp(-f * 2) : 0)).toFixed(2)})`); }
    },
    tocca() { colpo = t; }
  };
};
