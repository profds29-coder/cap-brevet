/* Tests automatiques des révisions par classe :
   - chaque générateur a une classe (6e, 5e, 4e ou 3e) à chacun de ses niveaux ;
   - chaque classe a assez de notions et de modèles de questions ;
   - quand une classe est choisie, les séries ne tirent que des questions de cette classe. */
require('../src/moteur.js'); require('../src/notions.js'); require('../src/banque-plus.js'); require('../src/niveaux.js');
const { BANK } = globalThis;
let fails = 0; const err = m => { fails++; console.log('ÉCHEC : ' + m); };
for (const no of BANK.NOTIONS) for (const g of no.gens) for (const L of g.lv)
  if (!BANK.CLASSES.includes(BANK.clsOf(g, L))) err(`${no.id}/${g.id} niveau ${L} : pas de classe (ajoute-le au tableau CLASSES de src/niveaux.js ou donne-lui un champ cls)`);
const MIN = { '6e': [5, 20], '5e': [8, 25], '4e': [8, 25], '3e': [6, 25] };
for (const c of BANK.CLASSES) {
  const nos = BANK.notionsFor(c, false), k = BANK.countFor(c, false);
  console.log(`${c} : ${nos.length} notions, ${k} modèles (avec les classes précédentes : ${BANK.countFor(c, true)})`);
  if (nos.length < MIN[c][0] || k < MIN[c][1]) err(`${c} : trop peu de contenu`);
  BANK.setClasse(c, false);
  for (const no of nos) for (const L of [1, 2, 3, 4]) for (let i = 0; i < 15; i++) {
    const q = BANK.draw(no.id, L, {});
    const g = no.gens.find(x => x.id === q.gen);
    if (BANK.clsOf(g, q.ref.L) !== c) { err(`${c} : ${no.id}/${q.gen} niveau ${q.ref.L} tiré alors qu'il est de ${BANK.clsOf(g, q.ref.L)}`); break; }
    if (q.lvl !== L) { err(`${c} : niveau compté ${q.lvl} au lieu de ${L}`); break; }
  }
}
BANK.setClasse(null);
if (BANK.notionsFor(null).length !== BANK.NOTIONS.length) err('Tout le programme : toutes les notions doivent être proposées');
console.log(fails ? `${fails} échec(s)` : 'Révisions par classe : tout est correct');
process.exit(fails ? 1 : 0);
