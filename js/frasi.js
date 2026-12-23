/* ---------- Frasi di esempio di LocalFlow. Le usano localflow.js e scrivania.js ---------- */
/* frasi di esempio: 1 segna i pezzi che la pulizia toglie */
const FRASI_LINGUE = {
  it: [{ pezzi: [['ehm allora', 1], ['ci vediamo martedì'], ['alle tre no anzi', 1], ['alle quattro'], ['cioè', 1], ['in aula studio e porta'], ['tipo', 1], ['gli appunti di reti']], fine: 'Ci vediamo martedì alle quattro in aula studio, e porta gli appunti di reti.' },
    { pezzi: [['allora', 1], ['il progetto è quasi pronto mancano'], ['ehm due test no anzi', 1], ['tre test e la documentazione']], fine: 'Il progetto è quasi pronto: mancano tre test e la documentazione.' }],
  en: [{ pezzi: [['um so', 1], ['let’s meet Tuesday'], ['at three no wait', 1], ['at four'], ['I mean', 1], ['in the study room and bring'], ['like', 1], ['the networking notes']], fine: 'Let’s meet Tuesday at four in the study room, and bring the networking notes.' },
    { pezzi: [['so', 1], ['the project is almost ready we still need'], ['um two tests no wait', 1], ['three tests and the documentation']], fine: 'The project is almost ready: we still need three tests and the documentation.' }],
  fr: [{ pezzi: [['euh alors', 1], ['on se voit mardi'], ['à trois heures non plutôt', 1], ['à quatre heures'], ['enfin', 1], ['en salle d’étude et apporte'], ['genre', 1], ['les notes de réseaux']], fine: 'On se voit mardi à quatre heures en salle d’étude, et apporte les notes de réseaux.' },
    { pezzi: [['alors', 1], ['le projet est presque prêt il manque'], ['euh deux tests non plutôt', 1], ['trois tests et la documentation']], fine: 'Le projet est presque prêt : il manque trois tests et la documentation.' }],
  es: [{ pezzi: [['eh bueno', 1], ['nos vemos el martes'], ['a las tres no mejor', 1], ['a las cuatro'], ['o sea', 1], ['en la sala de estudio y trae'], ['en plan', 1], ['los apuntes de redes']], fine: 'Nos vemos el martes a las cuatro en la sala de estudio, y trae los apuntes de redes.' },
    { pezzi: [['bueno', 1], ['el proyecto está casi listo faltan'], ['eh dos pruebas no mejor', 1], ['tres pruebas y la documentación']], fine: 'El proyecto está casi listo: faltan tres pruebas y la documentación.' }],
  'zh-Hans': [{ pezzi: [['嗯那个', 1], ['我们星期二'], ['三点不对', 1], ['四点'], ['就是', 1], ['在自习室见带上'], ['那个', 1], ['网络课的笔记']], fine: '我们星期二四点在自习室见，带上网络课的笔记。' },
    { pezzi: [['那个', 1], ['项目快做完了还差'], ['嗯两个测试不对', 1], ['三个测试和文档']], fine: '项目快做完了，还差三个测试和文档。' }] };
const FRASI = FRASI_LINGUE[root.lang] || FRASI_LINGUE.en;
