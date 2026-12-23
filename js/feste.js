/* ---------- La prossima festa ----------
   Ricorrenze conosciute in tutto il mondo. Il giorno stesso della festa il conto passa già alla successiva.
   Il nome breve e i due numeri dicono come si addobba la stanza: quanti giorni prima e quanti dopo (vedi addobbi.js).
   I giorni si contano sulla data del dispositivo di chi guarda. */
/* Il compleanno di Riccardo, [mese, giorno]: finché è vuoto non succede niente. Addobba la stanza ma non entra nel conto alla rovescia. */
const COMPLEANNO = null;
const { prossimaFesta, festeInCorso } = (() => {
  const GIORNO = 864e5;
  /* Pasqua, con il metodo di Gauss nella forma di Meeus */
  const pasqua = y => { const a = y % 19, b = y / 100 | 0, c = y % 100, h = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - c % 4) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, n = h + l - 7 * m + 114; return Date.UTC(y, (n / 31 | 0) - 1, n % 31 + 1); };
  /* feste del calendario lunare cinese: si cerca il giorno giusto tra quelli possibili */
  const lunare = (y, mese, giorno, da) => { try { const f = new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric', timeZone: 'UTC' }); if (f.resolvedOptions().calendar !== 'chinese') return; for (let i = 0; i < 34; i++) { const d = da + i * GIORNO, p = Object.fromEntries(f.formatToParts(d).map(x => [x.type, x.value])); if (p.month === mese && p.day === giorno) return d; } } catch { } };
  const anno = y => [
    [Date.UTC(y, 0, 1), due('a Capodanno', 'to New Year’s Day'), 'capodanno', 1, 0],
    [Date.UTC(y, 0, 6), due('all’Epifania', 'to Epiphany'), 'epifania', 1, 0],
    [lunare(y, '1', '1', Date.UTC(y, 0, 20)), due('al Capodanno cinese', 'to Chinese New Year'), 'cinese', 5, 5],
    [Date.UTC(y, 1, 14), due('a San Valentino', 'to Valentine’s Day'), 'valentino', 2, 0],
    [Date.UTC(y, 2, 8), due('alla Festa della donna', 'to Women’s Day'), 'donna', 1, 0],
    [pasqua(y), due('a Pasqua', 'to Easter'), 'pasqua', 6, 1],
    [Date.UTC(y, 4, 1), due('al Primo maggio', 'to May Day'), 'maggio', 1, 0],
    [Date.UTC(y, 5, 21), due('alla Festa della musica', 'to World Music Day'), 'musica', 1, 0],
    [Date.UTC(y, 6, 30), due('alla Festa dell’amicizia', 'to Friendship Day'), 'amicizia', 1, 0],
    [lunare(y, '8', '15', Date.UTC(y, 8, 6)), due('alla Festa di metà autunno', 'to Mid-Autumn Festival'), 'autunno', 3, 1],
    [Date.UTC(y, 9, 31), due('a Halloween', 'to Halloween'), 'halloween', 6, 0],
    [Date.UTC(y, 11, 25), due('a Natale', 'to Christmas'), 'natale', 17, 12]
  ];
  let chiave = '', festa;
  const oggi_ = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return { festeInCorso() {
    const d = new Date(), oggi = oggi_(d), y = d.getFullYear();
    return new Set([...(COMPLEANNO && d.getMonth() + 1 === COMPLEANNO[0] && d.getDate() === COMPLEANNO[1] ? ['compleanno'] : []), ...[y - 1, y, y + 1].flatMap(anno).filter(([q, , , prima, dopo]) => q && oggi >= q - prima * GIORNO && oggi <= q + dopo * GIORNO).map(x => x[2])]);
  }, prossimaFesta() {
    const d = new Date(), k = d.toDateString(); if (k === chiave) return festa; chiave = k;
    const oggi = oggi_(d), [quando, nome] = [...anno(d.getFullYear()), ...anno(d.getFullYear() + 1)].filter(x => x[0] > oggi).sort((a, b) => a[0] - b[0])[0], giorni = Math.round((quando - oggi) / GIORNO);
    return festa = { giorni, testo: (giorni === 1 ? due('giorno', 'day') : due('giorni', 'days')) + (root.lang.startsWith('zh') ? '' : ' ') + nome };
  } };
})();
