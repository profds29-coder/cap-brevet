/* =====================================================================
   Cap Brevet – révisions par classe (6e, 5e, 4e, 3e)
   1. Ajoute des questions de 6e (cycle 3) : nouvelle notion « Nombres
      décimaux » et quelques générateurs dans les notions existantes.
   2. Indique pour chaque générateur la classe où la notion est étudiée,
      d'après les programmes officiels (cycle 3 pour la 6e, repères
      annuels du cycle 4 pour la 5e, la 4e et la 3e).
      - cls: '4e'                       → tous les niveaux de difficulté en 4e ;
      - cls: { 1: '4e', 3: '3e' }       → niveaux 1 et 2 en 4e, 3 et 4 en 3e
        (un niveau absent prend la classe du niveau précédent).
   Un générateur ajouté plus tard peut porter son propre champ cls ; sinon
   il doit être ajouté au tableau CLASSES ci-dessous. Le test
   tests/test-niveaux.js vérifie que chaque générateur a une classe.
   ===================================================================== */
(function (G) {
  'use strict';
  const { R, pick, shuffle, roundTo } = G.M;
  const B = G.BANK, { n, F, a } = B;
  const H = (...h) => h;
  const errsF = (v, list) => list.filter(e => e.v === undefined || Math.abs(e.v - v) > 1e-9);
  function qcm(html, good, wrong, corr, hints) {
    const w = [...new Set(wrong.map(String))].filter(x => x !== String(good)).slice(0, 3);
    const choices = shuffle([String(good), ...w]);
    const correct = choices.indexOf(String(good));
    return { type: 'qcm', html, choices, correct, ans: String(correct), corr, hints };
  }
  const dec = (x, k) => roundTo(x, k ?? 6);

  /* =====================================================================
     1. Questions de 6e
     ===================================================================== */
  const RANGS = [['milliers', 1000], ['centaines', 100], ['dizaines', 10], ['unités', 1], ['dixièmes', 0.1], ['centièmes', 0.01], ['millièmes', 0.001]];
  const deci = {
    id: 'deci', name: 'Nombres décimaux', dom: 'nc', cls: '6e',
    flash: `<b>Valeur des chiffres.</b> Dans 4 735,28 : 5 est le chiffre des unités, 2 celui des dixièmes, 8 celui des centièmes.<br><b>× 10, × 100, × 1 000.</b> Chaque chiffre prend une valeur 10, 100, 1 000 fois plus grande : 3,47 × 100 = 347. Pour ÷ 10, ÷ 100, ÷ 1 000, c'est l'inverse.<br><b>Comparer.</b> On compare la partie entière, puis les dixièmes, puis les centièmes… 2,5 &gt; 2,45 car 5 dixièmes &gt; 4 dixièmes.<br><b>Fractions décimales.</b> ${F(37, 100)} = 0,37 et ${F(7, 10)} = 0,7.`,
    gens: [
      { id: 'dc-pos', lv: [1, 2], auto: true, f(L) {
        if (L === 1) {
          const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 7); // 7 chiffres tous différents
          const x = digits.reduce((s, d, i) => s + d * RANGS[i][1], 0);
          const i = R(1, 6), v = digits[i];
          return { html: `Dans le nombre ${n(dec(x, 3))}, quel est le chiffre des ${RANGS[i][0]} ?`, v, ans: String(v), form: 'int',
            corr: `${n(dec(x, 3))} : le chiffre des ${RANGS[i][0]} est ${v}.`,
            errs: i === 3 ? [] : errsF(v, [{ v: digits[6 - i], m: 'Attention au sens : après la virgule on lit dixièmes, centièmes, millièmes ; avant, unités, dizaines, centaines.' }]),
            hints: H('Repère la virgule : le chiffre juste avant est celui des unités.', 'Après la virgule : dixièmes, puis centièmes, puis millièmes.', 'Exemple : dans 52,736, le chiffre des centièmes est 3.') };
        }
        const u = R(1, 99), parts = shuffle([4, 5, 6]).slice(0, R(1, 2)).sort();
        let v = u, txt = `${u} unité${u > 1 ? 's' : ''}`;
        parts.forEach((k, j) => { const c = R(1, 9); v += c * RANGS[k][1]; txt += `${j === parts.length - 1 ? ' et' : ','} ${c} ${RANGS[k][0].replace(/s$/, c > 1 ? 's' : '')}`; });
        v = dec(v, 3);
        const wrong = parts.length === 1 && parts[0] > 4 ? u + (v - u) * 10 ** (parts[0] - 4) : NaN;
        return { html: `Écrire en chiffres le nombre : ${txt}.`, v, ans: a(v), form: 'dec',
          corr: `${txt} = ${n(v)}`, errs: errsF(v, [{ v: dec(wrong, 3), m: 'Pense aux zéros : s’il n’y a pas de dixièmes, on écrit 0 au rang des dixièmes.' }]),
          hints: H('Écris d’abord la partie entière, puis la virgule.', 'Place chaque chiffre à son rang : dixièmes, centièmes, millièmes. Mets un 0 dans les rangs vides.', 'Exemple : 3 unités et 7 centièmes = 3,07.') };
      } },
      { id: 'dc-10', lv: [1, 2], auto: true, f(L) {
        const k = pick([10, 100, 1000]), x = dec(R(1, 9999) / pick([10, 100, 1000]), 3);
        const mul = L === 1 || R(0, 2) === 0, v = dec(mul ? x * k : x / k, 6);
        return { html: `Calculer : <span class="math">${n(x)} ${mul ? '×' : '÷'} ${n(k)}</span>`, v, ans: a(v), form: 'dec',
          corr: `${mul ? 'Multiplier' : 'Diviser'} par ${n(k)} : chaque chiffre prend une valeur ${n(k)} fois plus ${mul ? 'grande' : 'petite'}. ${n(x)} ${mul ? '×' : '÷'} ${n(k)} = ${n(v)}`,
          errs: errsF(v, [{ v: dec(mul ? x / k : x * k, 6), m: mul ? 'En multipliant par ' + n(k) + ', le nombre devient plus grand.' : 'En divisant par ' + n(k) + ', le nombre devient plus petit.' }]),
          hints: H(mul ? 'Le résultat doit être plus grand.' : 'Le résultat doit être plus petit.', `${n(k)} a ${String(k).length - 1} zéro${k > 10 ? 's' : ''} : chaque chiffre change de ${String(k).length - 1} rang${k > 10 ? 's' : ''}.`, mul ? 'Exemple : 3,47 × 100 = 347.' : 'Exemple : 52,1 ÷ 100 = 0,521.') };
      } },
      { id: 'dc-cmp', lv: [1, 2], auto: true, f(L) {
        const e = R(0, 9), d = R(1, 8), c = R(1, 9);
        const vals = L === 1 ? [e + d / 10, e + (d - 1) / 10 + c / 100, e + d / 100, e + (d + 1) / 100 + c / 1000]
          : [e + d / 10 + c / 1000, e + d / 10 + (c > 1 ? c - 1 : 0) / 100, e + (d - 1) / 10 + 9 / 100 + 9 / 1000, e + d / 100 + c / 10000];
        const vs = [...new Set(vals.map(x => dec(x, 4)))];
        const big = R(0, 1) === 0, best = big ? Math.max(...vs) : Math.min(...vs);
        return qcm(`Quel est le ${big ? 'plus grand' : 'plus petit'} de ces nombres ?`, n(best), vs.filter(x => x !== best).map(n),
          `On compare la partie entière, puis le chiffre des dixièmes, puis celui des centièmes… Le ${big ? 'plus grand' : 'plus petit'} est ${n(best)}.`,
          H('Un nombre avec plus de chiffres après la virgule n’est pas forcément plus grand.', 'Écris tous les nombres avec le même nombre de décimales en ajoutant des zéros, puis compare.', 'Exemple : 2,5 = 2,50 et 2,50 > 2,45.'));
      } },
      { id: 'dc-op', lv: [1, 2, 3], auto: true, f(L) {
        if (L === 1) { const x = dec(R(11, 999) / 10, 1), y = dec(R(101, 9999) / 100, 2), v = dec(x + y, 2);
          return { html: `Calculer : <span class="math">${n(x)} + ${n(y)}</span>`, v, ans: a(v), corr: `On aligne les virgules : ${n(x)} + ${n(y)} = ${n(v)}`,
            errs: errsF(v, [{ v: dec(x * 10 + y, 2), m: 'Aligne les virgules : les dixièmes sous les dixièmes.' }]), hints: H('Pose l’opération en colonnes.', 'Aligne les virgules, et complète par des zéros si besoin.', 'Exemple : 3,5 + 12,47 = 3,50 + 12,47 = 15,97.') }; }
        if (L === 2) { const x = R(5, 60), y = dec(R(101, x * 100 - 1) / 100, 2), v = dec(x - y, 2);
          return { html: `Calculer : <span class="math">${x} − ${n(y)}</span>`, v, ans: a(v), corr: `${x} = ${x},00, donc ${x},00 − ${n(y)} = ${n(v)}`,
            hints: H(`Écris ${x} sous la forme ${x},00.`, 'Aligne les virgules, puis soustrais en commençant par la droite.', 'Exemple : 10 − 3,25 = 10,00 − 3,25 = 6,75.') }; }
        const X = R(11, 99), small = R(0, 1) === 1, Y = R(small ? 2 : 3, 9), x = X / 10, y = small ? Y / 10 : Y, P = X * Y, nd = small ? 2 : 1, v = dec(P / 10 ** nd, 2);
        return { html: `Calculer : <span class="math">${n(x)} × ${n(y)}</span>`, v, ans: a(v), corr: `Sans les virgules : ${X} × ${Y} = ${P}. Il y a ${nd} chiffre${nd > 1 ? 's' : ''} après la virgule dans les facteurs, donc ${n(x)} × ${n(y)} = ${n(v)}`,
          errs: errsF(v, [{ v: P, m: 'N’oublie pas la virgule : compte les chiffres après la virgule dans les deux facteurs.' }]),
          hints: H('Multiplie d’abord sans t’occuper des virgules.', 'Le résultat a autant de chiffres après la virgule que les deux facteurs réunis.', 'Exemple : 2,4 × 0,3 → 24 × 3 = 72 → 0,72.') };
      } },
      { id: 'dc-frac', lv: [1, 2], auto: true, f(L) {
        const k = pick([10, 100, 1000]), num = R(1, k === 10 ? 99 : k === 100 ? 999 : 9999);
        if (L === 1) { const v = dec(num / k, 4);
          return { html: `Écrire ${F(num, k)} sous forme d’un nombre décimal.`, v, ans: a(v), form: 'dec', corr: `${F(num, k)} = ${n(num)} ${k === 10 ? 'dixièmes' : k === 100 ? 'centièmes' : 'millièmes'} = ${n(v)}`,
            errs: errsF(v, [{ v: dec(num / (k * 10), 5), m: 'Compte les zéros du dénominateur : ils indiquent le nombre de chiffres après la virgule.' }, { v: dec(num * 10 / k, 4), m: 'Compte les zéros du dénominateur : ils indiquent le nombre de chiffres après la virgule.' }]),
            hints: H(`${F(1, k)} se lit « un ${k === 10 ? 'dixième' : k === 100 ? 'centième' : 'millième'} ».`, `Il y a ${String(k).length - 1} chiffre${k > 10 ? 's' : ''} après la virgule.`, 'Exemple : 37/100 = 0,37 et 405/100 = 4,05.') }; }
        const x = dec(R(1, 99) / 100, 2), v = Math.round(x * 100);
        return { html: `Compléter : ${n(x)} = ${F('…', 100)}. Quel est le numérateur ?`, v, ans: String(v), form: 'int', corr: `${n(x)} = ${v} centièmes = ${F(v, 100)}`,
          errs: errsF(v, [{ v: Math.round(x * 10), m: 'Ici on compte en centièmes : ' + n(x) + ' × 100.' }]), hints: H('Combien de centièmes dans ce nombre ?', 'Multiplie le nombre par 100.', 'Exemple : 0,45 = 45/100.') };
      } },
      { id: 'dc-arr', lv: [2, 3], auto: true, f(L) {
        const r = L === 2 ? 0 : 1, x = dec(R(1001, 99999) / 1000, 3);
        if (Math.floor(Math.round(x * 1000) / 10 ** (2 - r)) % 10 === 0) return deci.gens[5].f(L);
        const X = Math.round(x * 1000), next = Math.floor(X / 10 ** (2 - r)) % 10, T = Math.floor(X / 10 ** (3 - r));
        const tr = T / 10 ** r, v = dec((T + (next >= 5 ? 1 : 0)) / 10 ** r, r);
        return { html: `Arrondir ${n(x)} ${r === 0 ? 'à l’unité' : 'au dixième'}.`, v, ans: a(v), form: 'dec',
          corr: `On regarde le chiffre ${r === 0 ? 'des dixièmes' : 'des centièmes'} : ${next}. ${next >= 5 ? 'Il vaut 5 ou plus : on arrondit au-dessus.' : 'Il est plus petit que 5 : on garde.'} ${n(x)} ≈ ${n(v)}`,
          errs: errsF(v, [{ v: dec(tr, r), m: 'Regarde le chiffre suivant : à partir de 5, on arrondit au-dessus.' }, { v: dec(tr + 10 ** -r, r), m: 'Le chiffre suivant est plus petit que 5 : on n’arrondit pas au-dessus.' }]),
          hints: H(`Repère le chiffre ${r === 0 ? 'des unités' : 'des dixièmes'}.`, 'Regarde le chiffre juste après : de 0 à 4 on garde, de 5 à 9 on ajoute 1.', 'Exemple : 7,46 arrondi au dixième donne 7,5.') };
      } },
      { id: 'dc-grad', lv: [1, 2], auto: true, f(L) {
        const s = L === 1 ? 0 : R(1, 20), parts = L === 1 ? 10 : pick([10, 5, 4]), i = R(1, parts - 1), v = dec(s + i / parts, 3);
        return { html: `Sur une droite graduée, l’intervalle entre ${s} et ${s + 1} est partagé en ${parts} parts égales. Un point est placé sur la ${i}<sup>e</sup> graduation après ${s}. Quelle est son abscisse ?`, v, ans: a(v), form: 'dec',
          corr: `Une graduation vaut 1 ÷ ${parts} = ${n(dec(1 / parts, 3))}. Abscisse : ${s} + ${i} × ${n(dec(1 / parts, 3))} = ${n(v)}`,
          errs: errsF(v, [{ v: dec(s + i / 10, 3), m: `Attention : l’unité est partagée en ${parts} parts, pas forcément en 10.` }]),
          hints: H('Combien vaut une graduation ?', `Une graduation vaut 1 ÷ ${parts}.`, 'Exemple : unité partagée en 4, 3 graduations après 2 → 2 + 3 × 0,25 = 2,75.') };
      } }
    ]
  };
  B.NOTIONS.unshift(deci); B.byId.deci = deci;

  /* Semaine du 20 décembre 2026 : cinq modèles de plus sur les nombres décimaux */
  deci.gens.push(
    { id: 'dc-encadr', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const k = L === 1 ? 1 : 10; let x; do { x = dec(R(1001, 99989) / 1000, 3); } while (dec(x * k, 6) === Math.floor(dec(x * k, 6)));
      const lo = dec(Math.floor(x * k) / k, 1), hi = dec(lo + 1 / k, 1);
      return { html: `Encadrer ${n(x)} ${L === 1 ? 'entre deux nombres entiers consécutifs' : 'au dixième près (entre deux nombres qui ont un seul chiffre après la virgule et qui se suivent)'}. Quel est le plus petit des deux nombres ?<br>… &lt; ${n(x)} &lt; …`, v: lo, ans: a(lo),
        corr: `${n(dec(lo, 1))} &lt; ${n(x)} &lt; ${n(hi)}. Le plus petit nombre est ${n(dec(lo, 1))}.`,
        errs: errsF(lo, [{ v: hi, m: 'On demande le plus petit des deux nombres.' }, { v: dec(Math.round(x * k) / k, 1), m: 'Il ne s’agit pas d’arrondir : on cherche le nombre juste en dessous.' }]),
        hints: H(L === 1 ? 'Regarde la partie entière.' : 'Garde un seul chiffre après la virgule, sans arrondir.', L === 1 ? 'Le plus petit entier est la partie entière du nombre.' : 'On coupe après le chiffre des dixièmes.', L === 1 ? 'Exemple : 7 &lt; 7,48 &lt; 8.' : 'Exemple : 7,4 &lt; 7,48 &lt; 7,5.') };
    } },
    { id: 'dc-ordre', cls: '6e', lv: [2], auto: true, f() {
      let u, d, c, vals; do { u = R(1, 9); d = R(1, 8); c = R(1, 9);
      vals = shuffle([dec(u + d / 10, 2), dec(u + d / 10 + c / 100 - (c > 5 ? 0.1 : 0), 3), dec(u + 0.0 + d / 100, 3), dec(u + d / 10 + c / 1000, 4)]);
      } while (new Set(vals).size < 4);
      const asc = vals.slice().sort((x, y) => x - y), byLen = vals.slice().sort((x, y) => String(x).length - String(y).length || x - y);
      const fmt = l => l.map(x => n(x)).join(' &lt; ');
      return qcm(`Ranger dans l’ordre croissant : ${vals.map(x => n(x)).join(' ; ')}`, fmt(asc), [fmt(byLen), fmt(asc.slice().reverse()), fmt([asc[1], asc[0], asc[2], asc[3]]), fmt([asc[0], asc[2], asc[1], asc[3]])],
        `On compare la partie entière, puis les dixièmes, puis les centièmes, puis les millièmes : ${fmt(asc)}. Un nombre qui a plus de chiffres n’est pas forcément plus grand.`,
        H('Écris tous les nombres avec le même nombre de chiffres après la virgule (ajoute des zéros).', 'Compare ensuite chiffre par chiffre, de gauche à droite.', 'Exemple : 2,5 = 2,500 et 2,45 = 2,450, donc 2,45 &lt; 2,5.'));
    } },
    { id: 'dc-monnaie', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const nb = L === 1 ? 2 : 3, prix = Array.from({ length: nb }, () => dec(R(50, 1250) / 100, 2)), tot = dec(prix.reduce((s, x) => s + x, 0), 2), bil = [10, 20, 50, 100].find(b => b > tot + 0.5), v = dec(bil - tot, 2);
      const objs = shuffle(['un cahier', 'une règle', 'un classeur', 'un stylo', 'une trousse', 'un compas']).slice(0, nb);
      return { html: `Hugo achète ${objs.map((o, i) => `${o} à ${n(prix[i])} €`).map((t, i, l) => (i === 0 ? '' : i === l.length - 1 ? ' et ' : ', ') + t).join('')}. Il paie avec un billet de ${bil} €. Combien doit-on lui rendre ?`, v, suffix: '€', ans: a(v),
        corr: `Total : ${prix.map(x => n(x)).join(' + ')} = ${n(tot)} €. Monnaie rendue : ${bil} − ${n(tot)} = ${n(v)} €.`,
        errs: errsF(v, [{ v: tot, m: 'Ça, c’est le prix total. Il faut encore calculer ce qu’on rend sur le billet.' }, { v: dec(bil - prix[0], 2), m: 'Additionne d’abord tous les prix.' }]),
        hints: H('Commence par calculer le prix total.', `Puis soustrais ce total de ${bil} €.`, 'Exemple : 3,40 € + 2,75 € = 6,15 € ; 10 − 6,15 = 3,85 €.') };
    } },
    { id: 'dc-moitie', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const t = L === 1 ? pick([['la moitié', 0.5], ['le double', 2]]) : pick([['le quart', 0.25], ['le triple', 3], ['le dixième', 0.1], ['la moitié', 0.5]]), x = dec(R(11, 999) / (L === 1 ? 10 : 100), 2), v = dec(x * t[1], 4);
      return { html: `Calculer ${t[0]} de ${n(x)}.`, v, ans: a(v),
        corr: `${t[0][0].toUpperCase() + t[0].slice(1)} de ${n(x)} : ${t[1] < 1 ? `${n(x)} ÷ ${n(1 / t[1])}` : `${n(x)} × ${t[1]}`} = ${n(v)}.`,
        errs: errsF(v, [{ v: dec(t[1] < 1 ? x * (1 / t[1]) : x / t[1], 4), m: t[1] < 1 ? 'On partage : le résultat est plus petit.' : 'On multiplie : le résultat est plus grand.' }]),
        hints: H(t[1] < 1 ? `${t[0][0].toUpperCase() + t[0].slice(1)}, c’est diviser par ${n(1 / t[1])}.` : `${t[0][0].toUpperCase() + t[0].slice(1)}, c’est multiplier par ${t[1]}.`, 'Calcule séparément la partie entière et la partie décimale.', 'Exemple : la moitié de 7,4 = 3,7.') };
    } },
    { id: 'dc-lettres', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const NOMS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
      const u = R(1, 9), d = L === 1 ? R(1, 9) : 0, c = R(1, 9), m = L === 2 ? R(1, 9) : 0, v = dec(u + d / 10 + c / 100 + m / 1000, 3);
      const parts = [`${NOMS[u]} unité${u > 1 ? 's' : ''}`]; if (d) parts.push(`${NOMS[d]} dixième${d > 1 ? 's' : ''}`); parts.push(`${NOMS[c]} centième${c > 1 ? 's' : ''}`); if (m) parts.push(`${NOMS[m]} millième${m > 1 ? 's' : ''}`);
      return { html: `Écrire en chiffres le nombre : <b>${parts.slice(0, -1).join(', ')} et ${parts[parts.length - 1]}</b>.`, v, form: 'dec', ans: a(v),
        corr: `${parts.join(', ')} : ${n(v)}.${d === 0 ? ' Il y a 0 dixième : on écrit un 0 juste après la virgule.' : ''}`,
        errs: errsF(v, [{ v: dec(u + c / 10 + m / 100, 3), m: 'Attention : il n’y a pas de dixièmes, il faut un 0 au rang des dixièmes.' }, { v: dec(u + d / 10 + c / 10, 3), m: 'Chaque rang a sa place : dixièmes, puis centièmes, puis millièmes.' }]),
        hints: H('Fais un tableau : unités, dixièmes, centièmes, millièmes.', 'Place chaque chiffre dans sa colonne, et mets 0 dans une colonne vide.', 'Exemple : trois unités et sept centièmes = 3,07.') };
    } }
  );

  B.byId.angles.gens.push(
    { id: 'an-nat', lv: [1], auto: false, f() {
      const x = pick([R(5, 85), 90, R(95, 175), 180]), good = x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : 'plat';
      const choices = ['aigu', 'droit', 'obtus', 'plat'], correct = choices.indexOf(good);
      return { type: 'qcm', html: `Un angle mesure ${x}°. Cet angle est :`, choices, correct, ans: String(correct),
        corr: `${x}° : ${good === 'aigu' ? 'moins de 90°, c’est un angle aigu' : good === 'droit' ? '90°, c’est un angle droit' : good === 'obtus' ? 'entre 90° et 180°, c’est un angle obtus' : '180°, c’est un angle plat'}.`,
        hints: H('Compare la mesure à 90° et à 180°.', 'Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.', '') };
    } }
  );
  B.byId.frac.gens.push(
    { id: 'fr-dec6', lv: [1], auto: true, f() {
      const [u, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 2], [5, 4], [7, 2], [1, 10], [9, 10]]), v = u / d;
      return { html: `Écrire ${F(u, d)} sous forme d’un nombre décimal.`, v, ans: a(v), form: 'dec', corr: `${F(u, d)} = ${u} ÷ ${d} = ${n(v)}`,
        errs: errsF(v, [{ v: dec(d / u, 4), m: `${F(u, d)} = ${u} ÷ ${d}, pas ${d} ÷ ${u}.` }]),
        hints: H(`${F(u, d)} est le quotient de ${u} par ${d}.`, `Calcule ${u} ÷ ${d}.`, 'Exemple : 3/4 = 3 ÷ 4 = 0,75.') };
    } },
    { id: 'fr-quot', lv: [1, 2], auto: true, f(L) {
      let u, d; do { u = R(1, 12); d = R(2, 12); } while (u % d === 0);
      const v = u / d;
      return { html: L === 1 ? `Quel nombre, multiplié par ${d}, donne ${u} ? Écrire la réponse sous forme de fraction.` : `Compléter : ${d} × … = ${u}. Écrire le nombre manquant sous forme de fraction.`, v, ans: `${u}/${d}`, form: 'frac',
        corr: `Le nombre qui, multiplié par ${d}, donne ${u}, est le quotient ${F(u, d)}.`,
        errs: errsF(v, [{ v: d / u, m: `On cherche ${u} ÷ ${d} : le nombre ${u} va au numérateur.` }]),
        hints: H(`On cherche ${u} ÷ ${d}.`, `Le quotient de a par b s’écrit a/b.`, 'Exemple : 7 × 3/7 = 3.') };
    } }
  );

  /* =====================================================================
     2. Classe de chaque générateur
     ===================================================================== */
  const CLASSES = {
    // Nombres décimaux (6e)
    'dc-pos': '6e', 'dc-10': '6e', 'dc-cmp': '6e', 'dc-op': '6e', 'dc-frac': '6e', 'dc-arr': '6e', 'dc-grad': '6e',
    // Nombres relatifs et priorités
    'rel-add': '5e', 'rel-mul': '4e', prio: { 2: '5e', 4: '4e' }, 'rel-cmp': '5e', 'rel-signe': '4e', 'rel-ctx': '5e', 'rel-chain': '4e',
    // Fractions
    'fr-dec6': '6e', 'fr-quot': '6e', 'fr-of': '6e', 'fr-simp': '5e', 'fr-add': { 1: '5e', 3: '4e' }, 'fr-cmp': '5e',
    'fr-mul': '4e', 'fr-pb': '4e', 'fr-prio': '4e', 'fr-reste': '4e',
    // Puissances
    'pw-calc': '4e', 'pw-10': '4e', 'pw-sci': '4e', 'pw-ctx': '4e', 'pw-prefix': '4e', 'pw-cmp': '4e', 'pw-quot': '4e', 'pw-dec': '4e',
    // Arithmétique
    'ar-div': '6e', 'ar-crit': '6e', 'ar-eucl': '6e', 'ar-prime': '5e', 'ar-vf': '5e', 'ar-ndiv': '5e', 'ar-dec': '4e', 'ar-pb': '3e',
    // Calcul littéral
    'li-sub': { 1: '5e', 2: '4e' }, 'li-model': '5e', 'li-red': '4e', 'li-prod': '4e', 'li-dev': { 1: '4e', 3: '3e' },
    'li-fac': { 2: '4e', 3: '3e' }, 'li-prog': '4e', 'li-astuce': '3e', 'li-vf': '3e',
    // Équations
    'eq-test': '5e', 'eq-1': '4e', 'eq-2': '4e', 'eq-3': '4e', 'eq-frac': '4e', 'eq-model': '4e', 'eq-dist': '4e', 'eq-pb': '4e', 'eq-4': '3e', 'eq-nsol': '3e',
    // Proportionnalité et pourcentages
    'pr-4e': '6e', 'pr-tab': '6e', 'pr-recette': '6e', 'pr-pct-of': '6e', 'pr-taux': '5e', 'pr-ratio': '5e', 'pr-cmp': '5e',
    'pr-evol': '4e', 'pr-coef': '3e', 'pr-init': '3e', 'pr-succ': '3e',
    // Fonctions (3e)
    'fo-img': '3e', 'fo-ant': '3e', 'fo-tab': '3e', 'fo-graph': '3e', 'fo-type': '3e', 'fo-expr': '3e', 'fo-ctx': '3e', 'fo-coef': '3e', 'fo-cmp': '3e', 'fo-trad': '3e', 'fo-pt': '3e',
    // Statistiques
    'st-bar': '6e', 'st-moy': '5e', 'st-freq': '5e', 'st-circ': '5e', 'st-med': '4e', 'st-pond': '4e', 'st-need': '4e', 'st-ajout': '4e', 'st-vf': '4e', 'st-etd': '3e',
    // Probabilités
    'pb-urne': '5e', 'pb-de': '5e', 'pb-qcm': '5e', 'pb-mot': '5e', 'pb-freq': '5e', 'pb-equi': '5e', 'pb-contr': '4e', 'pb-inv': '4e', 'pb-2': '3e',
    // Aires, périmètres et volumes
    'ar-plane': '6e', 'ar-inv': '6e', 'ar-vol': { 1: '6e', 2: '4e', 3: '5e' }, 'ar-prisme': '5e', 'ar-comp': '5e', 'ar-litre': '5e', 'ar-agr': '3e', 'ar-sph': '3e',
    // Conversions et vitesses
    'cv-len': '6e', 'cv-dur': '6e', 'cv-hor': '6e', 'cv-cont': '6e', 'cv-ech': '5e', 'cv-vit': '4e', 'cv-debit': '4e', 'cv-allure': '4e', 'cv-mv': '3e',
    // Pythagore (4e)
    'py-hyp': '4e', 'py-arr': '4e', 'py-rec': '4e', 'py-ctx': '4e', 'py-diag': '4e', 'py-terr': '4e', 'py-iso': '4e', 'py-cadre': '4e',
    // Thalès
    'th-calc': '4e', 'th-seg': '4e', 'th-red': '4e', 'th-ctx': '4e', 'th-pap': '3e', 'th-rec': '3e', 'th-pap2': '3e', 'th-rec2': '3e',
    // Trigonométrie (3e)
    'tr-form': '3e', 'tr-side': '3e', 'tr-angle': '3e', 'tr-ctx': '3e', 'tr-choix': '3e', 'tr-hyp': '3e', 'tr-haut': '3e', 'tr-val': '3e',
    // Angles et triangles
    'an-nat': '6e', 'an-sum': '5e', 'an-tri': '5e', 'an-par': '5e', 'an-comp': '5e', 'an-rect': '5e', 'an-para': '5e', 'an-poly': '3e',
    // Programmes en blocs
    'al-calc': '6e', 'al-loop': '6e', 'al-xy': '5e', 'al-var': '4e', 'al-cond': '4e', 'al-until': '4e', 'al-inv': '4e', 'al-reste': '4e',
    // Transformations et repérage
    'tf-sym': '5e', 'tf-trans': '4e', 'tf-rot': '4e', 'tf-mil': '4e', 'tf-pave': '4e', 'tf-dist': '3e', 'tf-homo': '3e', 'tf-homo-k': '3e', 'tf-prop': '3e'
  };
  const ORDER = ['6e', '5e', '4e', '3e'];
  for (const no of B.NOTIONS) for (const g of no.gens) if (g.cls === undefined && CLASSES[g.id] !== undefined) g.cls = CLASSES[g.id];

  /* Classe d'un générateur à un niveau de difficulté donné */
  function clsOf(g, L) {
    if (typeof g.cls === 'string') return g.cls;
    if (!g.cls) return null;
    let c = null; for (const k of [1, 2, 3, 4]) { if (g.cls[k]) c = g.cls[k]; if (k === L) break; }
    return c || g.cls[Object.keys(g.cls).sort()[0]];
  }
  /* Classes retenues : la classe choisie, et éventuellement les précédentes */
  function allowed(classe, cumul) { const i = ORDER.indexOf(classe); return i < 0 ? null : cumul ? ORDER.slice(0, i + 1) : [classe]; }
  function hasGens(no, list) { return no.gens.some(g => g.lv.some(L => list.includes(clsOf(g, L)))); }
  /* Applique le choix de l'élève à toute la banque : séries, révision du jour */
  function setClasse(classe, cumul) {
    const list = allowed(classe, cumul);
    B.setFilter(list ? (g, L) => list.includes(clsOf(g, L)) : null);
    return list;
  }
  function notionsFor(classe, cumul) { const list = allowed(classe, cumul); return list ? B.NOTIONS.filter(no => hasGens(no, list)) : B.NOTIONS.slice(); }
  function count(classe, cumul) { const list = allowed(classe, cumul); let k = 0; for (const no of B.NOTIONS) for (const g of no.gens) if (!list || g.lv.some(L => list.includes(clsOf(g, L)))) k++; return k; }

  B.CLASSES = ORDER; B.clsOf = clsOf; B.setClasse = setClasse; B.notionsFor = notionsFor; B.countFor = count;
})(typeof window !== 'undefined' ? window : globalThis);
