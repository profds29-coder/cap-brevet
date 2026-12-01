/* =====================================================================
   Cap Brevet – enrichissements hebdomadaires de l'épreuve de problèmes
   Ajoute des exercices aux six emplacements du sujet (problemes.js).
   Chaque exercice garde le barème de son emplacement, pour que le sujet
   reste noté sur 14 : géométrie 3,5 ; pourcentages 2,5 ; statistiques 2 ;
   fonctions 3 ; probabilités 1,5 ; tâche ouverte 1,5.
   Les tests (tests/test-problemes.js) vérifient la copie modèle, la copie
   vide et l'erreur reportée sur 500 sujets par exercice.
   ===================================================================== */
(function (G) {
  'use strict';
  const { R, pick, shuffle, roundTo } = G.M;
  const B = G.BANK, PB = G.PB, { n, F, a } = B;
  const M_ = s => `<span class="math">${s}</span>`;
  const PROP_GEO = ['Théorème de Pythagore', 'Réciproque du théorème de Pythagore', 'Théorème de Thalès', 'Réciproque du théorème de Thalès', 'Cosinus d’un angle aigu', 'Sinus d’un angle aigu', 'Tangente d’un angle aigu'];
  function addEx(slot, gens) {
    const sl = PB.SLOTS.find(s => s.name === slot);
    for (const g of gens) { sl.gens.push(g); G.M.setSeed(1); PB.GENS[g().id] = g; }
  }

  /* =====================================================================
     Semaine du 29 novembre 2026
     ===================================================================== */

  /* ---------------- Géométrie (3,5 points) ---------------- */
  function geoRampe() {
    const d = R(40, 90) / 10, h = R(4, 12) / 10, L = Math.sqrt(d * d + h * h), ang = Math.atan(h / d) * 180 / Math.PI;
    return { id: 'geo-r', title: 'Géométrie : la rampe d’accès', pts: 3.5, dom: 'eg',
      intro: `Pour accéder à l’entrée d’une salle, on construit une rampe [AC]. Le point A est à <b>${n(h)} m</b> au-dessus du sol, à la verticale du point B, et le point C est au sol, à <b>${n(d)} m</b> de B. Le triangle ABC est rectangle en B.${B.fig.rightTri('A', 'B', 'C', { PQ: n(h) + ' m', QS: n(d) + ' m', PS: '?' }, 'S')}`,
      parts: [
        { id: 'p1', q: '1. Calculer la longueur AC de la rampe, arrondie au centimètre (donner le résultat en m).', pts: { prop: .5, pose: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [0] }, pose: { lead: 'AC² = AB² + BC² =', exp: () => d * d + h * h, ans: `${a(h)}^2+${a(d)}^2` },
          res: { lead: 'AC ≈', exp: () => L, round: 2, unit: 'm', units: ['m', 'cm', 'm²'], ans: a(roundTo(L, 2)) },
          corr: `Dans le triangle ABC rectangle en B, d’après le théorème de Pythagore : AC² = ${n(h)}² + ${n(d)}² = ${n(roundTo(d * d + h * h, 4))}. Donc AC = √${n(roundTo(d * d + h * h, 4))} ≈ ${n(roundTo(L, 2))} m.` },
        { id: 'p2', q: '2. Calculer l’angle AĈB que fait la rampe avec le sol, arrondi au dixième de degré.', pts: { prop: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [4, 5, 6] },
          res: { lead: 'AĈB ≈', exp: () => ang, round: 1, suffix: '°', ans: a(roundTo(ang, 1)) },
          corr: `tan(AĈB) = AB ÷ BC = ${n(h)} ÷ ${n(d)}, donc AĈB ≈ ${n(roundTo(ang, 1))}°. (On pouvait aussi utiliser le sinus ou le cosinus avec AC.) ${ang <= 5 ? 'L’angle est inférieur à 5° : la rampe est accessible en fauteuil.' : 'L’angle dépasse 5° : la rampe est trop raide pour un fauteuil roulant.'}` }
      ] };
  }
  function geoCone() {
    const [t0, t1, t2] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]]), r = t0, h = t1, g = t2, V = Math.PI * r * r * h / 3;
    return { id: 'geo-c', title: 'Géométrie : le cône', pts: 3.5, dom: 'eg',
      intro: `Un cône de révolution a pour sommet S. Sa base est un disque de centre O et de rayon OA = <b>${r} cm</b>. La génératrice SA mesure <b>${g} cm</b>. Le triangle SOA est rectangle en O.${B.fig.rightTri('S', 'O', 'A', { QS: r + ' cm', PS: g + ' cm', PQ: '?' })}`,
      parts: [
        { id: 'p1', q: '1. Calculer la hauteur SO du cône.', pts: { prop: .5, pose: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [0] }, pose: { lead: 'SO² = SA² − OA² =', exp: () => g * g - r * r, ans: `${g}^2-${r}^2` },
          res: { lead: 'SO =', exp: () => h, unit: 'cm', units: ['cm', 'cm²', 'cm³'], ans: String(h) },
          corr: `Dans le triangle SOA rectangle en O, d’après le théorème de Pythagore : SA² = SO² + OA², donc SO² = ${g}² − ${r}² = ${g * g - r * r} et SO = ${h} cm.` },
        { id: 'p2', q: '2. Calculer le volume du cône, arrondi au cm³.', pts: { pose: .5, res: 1 },
          pose: { lead: 'V =', exp: V => Math.PI * r * r * V.p1 / 3, ans: `pi*${r}^2*${h}/3` },
          res: { lead: 'V ≈', exp: V => Math.PI * r * r * V.p1 / 3, round: 0, unit: 'cm³', units: ['cm³', 'cm²', 'cm'], ans: a(roundTo(V, 0)) },
          corr: `V = aire de la base × hauteur ÷ 3 = π × ${r}² × ${h} ÷ 3 = ${r * r * h / 3}π ≈ ${n(roundTo(V, 0))} cm³.` }
      ] };
  }

  /* ---------------- Pourcentages (2,5 points) ---------------- */
  function pctEvol() {
    const P = R(5, 40) * 10, [t1, t2] = pick([[25, 20], [10, 10], [20, 20], [50, 25], [20, 10], [10, 20], [25, 25], [50, 40]]), it = pick(['d’un abonnement de musique', 'd’une console de jeux', 'd’un vélo électrique', 'd’un forfait de téléphone']);
    const p1 = P * (1 + t1 / 100), p2 = p1 * (1 - t2 / 100), k = (1 + t1 / 100) * (1 - t2 / 100);
    const C = ['Plus cher qu’au départ', 'Moins cher qu’au départ', 'Au même prix qu’au départ'], c = Math.abs(k - 1) < 1e-9 ? 2 : k > 1 ? 0 : 1;
    return { id: 'pct-e', title: 'Hausse puis baisse', pts: 2.5, dom: 'nc',
      intro: `Le prix ${it} est de <b>${P} €</b>. En janvier, ce prix augmente de <b>${t1} %</b>. En juillet, le nouveau prix baisse de <b>${t2} %</b>.`,
      parts: [
        { id: 'p1', q: '1. Quel est le prix après la hausse de janvier ?', pts: { pose: .25, res: .75 }, pose: { lead: 'Calcul :', exp: () => p1, ans: `${P}*${a(1 + t1 / 100)}` },
          res: { lead: 'Prix :', exp: () => p1, suffix: '€', ans: a(p1) }, corr: `Augmenter de ${t1} %, c’est multiplier par 1 + ${t1}/100 = ${n(1 + t1 / 100)} : ${P} × ${n(1 + t1 / 100)} = ${n(p1)} €.` },
        { id: 'p2', q: '2. Quel est le prix après la baisse de juillet ?', pts: { res: .75 }, res: { lead: 'Prix :', exp: V => V.p1 * (1 - t2 / 100), suffix: '€', ans: a(roundTo(p2, 6)) },
          corr: `Baisser de ${t2} %, c’est multiplier par ${n(1 - t2 / 100)} : ${n(p1)} × ${n(1 - t2 / 100)} = ${n(roundTo(p2, 6))} €.` },
        { id: 'p3', q: '3. Au final, l’article est-il plus cher, moins cher ou au même prix qu’au départ ?', pts: { res: .75 },
          res: { lead: 'Réponse :', type: 'qcm', choices: C, correct: () => c, ans: String(c) },
          corr: `Coefficient global : ${n(1 + t1 / 100)} × ${n(1 - t2 / 100)} = ${n(roundTo(k, 6))}. ${c === 2 ? 'Il vaut 1 : on revient exactement au prix de départ, même si les deux pourcentages sont différents.' : c === 0 ? 'Il est plus grand que 1 : l’article est plus cher qu’au départ.' : 'Il est plus petit que 1 : l’article est moins cher qu’au départ, même si les deux pourcentages sont égaux.'}` }
      ] };
  }
  function pctTVA() {
    const [rate, it, m] = pick([[20, 'un casque audio', 5], [10, 'un repas au restaurant', 10], [5.5, 'un panier de courses', 20]]), k = 1 + rate / 100;
    const HT = R(10, 90) * 2, TTC = roundTo(HT * k, 6), HT2 = R(2, 15) * m, TTC2 = roundTo(HT2 * k, 6), part = rate / (100 + rate) * 100;
    return { id: 'pct-t', title: 'Prix hors taxe et TVA', pts: 2.5, dom: 'nc',
      intro: `En France, le prix payé (TTC) est égal au prix hors taxe (HT) augmenté de la TVA. Pour ${it}, le taux de TVA est de <b>${n(rate)} %</b>.`,
      parts: [
        { id: 'p1', q: `1. Le prix hors taxe est de ${HT} €. Calculer le prix TTC.`, pts: { pose: .25, res: .75 }, pose: { lead: 'Calcul :', exp: () => TTC, ans: `${HT}*${a(k)}` },
          res: { lead: 'Prix TTC :', exp: () => TTC, suffix: '€', ans: a(TTC) }, corr: `${HT} × (1 + ${n(rate)}/100) = ${HT} × ${n(k)} = ${n(TTC)} €.` },
        { id: 'p2', q: `2. Un autre achat du même type coûte ${n(TTC2)} € TTC. Quel est son prix hors taxe ?`, pts: { res: .75 }, res: { lead: 'Prix HT :', exp: () => HT2, suffix: '€', ans: String(HT2) },
          corr: `Prix TTC = prix HT × ${n(k)}, donc prix HT = ${n(TTC2)} ÷ ${n(k)} = ${HT2} €. (Attention : enlever ${n(rate)} % du prix TTC ne donne pas le prix HT.)` },
        { id: 'p3', q: '3. Quel pourcentage du prix TTC la TVA représente-t-elle ? Arrondir au dixième.', pts: { res: .75 }, res: { lead: 'Part de la TVA ≈', exp: () => part, round: 1, suffix: '%', ans: a(roundTo(part, 1)) },
          corr: `Pour un prix HT de 100 €, la TVA vaut ${n(rate)} € et le prix TTC ${n(100 + rate)} €. ${n(rate)} ÷ ${n(100 + rate)} × 100 ≈ ${n(roundTo(part, 1))} % : c’est moins que ${n(rate)} %.` }
      ] };
  }

  /* ---------------- Statistiques (2 points) ---------------- */
  function statNotes() {
    const notes = pick([[6, 8, 10, 12, 14, 16], [5, 8, 11, 13, 15, 18], [7, 9, 10, 12, 15, 17], [4, 8, 10, 12, 16, 19]]), ef = notes.map(() => R(1, 7));
    const N = ef.reduce((t, x) => t + x, 0), S = notes.reduce((t, x, i) => t + x * ef[i], 0), all = notes.flatMap((x, i) => Array(ef[i]).fill(x));
    const med = N % 2 ? all[(N - 1) / 2] : (all[N / 2 - 1] + all[N / 2]) / 2, sup = notes.reduce((t, x, i) => t + (x >= 10 ? ef[i] : 0), 0), pc = sup / N * 100;
    return { id: 'stat-n', title: 'Statistiques : les notes du contrôle', pts: 2, dom: 'df',
      intro: `Voici les notes obtenues par les élèves d’une classe à un contrôle :${B.htable('Note', notes, 'Effectif', ef)}`,
      parts: [
        { id: 'p1', q: '1. Calculer la note moyenne de la classe, arrondie au dixième.', pts: { res: .75 }, res: { lead: 'Moyenne ≈', exp: () => S / N, round: 1, ans: a(roundTo(S / N, 1)) },
          corr: `(${notes.map((x, i) => `${x} × ${ef[i]}`).join(' + ')}) ÷ ${N} = ${S} ÷ ${N} ≈ ${n(roundTo(S / N, 1))}.` },
        { id: 'p2', q: '2. Déterminer la note médiane.', pts: { res: .75 }, res: { lead: 'Médiane =', exp: () => med, ans: a(med) },
          corr: `Il y a ${N} notes. ${N % 2 ? `La médiane est la ${(N + 1) / 2}e note dans l’ordre croissant : ${n(med)}.` : `La médiane est la moyenne des ${N / 2}e et ${N / 2 + 1}e notes dans l’ordre croissant : ${n(med)}.`}` },
        { id: 'p3', q: '3. Quel pourcentage des élèves a obtenu au moins 10 ? Arrondir à l’unité.', pts: { res: .5 }, res: { lead: 'Pourcentage ≈', exp: () => pc, round: 0, suffix: '%', ans: a(roundTo(pc, 0)) },
          corr: `${sup} élèves sur ${N} ont au moins 10 : ${sup} ÷ ${N} × 100 ≈ ${n(roundTo(pc, 0))} %.` }
      ] };
  }
  function statComp() {
    let A, Bv, eA, eB; do { A = Array.from({ length: 7 }, () => R(4, 26)); Bv = Array.from({ length: 7 }, () => R(8, 20)); eA = Math.max(...A) - Math.min(...A); eB = Math.max(...Bv) - Math.min(...Bv); } while (eA === eB && R(0, 3));
    const mA = A.reduce((t, x) => t + x, 0) / 7, sB = Bv.slice().sort((x, y) => x - y), medB = sB[3];
    const C = ['Le joueur A', 'Le joueur B', 'Aucun des deux : même étendue'], c = eA < eB ? 0 : eA > eB ? 1 : 2;
    return { id: 'stat-c', title: 'Statistiques : deux joueurs', pts: 2, dom: 'df',
      intro: `Voici les points marqués par deux joueurs de basket lors de sept matchs :${B.htable('Joueur A', A, 'Joueur B', Bv)}`,
      parts: [
        { id: 'p1', q: '1. Calculer le nombre moyen de points du joueur A, arrondi au dixième.', pts: { res: .5 }, res: { lead: 'Moyenne ≈', exp: () => mA, round: 1, ans: a(roundTo(mA, 1)) },
          corr: `(${A.join(' + ')}) ÷ 7 = ${A.reduce((t, x) => t + x, 0)} ÷ 7 ≈ ${n(roundTo(mA, 1))} points.` },
        { id: 'p2', q: '2. Calculer l’étendue des points du joueur B.', pts: { res: .5 }, res: { lead: 'Étendue =', exp: () => eB, ans: String(eB) }, corr: `${sB[6]} − ${sB[0]} = ${eB}.` },
        { id: 'p3', q: '3. Déterminer la médiane des points du joueur B.', pts: { res: .5 }, res: { lead: 'Médiane =', exp: () => medB, ans: String(medB) }, corr: `Série rangée : ${sB.join(' ; ')}. La médiane est la 4e valeur : ${medB}.` },
        { id: 'p4', q: '4. L’étendue de A est ' + eA + '. Quel joueur est le plus régulier ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: C, correct: () => c, ans: String(c) },
          corr: `Étendue de A : ${eA} ; étendue de B : ${eB}. ${c === 2 ? 'Les étendues sont égales.' : `Le joueur le plus régulier est celui dont l’étendue est la plus petite : le joueur ${c === 0 ? 'A' : 'B'}.`}` }
      ] };
  }

  /* ---------------- Fonctions (3 points) ---------------- */
  function foncTaxi() {
    const k = pick([1.2, 1.5, 1.8, 2, 2.5]), b = pick([2, 2.5, 3, 3.5, 4, 5]), d = R(5, 30), d2 = R(5, 40), C = roundTo(k * d2 + b, 6);
    return { id: 'fonc-x', title: 'Fonctions : le taxi', pts: 3, dom: 'df',
      intro: `Une course de taxi coûte <b>${n(b)} €</b> de prise en charge, plus <b>${n(k)} €</b> par kilomètre parcouru. On note f(x) le prix, en €, d’une course de x km.`,
      parts: [
        { id: 'p1', q: `1. Combien coûte une course de ${d} km ?`, pts: { res: .5 }, res: { lead: 'Prix :', exp: () => k * d + b, suffix: '€', ans: a(roundTo(k * d + b, 6)) }, corr: `${n(b)} + ${n(k)} × ${d} = ${n(roundTo(k * d + b, 6))} €.` },
        { id: 'p2', q: `2. Une course a coûté ${n(C)} €. Quelle distance a été parcourue ?`, pts: { pose: .25, res: .75 }, pose: { lead: 'Calcul :', exp: () => d2, ans: `(${a(C)}-${a(b)})/${a(k)}` },
          res: { lead: 'Distance :', exp: () => d2, suffix: 'km', ans: String(d2) }, corr: `On résout ${n(k)}x + ${n(b)} = ${n(C)} : ${n(k)}x = ${n(roundTo(C - b, 6))}, donc x = ${n(roundTo(C - b, 6))} ÷ ${n(k)} = ${d2} km.` },
        { id: 'p3', q: '3. Exprimer f(x) en fonction de x.', pts: { res: 1 }, res: { lead: 'f(x) =', f: x => k * x + b, ans: `${a(k)}x+${a(b)}` }, corr: `f(x) = ${n(k)}x + ${n(b)}.` },
        { id: 'p4', q: '4. La fonction f est :', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['linéaire', 'affine, mais pas linéaire', 'ni linéaire, ni affine'], correct: () => 1, ans: '1' },
          corr: `f(x) = ${n(k)}x + ${n(b)} est de la forme ax + b avec b ≠ 0 : f est affine, mais pas linéaire. Le prix n’est pas proportionnel à la distance.` }
      ] };
  }
  function foncRect() {
    const c = R(6, 14), x0 = R(1, c - 1);
    return { id: 'fonc-r', title: 'Fonctions : l’aire d’un rectangle', pts: 3, dom: 'df',
      intro: `Un rectangle a un périmètre de <b>${2 * c} cm</b>. On note x sa largeur, en cm, et A(x) son aire, en cm².`,
      parts: [
        { id: 'p1', q: `1. Si la largeur vaut ${x0} cm, quelle est l’aire du rectangle ?`, pts: { res: .5 }, res: { lead: 'Aire :', exp: () => x0 * (c - x0), suffix: 'cm²', ans: String(x0 * (c - x0)) },
          corr: `Longueur + largeur = ${2 * c} ÷ 2 = ${c} cm, donc la longueur vaut ${c} − ${x0} = ${c - x0} cm. Aire : ${x0} × ${c - x0} = ${x0 * (c - x0)} cm².` },
        { id: 'p2', q: '2. Exprimer la longueur du rectangle en fonction de x.', pts: { res: .5 }, res: { lead: 'Longueur =', f: x => c - x, ans: `${c}-x` }, corr: `Longueur = ${c} − x.` },
        { id: 'p3', q: '3. Exprimer A(x) en fonction de x, sous forme développée.', pts: { res: 1 }, res: { lead: 'A(x) =', f: x => c * x - x * x, form: 'dev', ans: `${c}x-x^2` }, corr: `A(x) = x(${c} − x) = ${c}x − x².` },
        { id: 'p4', q: '4. La fonction A est-elle une fonction affine ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 1, ans: '1' }, corr: 'Non : A(x) contient un terme en x², elle n’est pas de la forme ax + b.' },
        { id: 'p5', q: '5. Pour quelle valeur de x le rectangle est-il un carré ?', pts: { res: .5 }, res: { lead: 'x =', exp: () => c / 2, suffix: 'cm', ans: a(c / 2) }, corr: `Il faut x = ${c} − x, soit 2x = ${c} et x = ${n(c / 2)} cm.` }
      ] };
  }

  /* ---------------- Probabilités (1,5 point) ---------------- */
  function probaDes() {
    const cnt = f => { let k = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (f(i, j)) k++; return k; };
    const s1 = R(3, 11), s2 = R(8, 11), Q3 = pick([['un double (deux fois le même nombre)', (i, j) => i === j], ['un produit pair', (i, j) => (i * j) % 2 === 0], ['deux nombres différents', (i, j) => i !== j]]);
    const c1 = cnt((i, j) => i + j === s1), c2 = cnt((i, j) => i + j >= s2), c3 = cnt(Q3[1]);
    return { id: 'proba-d', title: 'Probabilités : deux dés', pts: 1.5, dom: 'df',
      intro: 'On lance deux dés équilibrés à six faces, un rouge et un bleu. On s’intéresse aux deux nombres obtenus. Il y a 6 × 6 = 36 issues équiprobables.',
      parts: [
        { id: 'p1', q: `1. Quelle est la probabilité que la somme des deux nombres soit égale à ${s1} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => c1 / 36, ans: `${c1}/36` }, corr: `${c1} issues sur 36 donnent une somme de ${s1} : P = ${F(c1, 36)}.` },
        { id: 'p2', q: `2. Quelle est la probabilité que la somme soit supérieure ou égale à ${s2} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => c2 / 36, ans: `${c2}/36` }, corr: `On compte les sommes ${Array.from({ length: 13 - s2 }, (_, i) => s2 + i).join(', ')} : ${c2} issues sur 36, P = ${F(c2, 36)}.` },
        { id: 'p3', q: `3. Quelle est la probabilité d’obtenir ${Q3[0]} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => c3 / 36, ans: `${c3}/36` }, corr: `${c3} issues sur 36 : P = ${F(c3, 36)}.` }
      ] };
  }
  function probaCartes() {
    const Q = shuffle([['un roi', 4], ['un cœur', 8], ['une figure (valet, dame ou roi)', 12], ['une carte rouge', 16], ['un as noir', 2], ['une figure rouge', 6], ['une carte qui n’est pas un pique', 24], ['le roi de cœur', 1]]).slice(0, 3);
    return { id: 'proba-c', title: 'Probabilités : le jeu de cartes', pts: 1.5, dom: 'df',
      intro: 'Un jeu de 32 cartes contient 4 couleurs (pique et trèfle sont noirs, cœur et carreau sont rouges). Chaque couleur a 8 cartes : 7, 8, 9, 10, valet, dame, roi et as. On tire une carte au hasard.',
      parts: Q.map(([lab, k], i) => ({ id: 'p' + (i + 1), q: `${i + 1}. Quelle est la probabilité de tirer ${lab} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => k / 32, ans: `${k}/32` }, corr: `${k} carte${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''} sur 32 : P = ${F(k, 32)}.` }))
    };
  }

  /* ---------------- Tâches ouvertes (1,5 point) ---------------- */
  function openPiscine() {
    const L = R(6, 12), l = R(3, 6), p = pick([1.2, 1.4, 1.5, 1.6, 1.8]), q = pick([20, 25, 40, 50]), vol = roundTo(L * l * p, 6), lit = roundTo(vol * 1000, 6), mn = lit / q, h = mn / 60;
    return { id: 'open-pi', type: 'open', title: 'Tâche ouverte : remplir la piscine', pts: 1.5, dom: 'gm',
      intro: `Une piscine a la forme d’un pavé droit de <b>${L} m</b> de long, <b>${l} m</b> de large et <b>${n(p)} m</b> de profondeur. On la remplit avec un tuyau qui débite <b>${q} litres par minute</b>. Le remplissage commence à 8 h.<br><b>Combien d’heures faut-il pour la remplir entièrement ? Arrondir au dixième d’heure.</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'vol', label: 'Volume de la piscine', unit: 'm³', units: ['m³', 'L'], exp: () => vol },
        { key: 'lit', label: 'Volume en litres', unit: 'L', units: ['L', 'm³'], exp: V => V.vol * 1000 },
        { key: 'mn', label: 'Durée de remplissage en minutes', suffix: 'min', round: 1, exp: V => V.lit / q },
        { key: 'h', label: 'Durée de remplissage en heures', suffix: 'h', round: 1, exp: V => V.mn / 60 },
        { key: 'fond', label: 'Aire du fond (inutile ici)', unit: 'm²', units: ['m²', 'cm²'], exp: () => L * l, useless: true }
      ], final: 'h',
      model: `Volume : ${L} × ${l} × ${n(p)} = ${n(vol)} m³ = ${n(lit)} L. Durée : ${n(lit)} ÷ ${q} = ${n(roundTo(mn, 2))} min, soit ${n(roundTo(mn, 2))} ÷ 60 ≈ ${n(roundTo(h, 1))} h. L’heure de départ et l’aire du fond ne servent pas.` };
  }
  function openGouter() {
    const nb = R(18, 32), v = pick([20, 25, 30]), pr = pick([0.9, 1.2, 1.5, 1.8]), tot = nb * v, bt = Math.ceil(tot / 150 - 1e-9), cost = roundTo(bt * pr, 6);
    return { id: 'open-g', type: 'open', title: 'Tâche ouverte : le goûter de la classe', pts: 1.5, dom: 'gm',
      intro: `Pour la fête de fin d’année, une classe de <b>${nb} élèves</b> prévoit <b>${v} cL</b> de jus de fruits par élève. Le jus est vendu en bouteilles de <b>1,5 L</b>, à <b>${n(pr)} €</b> la bouteille. La fête dure 2 heures.<br><b>Combien faut-il dépenser pour le jus de fruits ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'tot', label: 'Quantité de jus nécessaire', unit: 'cL', units: ['cL', 'L', 'mL'], exp: () => tot },
        { key: 'bt', label: 'Nombre de bouteilles', suffix: 'bouteilles', exp: V => Math.ceil(V.tot / 150 - 1e-9) },
        { key: 'cost', label: 'Prix total', suffix: '€', exp: V => V.bt * pr },
        { key: 'dur', label: 'Durée de la fête en minutes (inutile ici)', suffix: 'min', exp: () => 120, useless: true }
      ], final: 'cost',
      model: `Quantité : ${nb} × ${v} = ${tot} cL = ${n(tot / 100)} L. Bouteilles : ${n(tot / 100)} ÷ 1,5 ${tot % 150 ? `≈ ${n(roundTo(tot / 150, 2))}, il en faut donc ${bt}` : `= ${bt}`}. Prix : ${bt} × ${n(pr)} = ${n(cost)} €. La durée de la fête ne sert pas.` };
  }

  addEx('Géométrie', [geoRampe, geoCone]);
  addEx('Pourcentages', [pctEvol, pctTVA]);
  addEx('Statistiques', [statNotes, statComp]);
  addEx('Fonctions', [foncTaxi, foncRect]);
  addEx('Probabilités', [probaDes, probaCartes]);
  addEx('Tâche ouverte', [openPiscine, openGouter]);
})(typeof window !== 'undefined' ? window : globalThis);
