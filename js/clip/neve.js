/* Neve: ad agosto, con il ventilatore acceso. */
Clip.scene.neve = { durata: 14.4, etichetta: 'Animazione: in piena estate, sullo schermo comincia a nevicare; la neve si posa sulle finestre e cade quando si spostano.', parti: [
  [0, 'È agosto e si muore di caldo.'],
  [3.1, 'Apro Neve, e sullo schermo comincia a nevicare.'],
  [7.2, 'La neve si posa sulle finestre. Se ne sposto una, cade.'],
  [10.7, 'Non serve a niente, ed è il bello.']],
crea(svg) {
  const { tra, fra, molla, mix, tappe, tappeCol, lim, metti, SIMB, caso } = Clip, o = Clip.penna(svg), { cam, forma, riq, cer, riga, testo, tr } = o;
  const P = Clip.postazione(o, { muro: '#ffc56e', pavimento: '#dd8f45', zoccolo: '#ffe1ac', tavolo: '#fff', gambe: '#c9cede', sedia: '#1f9fd6', sediaScura: '#15739c' }), f = P.fondo;
  const v = Clip.vetrata(o, f, 770, 44, 150, 160, '#fff', '#5cc4ff'), raggi = o.g(v.fuori); for (let i = 0; i < 12; i++) riq(raggi, '#ffe04a', -4, -74, 8, 26, 4, { transform: `rotate(${i * 30})` }); cer(raggi, '#ffe04a', 0, 0, 40);
  const term = o.s('g', { transform: 'translate(630 70)' }, f); riq(term, '#fff', -15, -20, 30, 122, 15); cer(term, '#fff', 0, 106, 24); const bulbo = cer(term, '#ff4d3d', 0, 106, 15), merc = riq(term, '#ff4d3d', -5, 0, 10, 100, 5), gradi = testo(term, '38°', 0, 160, 24, '#7a3d10');
  /* ventilatore e bibita */
  const ve = P.cose; riq(ve, '#8d98b0', 574, 382, 58, 10, 5); riq(ve, '#8d98b0', 599, 330, 8, 56); cer(ve, '#fff', 603, 306, 38, { stroke: '#8d98b0', 'stroke-width': 5 }); const pale = o.s('g', {}, ve); for (let i = 0; i < 3; i++) forma(pale, '#1f9fd6', 'M0 0C-20-8-20-32 0-33 12-28 8-10 0 0Z', { transform: `rotate(${i * 120})` }); cer(ve, '#8d98b0', 603, 306, 7);
  forma(ve, '#fff', 'M56 334H90L84 392H62Z', { 'fill-opacity': .75 }); forma(ve, '#ff7a5c', 'M59 352H87L83 389H63Z'); riga(ve, '#1f45ff', 4, 'M76 370L86 316 96 312');
  const io = Clip.persona(o, P.dietro, P.davanti), gocce = [0, 1, 2].map(() => forma(cam, '#4fc3ff', 'M0-9C6-1 6 5 0 6-6 5-6-1 0-9Z'));
  const ber = o.g(io.cappello); forma(ber, '#e5484d', 'M-43-22C-44-82 46-84 45-20Z'); riga(ber, '#fff', 4, 'M-32-46L-20-54-8-46 4-54 16-46 28-54 36-48', { 'stroke-opacity': .9 }); riga(ber, '#fff', 15, 'M-40-22Q2-36 43-20'); cer(ber, '#fff', 2, -78, 12); const sciarpa = o.g(P.dietro); riga(sciarpa, '#e5484d', 21, 'M-24-4Q0 12 26-6'); riga(sciarpa, '#b93338', 17, 'M-14 6L-20 48'); const fiato = [0, 1, 2].map(() => cer(cam, '#fff', 0, 0, 8));
  /* schermo */
  const d = P.dentro; riq(d, '#28478f', 0, 0, 500, 281); forma(d, '#345aa8', 'M0 281V170L90 96 150 150 240 70 340 170 400 120 500 200V281Z'); forma(d, '#1f3873', 'M0 281V220L120 170 230 230 350 180 500 240V281Z');
  const sotto = o.g(d), fA = o.g(d), nA = Clip.finestra(o, fA, 0, 0, 196, 122, '#fff'), nB = Clip.finestra(o, d, 296, 138, 160, 88, '#fff'); [90, 140, 110, 150, 70].forEach((w, i) => riq(nA, i === 1 ? '#8fa0f5' : '#c9cede', 16, 34 + i * 16, w, 7, 3.5)); riq(nB, '#ffb224', 310, 166, 44, 44, 7); [66, 50, 60].forEach((w, i) => riq(nB, '#c9cede', 366, 168 + i * 16, w, 7, 3.5));
  riq(d, '#fff', 130, 250, 240, 40, 11, { 'fill-opacity': .3 }); ['#ff7a5c', '#1f45ff', '#3ddc84', '#ffb224', '#fff', '#8b5cf6', '#e5484d'].forEach((c, i) => riq(d, c, 142 + i * 32, 256, 24, 24, 6)); const ico = riq(d, '#fff', 270, 256, 24, 24, 6); for (let i = 0; i < 3; i++) riga(d, '#1f9fd6', 2.4, 'M282 260V276', { transform: `rotate(${i * 60} 282 268)` });
  const muA = forma(d, '#fff', ''), muB = forma(d, '#fff', ''), muD = forma(d, '#fff', ''), zolle = Array.from({ length: 11 }, (_, i) => { const g = o.g(d); [[-6, 1, 6], [3, -3, 7.5], [10, 2, 5]].forEach(([x, y, r]) => cer(g, '#dbe8ff', x, y, r * (.8 + caso(i + x) * .45))); return g; }), N = 84, fi = Array.from({ length: N }, (_, i) => cer(d, '#fff', 0, 0, 1.4 + caso(i + 40) * 2.2)), cur = Clip.cursore(o, d, 1.25);
  /* neve nella stanza, per scherzo */
  const muM = forma(P.davanti, '#fff', ''), muT = forma(P.davanti, '#fff', ''), fuori = Array.from({ length: 54 }, (_, i) => cer(cam, '#fff', 0, 0, 2.4 + caso(i) * 3.4)); P.davanti.prepend(muM, muT);
  const mucchio = (e, x, y, w, h, s) => { if (h < .3) return e.setAttribute('d', ''); let p = `M${x} ${y + 1}`; for (let i = 0; i <= 12; i++) { const u = i / 12; p += `L${x + w * u} ${y - h * Math.pow(Math.sin(Math.PI * Math.min(.97, Math.max(.03, u))), .45) * (.72 + .28 * Math.sin(u * 9 + s))}`; } metti(e, { d: p + `L${x + w} ${y + 1}Z`, stroke: '#fff', 'stroke-width': 2, 'stroke-linejoin': 'round' }); };
  const fine = Clip.buio(o, 14.4, '#ffe1ac'), A = P.seduto, V = P.vicino, posA = t => tappe(t, [[8.25, [54, 92]], [8.65, [128, 66]], [8.95, [86, 104]], [9.4, [92, 98]]]);
  return t => {
    o.vista(t, [[0, [520, 270, 1.05]], [2.4, [520, 270, 1.08]], [3.4, V], [10.3, V], [11.1, [520, 266, 1.06]], [14.4, [500, 268, 1.02]]]);
    tr(raggi, 846, 112, 1, t * 14); pale.setAttribute('transform', `translate(603 306) rotate(${t < 11 ? t * 900 % 360 : 20})`); const fr = tra(t, 11, 12.2); metti(merc, { y: mix(-8, 74, fr), height: mix(108, 26, fr) }); [merc, bulbo].forEach(e => e.setAttribute('fill', Clip.tinta('#ff4d3d', '#1f9fd6', fr))); gradi.textContent = `${Math.round(mix(38, 0, fr))}°`; P.muro.setAttribute('fill', Clip.tinta('#ffc56e', '#b9d9f2', fr * .85)); 
    /* neve sullo schermo */
    const a = posA(t), W = [[a[0], a[1], 196], [296, 138, 160], [130, 250, 240]], att = lim((t - 3.9) / .8); fi.forEach((e, i) => { const x0 = caso(i) * 510 - 5, x = x0 + Math.sin(t * 1.3 + i) * 7; let y1 = 284; for (const [wx, wy, ww] of W) if (x > wx + 3 && x < wx + ww - 3) y1 = Math.min(y1, wy - 2); const vel = 34 + caso(i + 7) * 40, y = (t - 3.9) * vel - caso(i + 3) * 290; metti(e, { cx: x, cy: y < 0 ? -10 : y % (y1 + 12) - 6, opacity: att }); });
    const hA = t < 8.3 ? 17 * lim((t - 4.6) / 3.4) : 6 * lim((t - 9.6) / 3); mucchio(muA, a[0] + 2, a[1], 192, hA, 1); mucchio(muB, 298, 138, 156, 15 * lim((t - 4.9) / 5), 3); mucchio(muD, 134, 250, 232, 10 * lim((t - 5.4) / 7), 5); fA.setAttribute('transform', `translate(${a})`);
    zolle.forEach((e, i) => { const T = t - 8.32 - caso(i) * .1; tr(e, 66 + i * 17.5 + T * (caso(i + 5) - .3) * 50, 86 + T * T * 330, 1.05, T * (caso(i + 8) - .5) * 400, T > 0 && T < .9 ? 1 : 0); });
    const pc = tappe(t, [[2.6, [420, 200]], [3.5, [284, 270]], [3.8, [284, 270]], [4.6, [470, 230]], [7.4, [470, 230]], [8.1, [150, 100]]]), tr3 = t > 8.2; tr(cur, tr3 ? a[0] + 96 : pc[0], tr3 ? a[1] + 8 : pc[1], t > 3.6 && t < 3.78 ? .8 : 1); ico.setAttribute('y', 256 - 9 * Math.sin(lim((t - 3.65) / .4) * Math.PI));
    /* persona: dal caldo al freddo */
    const caldo = 1 - tra(t, 3, 3.5), fe = tra(t, 10.9, 11.4); const p = io.posa(t, { ...A, t: [A.t[0] + caldo * 5, A.t[1] + caldo * 4], inc: caldo * 9 + fe * (Math.sin(t * 5) * 3), sonno: caldo * .6, noia: caldo * .3, riso: mix(mix(6, -5, caldo), 14, fe), aperta: Math.max(caldo * .3, fe * .75), gy: fe * -5, idea: fe * .6, m1: [mix(676, 690, fe), mix(378, 286, fe) + caldo * 4], m2: [664, 378] });
    gocce.forEach((g, i) => { const q = (t * .8 + i / 3) % 1; tr(g, p.T[0] + [-40, 40, -46][i], p.T[1] - 34 + q * 70, 1, 0, caldo * Math.sin(q * Math.PI)); });
    const cap = Math.max(0, molla((t - 11.15) / .5)); metti(ber, { transform: `translate(0 ${-46 * (1 - lim(cap))}) scale(${Math.max(.01, cap)})`, opacity: t > 11.15 ? 1 : 0 }); tr(sciarpa, p.T[0] + 12, p.T[1] + 58, 1, 0, tra(t, 11.3, 11.5)); fiato.forEach((e, i) => { const q = (t * .7 + i / 3) % 1; metti(e, { cx: p.T[0] - 44 - q * 40, cy: p.T[1] + 26 - q * 18, r: 4 + q * 11, opacity: fe * .7 * (1 - q) }); });
    fuori.forEach((e, i) => { const y = (t - 10.8) * (90 + caso(i + 2) * 70) - caso(i + 9) * 460; metti(e, { cx: caso(i + 60) * 960 + Math.sin(t * 1.4 + i) * 12, cy: y < 0 ? -20 : -10 + y % 520, opacity: fe }); }); const q = lim((t - 11.2) / 2.4); mucchio(muM, P.sx - 8, P.sy - 9, P.w + 16, 24 * q, 2); mucchio(muT, 46, 392, 200, 11 * q, 4);
    fine(t);
  };
} };
