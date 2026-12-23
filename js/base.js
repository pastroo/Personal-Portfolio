/* Funzioni comuni alle demo. Ogni pagina carica solo gli script che usa. */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
/* testo nella lingua della pagina: italiano e inglese stanno qui, le altre lingue in TESTI, scritto nella pagina */
const due = (it, en) => root.lang === 'it' ? it : root.lang === 'en' ? en : TESTI[it] ?? en;
const premuto = (gruppo, b) => { for (const x of gruppo.querySelectorAll('button')) x.setAttribute('aria-pressed', x === b); };
/* esegue un'animazione solo quando l'elemento è visibile; il primo fotogramma può avere un'ora precedente a last, quindi dt non scende sotto zero */
const quandoVisibile = (elem, passo) => {
  let raf = 0, last = 0;
  const giro = t => { passo(Math.max(0, Math.min(.05, (t - last) / 1000 || 0)), t / 1000); last = t; raf = requestAnimationFrame(giro); };
  const oss = new IntersectionObserver(([v]) => { cancelAnimationFrame(raf); if (v.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(giro); } });
  oss.observe(elem);
};
