/* ---------- Torino dietro la finestra ----------
   Le Alpi con il Monviso, i tetti, la Mole e il Po. I colori sono variabili: li cambia stanza-viva.js con l'ora e la stagione.
   VETRO è l'apertura della finestra. */
const VETRO = { x: 330, y: 150, w: 310, h: 264 };
const torino = (o, fuori) => {
  const { g, forma, riga, riq, cer, s } = o;
  forma(fuori, 'var(--monti)', 'M320 346L340 326 352 334 372 308 388 322 404 314 430 336 448 318 466 328 490 304 506 314 524 286 546 254 568 288 580 282 602 312 618 300 650 330V414H320Z');
  forma(fuori, 'var(--cime)', 'M546 254L524 286 533 283 540 294 548 283 557 293 568 288ZM372 308L358 325 366 323 373 331 380 322 388 322ZM490 304L474 321 484 318 491 325 498 316 506 314ZM618 300L604 314 613 312 620 319 632 312ZM340 326L328 338 337 336 343 341 352 334ZM448 318L437 330 446 328 452 333 460 325Z');
  forma(fuori, 'var(--colli)', 'M320 372Q360 350 410 362T500 354 590 362 650 348V414H320Z');
  /* seconda fila: campanile del Duomo, grattacielo, una cupola */
  const lontano = ['M328 374L336 367 344 374V366H356V373L366 366 376 373', 'M450 371L458 364 466 371V375H482V365H494V373L503 366 512 373V368H524', 'M546 372H560V364L568 357 576 364V375H590V366H604V373L613 366 622 373V364H645'];
  for (const d of lontano) forma(fuori, 'var(--citta2)', `${d}V404H${d.match(/^M(\d+)/)[1]}Z`);
  forma(fuori, 'var(--citta2)', 'M343 374V338H353V374ZM341 338H355L348 326ZM524 404V326H529V308H542V326H546V404ZM572 366C572 350 578 345 582 341 586 345 592 350 592 366ZM580 341V333H584V341Z');
  /* prima fila di tetti */
  const vicino = ['M328 384H340L348 377 356 384H370V391H378', 'M446 389H456L465 381 474 389H488V382H502L511 375 520 382V391H534V384H548V392H562L571 384 580 392H596V385H612V392H645'];
  const mole = s('g', { transform: 'translate(412 404)' }, fuori), M = 'var(--mole)';
  forma(mole, M, 'M-38 0V-24H-33V-30H-29V-44H-25C-23-74-12-98-8-108H8C12-98 23-74 25-44H29V-30H33V-24H38V0Z'); forma(mole, M, 'M-8-108V-111H-6V-122H-8V-125H8V-122H6V-111H8V-108ZM-4-125V-135H4V-125ZM-3-135L0-178 3-135Z'); cer(mole, M, 0, -178, 2.4);
  riga(mole, 'var(--oriz)', 1.3, 'M-17-44C-15-72-8-95-5-108M-8-44C-7-72-4-95-2-108M8-44C7-72 4-95 2-108M17-44C15-72 8-95 5-108M-25-44H25M-29-37H29M-33-24H33', { 'stroke-opacity': .55 });
  for (const x of [-22, -13, -4, 5, 14]) riq(mole, 'var(--oriz)', x, -20, 5, 13, 2.5, { 'fill-opacity': .4 });
  for (const d of vicino) forma(fuori, 'var(--citta)', `${d}V410H${d.match(/^M(\d+)/)[1]}Z`);
  for (const [x, y] of [[333, 390], [345, 387], [361, 390], [452, 394], [463, 390], [494, 388], [508, 386], [527, 396], [540, 390], [568, 394], [586, 397], [604, 390], [338, 378], [350, 370], [368, 377], [456, 376], [487, 371], [500, 377], [533, 318], [537, 336], [530, 350], [538, 362], [553, 377], [610, 378], [628, 371]]) riq(fuori, 'var(--luci)', x, y, 3.6, 5, .8);
  riq(fuori, 'var(--acqua)', 320, 404, 330, 14); riga(fuori, 'var(--luci)', 1.4, 'M344 408h16M396 409h34M470 408h12M502 411h20M556 408h24M604 411h14', { 'stroke-opacity': .7 });
  /* neve: sui tetti e sul bordo del vetro */
  return dentro => { for (const d of lontano) riga(dentro, '#fff', 3, d); for (const d of vicino) riga(dentro, '#fff', 4.5, d); riga(dentro, '#fff', 3, 'M374 380H379M384 374H382M445 380H450M341 338L348 327 355 338M573 356Q577 346 582 342 587 346 591 356M529 307H542'); forma(dentro, '#fff', 'M330 418V408Q352 400 378 406T432 403 485 407 542 402 596 406 640 402V418Z'); };
};
