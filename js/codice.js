/* ---------- colorazione del codice ---------- */
const PAROLE = /^(?:let|var|func|for|while|if|else|return|guard|case|in|struct|static|mutating|private|int|char|long|void|double|typedef|enum|union|defer|true|false|nil|NULL|free|malloc|sizeof|addi|slli|xori|and|or|li|ecall)$/;
const colora = (code, testo) => {
  code.textContent = '';
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^#(?=\s)[^\n]*|(?<=\s)# [^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(0x[\da-fA-F_]+|\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/gm;
  let i = 0, m;
  while ((m = re.exec(testo))) {
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : PAROLE.test(m[4]) ? 'k' : '';
    if (!cls) continue;
    code.append(testo.slice(i, m.index), el('span', cls, m[0])); i = m.index + m[0].length;
  }
  code.append(testo.slice(i));
};
for (const c of document.querySelectorAll('pre code')) colora(c, c.textContent);
