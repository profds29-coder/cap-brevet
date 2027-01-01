/* Tests des explications d'erreurs : chaque modèle de question et chaque question
   de problème a un rappel de cours, les rappels sont courts et complets, et les
   erreurs courantes (signe, virgule, fraction à l'envers…) sont reconnues. */
require('../src/moteur.js'); require('../src/notions.js'); require('../src/banque-plus.js'); require('../src/niveaux.js'); require('../src/problemes.js'); require('../src/problemes-plus.js'); require('../src/explications.js');
const { BANK, EXPL, PB, M } = globalThis;
let fails = 0; const err = m => { fails++; if (fails < 40) console.log('ÉCHEC : ' + m); };
const used = new Set(['unites', 'exacte', 'saisie', 'poser', 'arrondir']);
const voir = (k, ou) => { if (!k) err(`${ou} : pas de rappel (ajoute-le dans src/explications.js, ou un champ rappel: 'carte' au modèle)`); else if (!EXPL.CARTES[k]) err(`${ou} : la carte « ${k} » n'existe pas`); else used.add(k); };
for (const no of BANK.NOTIONS) for (const g of no.gens) for (const L of g.lv) for (let s = 1; s <= 60; s++) {
  const q = BANK.make({ n: no.id, g: g.id, L, s: s * 7919 }), ou = `${g.id} niveau ${L}`;
  if (s <= 30) voir(EXPL.cle(q), ou);
  if (EXPL.explique(q, q.ans, q.unit || '')) err(`${ou} : explication donnée pour une réponse juste`);
  for (const faux of q.type === 'qcm' ? q.choices.map((_, i) => String(i)).filter(i => +i !== q.correct) : ['987654', '-3', '', '2x+', '1/7', 'x = 1 ou x = 77']) {
    if (M.grade(q, faux, '').s === 'ok') continue;
    const e = EXPL.explique(q, faux, '');
    if (!e || !e.m || !e.carte || /undefined|NaN/.test(e.m)) err(`${ou} : explication vide pour « ${faux} »`);
  }
}
for (const id in PB.GENS) { const ex = PB.makeEx({ g: id, s: 104729 }); const nb = ex.type === 'open' ? 2 : ex.parts.length; for (let i = 0; i < nb; i++) voir(EXPL.clePb(ex, i), `${id} question ${i + 1}`); if ((EXPL.RAPPELS_PB[id] || []).length > nb) err(`${id} : trop de rappels`); }
for (const [k, c] of Object.entries(EXPL.CARTES)) {
  if (!used.has(k)) err(`carte « ${k} » jamais utilisée`);
  for (const f of ['t', 'r', 'x', 'p']) if (!c[f] || /undefined|NaN/.test(c[f])) err(`carte « ${k} » : ${f} manquant`);
  const mots = (c.r || '').replace(/<[^>]+>/g, ' ').split(/\s+/).length; if (mots > 62) err(`carte « ${k} » : règle trop longue (${mots} mots)`);
}
/* Erreurs reconnues */
const t = (q, rep, re) => { const m = EXPL.devine({ notion: 'calc', ...q }, rep, ''); if (!re.test(m)) err(`« ${rep} » → « ${m} » au lieu de ${re}`); };
t({ v: -12 }, '12', /signe/); t({ v: 347 }, '3,47', /virgule/); t({ v: 0.75 }, '4/3', /envers/); t({ v: 30 }, '60', /deux fois trop grand/); t({ v: 143 }, '142', /tout près/);
t({ v: 0.3, notion: 'proba' }, '10/3', /entre 0 et 1/); t({ f: x => 3 * x - 12 }, '3x+12', /signe.*nombre seul/); t({ f: x => 3 * x + 7 }, '5x+7', /terme en x\./);
t({ type: 'set', set: [4, 5] }, 'x = −4 ou x = −5', /signes/); t({ type: 'set', set: [4, 5] }, 'x = 4 ou x = −5', /Une de tes solutions/); t({ v: 50 }, '13', /^$/);
console.log(`${Object.keys(EXPL.CARTES).length} rappels de cours, ${fails ? fails + ' échec(s)' : 'explications : tout est correct'}`);
process.exit(fails ? 1 : 0);
