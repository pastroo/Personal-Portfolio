/* ---------- studi: caccia agli errori ed esercizi ---------- */
if ($('bachi')) {
  const BACHI = [
    ['Legge l’argomento sbagliato', 'Reads the wrong argument', 'n = atoi(argv[2]);', 'n = atoi(argv[1]);', 'Con un solo argomento, argv[2] è NULL: il programma si blocca subito.', 'With a single argument, argv[2] is NULL: the program crashes at once.'],
    ['Somma che non somma', 'A sum that doesn’t add up', 'int i, total;\n...\ntotal =+ arr[i];', 'long long total = 0;\n...\ntotal += arr[i];', '=+ assegna invece di sommare, e total parte senza valore. Con long long regge anche totali più grandi.', '=+ assigns instead of adding, and total starts uninitialised. With long long it also holds larger totals.'],
    ['Restituisce memoria già liberata', 'Returns memory that’s gone', 'int result[n];\n...\nreturn result;', 'int *result = (int*)malloc(sizeof(int)*n);\n...\nreturn result;', 'Un array locale sparisce all’uscita dalla funzione. Va allocato con malloc e liberato alla fine del main.', 'A local array disappears when the function returns. It must be allocated with malloc and freed at the end of main.'],
    ['Ciclo che non finisce', 'A loop that never ends', 'if (isprime(x)) {\n    result[i] = x;\n    i++;\n    x++;\n}', 'if (isprime(x)) {\n    result[i] = x;\n    i++;\n}\nx++;', 'Al primo numero non primo, x resta fermo per sempre.', 'At the first non-prime number, x stays put forever.'],
    ['Il 2 non risulta primo', '2 isn’t counted as prime', 'if (x % 2 == 0) {\n    return 0;\n}', 'if (x == 2)\n    return 1;\nif (x % 2 == 0) {\n    return 0;\n}', 'Il controllo sui numeri pari scarta anche l’unico primo pari.', 'The even-number check also throws away the only even prime.']];
  const lista = $('bachi'), vedi = i => { const b = BACHI[i]; premuto(lista, lista.children[i]); colora($('prima'), b[2]); colora($('dopo'), b[3]); $('perche').textContent = ''; $('perche').append(due(b[4], b[5])); };
  BACHI.forEach((b, i) => { const x = el('button'); x.type = 'button'; x.append(due(b[0], b[1])); x.onclick = () => vedi(i); lista.append(x); });
  vedi(0);

  const T = { 'liste.c': ['Liste concatenate ricorsive', 'Recursive linked lists'], 'sort.c': ['Ordinamenti generici', 'Generic sorting'], 'libro.c': ['Struct, union e puntatori', 'Structs, unions and pointers'], '7_takebit.asm': ['Bit in assembly RISC-V', 'Bits in RISC-V assembly'], 'buggyprime-2.c': ['Numeri primi, versione corretta', 'Prime numbers, fixed version'] };
  const tutti = Object.values(UNITO_DATA).flat().flatMap(m => m.exercises), es = Object.keys(T).map(n => tutti.find(e => e.filename === n)).filter(Boolean);
  let ora = '';
  const apriEs = (e, b) => { premuto($('esercizi'), b); ora = e.code.trim() + '\n'; $('nomefile').textContent = e.filename; colora($('sorgente'), ora); $('sorgente').parentElement.scrollTop = 0; };
  es.forEach((e, i) => { const b = el('button'); b.type = 'button'; b.append(due(...T[e.filename])); b.onclick = () => apriEs(e, b); $('esercizi').append(b); if (!i) apriEs(e, b); });
  $('copia').onclick = async ev => { const b = ev.currentTarget; let ok = true; try { await navigator.clipboard.writeText(ora); } catch { ok = false; } b.textContent = ''; b.append(ok ? due('Copiato', 'Copied') : due('Copia non riuscita: seleziona il testo', 'Copy failed: select the text')); setTimeout(() => { b.textContent = ''; b.append(due('Copia', 'Copy')); }, 1800); };
}
