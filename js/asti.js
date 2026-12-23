/* ---------- Asti dietro la finestra ----------
   Il sabato e la domenica: la Torre Troyana, la Torre Rossa, la Torre Comentina e la Cattedrale sopra i tetti, con le Alpi lontane.
   Come torino.js: riceve il gruppo in cui disegnare e restituisce la funzione che aggiunge la neve. */
const asti = (o, fuori) => {
  const { g, s, forma, riga, riq, cer } = o, M = 'var(--mattone)', L = 'var(--mattone2)', P = 'var(--pietra)', BUIO = '#2a1420', posto = (x, y = 406) => s('g', { transform: `translate(${x} ${y})` }, fuori);
  /* da qui le Alpi sono più basse e lontane */
  forma(fuori, 'var(--alpi)', 'M320 372L346 360 366 366 392 352 414 362 438 350 462 361 484 344 504 330 522 347 546 354 570 345 596 357 622 348 650 362V414H320Z');
  forma(fuori, 'var(--cime)', 'M504 330L490 341 498 340 504 345 511 340 516 342ZM392 352L382 358 391 357 398 360 402 356ZM438 350L427 356 437 355 445 358 450 355ZM570 345L558 351 569 350 578 354 582 350Z', { 'fill-opacity': .85 });
  /* tetti lontani */
  const lontano = ['M328 378L340 370 352 378V374L364 367 376 374V379', 'M400 380L412 372 424 380V376H436', 'M468 380L479 372 490 380V376L502 369', 'M586 380L598 372 610 380V375L624 368 645 378'];
  forma(fuori, L, 'M328 378L340 370 352 378V374L364 367 376 374V379L388 372 400 380 412 372 424 380V376H436L452 369 468 380 479 372 490 380V376L502 369 520 380H586L598 372 610 380V375L624 368 645 378V410H328Z');
  /* finestra ad arco, sola o in fila */
  const archi = (d, x0, y, n, w, h, passo) => { for (let i = 0; i < n; i++) { const x = x0 + i * passo; forma(d, BUIO, `M${x} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2}V${y}Z`, { 'fill-opacity': .55 }); } };
  /* Cattedrale: campanile, tiburio, facciata con i tre rosoni */
  const duomo = posto(556);
  forma(duomo, L, 'M-42 0V-116H-22V0ZM-44-116H-20L-32-130Z'); archi(duomo, -39, -98, 2, 5, 12, 8); archi(duomo, -39, -76, 2, 5, 12, 8);
  forma(duomo, L, 'M-13-80V-104L-7-110H7L13-104V-80ZM-9-110H9L0-122Z');
  forma(duomo, M, 'M-42 0V-46L-17-60V-74L0-90 17-74V-60L42-46V0Z'); riga(duomo, P, 1.8, 'M-42-46L-17-60M-17-74L0-90 17-74M17-60L42-46'); for (const [x, y] of [[-42, -46], [-17, -74], [17, -74], [42, -46]]) forma(duomo, M, `M${x - 2.5} ${y + 2}V${y - 6}L${x} ${y - 14} ${x + 2.500} ${y - 6}V${y + 2}Z`);
  for (const [x, y, r] of [[0, -58, 7.5], [-29, -34, 4.8], [29, -34, 4.8]]) { cer(duomo, P, x, y, r + 1.6); cer(duomo, 'var(--luci)', x, y, r); riga(duomo, M, 1, `M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`); } archi(duomo, -6, 0, 1, 12, 34, 0);
  /* Torre Troyana: la più alta, con le bifore su tre piani */
  const troyana = posto(376); riq(troyana, M, -16, -186, 32, 186); riga(troyana, P, 1.5, 'M-16-90H16M-16-122H16M-16-153H16'); riq(troyana, M, -18.500, -190, 37, 6, 1); forma(troyana, 'var(--tetti)', 'M-20-190H20L0-205Z'); riga(troyana, P, 1.4, 'M-18.500-185H18.500'); for (const y of [-97, -128, -159]) archi(troyana, -10, y, 2, 8.500, 19, 11.500); riga(troyana, M, 1.5, 'M0-205V-214'); archi(troyana, -2, -40, 1, 4, 10, 0); archi(troyana, -2, -66, 1, 4, 10, 0);
  /* Torre Rossa: base romana, in cima due piani a fasce chiare e scure */
  const rossa = posto(446); forma(rossa, M, 'M-15 0L-13-60H13L15 0Z'); riq(rossa, M, -14.500, -98, 29, 38, 1); for (let i = 0; i < 6; i++) riq(rossa, P, -14.500, -65 - i * 6.2, 29, 2.8); riga(rossa, M, 1.6, 'M-8-97V-61M0-97V-61M8-97V-61'); archi(rossa, -6, -64, 2, 4.500, 11, 7.500); archi(rossa, -6, -82, 2, 4.500, 11, 7.500); riq(rossa, P, -16, -101, 32, 3.5, 1); forma(rossa, 'var(--tetti)', 'M-16-101H16L0-109Z');
  /* Torre Comentina: merli a coda di rondine */
  const comentina = posto(505); forma(comentina, M, 'M-11 0V-136H-13V-150L-9.500-145-6-150V-143H-3.500V-150L0-145 3.500-150V-143H6V-150L9.500-145 13-150V-136H11V0Z'); riga(comentina, P, 1.4, 'M-13-136H13'); archi(comentina, -2.500, -112, 1, 5, 14, 0); archi(comentina, -2, -80, 1, 4, 10, 0);
  /* tetti vicini */
  const vicino = ['M328 390L342 381 356 390', 'M356 394L372 385 388 394', 'M388 390L406 379 424 390', 'M424 395L440 387 456 395', 'M456 390L473 380 490 390', 'M490 394L506 385 522 394', 'M522 397L541 388 560 397', 'M560 392L577 382 594 392', 'M594 396L610 387 626 396', 'M626 391L645 381'];
  for (const [i, d] of vicino.entries()) { const [, x, y] = d.match(/^M(\d+) (\d+)/), fine = d.match(/(\d+) (\d+)$/); riq(fuori, i % 2 ? M : L, +x, +y - 1, (i === 9 ? 645 : +fine[1]) - x, 416 - y); forma(fuori, 'var(--tetti)', i === 9 ? 'M626 392L645 381V392Z' : `${d}Z`); }
  for (const [x, y] of [[334, 395], [346, 395], [364, 399], [376, 399], [396, 395], [410, 395], [432, 400], [446, 400], [464, 395], [478, 395], [498, 399], [512, 399], [532, 402], [546, 402], [568, 397], [582, 397], [602, 401], [630, 396]]) riq(fuori, 'var(--luci)', x, y, 4, 6, .8);
  return dentro => { for (const d of lontano) riga(dentro, '#fff', 2.6, d); for (const d of vicino) riga(dentro, '#fff', 4.2, d); riga(dentro, '#fff', 3, 'M357 215L376 200 395 215M431 304L446 297 461 304M514 359L538 346M574 346L598 359M540 331L556 315 572 331M512 289L524 275 536 289M493 255H498M502 255H508M512 255H517'); forma(dentro, '#fff', 'M330 418V408Q352 400 378 406T432 403 485 407 542 402 596 406 640 402V418Z'); };
};
