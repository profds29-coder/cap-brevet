/* Tests automatiques des leçons : chaque notion a une leçon, avec au moins une
   partie pour chaque classe où la notion est interrogée, et des textes complets. */
require('../src/moteur.js'); require('../src/notions.js'); require('../src/banque-plus.js'); require('../src/niveaux.js'); require('../src/lecons.js');
const { BANK } = globalThis;
let fails = 0, k = 0; const err = m => { fails++; console.log('ÉCHEC : ' + m); };
for (const no of BANK.NOTIONS) {
  const le = BANK.LECONS[no.id]; if (!le) { err(`${no.id} : pas de leçon (à écrire dans src/lecons.js)`); continue; }
  if (!le.but) err(`${no.id} : pas de but`);
  for (const x of le.parts) {
    k++;
    if (!BANK.CLASSES.includes(x.cls)) err(`${no.id}/${x.t} : classe inconnue`);
    if (!x.t || !x.q || !x.piege || !x.ret.length || x.et.length < 2) err(`${no.id}/${x.t} : partie incomplète`);
    if (x.video && !/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(x.video.url)) err(`${no.id}/${x.t} : lien vidéo incorrect`);
    if (/undefined|NaN/.test(JSON.stringify(x))) err(`${no.id}/${x.t} : texte cassé`);
  }
  for (const c of BANK.CLASSES) if (BANK.notionsFor(c, false).includes(no) && !le.parts.some(x => x.cls === c)) err(`${no.id} : aucune partie de leçon pour la ${c}`);
}
for (const id of Object.keys(BANK.LECONS)) if (!BANK.byId[id]) err(`${id} : leçon sans notion`);
console.log(fails ? `${fails} échec(s)` : `Leçons : ${Object.keys(BANK.LECONS).length} leçons, ${k} parties, tout est correct`);
process.exit(fails ? 1 : 0);
