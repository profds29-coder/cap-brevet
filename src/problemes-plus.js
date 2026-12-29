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
  const { R, pick, nz, shuffle, roundTo } = G.M;
  const B = G.BANK, PB = G.PB, { n, F, a, p } = B;
  const sup = e => `<sup>${e}</sup>`;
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

  /* =====================================================================
     Semaine du 6 décembre 2026
     ===================================================================== */

  /* ---------------- Géométrie (3,5 points) ---------------- */
  function geoPhare() {
    const d = R(30, 120), ang = R(20, 55), t = Math.tan(ang * Math.PI / 180), h = d * t, D = Math.sqrt(d * d + h * h);
    return { id: 'geo-ph', title: 'Géométrie : la hauteur du phare', pts: 3.5, dom: 'eg',
      intro: `Un bateau B se trouve à <b>${d} m</b> du pied P d’un phare vertical. Depuis le bateau, on voit le sommet S du phare sous un angle de <b>${ang}°</b> avec l’horizontale. Le triangle SPB est rectangle en P.${B.fig.rightTri('S', 'P', 'B', { QS: d + ' m', PQ: '?' }, 'S')}`,
      parts: [
        { id: 'p1', q: '1. Calculer la hauteur SP du phare, arrondie au mètre.', pts: { prop: .5, pose: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [6] }, pose: { lead: 'SP =', exp: () => h, ans: `${d}*tan(${ang})`.replace(`tan(${ang})`, a(roundTo(t, 6))) },
          res: { lead: 'SP ≈', exp: () => h, round: 0, unit: 'm', units: ['m', 'cm', 'km'], ans: a(roundTo(h, 0)) },
          corr: `Dans le triangle SPB rectangle en P : tan(SB̂P) = SP ÷ PB, donc SP = ${d} × tan(${ang}°) ≈ ${n(roundTo(h, 0))} m.` },
        { id: 'p2', q: '2. Calculer la distance SB entre le bateau et le sommet du phare, arrondie au mètre.', pts: { prop: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [0, 4, 5] },
          res: { lead: 'SB ≈', exp: V => Math.sqrt(d * d + V.p1 * V.p1), round: 0, unit: 'm', units: ['m', 'cm', 'km'], ans: a(roundTo(D, 0)) },
          corr: `D’après le théorème de Pythagore : SB² = ${d}² + SP², donc SB ≈ ${n(roundTo(D, 0))} m. (On pouvait aussi utiliser le cosinus : SB = ${d} ÷ cos(${ang}°).)` }
      ] };
  }
  function geoAgr() {
    const [u, dd] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]]), c = 4 * R(2, 6), h = 3 * R(2, 6), V = c * c * h / 3, k = u / dd, v2 = V * k ** 3;
    return { id: 'geo-ag', title: 'Géométrie : pyramide et réduction', pts: 3.5, dom: 'eg',
      intro: `Une pyramide SABCD a pour base un carré ABCD de côté <b>${c} cm</b> et pour hauteur <b>${h} cm</b>. On la coupe par un plan parallèle à sa base : on obtient une petite pyramide, réduction de la grande de rapport <b>${F(u, dd)}</b>.`,
      parts: [
        { id: 'p1', q: '1. Calculer le volume de la grande pyramide.', pts: { pose: .5, res: 1 },
          pose: { lead: 'V =', exp: () => V, ans: `${c}^2*${h}/3` },
          res: { lead: 'V =', exp: () => V, unit: 'cm³', units: ['cm³', 'cm²', 'cm'], ans: String(V) },
          corr: `V = aire de la base × hauteur ÷ 3 = ${c}² × ${h} ÷ 3 = ${V} cm³.` },
        { id: 'p2', q: '2. Calculer la longueur du côté de la base de la petite pyramide.', pts: { res: .75 },
          res: { lead: 'Côté =', exp: () => c * k, unit: 'cm', units: ['cm', 'cm²', 'cm³'], ans: a(c * k) },
          corr: `Les longueurs sont multipliées par ${F(u, dd)} : ${c} × ${F(u, dd)} = ${n(c * k)} cm.` },
        { id: 'p3', q: '3. Calculer le volume de la petite pyramide, arrondi au cm³.', pts: { res: 1.25 },
          res: { lead: 'V′ ≈', exp: V0 => V0.p1 * k ** 3, round: 0, unit: 'cm³', units: ['cm³', 'cm²', 'cm'], ans: a(roundTo(v2, 0)) },
          corr: `Dans une réduction de rapport k, les volumes sont multipliés par k³ = (${F(u, dd)})³ = ${F(u ** 3, dd ** 3)}. V′ = ${V} × ${F(u ** 3, dd ** 3)} ≈ ${n(roundTo(v2, 0))} cm³.` }
      ] };
  }

  /* ---------------- Pourcentages (2,5 points) ---------------- */
  function pctPop() {
    const P = R(20, 90) * 100, t = pick([2, 3, 4, 5, 10]), k = 1 + t / 100, p1 = P * k, p2 = p1 * k, g = (k * k - 1) * 100;
    return { id: 'pct-p', title: 'Évolution d’une population', pts: 2.5, dom: 'nc',
      intro: `Une ville compte <b>${n(P)} habitants</b> au 1er janvier 2026. On suppose que sa population augmente de <b>${t} %</b> chaque année.`,
      parts: [
        { id: 'p1', q: '1. Combien d’habitants la ville comptera-t-elle au 1er janvier 2027 ?', pts: { pose: .25, res: .5 }, pose: { lead: 'Calcul :', exp: () => p1, ans: `${P}*${a(k)}` },
          res: { lead: 'Habitants :', exp: () => p1, suffix: 'habitants', ans: a(p1) }, corr: `${n(P)} × ${n(k)} = ${n(p1)} habitants.` },
        { id: 'p2', q: '2. Et au 1er janvier 2028 ?', pts: { res: .75 }, res: { lead: 'Habitants :', exp: V => V.p1 * k, round: 0, suffix: 'habitants', ans: a(roundTo(p2, 0)) },
          corr: `${n(p1)} × ${n(k)} ≈ ${n(roundTo(p2, 0))} habitants.` },
        { id: 'p3', q: `3. Sur les deux années, la population a-t-elle augmenté de ${2 * t} % ? Calculer le pourcentage réel d’augmentation, arrondi au centième.`, pts: { res: 1 },
          res: { lead: 'Augmentation :', exp: () => g, round: 2, suffix: '%', ans: a(roundTo(g, 2)) },
          corr: `Coefficient sur deux ans : ${n(k)} × ${n(k)} = ${n(roundTo(k * k, 6))}, soit une hausse de ${n(roundTo(g, 2))} %, un peu plus que ${2 * t} %.` }
      ] };
  }
  function pctBanque() {
    const C = R(10, 60) * 50, t = pick([1, 1.5, 2, 2.5, 3]), interets = C * t / 100, nb = pick([2, 3]), Cn = C * (1 + t / 100) ** nb;
    return { id: 'pct-b', title: 'Le livret d’épargne', pts: 2.5, dom: 'nc',
      intro: `Inès place <b>${n(C)} €</b> sur un livret d’épargne qui rapporte <b>${n(t)} %</b> par an. Chaque année, les intérêts sont ajoutés au livret.`,
      parts: [
        { id: 'p1', q: '1. Combien d’intérêts Inès reçoit-elle la première année ?', pts: { res: .75 }, res: { lead: 'Intérêts :', exp: () => interets, suffix: '€', ans: a(interets) },
          corr: `${n(t)} % de ${n(C)} = ${n(C)} × ${n(t)} ÷ 100 = ${n(interets)} €.` },
        { id: 'p2', q: '2. Quelle somme y a-t-il sur le livret au bout d’un an ?', pts: { res: .5 }, res: { lead: 'Somme :', exp: V => C + V.p1, suffix: '€', ans: a(C + interets) },
          corr: `${n(C)} + ${n(interets)} = ${n(C + interets)} €.` },
        { id: 'p3', q: `3. Quelle somme y aura-t-il au bout de ${nb} ans ? Arrondir au centime.`, pts: { pose: .25, res: 1 }, pose: { lead: 'Calcul :', exp: () => Cn, ans: `${C}*${a(1 + t / 100)}^${nb}` },
          res: { lead: 'Somme :', exp: () => Cn, round: 2, suffix: '€', ans: a(roundTo(Cn, 2)) },
          corr: `Chaque année, la somme est multipliée par ${n(1 + t / 100)} : ${n(C)} × ${n(1 + t / 100)}${sup(nb)} ≈ ${n(roundTo(Cn, 2))} €.` }
      ] };
  }

  /* ---------------- Statistiques (2 points) ---------------- */
  function statMeteo() {
    const mois = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], base = [4, 5, 8, 11, 15, 18, 20, 20, 17, 13, 8, 5], T = base.map(x => x + R(-3, 3));
    const S = T.reduce((s, x) => s + x, 0), m = S / 12, s = T.slice().sort((x, y) => x - y), med = (s[5] + s[6]) / 2, et = s[11] - s[0];
    return { id: 'stat-m', title: 'Statistiques : les températures', pts: 2, dom: 'df',
      intro: `Voici les températures moyennes, en °C, relevées chaque mois dans une ville en 2025 :${B.htable('Mois', mois, 'T (°C)', T)}`,
      parts: [
        { id: 'p1', q: '1. Calculer la température moyenne sur l’année, arrondie au dixième.', pts: { res: .75 }, res: { lead: 'Moyenne ≈', exp: () => m, round: 1, suffix: '°C', ans: a(roundTo(m, 1)) },
          corr: `Somme : ${S}. Moyenne : ${S} ÷ 12 ≈ ${n(roundTo(m, 1))} °C.` },
        { id: 'p2', q: '2. Déterminer la médiane de cette série.', pts: { res: .75 }, res: { lead: 'Médiane =', exp: () => med, suffix: '°C', ans: a(med) },
          corr: `Série rangée : ${s.join(' ; ')}. 12 valeurs : la médiane est la moyenne des 6e et 7e valeurs, (${s[5]} + ${s[6]}) ÷ 2 = ${n(med)} °C.` },
        { id: 'p3', q: '3. Calculer l’étendue de cette série.', pts: { res: .5 }, res: { lead: 'Étendue =', exp: () => et, suffix: '°C', ans: String(et) }, corr: `${s[11]} − ${s[0]} = ${et} °C.` }
      ] };
  }
  function statFreq() {
    const cats = ['Bus', 'Voiture', 'Vélo', 'À pied'], N = pick([25, 50, 20]); let ef; do { ef = [R(2, Math.floor(N / 2)), R(2, Math.floor(N / 2)), R(2, Math.floor(N / 3))]; ef.push(N - ef[0] - ef[1] - ef[2]); } while (ef[3] < 2);
    const i = R(0, 3), f = ef[i] / N * 100, ang = ef[0] / N * 360;
    return { id: 'stat-f', title: 'Statistiques : venir au collège', pts: 2, dom: 'df',
      intro: `On a demandé à ${N} élèves comment ils viennent au collège :${B.htable('Moyen', cats, 'Effectif', ef)}`,
      parts: [
        { id: 'p1', q: `1. Quelle est la fréquence, en %, des élèves qui viennent « ${cats[i]} » ?`, pts: { res: .75 }, res: { lead: 'Fréquence :', exp: () => f, suffix: '%', ans: a(f) },
          corr: `${ef[i]} ÷ ${N} × 100 = ${n(f)} %.` },
        { id: 'p2', q: '2. On veut représenter cette série par un diagramme circulaire. Quelle est la mesure de l’angle du secteur « Bus » ?', pts: { res: .75 }, res: { lead: 'Angle :', exp: () => ang, suffix: '°', ans: a(ang) },
          corr: `${ef[0]} ÷ ${N} × 360 = ${n(ang)}°.` },
        { id: 'p3', q: '3. Quel pourcentage des élèves ne vient pas en voiture ?', pts: { res: .5 }, res: { lead: 'Pourcentage :', exp: () => (N - ef[1]) / N * 100, suffix: '%', ans: a((N - ef[1]) / N * 100) },
          corr: `${N} − ${ef[1]} = ${N - ef[1]} élèves, soit ${n((N - ef[1]) / N * 100)} %.` }
      ] };
  }

  /* ---------------- Fonctions (3 points) ---------------- */
  function foncForfait() {
    const pa = pick([15, 20, 25]), pu = pick([0.1, 0.2, 0.25]), x0 = R(20, 80), xs = pa / pu, xm = xs + R(10, 40);
    return { id: 'fonc-f', title: 'Fonctions : forfait téléphonique', pts: 3, dom: 'df',
      intro: `Un opérateur propose deux offres pour l’envoi de messages, x étant le nombre de messages envoyés dans le mois.<br>Offre A : un forfait illimité à <b>${pa} €</b>. Son prix est ${M_(`f(x) = ${pa}`)}.<br>Offre B : <b>${n(pu)} €</b> par message. Son prix est ${M_(`g(x) = ${n(pu)}x`)}.`,
      parts: [
        { id: 'p1', q: `1. Calculer g(${x0}).`, pts: { res: .5 }, res: { lead: `g(${x0}) =`, exp: () => pu * x0, ans: a(roundTo(pu * x0, 6)) }, corr: `g(${x0}) = ${n(pu)} × ${x0} = ${n(roundTo(pu * x0, 6))} €.` },
        { id: 'p2', q: '2. La fonction g est-elle linéaire ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 0, ans: '0' }, corr: `g(x) = ${n(pu)}x est de la forme ax : g est linéaire. Le prix est proportionnel au nombre de messages.` },
        { id: 'p3', q: '3. Pour combien de messages les deux offres coûtent-elles le même prix ?', pts: { pose: .25, res: .75 }, pose: { lead: 'Calcul :', exp: () => xs, ans: `${pa}/${a(pu)}` },
          res: { lead: 'Nombre de messages :', exp: () => xs, suffix: 'messages', ans: String(xs) }, corr: `${n(pu)}x = ${pa} ⇔ x = ${pa} ÷ ${n(pu)} = ${xs} messages.` },
        { id: 'p4', q: `4. Une personne envoie ${xm} messages par mois. Quelle offre est la plus avantageuse ?`, pts: { res: 1 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Offre A', 'Offre B', 'Les deux coûtent le même prix'], correct: () => 0, ans: '0' },
          corr: `g(${xm}) = ${n(roundTo(pu * xm, 6))} € et f(${xm}) = ${pa} €. L’offre A est la plus avantageuse.` }
      ] };
  }
  function foncChute() {
    const t0 = pick([1, 2, 3]), t1 = pick([2, 3, 4]), g = 4.9, d0 = g * t0 * t0, H = pick([20, 45, 80, 125]), tH = Math.sqrt(H / g);
    return { id: 'fonc-c', title: 'Fonctions : la chute d’une bille', pts: 3, dom: 'df',
      intro: `On lâche une bille sans vitesse. La distance parcourue, en mètres, au bout de t secondes, est donnée par ${M_('d(t) = 4,9t²')}.`,
      parts: [
        { id: 'p1', q: `1. Calculer d(${t0}).`, pts: { res: .75 }, res: { lead: `d(${t0}) =`, exp: () => d0, suffix: 'm', ans: a(roundTo(d0, 6)) }, corr: `d(${t0}) = 4,9 × ${t0}² = ${n(roundTo(d0, 6))} m.` },
        { id: 'p2', q: '2. La fonction d est-elle une fonction affine ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 1, ans: '1' }, corr: 'Non : d(t) contient t², ce n’est pas de la forme at + b.' },
        { id: 'p3', q: `3. La distance parcourue est-elle proportionnelle à la durée ? Comparer d(${t1}) et ${t1} × d(1).`, pts: { res: .75 }, res: { lead: `d(${t1}) =`, exp: () => g * t1 * t1, suffix: 'm', ans: a(roundTo(g * t1 * t1, 6)) },
          corr: `d(${t1}) = ${n(roundTo(g * t1 * t1, 6))} m, alors que ${t1} × d(1) = ${n(roundTo(t1 * g, 6))} m. Ce n’est pas proportionnel.` },
        { id: 'p4', q: `4. On lâche la bille d’une hauteur de ${H} m. Au bout de combien de secondes touche-t-elle le sol ? Arrondir au dixième.`, pts: { res: 1 }, res: { lead: 't ≈', exp: () => tH, round: 1, suffix: 's', ans: a(roundTo(tH, 1)) },
          corr: `On résout 4,9t² = ${H} : t² = ${H} ÷ 4,9 ≈ ${n(roundTo(H / g, 3))}, donc t ≈ ${n(roundTo(tH, 1))} s (t est positif).` }
      ] };
  }

  /* ---------------- Probabilités (1,5 point) ---------------- */
  function probaSac() {
    const c = R(2, 6), f = R(2, 6), m = R(1, 5), T = c + f + m;
    return { id: 'proba-s', title: 'Probabilités : le sac de bonbons', pts: 1.5, dom: 'df',
      intro: `Un sac contient ${c} bonbons à la cerise, ${f} à la fraise et ${m} à la menthe, tous de même forme. Léo prend un bonbon au hasard, sans regarder.`,
      parts: [
        { id: 'p1', q: '1. Quelle est la probabilité qu’il prenne un bonbon à la fraise ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => f / T, ans: `${f}/${T}` }, corr: `${f} bonbons à la fraise sur ${T} : P = ${F(f, T)}.` },
        { id: 'p2', q: '2. Quelle est la probabilité qu’il prenne un bonbon qui n’est pas à la menthe ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => (T - m) / T, ans: `${T - m}/${T}` }, corr: `1 − ${F(m, T)} = ${F(T - m, T)}.` },
        { id: 'p3', q: '3. Léo a mangé un bonbon à la cerise. Il en reprend un au hasard. Quelle est la probabilité qu’il soit à la cerise ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => (c - 1) / (T - 1), ans: `${c - 1}/${T - 1}` },
          corr: `Il reste ${T - 1} bonbons, dont ${c - 1} à la cerise : P = ${F(c - 1, T - 1)}.` }
      ] };
  }
  function probaTombola() {
    const N = pick([100, 200, 250, 500]), g = pick([5, 10, 20, 25]), k = pick([2, 4, 5, 10]);
    return { id: 'proba-t', title: 'Probabilités : la tombola', pts: 1.5, dom: 'df',
      intro: `Pour une fête, ${N} billets de tombola sont vendus. Parmi eux, ${g} billets sont gagnants. Chaque billet a la même chance d’être tiré.`,
      parts: [
        { id: 'p1', q: '1. Sami achète un billet. Quelle est la probabilité qu’il soit gagnant ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => g / N, ans: `${g}/${N}` }, corr: `${g} billets gagnants sur ${N} : P = ${F(g, N)}.` },
        { id: 'p2', q: '2. Quelle est la probabilité qu’il soit perdant ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => 1 - g / N, ans: `${N - g}/${N}` }, corr: `1 − ${F(g, N)} = ${F(N - g, N)}.` },
        { id: 'p3', q: `3. Les organisateurs veulent qu’un billet sur ${k} soit gagnant. Combien de billets gagnants faut-il ?`, pts: { res: .5 }, res: { lead: 'Il faut', exp: () => N / k, suffix: 'billets', ans: String(N / k) }, corr: `${N} ÷ ${k} = ${N / k} billets gagnants.` }
      ] };
  }

  /* ---------------- Tâches ouvertes (1,5 point) ---------------- */
  function openGazon() {
    const r = R(3, 8), L = R(10, 20), l = R(8, 15), m2 = pick([25, 30, 40, 50]), prix = R(12, 30), surf = L * l - Math.PI * r * r, sacs = Math.ceil(surf / m2 - 1e-9);
    return { id: 'open-gz', type: 'open', title: 'Tâche ouverte : semer le gazon', pts: 1.5, dom: 'gm',
      intro: `Un jardin rectangulaire mesure <b>${L} m</b> sur <b>${l} m</b>. Au milieu, un bassin circulaire de <b>${r} m</b> de rayon ne sera pas semé. Un sac de graines permet de semer <b>${m2} m²</b> et coûte <b>${prix} €</b>. Le jardin est entouré d’une haie de 1,5 m de haut.<br><b>Combien va coûter le gazon ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'aJ', label: 'Aire du jardin', unit: 'm²', units: ['m²', 'cm²'], exp: () => L * l },
        { key: 'aB', label: 'Aire du bassin', unit: 'm²', units: ['m²', 'cm²'], round: 2, exp: () => Math.PI * r * r },
        { key: 'aS', label: 'Aire à semer', unit: 'm²', units: ['m²', 'cm²'], round: 2, exp: V => V.aJ - V.aB },
        { key: 'nS', label: 'Nombre de sacs', suffix: 'sacs', exp: V => Math.ceil(V.aS / m2 - 1e-9) },
        { key: 'cost', label: 'Prix total', suffix: '€', exp: V => V.nS * prix },
        { key: 'per', label: 'Périmètre du jardin (inutile ici)', unit: 'm', units: ['m', 'cm'], exp: () => 2 * (L + l), useless: true }
      ], final: 'cost',
      model: `Jardin : ${L} × ${l} = ${L * l} m². Bassin : π × ${r}² ≈ ${n(roundTo(Math.PI * r * r, 2))} m². À semer : ≈ ${n(roundTo(surf, 2))} m². Sacs : ${n(roundTo(surf, 2))} ÷ ${m2} ≈ ${n(roundTo(surf / m2, 2))}, il en faut ${sacs}. Prix : ${sacs} × ${prix} = ${sacs * prix} €. La haie ne sert pas.` };
  }
  function openSortie() {
    const el = R(40, 110), acc = Math.ceil(el / 12), places = pick([50, 55, 60]), cars = Math.ceil((el + acc) / places), pc = pick([350, 400, 450, 500]), entree = pick([6, 8, 10, 12]);
    const tot = cars * pc + el * entree, parEl = Math.ceil(tot / el * 100 - 1e-9) / 100;
    return { id: 'open-so', type: 'open', title: 'Tâche ouverte : la sortie scolaire', pts: 1.5, dom: 'gm',
      intro: `<b>${el} élèves</b> partent en sortie au musée avec <b>${acc} accompagnateurs</b>. Les cars ont <b>${places} places</b> et coûtent <b>${pc} €</b> chacun. L’entrée du musée coûte <b>${entree} €</b> par élève (gratuite pour les accompagnateurs). Le musée est à 80 km.<br><b>Combien chaque élève devra-t-il payer, si on partage le coût total entre les élèves ? Arrondir au centime supérieur.</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'pers', label: 'Nombre de personnes', suffix: 'personnes', exp: () => el + acc },
        { key: 'cars', label: 'Nombre de cars', suffix: 'cars', exp: V => Math.ceil(V.pers / places - 1e-9) },
        { key: 'cCar', label: 'Coût des cars', suffix: '€', exp: V => V.cars * pc },
        { key: 'cEnt', label: 'Coût des entrées', suffix: '€', exp: () => el * entree },
        { key: 'tot', label: 'Coût total', suffix: '€', exp: V => V.cCar + V.cEnt },
        { key: 'parEl', label: 'Prix par élève', suffix: '€', round: 2, exp: V => Math.ceil(V.tot / el * 100 - 1e-9) / 100 },
        { key: 'km', label: 'Distance aller-retour (inutile ici)', suffix: 'km', exp: () => 160, useless: true }
      ], final: 'parEl',
      model: `Personnes : ${el} + ${acc} = ${el + acc}. Cars : ${el + acc} ÷ ${places} ${(el + acc) % places ? `≈ ${n(roundTo((el + acc) / places, 2))}, il en faut ${cars}` : `= ${cars}`}. Cars : ${cars} × ${pc} = ${cars * pc} €. Entrées : ${el} × ${entree} = ${el * entree} €. Total : ${tot} €. Par élève : ${tot} ÷ ${el} ≈ ${n(parEl)} €. La distance ne sert pas.` };
  }

  addEx('Géométrie', [geoPhare, geoAgr]);
  addEx('Pourcentages', [pctPop, pctBanque]);
  addEx('Statistiques', [statMeteo, statFreq]);
  addEx('Fonctions', [foncForfait, foncChute]);
  addEx('Probabilités', [probaSac, probaTombola]);
  addEx('Tâche ouverte', [openGazon, openSortie]);

  /* =====================================================================
     Semaine du 13 décembre 2026
     ===================================================================== */

  /* ---------------- Géométrie (3,5 points) ---------------- */
  function geoTriRec() {
    const [x, y, z] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = pick([1, 2, 3]), ok = R(0, 3) > 0, dz = z * k - 1 > y * k ? pick([-1, 1]) : 1;
    const AB = x * k, BC = y * k, AC = ok ? z * k : z * k + dz, air = AB * BC / 2, hh = AB * BC / AC;
    return { id: 'geo-tr', title: 'Géométrie : un triangle est-il rectangle ?', pts: 3.5, dom: 'eg',
      intro: `Un jardinier délimite un massif de fleurs triangulaire ABC avec <b>AB = ${AB} dm</b>, <b>BC = ${BC} dm</b> et <b>AC = ${AC} dm</b>.`,
      parts: [
        { id: 'p1', q: '1. Le triangle ABC est-il rectangle ?', pts: { prop: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [1] },
          res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui, il est rectangle en B', 'Non, il n’est pas rectangle'], correct: () => ok ? 0 : 1, ans: ok ? '0' : '1' },
          corr: `Le plus grand côté est [AC]. AC² = ${AC * AC} et AB² + BC² = ${AB * AB} + ${BC * BC} = ${AB * AB + BC * BC}. ${ok ? 'Les deux résultats sont égaux : d’après la réciproque du théorème de Pythagore, le triangle est rectangle en B.' : 'Les deux résultats sont différents : le triangle n’est pas rectangle (contraposée du théorème de Pythagore).'}` },
        { id: 'p2', q: `2. ${ok ? 'Calculer l’aire du massif.' : 'Le jardinier modifie le côté [AC] pour que le triangle soit rectangle en B, sans changer AB et BC. Quelle longueur doit-il donner à AC ?'}`, pts: { res: 1 },
          res: ok ? { lead: 'Aire =', exp: () => air, unit: 'dm²', units: ['dm²', 'dm', 'm²'], ans: a(air) } : { lead: 'AC =', exp: () => z * k, unit: 'dm', units: ['dm', 'cm', 'm'], ans: String(z * k) },
          corr: ok ? `Le triangle est rectangle en B : aire = AB × BC ÷ 2 = ${AB} × ${BC} ÷ 2 = ${n(air)} dm².` : `Pythagore : AC² = ${AB}² + ${BC}² = ${AB * AB + BC * BC}, donc AC = √${AB * AB + BC * BC} = ${z * k} dm.` },
        { id: 'p3', q: `3. ${ok ? 'Calculer la distance du point B à la droite (AC), arrondie au dixième de dm. On pourra utiliser l’aire du triangle.' : 'Avec cette nouvelle longueur, calculer l’aire du massif.'}`, pts: { res: 1 },
          res: ok ? { lead: 'Distance ≈', exp: V => 2 * V.p2 / AC, round: 1, unit: 'dm', units: ['dm', 'dm²', 'cm'], ans: a(roundTo(hh, 1)) } : { lead: 'Aire =', exp: () => air, unit: 'dm²', units: ['dm²', 'dm', 'm²'], ans: a(air) },
          corr: ok ? `L’aire vaut aussi AC × h ÷ 2, où h est la hauteur issue de B. Donc h = 2 × ${n(air)} ÷ ${AC} ≈ ${n(roundTo(hh, 1))} dm.` : `Le triangle est rectangle en B : aire = ${AB} × ${BC} ÷ 2 = ${n(air)} dm².` }
      ] };
  }
  function geoCuve() {
    const r = R(4, 12) / 10, h = R(8, 20) / 10, V = Math.PI * r * r * h, Lt = V * 1000, d = pick([10, 12, 15, 20, 25]), t = Lt / d;
    return { id: 'geo-cu', title: 'Géométrie : la cuve de récupération d’eau', pts: 3.5, dom: 'gm',
      intro: `Une cuve de récupération d’eau de pluie a la forme d’un cylindre de révolution de rayon <b>${n(r)} m</b> et de hauteur <b>${n(h)} m</b>. On rappelle : volume d’un cylindre = π × r² × h, et 1 m³ = 1 000 L.`,
      parts: [
        { id: 'p1', q: '1. Calculer le volume de la cuve en m³, arrondi au millième.', pts: { pose: .5, res: 1 },
          pose: { lead: 'V =', exp: () => V, ans: `pi*${a(r)}^2*${a(h)}` },
          res: { lead: 'V ≈', exp: () => V, round: 3, unit: 'm³', units: ['m³', 'm²', 'L'], ans: a(roundTo(V, 3)) },
          corr: `V = π × ${n(r)}² × ${n(h)} ≈ ${n(roundTo(V, 3))} m³.` },
        { id: 'p2', q: '2. Combien de litres d’eau la cuve peut-elle contenir ? Arrondir au litre.', pts: { res: .75 },
          res: { lead: 'Contenance ≈', exp: V0 => V0.p1 * 1000, round: 0, unit: 'L', units: ['L', 'mL', 'm³'], ans: a(roundTo(Lt, 0)) },
          corr: `1 m³ = 1 000 L, donc ${n(roundTo(V, 3))} m³ ≈ ${n(roundTo(Lt, 0))} L.` },
        { id: 'p3', q: `3. Pour arroser, on vide la cuve pleine avec une pompe qui débite ${d} L par minute. Combien de minutes faut-il pour la vider ? Arrondir à la minute.`, pts: { res: 1.25 },
          res: { lead: 'Durée ≈', exp: V0 => V0.p2 / d, round: 0, suffix: 'min', ans: a(roundTo(t, 0)) },
          corr: `${n(roundTo(Lt, 0))} ÷ ${d} ≈ ${n(roundTo(t, 0))} minutes${t >= 60 ? `, soit environ ${Math.floor(roundTo(t, 0) / 60)} h ${roundTo(t, 0) % 60} min` : ''}.` }
      ] };
  }

  /* ---------------- Pourcentages (2,5 points) ---------------- */
  function pctOffre() {
    const [txt, N, off] = pick([['le 3e offert', 3, 1], ['le 2e à moitié prix', 2, 0.5], ['le 4e offert', 4, 1], ['le 3e à moitié prix', 3, 0.5]]), P = R(4, 30), paye = P * (N - off), red = off / N * 100, t = pick([15, 20, 25, 30, 35]);
    const best = Math.abs(red - t) < 1e-9 ? 2 : red > t ? 0 : 1, obj = pick(['pot de confiture', 'paquet de café', 'tee-shirt', 'livre']);
    return { id: 'pct-o', title: 'Pourcentages : l’offre promotionnelle', pts: 2.5, dom: 'nc',
      intro: `Un ${obj} coûte <b>${P} €</b>. Le magasin A propose l’offre « <b>${N === 2 ? '1 acheté' : `${N - 1} achetés`}, ${txt}</b> ». Le magasin B vend le même article au même prix, avec <b>${t} % de réduction</b> sur chaque article.`,
      parts: [
        { id: 'p1', q: `1. Dans le magasin A, combien paie-t-on pour ${N} articles ?`, pts: { pose: .25, res: .5 },
          pose: { lead: 'Calcul :', exp: () => paye, ans: `${N - 1}*${P}+${a(1 - off)}*${P}` },
          res: { lead: 'Prix :', exp: () => paye, suffix: '€', ans: a(paye) }, corr: `${N - 1} × ${P}${off === 1 ? ' + 0' : ` + ${P} ÷ 2`} = ${n(paye)} €.` },
        { id: 'p2', q: `2. Quel pourcentage de réduction cette offre représente-t-elle sur les ${N} articles ? Arrondir au dixième.`, pts: { res: 1 },
          res: { lead: 'Réduction ≈', exp: V => (N * P - V.p1) / (N * P) * 100, round: 1, suffix: '%', ans: a(roundTo(red, 1)) },
          corr: `Sans offre : ${N} × ${P} = ${N * P} €. Économie : ${N * P} − ${n(paye)} = ${n(N * P - paye)} €. ${n(N * P - paye)} ÷ ${N * P} × 100 ≈ ${n(roundTo(red, 1))} %.` },
        { id: 'p3', q: `3. Pour acheter ${N} articles, quel magasin est le plus avantageux ?`, pts: { res: .75 },
          res: { lead: 'Réponse :', type: 'qcm', choices: ['Le magasin A', 'Le magasin B', 'Les deux se valent'], correct: () => best, ans: String(best) },
          corr: `Dans le magasin B, la réduction est de ${t} %, dans le magasin A de ${n(roundTo(red, 1))} %. ${best === 2 ? 'Les deux se valent.' : `Le magasin ${best === 0 ? 'A' : 'B'} est le plus avantageux.`} (Magasin B : ${N} × ${P} × ${n(1 - t / 100)} = ${n(roundTo(N * P * (1 - t / 100), 2))} €.)` }
      ] };
  }
  function pctEau() {
    const c1 = R(80, 200), c2 = c1 + nz(-25, 25), ev = (c2 - c1) / c1 * 100, r = pick([5, 10, 15, 20]), c3 = c2 * (1 - r / 100), pm = pick([3.5, 4, 4.2, 4.5]);
    return { id: 'pct-eau', title: 'Pourcentages : la consommation d’eau', pts: 2.5, dom: 'nc',
      intro: `Une famille a consommé <b>${c1} m³</b> d’eau en 2025 et <b>${c2} m³</b> en 2026. Le prix de l’eau est de <b>${n(pm)} €</b> par m³.`,
      parts: [
        { id: 'p1', q: '1. Combien la famille a-t-elle payé pour l’eau en 2026 ?', pts: { res: .75 },
          res: { lead: 'Prix :', exp: () => c2 * pm, suffix: '€', ans: a(roundTo(c2 * pm, 2)) }, corr: `${c2} × ${n(pm)} = ${n(roundTo(c2 * pm, 2))} €.` },
        { id: 'p2', q: '2. Calculer le pourcentage d’évolution de la consommation entre 2025 et 2026, arrondi au dixième. (Une baisse se note avec un signe −.)', pts: { res: 1 },
          res: { lead: 'Évolution ≈', exp: () => ev, round: 1, suffix: '%', ans: a(roundTo(ev, 1)) },
          corr: `(${c2} − ${c1}) ÷ ${c1} × 100 ≈ ${n(roundTo(ev, 1))} % : c’est une ${ev > 0 ? 'hausse' : 'baisse'}.` },
        { id: 'p3', q: `3. En 2027, la famille veut consommer ${r} % de moins qu’en 2026. Quelle consommation vise-t-elle ?`, pts: { res: .75 },
          res: { lead: 'Consommation :', exp: () => c3, unit: 'm³', units: ['m³', 'L', 'm²'], ans: a(roundTo(c3, 2)) },
          corr: `Baisser de ${r} %, c’est multiplier par ${n(1 - r / 100)} : ${c2} × ${n(1 - r / 100)} = ${n(roundTo(c3, 2))} m³.` }
      ] };
  }

  /* ---------------- Statistiques (2 points) ---------------- */
  function statCourse() {
    const N = pick([7, 9, 11]), t = Array.from({ length: N }, () => R(125, 185) / 10), S = t.reduce((s, x) => s + x, 0), m = S / N, s = t.slice().sort((x, y) => x - y), med = s[(N - 1) / 2];
    const lim = pick([14, 15, 16]), k = t.filter(x => x < lim).length, pc = k / N * 100;
    return { id: 'stat-100', title: 'Statistiques : le 100 mètres', pts: 2, dom: 'df',
      intro: `Voici les temps, en secondes, de ${N} élèves au 100 mètres :<br>${t.map(x => n(x)).join(' ; ')}`,
      parts: [
        { id: 'p1', q: '1. Calculer le temps moyen, arrondi au centième.', pts: { res: .75 }, res: { lead: 'Moyenne ≈', exp: () => m, round: 2, suffix: 's', ans: a(roundTo(m, 2)) },
          corr: `Somme : ${n(roundTo(S, 2))}. Moyenne : ${n(roundTo(S, 2))} ÷ ${N} ≈ ${n(roundTo(m, 2))} s.` },
        { id: 'p2', q: '2. Déterminer le temps médian.', pts: { res: .75 }, res: { lead: 'Médiane =', exp: () => med, suffix: 's', ans: a(med) },
          corr: `Série rangée : ${s.map(x => n(x)).join(' ; ')}. ${N} valeurs : la médiane est la ${(N + 1) / 2}e, ${n(med)} s.` },
        { id: 'p3', q: `3. Quel pourcentage des élèves a couru en moins de ${lim} secondes ? Arrondir à l’unité.`, pts: { res: .5 }, res: { lead: 'Pourcentage ≈', exp: () => pc, round: 0, suffix: '%', ans: a(roundTo(pc, 0)) },
          corr: `${k} élève${k > 1 ? 's' : ''} sur ${N} : ${k} ÷ ${N} × 100 ≈ ${n(roundTo(pc, 0))} %.` }
      ] };
  }
  function statFratrie() {
    const xs = [0, 1, 2, 3, 4], ef = [R(2, 8), R(6, 14), R(5, 12), R(1, 6), R(1, 3)], N = ef.reduce((s, x) => s + x, 0), S = xs.reduce((s, x, i) => s + x * ef[i], 0), m = S / N;
    const all = xs.flatMap((x, i) => Array(ef[i]).fill(x)), med = N % 2 ? all[(N - 1) / 2] : (all[N / 2 - 1] + all[N / 2]) / 2;
    return { id: 'stat-fr', title: 'Statistiques : frères et sœurs', pts: 2, dom: 'df',
      intro: `On a demandé aux élèves d’une classe combien ils ont de frères et sœurs :${B.htable('Frères et sœurs', xs, 'Effectif', ef)}`,
      parts: [
        { id: 'p1', q: '1. Combien d’élèves ont répondu ?', pts: { res: .5 }, res: { lead: 'Effectif total :', exp: () => N, suffix: 'élèves', ans: String(N) }, corr: `${ef.join(' + ')} = ${N} élèves.` },
        { id: 'p2', q: '2. Calculer le nombre moyen de frères et sœurs, arrondi au dixième.', pts: { res: .75 },
          res: { lead: 'Moyenne ≈', exp: V => S / V.p1, round: 1, ans: a(roundTo(m, 1)) },
          corr: `(${xs.map((x, i) => `${x} × ${ef[i]}`).join(' + ')}) ÷ ${N} = ${S} ÷ ${N} ≈ ${n(roundTo(m, 1))}.` },
        { id: 'p3', q: '3. Déterminer la médiane de cette série.', pts: { res: .75 }, res: { lead: 'Médiane =', exp: () => med, ans: a(med) },
          corr: `L’effectif total est ${N}. ${N % 2 ? `La médiane est la ${(N + 1) / 2}e valeur` : `La médiane est la moyenne des ${N / 2}e et ${N / 2 + 1}e valeurs`}. Effectifs cumulés : ${ef.map((_, i) => ef.slice(0, i + 1).reduce((s, x) => s + x, 0)).join(', ')}. Médiane : ${n(med)}.` }
      ] };
  }

  /* ---------------- Fonctions (3 points) ---------------- */
  function foncCuve() {
    const d = pick([6, 8, 10, 12]), T = R(10, 25), V0 = d * T, t1 = R(1, T - 1), rest = d * R(1, T - 1), tr = (V0 - rest) / d;
    return { id: 'fonc-cv', title: 'Fonctions : la baignoire qui se vide', pts: 3, dom: 'df',
      intro: `Une baignoire contient <b>${V0} L</b> d’eau. On retire le bouchon : elle se vide de <b>${d} L par minute</b>. Le volume d’eau restant, en litres, au bout de t minutes est V(t) = ${V0} − ${d}t.`,
      parts: [
        { id: 'p1', q: `1. Calculer V(${t1}).`, pts: { res: .75 }, res: { lead: `V(${t1}) =`, exp: () => V0 - d * t1, suffix: 'L', ans: String(V0 - d * t1) }, corr: `V(${t1}) = ${V0} − ${d} × ${t1} = ${V0 - d * t1} L.` },
        { id: 'p2', q: '2. La fonction V est-elle linéaire ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 1, ans: '1' },
          corr: `Non : V(t) = −${d}t + ${V0} est de la forme at + b avec b ≠ 0. V est affine, mais pas linéaire.` },
        { id: 'p3', q: `3. Au bout de combien de minutes reste-t-il ${rest} L dans la baignoire ?`, pts: { res: .75 }, res: { lead: 't =', exp: () => tr, suffix: 'min', ans: String(tr) },
          corr: `On résout ${V0} − ${d}t = ${rest} : ${d}t = ${V0 - rest}, donc t = ${tr} min.` },
        { id: 'p4', q: '4. Au bout de combien de minutes la baignoire est-elle vide ?', pts: { res: 1 }, res: { lead: 't =', exp: () => T, suffix: 'min', ans: String(T) },
          corr: `On résout ${V0} − ${d}t = 0 : t = ${V0} ÷ ${d} = ${T} min.` }
      ] };
  }
  function foncTemp() {
    const c = 5 * R(-4, 8), fv = 1.8 * c + 32, f2 = 9 * R(-2, 12) + 32 + 0, c2 = (f2 - 32) / 1.8;
    return { id: 'fonc-tp', title: 'Fonctions : degrés Celsius et Fahrenheit', pts: 3, dom: 'df',
      intro: 'Aux États-Unis, on mesure la température en degrés Fahrenheit (°F). Pour convertir une température x en degrés Celsius (°C) en degrés Fahrenheit, on utilise la fonction f définie par f(x) = 1,8x + 32.',
      parts: [
        { id: 'p1', q: `1. Calculer f(${c}).`, pts: { res: .5 }, res: { lead: `f(${n(c)}) =`, exp: () => fv, suffix: '°F', ans: a(roundTo(fv, 6)) }, corr: `f(${n(c)}) = 1,8 × ${p(c)} + 32 = ${n(roundTo(fv, 6))} °F.` },
        { id: 'p2', q: '2. La température en °F est-elle proportionnelle à la température en °C ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 1, ans: '1' },
          corr: 'Non : f est une fonction affine (f(x) = 1,8x + 32), pas linéaire. Par exemple, 0 °C correspond à 32 °F, pas à 0 °F.' },
        { id: 'p3', q: `3. À Chicago, le thermomètre indique ${n(f2)} °F. Quelle est la température en °C ?`, pts: { res: 1 }, res: { lead: 'x =', exp: () => c2, suffix: '°C', ans: a(roundTo(c2, 6)) },
          corr: `On résout 1,8x + 32 = ${n(f2)} : 1,8x = ${n(f2 - 32)}, donc x = ${n(f2 - 32)} ÷ 1,8 = ${n(roundTo(c2, 6))} °C.` },
        { id: 'p4', q: '4. Pour quelle température les deux thermomètres affichent-ils le même nombre ?', pts: { res: 1 }, res: { lead: 'x =', exp: () => -40, suffix: '°', ans: '-40' },
          corr: 'On résout 1,8x + 32 = x : 0,8x = −32, donc x = −32 ÷ 0,8 = −40. −40 °C = −40 °F.' }
      ] };
  }

  /* ---------------- Probabilités (1,5 point) ---------------- */
  function probaPieceDe() {
    const f = pick([4, 6, 8, 10, 12]), tot = 2 * f, k = R(2, f - 1), nk = f - k + 1, pairs = Math.floor(f / 2);
    return { id: 'proba-pd', title: 'Probabilités : une pièce et un dé', pts: 1.5, dom: 'df',
      intro: `On lance une pièce équilibrée (pile ou face), puis un dé équilibré à <b>${f} faces</b> numérotées de 1 à ${f}.`,
      parts: [
        { id: 'p1', q: '1. Combien y a-t-il d’issues possibles ?', pts: { res: .5 }, res: { lead: 'Issues :', exp: () => tot, ans: String(tot) }, corr: `2 côtés pour la pièce et ${f} faces pour le dé : 2 × ${f} = ${tot} issues équiprobables.` },
        { id: 'p2', q: '2. Quelle est la probabilité d’obtenir « pile » et un nombre pair ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => pairs / tot, ans: `${pairs}/${tot}` },
          corr: `Issues favorables : pile avec ${Array.from({ length: pairs }, (_, i) => 2 * (i + 1)).join(', ')}, soit ${pairs} issues sur ${tot}. P = ${F(pairs, tot)}.` },
        { id: 'p3', q: `3. Quelle est la probabilité d’obtenir « face » et un nombre supérieur ou égal à ${k} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => nk / tot, ans: `${nk}/${tot}` },
          corr: `Face avec ${k}, …, ${f} : ${nk} issues sur ${tot}. P = ${F(nk, tot)}.` }
      ] };
  }
  function probaQuiz() {
    const c = pick([3, 4, 5]), q = c * c;
    return { id: 'proba-q', title: 'Probabilités : répondre au hasard', pts: 1.5, dom: 'df',
      intro: `Un quiz comporte deux questions. Pour chaque question, il y a <b>${c} réponses</b> proposées, dont une seule est juste. Sami ne connaît pas les réponses : il répond au hasard aux deux questions.`,
      parts: [
        { id: 'p1', q: '1. Quelle est la probabilité que Sami réponde juste à la première question ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => 1 / c, ans: `1/${c}` }, corr: `1 bonne réponse sur ${c} : P = ${F(1, c)}.` },
        { id: 'p2', q: '2. Quelle est la probabilité qu’il réponde juste aux deux questions ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => 1 / q, ans: `1/${q}` },
          corr: `Il y a ${c} × ${c} = ${q} façons équiprobables de répondre aux deux questions, et une seule est entièrement juste : P = ${F(1, q)}.` },
        { id: 'p3', q: '3. Quelle est la probabilité qu’il se trompe aux deux questions ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => (c - 1) ** 2 / q, ans: `${(c - 1) ** 2}/${q}` },
          corr: `${c - 1} mauvaises réponses à la première question et ${c - 1} à la seconde : ${c - 1} × ${c - 1} = ${(c - 1) ** 2} issues sur ${q}. P = ${F((c - 1) ** 2, q)}.` }
      ] };
  }

  /* ---------------- Tâches ouvertes (1,5 point) ---------------- */
  function openCloture() {
    const L = R(15, 40), l = R(10, 25), port = pick([3, 4, 5]), rl = pick([10, 20, 25]), prix = R(25, 70), pp = R(80, 250), per = 2 * (L + l), lg = per - port, nr = Math.ceil(lg / rl - 1e-9), tot = nr * prix + pp;
    return { id: 'open-cl', type: 'open', title: 'Tâche ouverte : clôturer le terrain', pts: 1.5, dom: 'gm',
      intro: `Un terrain rectangulaire mesure <b>${L} m</b> sur <b>${l} m</b>. On veut le clôturer avec du grillage, en laissant une ouverture de <b>${port} m</b> pour un portail. Le grillage est vendu en rouleaux de <b>${rl} m</b> à <b>${prix} €</b> le rouleau. Le portail coûte <b>${pp} €</b>. Sur le terrain, on va planter 12 arbres.<br><b>Combien va coûter la clôture, portail compris ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'per', label: 'Périmètre du terrain', unit: 'm', units: ['m', 'm²'], exp: () => per },
        { key: 'lg', label: 'Longueur de grillage', unit: 'm', units: ['m', 'm²'], exp: V => V.per - port },
        { key: 'nr', label: 'Nombre de rouleaux', suffix: 'rouleaux', exp: V => Math.ceil(V.lg / rl - 1e-9) },
        { key: 'cG', label: 'Prix du grillage', suffix: '€', exp: V => V.nr * prix },
        { key: 'tot', label: 'Prix total', suffix: '€', exp: V => V.cG + pp },
        { key: 'air', label: 'Aire du terrain (inutile ici)', unit: 'm²', units: ['m²', 'm'], exp: () => L * l, useless: true }
      ], final: 'tot',
      model: `Périmètre : 2 × (${L} + ${l}) = ${per} m. Grillage : ${per} − ${port} = ${lg} m. Rouleaux : ${lg} ÷ ${rl} ${lg % rl ? `≈ ${n(roundTo(lg / rl, 2))}, il en faut ${nr}` : `= ${nr}`}. Grillage : ${nr} × ${prix} = ${nr * prix} €. Total : ${nr * prix} + ${pp} = ${tot} €. L’aire et les arbres ne servent pas.` };
  }
  function openAquarium() {
    const L = R(6, 15) * 10, l = R(3, 6) * 10, h = R(4, 7) * 10, hd = h - pick([5, 10]), arr = pick([5, 8, 10, 12]), vol = L * l * hd / 1000, na = Math.ceil(vol / arr - 1e-9);
    return { id: 'open-aq', type: 'open', title: 'Tâche ouverte : remplir l’aquarium', pts: 1.5, dom: 'gm',
      intro: `Un aquarium a la forme d’un pavé droit de <b>${L} cm</b> de long, <b>${l} cm</b> de large et <b>${h} cm</b> de haut. On veut le remplir d’eau jusqu’à <b>${hd} cm</b> de hauteur, avec un seau de <b>${arr} L</b>. L’aquarium pèse 18 kg à vide. On rappelle : 1 L = 1 dm³ = 1 000 cm³.<br><b>Combien de seaux faut-il verser ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'vc', label: 'Volume d’eau en cm³', unit: 'cm³', units: ['cm³', 'cm²', 'L'], exp: () => L * l * hd },
        { key: 'vl', label: 'Volume d’eau en litres', unit: 'L', units: ['L', 'cm³', 'mL'], exp: V => V.vc / 1000 },
        { key: 'ns', label: 'Nombre de seaux', suffix: 'seaux', exp: V => Math.ceil(V.vl / arr - 1e-9) },
        { key: 'm', label: 'Masse de l’aquarium vide (inutile ici)', suffix: 'kg', exp: () => 18, useless: true }
      ], final: 'ns',
      model: `Volume d’eau : ${L} × ${l} × ${hd} = ${n(L * l * hd)} cm³, soit ${n(vol)} L. Seaux : ${n(vol)} ÷ ${arr} ${Math.abs(vol / arr - Math.round(vol / arr)) > 1e-9 ? `≈ ${n(roundTo(vol / arr, 2))}, il en faut ${na}` : `= ${na}`}. La masse de l’aquarium ne sert pas.` };
  }

  addEx('Géométrie', [geoTriRec, geoCuve]);
  addEx('Pourcentages', [pctOffre, pctEau]);
  addEx('Statistiques', [statCourse, statFratrie]);
  addEx('Fonctions', [foncCuve, foncTemp]);
  addEx('Probabilités', [probaPieceDe, probaQuiz]);
  addEx('Tâche ouverte', [openCloture, openAquarium]);

  /* =====================================================================
     Semaine du 20 décembre 2026
     ===================================================================== */

  /* ---------------- Géométrie (3,5 points) ---------------- */
  function geoRiviere() {
    const [t0, t1, t2] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), right = R(0, 2) > 0, AM = t0, MN = t1, AN = right ? t2 : t2 + 1, k = pick([3, 4, 5, 6]), AB = AM * k, BC = MN * k, AC = AN * k;
    return { id: 'geo-riv', title: 'Géométrie : la largeur de la rivière', pts: 3.5, dom: 'eg',
      intro: `Pour estimer la largeur BC d’une rivière, on a planté des piquets. Les points A, M, B sont alignés, ainsi que les points A, N, C, et les droites (MN) et (BC) sont parallèles. On a mesuré : <b>AM = ${AM} m</b>, <b>AB = ${AB} m</b>, <b>MN = ${MN} m</b> et <b>AN = ${AN} m</b>.`,
      parts: [
        { id: 'p1', q: '1. Calculer la largeur BC de la rivière.', pts: { prop: .5, pose: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [2] }, pose: { lead: 'BC =', exp: () => BC, ans: `${MN}*${AB}/${AM}` },
          res: { lead: 'BC =', exp: () => BC, unit: 'm', units: ['m', 'cm', 'km'], ans: String(BC) },
          corr: `Les droites (MN) et (BC) sont parallèles : d’après le théorème de Thalès, AM/AB = AN/AC = MN/BC, soit ${AM}/${AB} = ${MN}/BC. Donc BC = ${MN} × ${AB} ÷ ${AM} = ${BC} m.` },
        { id: 'p2', q: '2. Calculer la longueur AC.', pts: { res: 1 },
          res: { lead: 'AC =', exp: () => AC, unit: 'm', units: ['m', 'cm', 'km'], ans: String(AC) },
          corr: `AN/AC = AM/AB, donc AC = ${AN} × ${AB} ÷ ${AM} = ${AC} m.` },
        { id: 'p3', q: '3. Le triangle AMN est-il rectangle en M ?', pts: { res: .5 },
          res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => right ? 0 : 1, ans: right ? '0' : '1' },
          corr: `AN² = ${AN * AN} et AM² + MN² = ${AM * AM} + ${MN * MN} = ${AM * AM + MN * MN}. ${right ? 'Égalité : d’après la réciproque du théorème de Pythagore, AMN est rectangle en M.' : 'Pas d’égalité : AMN n’est pas rectangle.'}` }
      ] };
  }
  function geoBallon() {
    const r = R(5, 15), V = 4 / 3 * Math.PI * r ** 3, S = 4 * Math.PI * r * r, k = pick([2, 3]), V2 = V * k ** 3;
    return { id: 'geo-bal', title: 'Géométrie : le ballon', pts: 3.5, dom: 'gm',
      intro: `Un ballon a la forme d’une boule de rayon <b>${r} cm</b>. On rappelle : volume d’une boule = 4/3 × π × r³ ; aire d’une sphère = 4 × π × r².`,
      parts: [
        { id: 'p1', q: '1. Calculer le volume du ballon, arrondi au cm³.', pts: { pose: .5, res: 1 },
          pose: { lead: 'V =', exp: () => V, ans: `4/3*pi*${r}^3` },
          res: { lead: 'V ≈', exp: () => V, round: 0, unit: 'cm³', units: ['cm³', 'cm²', 'cm'], ans: a(roundTo(V, 0)) },
          corr: `V = 4/3 × π × ${r}³ ≈ ${n(roundTo(V, 0))} cm³.` },
        { id: 'p2', q: '2. Calculer l’aire de l’enveloppe du ballon, arrondie au cm².', pts: { res: .75 },
          res: { lead: 'Aire ≈', exp: () => S, round: 0, unit: 'cm²', units: ['cm²', 'cm³', 'cm'], ans: a(roundTo(S, 0)) },
          corr: `A = 4 × π × ${r}² ≈ ${n(roundTo(S, 0))} cm².` },
        { id: 'p3', q: `3. Un ballon géant a un rayon ${k} fois plus grand. Par combien son volume est-il multiplié ? En déduire son volume, arrondi au cm³.`, pts: { res: 1.25 },
          res: { lead: 'V′ ≈', exp: V0 => V0.p1 * k ** 3, round: 0, unit: 'cm³', units: ['cm³', 'cm²', 'cm'], ans: a(roundTo(V2, 0)) },
          corr: `C’est un agrandissement de rapport ${k} : les volumes sont multipliés par ${k}³ = ${k ** 3}. V′ ≈ ${n(roundTo(V, 0))} × ${k ** 3} ≈ ${n(roundTo(V2, 0))} cm³.` }
      ] };
  }

  /* ---------------- Pourcentages (2,5 points) ---------------- */
  function pctSalaire() {
    const brut = R(18, 32) * 100, c = pick([20, 22, 23, 25]), net = brut * (1 - c / 100), t = pick([2, 3, 4, 5]), net2 = net * (1 + t / 100), loy = R(12, 25) * 25, part = loy / net2 * 100;
    return { id: 'pct-sal', title: 'Pourcentages : le salaire', pts: 2.5, dom: 'nc',
      intro: `Le salaire brut mensuel de Karim est de <b>${n(brut)} €</b>. Les cotisations sociales représentent <b>${c} %</b> du salaire brut ; le salaire net est ce qui reste.`,
      parts: [
        { id: 'p1', q: '1. Calculer le salaire net de Karim.', pts: { pose: .25, res: .5 }, pose: { lead: 'Calcul :', exp: () => net, ans: `${brut}*${a(1 - c / 100)}` },
          res: { lead: 'Net =', exp: () => net, suffix: '€', ans: a(net) }, corr: `Il reste ${100 - c} % : ${n(brut)} × ${n(1 - c / 100)} = ${n(net)} €.` },
        { id: 'p2', q: `2. Son salaire net augmente de ${t} %. Quel est son nouveau salaire net ?`, pts: { res: .75 },
          res: { lead: 'Nouveau net =', exp: V => V.p1 * (1 + t / 100), round: 2, suffix: '€', ans: a(roundTo(net2, 2)) },
          corr: `${n(net)} × ${n(1 + t / 100)} = ${n(roundTo(net2, 2))} €.` },
        { id: 'p3', q: `3. Son loyer est de ${loy} €. Quel pourcentage de son nouveau salaire net représente-t-il ? Arrondir à l’unité.`, pts: { res: 1 },
          res: { lead: 'Part ≈', exp: V => loy / V.p2 * 100, round: 0, suffix: '%', ans: a(roundTo(part, 0)) },
          corr: `${loy} ÷ ${n(roundTo(net2, 2))} × 100 ≈ ${n(roundTo(part, 0))} %.` }
      ] };
  }
  function pctVote() {
    const I = R(8, 30) * 100, part = pick([60, 65, 70, 75, 80]), V = I * part / 100, nuls = R(1, 4) * 10, E = V - nuls, pA = pick([40, 45, 50, 55, 60]);
    const vA = Math.round(E * pA / 100), pI = vA / I * 100;
    return { id: 'pct-vot', title: 'Pourcentages : l’élection du conseil', pts: 2.5, dom: 'nc',
      intro: `Dans une commune, <b>${n(I)} personnes</b> sont inscrites sur les listes électorales. Lors d’une élection, <b>${part} %</b> des inscrits ont voté. Parmi les votants, <b>${nuls}</b> ont voté blanc ou nul ; les autres votes sont dits « exprimés ».`,
      parts: [
        { id: 'p1', q: '1. Combien de personnes ont voté ?', pts: { res: .75 }, res: { lead: 'Votants :', exp: () => V, suffix: 'personnes', ans: String(V) }, corr: `${part} % de ${n(I)} : ${n(I)} × ${n(part / 100)} = ${n(V)} votants.` },
        { id: 'p2', q: `2. La liste A a obtenu ${pA} % des votes exprimés. Combien de voix a-t-elle obtenues ? (Arrondir à l’unité.)`, pts: { res: .75 },
          res: { lead: 'Voix :', exp: V0 => Math.round((V0.p1 - nuls) * pA / 100), suffix: 'voix', ans: String(vA) },
          corr: `Exprimés : ${n(V)} − ${nuls} = ${n(E)}. ${pA} % de ${n(E)} : ${n(E)} × ${n(pA / 100)} = ${n(E * pA / 100)}${Number.isInteger(E * pA / 100) ? '' : `, soit ${n(vA)} voix`}.` },
        { id: 'p3', q: '3. Quel pourcentage des inscrits a voté pour la liste A ? Arrondir au dixième.', pts: { res: 1 },
          res: { lead: 'Pourcentage ≈', exp: V0 => V0.p2 / I * 100, round: 1, suffix: '%', ans: a(roundTo(pI, 1)) },
          corr: `${n(vA)} ÷ ${n(I)} × 100 ≈ ${n(roundTo(pI, 1))} %. C’est bien moins que ${pA} %, car on compte aussi ceux qui n’ont pas voté.` }
      ] };
  }

  /* ---------------- Statistiques (2 points) ---------------- */
  function statPas() {
    const N = 10, x = Array.from({ length: N }, () => R(40, 130) * 100), S = x.reduce((s, v) => s + v, 0), m = S / N, s = x.slice().sort((u, v) => u - v), med = (s[4] + s[5]) / 2, obj = pick([6000, 8000, 10000]), k = x.filter(v => v >= obj).length;
    return { id: 'stat-pas', title: 'Statistiques : le podomètre', pts: 2, dom: 'df',
      intro: `Le podomètre de Nadia a compté ses pas pendant 10 jours :<br>${x.map(v => n(v)).join(' ; ')}`,
      parts: [
        { id: 'p1', q: '1. Calculer le nombre moyen de pas par jour.', pts: { res: .75 }, res: { lead: 'Moyenne =', exp: () => m, suffix: 'pas', ans: a(m) }, corr: `Somme : ${n(S)}. Moyenne : ${n(S)} ÷ 10 = ${n(m)} pas.` },
        { id: 'p2', q: '2. Déterminer la médiane de cette série.', pts: { res: .75 }, res: { lead: 'Médiane =', exp: () => med, suffix: 'pas', ans: a(med) },
          corr: `Série rangée : ${s.map(v => n(v)).join(' ; ')}. 10 valeurs : médiane = moyenne des 5e et 6e valeurs = (${n(s[4])} + ${n(s[5])}) ÷ 2 = ${n(med)} pas.` },
        { id: 'p3', q: `3. Son objectif est de faire au moins ${n(obj)} pas par jour. Combien de jours l’a-t-elle atteint ?`, pts: { res: .5 }, res: { lead: 'Jours :', exp: () => k, suffix: 'jours', ans: String(k) },
          corr: `Valeurs supérieures ou égales à ${n(obj)} : ${k} jour${k > 1 ? 's' : ''}.` }
      ] };
  }
  function statPointure() {
    const xs = [36, 37, 38, 39, 40, 41, 42], ef = [R(1, 4), R(2, 6), R(3, 8), R(3, 8), R(2, 7), R(1, 5), R(1, 3)], N = ef.reduce((s, v) => s + v, 0), S = xs.reduce((s, v, i) => s + v * ef[i], 0), m = S / N, g = ef.slice(4).reduce((s, v) => s + v, 0), pc = g / N * 100;
    return { id: 'stat-pt', title: 'Statistiques : les pointures', pts: 2, dom: 'df',
      intro: `Un magasin de chaussures a relevé les pointures vendues dans la journée :${B.htable('Pointure', xs, 'Effectif', ef)}`,
      parts: [
        { id: 'p1', q: '1. Combien de paires ont été vendues ?', pts: { res: .5 }, res: { lead: 'Total :', exp: () => N, suffix: 'paires', ans: String(N) }, corr: `${ef.join(' + ')} = ${N} paires.` },
        { id: 'p2', q: '2. Calculer la pointure moyenne, arrondie au dixième.', pts: { res: .75 }, res: { lead: 'Moyenne ≈', exp: V => S / V.p1, round: 1, ans: a(roundTo(m, 1)) },
          corr: `(${xs.map((v, i) => `${v} × ${ef[i]}`).join(' + ')}) ÷ ${N} = ${S} ÷ ${N} ≈ ${n(roundTo(m, 1))}.` },
        { id: 'p3', q: '3. Quel pourcentage des paires vendues a une pointure de 40 ou plus ? Arrondir à l’unité.', pts: { res: .75 }, res: { lead: 'Pourcentage ≈', exp: V => g / V.p1 * 100, round: 0, suffix: '%', ans: a(roundTo(pc, 0)) },
          corr: `${ef.slice(4).join(' + ')} = ${g} paires sur ${N} : ${g} ÷ ${N} × 100 ≈ ${n(roundTo(pc, 0))} %.` }
      ] };
  }

  /* ---------------- Fonctions (3 points) ---------------- */
  function foncProg() {
    const c = R(2, 6), x0 = R(c + 1, 9), y0 = x0 * x0 - c * c, x1 = R(c + 1, 12), y1 = x1 * x1 - c * c;
    return { id: 'fonc-pg', title: 'Fonctions : un programme de calcul', pts: 3, dom: 'df',
      intro: `Voici un programme de calcul :<br>• Choisir un nombre.<br>• Lui ajouter ${c}.<br>• Multiplier le résultat par la différence entre le nombre choisi et ${c}.<br>On note f(x) le résultat obtenu quand on choisit le nombre x.`,
      parts: [
        { id: 'p1', q: `1. Quel résultat obtient-on en choisissant ${x0} ?`, pts: { res: .5 }, res: { lead: 'Résultat :', exp: () => y0, ans: String(y0) }, corr: `(${x0} + ${c}) × (${x0} − ${c}) = ${x0 + c} × ${x0 - c} = ${y0}.` },
        { id: 'p2', q: '2. Exprimer f(x) sous forme développée et réduite.', pts: { res: 1 }, res: { lead: 'f(x) =', f: x => x * x - c * c, form: 'dev', ans: `x^2-${c * c}` },
          corr: `f(x) = (x + ${c})(x − ${c}) = x² − ${c}x + ${c}x − ${c * c} = x² − ${c * c}.` },
        { id: 'p3', q: `3. Quel nombre positif faut-il choisir pour obtenir ${y1} ?`, pts: { res: 1 }, res: { lead: 'x =', exp: () => x1, ans: String(x1) },
          corr: `x² − ${c * c} = ${y1}, donc x² = ${x1 * x1} et x = ${x1} (nombre positif).` },
        { id: 'p4', q: '4. La fonction f est-elle affine ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 1, ans: '1' }, corr: `Non : f(x) = x² − ${c * c} contient x², ce n’est pas de la forme ax + b.` }
      ] };
  }
  function foncTrain() {
    const v = pick([120, 150, 180, 240, 300]), t1 = pick([0.5, 1.5, 2.5, 0.25]), D = v * R(2, 6) / 2;
    return { id: 'fonc-tr', title: 'Fonctions : le train', pts: 3, dom: 'df',
      intro: `Un train roule à la vitesse constante de <b>${v} km/h</b>. On note d(x) la distance parcourue, en km, au bout de x heures.`,
      parts: [
        { id: 'p1', q: '1. Exprimer d(x) en fonction de x.', pts: { res: .75 }, res: { lead: 'd(x) =', f: x => v * x, form: 'red', ans: `${v}x` }, corr: `Distance = vitesse × durée : d(x) = ${v}x.` },
        { id: 'p2', q: `2. Calculer d(${n(t1)}).`, pts: { res: .75 }, res: { lead: `d(${n(t1)}) =`, exp: () => v * t1, suffix: 'km', ans: a(v * t1) }, corr: `d(${n(t1)}) = ${v} × ${n(t1)} = ${n(v * t1)} km.` },
        { id: 'p3', q: `3. Combien de temps faut-il pour parcourir ${D} km ? (Réponse en heures.)`, pts: { res: 1 }, res: { lead: 'x =', exp: () => D / v, suffix: 'h', ans: a(D / v) },
          corr: `${v}x = ${D}, donc x = ${D} ÷ ${v} = ${n(D / v)} h${Number.isInteger(D / v) ? '' : `, soit ${Math.floor(D / v)} h ${Math.round((D / v % 1) * 60)} min`}.` },
        { id: 'p4', q: '4. La distance parcourue est-elle proportionnelle à la durée ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 0, ans: '0' }, corr: `Oui : d(x) = ${v}x, d est une fonction linéaire. Le coefficient ${v} est la vitesse.` }
      ] };
  }

  /* ---------------- Probabilités (1,5 point) ---------------- */
  function probaMot() {
    const w = pick(['MATHEMATIQUES', 'PROBABILITE', 'GEOMETRIE', 'STATISTIQUES', 'BREVET', 'COLLEGE']), N = w.length, cnt = ch => [...w].filter(x => x === ch).length;
    const L1 = pick([...new Set(w)].filter(ch => cnt(ch) > 1).concat([...new Set(w)]).slice(0, 3)), voy = [...w].filter(ch => 'AEIOUY'.includes(ch)).length, abs = pick(['Z', 'W', 'K', 'X'].filter(ch => !w.includes(ch)));
    return { id: 'proba-mot', title: 'Probabilités : les lettres du mot', pts: 1.5, dom: 'df',
      intro: `On écrit chaque lettre du mot <b>${w}</b> sur un carton (${N} cartons). On mélange les cartons et on en tire un au hasard.`,
      parts: [
        { id: 'p1', q: `1. Quelle est la probabilité de tirer la lettre ${L1} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => cnt(L1) / N, ans: `${cnt(L1)}/${N}` }, corr: `Il y a ${cnt(L1)} lettre${cnt(L1) > 1 ? 's' : ''} ${L1} sur ${N} : P = ${F(cnt(L1), N)}.` },
        { id: 'p2', q: '2. Quelle est la probabilité de tirer une voyelle ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => voy / N, ans: `${voy}/${N}` }, corr: `Voyelles (A, E, I, O, U, Y) : ${voy} sur ${N}. P = ${F(voy, N)}.` },
        { id: 'p3', q: `3. Quelle est la probabilité de tirer la lettre ${abs} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => 0, ans: '0' }, corr: `Il n’y a pas de ${abs} dans ${w} : c’est un événement impossible, P = 0.` }
      ] };
  }
  function probaAjout() {
    const r = R(2, 6), v = R(2, 6), j = R(2, 6), N = r + v + j, add = v + j - r;
    if (add <= 0) return probaAjout();
    return { id: 'proba-aj', title: 'Probabilités : rééquilibrer l’urne', pts: 1.5, dom: 'df',
      intro: `Une urne contient <b>${r} boules rouges</b>, <b>${v} boules vertes</b> et <b>${j} boules jaunes</b>, indiscernables au toucher. On tire une boule au hasard.`,
      parts: [
        { id: 'p1', q: '1. Quelle est la probabilité de tirer une boule rouge ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => r / N, ans: `${r}/${N}` }, corr: `${r} rouges sur ${N} boules : P = ${F(r, N)}.` },
        { id: 'p2', q: '2. Quelle est la probabilité de ne pas tirer une boule jaune ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => (N - j) / N, ans: `${N - j}/${N}` }, corr: `${r} + ${v} = ${N - j} boules ne sont pas jaunes : P = ${F(N - j, N)}.` },
        { id: 'p3', q: '3. Combien de boules rouges faut-il ajouter pour que la probabilité de tirer une rouge soit égale à 1/2 ?', pts: { res: .5 }, res: { lead: 'Il faut ajouter', exp: () => add, suffix: 'boules', ans: String(add) },
          corr: `Il faut autant de rouges que de boules d’autres couleurs (${v + j}). On ajoute ${v + j} − ${r} = ${add} boules rouges.` }
      ] };
  }

  /* ---------------- Tâches ouvertes (1,5 point) ---------------- */
  function openConfiture() {
    const fr = R(3, 8), pr = pick([0.6, 0.75, 0.8, 1]), su = fr * pr, perte = pick([10, 15, 20]), tot = (fr + su) * (1 - perte / 100), pot = pick([0.25, 0.375, 0.5]), np = Math.floor(tot / pot + 1e-9);
    return { id: 'open-cf', type: 'open', title: 'Tâche ouverte : la confiture', pts: 1.5, dom: 'gm',
      intro: `Pour faire de la confiture, on utilise <b>${fr} kg</b> de fruits et une masse de sucre égale à <b>${n(pr * 100)} %</b> de la masse des fruits. Pendant la cuisson, le mélange perd <b>${perte} %</b> de sa masse. On remplit des pots de <b>${n(pot)} kg</b> (on ne garde que les pots pleins). Les fruits ont coûté 3 € le kg.<br><b>Combien de pots pleins peut-on remplir ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'su', label: 'Masse de sucre', unit: 'kg', units: ['kg', 'g'], exp: () => su },
        { key: 'mel', label: 'Masse du mélange avant cuisson', unit: 'kg', units: ['kg', 'g'], exp: V => fr + V.su },
        { key: 'cuit', label: 'Masse après cuisson', unit: 'kg', units: ['kg', 'g'], round: 3, exp: V => V.mel * (1 - perte / 100) },
        { key: 'np', label: 'Nombre de pots pleins', suffix: 'pots', exp: V => Math.floor(V.cuit / pot + 1e-9) },
        { key: 'px', label: 'Prix des fruits (inutile ici)', suffix: '€', exp: () => 3 * fr, useless: true }
      ], final: 'np',
      model: `Sucre : ${fr} × ${n(pr)} = ${n(su)} kg. Mélange : ${fr} + ${n(su)} = ${n(fr + su)} kg. Après cuisson : ${n(fr + su)} × ${n(1 - perte / 100)} = ${n(roundTo(tot, 3))} kg. Pots : ${n(roundTo(tot, 3))} ÷ ${n(pot)} ≈ ${n(roundTo(tot / pot, 2))}, donc ${np} pots pleins. Le prix des fruits ne sert pas.` };
  }
  function openPizza() {
    const inv = R(15, 40), parts = pick([2, 3]), dec = pick([6, 8]), px = pick([9, 10, 11, 12]), seuil = 10, rem = 10, nbp = Math.ceil(inv * parts / dec - 1e-9), brut = nbp * px, tot = nbp > seuil ? brut * (1 - rem / 100) : brut;
    return { id: 'open-pz', type: 'open', title: 'Tâche ouverte : la soirée pizza', pts: 1.5, dom: 'gm',
      intro: `Pour la fête de fin d’année, <b>${inv} élèves</b> sont invités. On prévoit <b>${parts} parts</b> de pizza par élève. Chaque pizza est coupée en <b>${dec} parts</b> et coûte <b>${px} €</b>. Le pizzaiolo fait <b>${rem} % de remise</b> sur le total à partir de ${seuil + 1} pizzas achetées. La fête commence à 19 h.<br><b>Combien va coûter la commande ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'pa', label: 'Nombre de parts', suffix: 'parts', exp: () => inv * parts },
        { key: 'nb', label: 'Nombre de pizzas', suffix: 'pizzas', exp: V => Math.ceil(V.pa / dec - 1e-9) },
        { key: 'brut', label: 'Prix sans remise', suffix: '€', exp: V => V.nb * px },
        { key: 'tot', label: 'Prix à payer', suffix: '€', round: 2, exp: V => V.nb > seuil ? V.brut * (1 - rem / 100) : V.brut },
        { key: 'h', label: 'Heure de la fête (inutile ici)', suffix: 'h', exp: () => 19, useless: true }
      ], final: 'tot',
      model: `Parts : ${inv} × ${parts} = ${inv * parts}. Pizzas : ${inv * parts} ÷ ${dec} ${(inv * parts) % dec ? `≈ ${n(roundTo(inv * parts / dec, 2))}, il en faut ${nbp}` : `= ${nbp}`}. Prix : ${nbp} × ${px} = ${brut} €. ${nbp > seuil ? `Plus de ${seuil} pizzas : remise de ${rem} %, ${brut} × ${n(1 - rem / 100)} = ${n(roundTo(tot, 2))} €.` : `${nbp} pizzas seulement : pas de remise, ${brut} €.`} L’heure ne sert pas.` };
  }

  addEx('Géométrie', [geoRiviere, geoBallon]);
  addEx('Pourcentages', [pctSalaire, pctVote]);
  addEx('Statistiques', [statPas, statPointure]);
  addEx('Fonctions', [foncProg, foncTrain]);
  addEx('Probabilités', [probaMot, probaAjout]);
  addEx('Tâche ouverte', [openConfiture, openPizza]);

  /* =====================================================================
     Semaine du 27 décembre 2026
     ===================================================================== */

  /* ---------------- Géométrie (3,5 points) ---------------- */
  function geoToit() {
    const L = 2 * R(30, 60) / 10, h = R(15, 40) / 10, dm = L / 2, ch = Math.hypot(dm, h), ang = Math.atan(h / dm) / (Math.PI / 180);
    return { id: 'geo-toit', title: 'Géométrie : la charpente du toit', pts: 3.5, dom: 'eg',
      intro: `La façade d’une maison est surmontée d’un toit. Le triangle ABC représente la charpente : il est isocèle en A, avec <b>BC = ${n(L)} m</b>. Le point H est le milieu de [BC] et la hauteur du toit est <b>AH = ${n(h)} m</b>. Le triangle ABH est rectangle en H.`,
      parts: [
        { id: 'p1', q: '1. Calculer la longueur AB d’un pan de toit, arrondie au centimètre (résultat en m).', pts: { prop: .5, pose: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [0] }, pose: { lead: 'AB² = AH² + BH² =', exp: () => h * h + dm * dm, ans: `${a(h)}^2+${a(dm)}^2` },
          res: { lead: 'AB ≈', exp: () => ch, round: 2, unit: 'm', units: ['m', 'cm', 'm²'], ans: a(roundTo(ch, 2)) },
          corr: `BH = ${n(L)} ÷ 2 = ${n(dm)} m. Dans ABH rectangle en H, d’après le théorème de Pythagore : AB² = ${n(h)}² + ${n(dm)}² = ${n(roundTo(h * h + dm * dm, 4))}, donc AB ≈ ${n(roundTo(ch, 2))} m.` },
        { id: 'p2', q: '2. Calculer l’angle ABH, qui donne la pente du toit, arrondi au degré.', pts: { prop: .5, res: 1 },
          prop: { choices: PROP_GEO, ok: [4, 5, 6] },
          res: { lead: 'ABH ≈', exp: () => ang, round: 0, suffix: '°', ans: a(roundTo(ang, 0)) },
          corr: `tan(ABH) = AH ÷ BH = ${n(h)} ÷ ${n(dm)}, donc ABH ≈ ${n(roundTo(ang, 0))}°. (On pouvait aussi utiliser le cosinus ou le sinus avec AB.)` }
      ] };
  }
  function geoBassin() {
    const Lg = R(4, 10), lg = R(2, 5), pr = R(8, 20) / 10, V = Lg * lg * pr, S = Lg * lg + 2 * (Lg + lg) * pr;
    return { id: 'geo-bas', title: 'Géométrie : le bassin à carreler', pts: 3.5, dom: 'gm',
      intro: `Un bassin a la forme d’un pavé droit de <b>${Lg} m</b> de long, <b>${lg} m</b> de large et <b>${n(pr)} m</b> de profondeur.`,
      parts: [
        { id: 'p1', q: '1. Calculer le volume du bassin, en m³.', pts: { pose: .5, res: 1 },
          pose: { lead: 'V =', exp: () => V, ans: `${Lg}*${lg}*${a(pr)}` },
          res: { lead: 'V =', exp: () => V, unit: 'm³', units: ['m³', 'm²', 'L'], ans: a(roundTo(V, 6)) },
          corr: `V = ${Lg} × ${lg} × ${n(pr)} = ${n(roundTo(V, 6))} m³.` },
        { id: 'p2', q: '2. Combien de litres d’eau faut-il pour le remplir entièrement ?', pts: { res: .75 },
          res: { lead: 'Contenance =', exp: V0 => V0.p1 * 1000, unit: 'L', units: ['L', 'mL', 'm³'], ans: a(roundTo(V * 1000, 6)) },
          corr: `1 m³ = 1 000 L, donc ${n(roundTo(V, 6))} m³ = ${n(roundTo(V * 1000, 6))} L.` },
        { id: 'p3', q: '3. On veut carreler le fond et les quatre parois intérieures. Quelle surface faut-il carreler, en m² ?', pts: { res: 1.25 },
          res: { lead: 'Surface =', exp: () => S, unit: 'm²', units: ['m²', 'm³', 'm'], ans: a(roundTo(S, 6)) },
          corr: `Fond : ${Lg} × ${lg} = ${Lg * lg} m². Parois : 2 × ${Lg} × ${n(pr)} + 2 × ${lg} × ${n(pr)} = ${n(roundTo(2 * (Lg + lg) * pr, 6))} m². Total : ${n(roundTo(S, 6))} m².` }
      ] };
  }

  /* ---------------- Pourcentages (2,5 points) ---------------- */
  function pctElec() {
    const ab = R(10, 20), kwh = R(20, 60) * 10, px = R(18, 30) / 100, t = pick([5, 8, 10, 12, 15]), f1 = ab + kwh * px, px2 = px * (1 + t / 100), f2 = ab + kwh * px2, h = (f2 - f1) / f1 * 100;
    return { id: 'pct-nrj', title: 'Pourcentages : la facture d’électricité', pts: 2.5, dom: 'nc',
      intro: `Une facture d’électricité mensuelle comprend un abonnement de <b>${ab} €</b> et la consommation, facturée <b>${n(px)} €</b> le kWh. Ce mois-ci, la famille a consommé <b>${kwh} kWh</b>.`,
      parts: [
        { id: 'p1', q: '1. Calculer le montant de la facture.', pts: { pose: .25, res: .5 }, pose: { lead: 'Calcul :', exp: () => f1, ans: `${ab}+${kwh}*${a(px)}` },
          res: { lead: 'Facture =', exp: () => f1, suffix: '€', ans: a(roundTo(f1, 2)) }, corr: `${ab} + ${kwh} × ${n(px)} = ${n(roundTo(f1, 2))} €.` },
        { id: 'p2', q: `2. Le prix du kWh augmente de ${t} % (l’abonnement ne change pas). Calculer le nouveau montant de la facture, pour la même consommation. Arrondir au centime.`, pts: { res: .75 },
          res: { lead: 'Nouvelle facture ≈', exp: () => f2, round: 2, suffix: '€', ans: a(roundTo(f2, 2)) },
          corr: `Nouveau prix du kWh : ${n(px)} × ${n(1 + t / 100)} = ${n(roundTo(px2, 6))} €. Facture : ${ab} + ${kwh} × ${n(roundTo(px2, 6))} ≈ ${n(roundTo(f2, 2))} €.` },
        { id: 'p3', q: `3. De quel pourcentage la facture a-t-elle augmenté ? Arrondir au dixième. Pourquoi n’est-ce pas ${t} % ?`, pts: { res: 1 },
          res: { lead: 'Hausse ≈', exp: V => (V.p2 - V.p1) / V.p1 * 100, round: 1, suffix: '%', ans: a(roundTo(h, 1)) },
          corr: `(${n(roundTo(f2, 2))} − ${n(roundTo(f1, 2))}) ÷ ${n(roundTo(f1, 2))} × 100 ≈ ${n(roundTo(h, 1))} %. C’est moins que ${t} %, car l’abonnement n’a pas augmenté.` }
      ] };
  }
  function pctScooter() {
    const P = R(15, 40) * 100, t = pick([10, 15, 20, 25]), k = 1 - t / 100, p1 = P * k, p2 = p1 * k, g = (1 - k * k) * 100;
    return { id: 'pct-sco', title: 'Pourcentages : la valeur d’un scooter', pts: 2.5, dom: 'nc',
      intro: `Un scooter neuf coûte <b>${n(P)} €</b>. On estime que sa valeur baisse de <b>${t} %</b> chaque année.`,
      parts: [
        { id: 'p1', q: '1. Quelle est sa valeur au bout d’un an ?', pts: { pose: .25, res: .5 }, pose: { lead: 'Calcul :', exp: () => p1, ans: `${P}*${a(k)}` },
          res: { lead: 'Valeur =', exp: () => p1, suffix: '€', ans: a(p1) }, corr: `Baisser de ${t} %, c’est multiplier par ${n(k)} : ${n(P)} × ${n(k)} = ${n(p1)} €.` },
        { id: 'p2', q: '2. Quelle est sa valeur au bout de deux ans ?', pts: { res: .75 }, res: { lead: 'Valeur =', exp: V => V.p1 * k, round: 2, suffix: '€', ans: a(roundTo(p2, 2)) },
          corr: `${n(p1)} × ${n(k)} = ${n(roundTo(p2, 2))} €.` },
        { id: 'p3', q: `3. Sur deux ans, la valeur a-t-elle baissé de ${2 * t} % ? Calculer le pourcentage réel de baisse.`, pts: { res: 1 },
          res: { lead: 'Baisse =', exp: () => g, round: 2, suffix: '%', ans: a(roundTo(g, 2)) },
          corr: `Coefficient sur deux ans : ${n(k)} × ${n(k)} = ${n(roundTo(k * k, 6))}. La baisse est de ${n(roundTo(g, 2))} %, un peu moins que ${2 * t} %.` }
      ] };
  }

  /* ---------------- Statistiques (2 points) ---------------- */
  function statGlaces() {
    const mois = ['Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Sept.'], base = [80, 140, 260, 380, 360, 150], x = base.map(b => b + 10 * R(-4, 4)), S = x.reduce((s, v) => s + v, 0), m = S / 6, s = x.slice().sort((u, v) => u - v), med = (s[2] + s[3]) / 2, ete = x[3] + x[4], pc = ete / S * 100;
    return { id: 'stat-gl', title: 'Statistiques : le marchand de glaces', pts: 2, dom: 'df',
      intro: `Un marchand de glaces a noté le nombre de glaces vendues chaque mois :${B.htable('Mois', mois, 'Glaces', x)}`,
      parts: [
        { id: 'p1', q: '1. Calculer le nombre moyen de glaces vendues par mois, arrondi à l’unité.', pts: { res: .75 }, res: { lead: 'Moyenne ≈', exp: () => m, round: 0, suffix: 'glaces', ans: a(roundTo(m, 0)) },
          corr: `Total : ${n(S)}. Moyenne : ${n(S)} ÷ 6 ≈ ${n(roundTo(m, 0))} glaces.` },
        { id: 'p2', q: '2. Déterminer la médiane de cette série.', pts: { res: .75 }, res: { lead: 'Médiane =', exp: () => med, suffix: 'glaces', ans: a(med) },
          corr: `Série rangée : ${s.join(' ; ')}. 6 valeurs : médiane = (${s[2]} + ${s[3]}) ÷ 2 = ${n(med)}.` },
        { id: 'p3', q: '3. Quel pourcentage des ventes a été réalisé en juillet et août ? Arrondir à l’unité.', pts: { res: .5 }, res: { lead: 'Pourcentage ≈', exp: () => pc, round: 0, suffix: '%', ans: a(roundTo(pc, 0)) },
          corr: `${x[3]} + ${x[4]} = ${ete} glaces sur ${n(S)} : ${ete} ÷ ${n(S)} × 100 ≈ ${n(roundTo(pc, 0))} %.` }
      ] };
  }
  function statClasses() {
    const m = R(10, 13); let A, Bs; do { A = Array.from({ length: 6 }, () => m + R(-2, 2)); Bs = Array.from({ length: 6 }, () => m + R(-6, 6)); } while (Math.max(...A) - Math.min(...A) >= Math.max(...Bs) - Math.min(...Bs));
    const mA = A.reduce((s, v) => s + v, 0) / 6, mB = Bs.reduce((s, v) => s + v, 0) / 6, eB = Math.max(...Bs) - Math.min(...Bs);
    return { id: 'stat-cl', title: 'Statistiques : deux groupes', pts: 2, dom: 'df',
      intro: `Voici les notes sur 20 de deux groupes d’élèves à un même devoir :<br>Groupe A : ${A.join(' ; ')}<br>Groupe B : ${Bs.join(' ; ')}`,
      parts: [
        { id: 'p1', q: '1. Calculer la moyenne du groupe A, arrondie au dixième.', pts: { res: .5 }, res: { lead: 'Moyenne A ≈', exp: () => mA, round: 1, ans: a(roundTo(mA, 1)) }, corr: `${A.join(' + ')} = ${mA * 6} ; ${mA * 6} ÷ 6 ≈ ${n(roundTo(mA, 1))}.` },
        { id: 'p2', q: '2. Calculer la moyenne du groupe B, arrondie au dixième.', pts: { res: .5 }, res: { lead: 'Moyenne B ≈', exp: () => mB, round: 1, ans: a(roundTo(mB, 1)) }, corr: `${Bs.join(' + ')} = ${mB * 6} ; ${mB * 6} ÷ 6 ≈ ${n(roundTo(mB, 1))}.` },
        { id: 'p3', q: '3. Calculer l’étendue des notes du groupe B.', pts: { res: .5 }, res: { lead: 'Étendue =', exp: () => eB, ans: String(eB) }, corr: `${Math.max(...Bs)} − ${Math.min(...Bs)} = ${eB}.` },
        { id: 'p4', q: '4. Quel groupe a les résultats les plus homogènes (les plus regroupés) ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Le groupe A', 'Le groupe B'], correct: () => 0, ans: '0' },
          corr: `Étendue du groupe A : ${Math.max(...A) - Math.min(...A)} ; du groupe B : ${eB}. L’étendue du groupe A est plus petite : ses notes sont plus regroupées.` }
      ] };
  }

  /* ---------------- Fonctions (3 points) ---------------- */
  function foncVelo() {
    const pa = pick([2, 3, 4]), fa = pick([4, 5, 6, 8]), pb = pa + pick([1, 2]), xe = fa / (pb - pa), x1 = R(2, 8), bud = fa + pa * R(6, 15) + R(0, pa - 1), hmax = Math.floor((bud - fa) / pa);
    if (!Number.isInteger(xe)) return foncVelo();
    return { id: 'fonc-vl', title: 'Fonctions : louer un vélo', pts: 3, dom: 'df',
      intro: `Un loueur de vélos propose deux tarifs, x étant le nombre d’heures de location.<br>Tarif A : <b>${fa} €</b> de frais fixes, plus <b>${pa} €</b> par heure : f(x) = ${pa}x + ${fa}.<br>Tarif B : <b>${pb} €</b> par heure, sans frais fixes : g(x) = ${pb}x.`,
      parts: [
        { id: 'p1', q: `1. Calculer f(${x1}).`, pts: { res: .5 }, res: { lead: `f(${x1}) =`, exp: () => pa * x1 + fa, suffix: '€', ans: String(pa * x1 + fa) }, corr: `f(${x1}) = ${pa} × ${x1} + ${fa} = ${pa * x1 + fa} €.` },
        { id: 'p2', q: '2. Laquelle de ces deux fonctions est linéaire ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['f', 'g', 'Les deux', 'Aucune'], correct: () => 1, ans: '1' }, corr: `g(x) = ${pb}x est de la forme ax : g est linéaire. f est affine, mais pas linéaire.` },
        { id: 'p3', q: '3. Pour quelle durée les deux tarifs sont-ils égaux ?', pts: { res: 1 }, res: { lead: 'x =', exp: () => xe, suffix: 'h', ans: String(xe) },
          corr: `${pa}x + ${fa} = ${pb}x ⇔ ${fa} = ${pb - pa === 1 ? '' : pb - pa}x ⇔ x = ${xe} h.` },
        { id: 'p4', q: `4. Avec un budget de ${bud} €, combien d’heures entières peut-on louer au maximum avec le tarif A ?`, pts: { res: 1 }, res: { lead: 'Durée :', exp: () => hmax, suffix: 'h', ans: String(hmax) },
          corr: `${pa}x + ${fa} ≤ ${bud} ⇔ ${pa}x ≤ ${bud - fa} ⇔ x ≤ ${n(roundTo((bud - fa) / pa, 2))}. Au maximum ${hmax} heures.` }
      ] };
  }
  function foncCarre() {
    const c1 = R(2, 9), c2 = R(3, 19) / 2, y = R(5, 12) ** 2;
    return { id: 'fonc-ca', title: 'Fonctions : aire et périmètre d’un carré', pts: 3, dom: 'df',
      intro: 'Pour un carré de côté x cm, on note f(x) son aire en cm² et g(x) son périmètre en cm. Ainsi f(x) = x² et g(x) = 4x.',
      parts: [
        { id: 'p1', q: `1. Calculer f(${c1}).`, pts: { res: .5 }, res: { lead: `f(${c1}) =`, exp: () => c1 * c1, suffix: 'cm²', ans: String(c1 * c1) }, corr: `f(${c1}) = ${c1}² = ${c1 * c1} cm².` },
        { id: 'p2', q: `2. Calculer g(${n(c2)}).`, pts: { res: .5 }, res: { lead: `g(${n(c2)}) =`, exp: () => 4 * c2, suffix: 'cm', ans: a(4 * c2) }, corr: `g(${n(c2)}) = 4 × ${n(c2)} = ${n(4 * c2)} cm.` },
        { id: 'p3', q: '3. L’aire du carré est-elle proportionnelle à son côté ?', pts: { res: .5 }, res: { lead: 'Réponse :', type: 'qcm', choices: ['Oui', 'Non'], correct: () => 1, ans: '1' }, corr: 'Non : f(x) = x² n’est pas de la forme ax. Par exemple f(1) = 1 et f(2) = 4 : doubler le côté multiplie l’aire par 4.' },
        { id: 'p4', q: `4. Quel est le côté d’un carré d’aire ${y} cm² ?`, pts: { res: .75 }, res: { lead: 'x =', exp: () => Math.sqrt(y), suffix: 'cm', ans: String(Math.sqrt(y)) }, corr: `x² = ${y} et x est positif, donc x = √${y} = ${Math.sqrt(y)} cm.` },
        { id: 'p5', q: '5. Pour quelle valeur de x l’aire et le périmètre ont-ils la même valeur numérique ?', pts: { res: .75 }, res: { lead: 'x =', exp: () => 4, ans: '4' }, corr: 'x² = 4x ⇔ x(x − 4) = 0 ⇔ x = 0 ou x = 4. Un côté ne peut pas être nul : x = 4 (aire 16 cm², périmètre 16 cm).' }
      ] };
  }

  /* ---------------- Probabilités (1,5 point) ---------------- */
  function probaTirs() {
    const [u, d] = pick([[3, 4], [2, 3], [4, 5], [3, 5], [7, 10]]), w = d - u;
    return { id: 'proba-tir', title: 'Probabilités : les tirs au but', pts: 1.5, dom: 'df',
      intro: `Un joueur de football réussit un tir au but avec une probabilité de <b>${u}/${d}</b>. Il tire deux fois ; on admet que les deux tirs sont indépendants (le résultat du premier n’influence pas le second).`,
      parts: [
        { id: 'p1', q: '1. Quelle est la probabilité qu’il réussisse les deux tirs ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => u * u / (d * d), ans: `${u * u}/${d * d}` }, corr: `${F(u, d)} × ${F(u, d)} = ${F(u * u, d * d)}.` },
        { id: 'p2', q: '2. Quelle est la probabilité qu’il rate les deux tirs ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => w * w / (d * d), ans: `${w * w}/${d * d}` }, corr: `Il rate un tir avec la probabilité 1 − ${F(u, d)} = ${F(w, d)}. ${F(w, d)} × ${F(w, d)} = ${F(w * w, d * d)}.` },
        { id: 'p3', q: '3. Quelle est la probabilité qu’il réussisse au moins un tir ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => 1 - w * w / (d * d), ans: `${d * d - w * w}/${d * d}` }, corr: `« Au moins un » est le contraire de « aucun » : 1 − ${F(w * w, d * d)} = ${F(d * d - w * w, d * d)}.` }
      ] };
  }
  function probaNumeros() {
    const N = pick([12, 15, 18, 20, 24, 30]), nums = Array.from({ length: N }, (_, i) => i + 1), isP = x => x > 1 && nums.slice(1, x - 1).every(d => x % d), pairs = nums.filter(x => x % 2 === 0).length, k = pick([3, 4, 5]), mult = nums.filter(x => x % k === 0).length, pr = nums.filter(isP).length;
    return { id: 'proba-num', title: 'Probabilités : les boules numérotées', pts: 1.5, dom: 'df',
      intro: `Un sac contient <b>${N} boules</b> numérotées de 1 à ${N}, indiscernables au toucher. On tire une boule au hasard.`,
      parts: [
        { id: 'p1', q: '1. Quelle est la probabilité d’obtenir un numéro pair ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => pairs / N, ans: `${pairs}/${N}` }, corr: `${pairs} numéros pairs sur ${N} : P = ${F(pairs, N)}.` },
        { id: 'p2', q: `2. Quelle est la probabilité d’obtenir un multiple de ${k} ?`, pts: { res: .5 }, res: { lead: 'P =', exp: () => mult / N, ans: `${mult}/${N}` }, corr: `Multiples de ${k} : ${nums.filter(x => x % k === 0).join(', ')}, soit ${mult} sur ${N}. P = ${F(mult, N)}.` },
        { id: 'p3', q: '3. Quelle est la probabilité d’obtenir un nombre premier ?', pts: { res: .5 }, res: { lead: 'P =', exp: () => pr / N, ans: `${pr}/${N}` }, corr: `Nombres premiers : ${nums.filter(isP).join(', ')}, soit ${pr} sur ${N}. P = ${F(pr, N)}. (1 n’est pas premier.)` }
      ] };
  }

  /* ---------------- Tâches ouvertes (1,5 point) ---------------- */
  function openTrainVoiture() {
    const d = R(30, 90) * 10, conso = pick([5, 5.5, 6, 6.5, 7]), pl = pick([1.7, 1.8, 1.9]), peage = R(15, 60), nb = pick([3, 4, 5]), bil = R(25, 70), L = d * conso / 100, cv = L * pl + peage, ct = nb * bil, diff = Math.abs(cv - ct);
    return { id: 'open-tv', type: 'open', title: 'Tâche ouverte : train ou voiture ?', pts: 1.5, dom: 'gm',
      intro: `Une famille de <b>${nb} personnes</b> doit faire un trajet de <b>${d} km</b> (aller simple). En voiture : la voiture consomme <b>${n(conso)} L</b> aux 100 km, le carburant coûte <b>${n(pl)} €</b> le litre et le péage <b>${peage} €</b>. En train : le billet coûte <b>${bil} €</b> par personne. La voiture roule en moyenne à 100 km/h.<br><b>Quel est le moyen de transport le moins cher, et combien la famille économise-t-elle en le choisissant ? Arrondir au centime.</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'L', label: 'Carburant consommé', unit: 'L', units: ['L', 'mL'], exp: () => L },
        { key: 'cv', label: 'Coût en voiture', suffix: '€', round: 2, exp: V => V.L * pl + peage },
        { key: 'ct', label: 'Coût en train', suffix: '€', exp: () => ct },
        { key: 'diff', label: 'Économie', suffix: '€', round: 2, exp: V => Math.abs(V.cv - V.ct) },
        { key: 'h', label: 'Durée en voiture (inutile ici)', suffix: 'h', exp: () => d / 100, useless: true }
      ], final: 'diff',
      model: `Carburant : ${d} × ${n(conso)} ÷ 100 = ${n(roundTo(L, 4))} L. Voiture : ${n(roundTo(L, 4))} × ${n(pl)} + ${peage} ≈ ${n(roundTo(cv, 2))} €. Train : ${nb} × ${bil} = ${ct} €. ${cv < ct ? 'La voiture est moins chère' : 'Le train est moins cher'} ; économie ≈ ${n(roundTo(diff, 2))} €. La vitesse ne sert pas.` };
  }
  function openRando() {
    const d = R(8, 20), v = pick([3, 4, 5]), np = R(1, 3), dp = pick([10, 15, 20]), dw = d / v * 60, tot = dw + np * dp;
    return { id: 'open-rd', type: 'open', title: 'Tâche ouverte : la randonnée', pts: 1.5, dom: 'gm',
      intro: `Une classe part en randonnée sur un parcours de <b>${d} km</b>. Le groupe marche à <b>${v} km/h</b> en moyenne et fera <b>${np} pause${np > 1 ? 's' : ''}</b> de <b>${dp} minutes</b>. Le sommet est à 1 250 m d’altitude.<br><b>Combien de temps durera la randonnée, en minutes ?</b> Toute trace de recherche, même non aboutie, sera prise en compte.`,
      qty: [
        { key: 'th', label: 'Durée de marche en heures', suffix: 'h', round: 2, exp: () => d / v },
        { key: 'tm', label: 'Durée de marche en minutes', suffix: 'min', exp: V => V.th * 60 },
        { key: 'tp', label: 'Durée des pauses', suffix: 'min', exp: () => np * dp },
        { key: 'tot', label: 'Durée totale', suffix: 'min', exp: V => V.tm + V.tp },
        { key: 'alt', label: 'Altitude du sommet (inutile ici)', suffix: 'm', exp: () => 1250, useless: true }
      ], final: 'tot',
      model: `Marche : ${d} ÷ ${v} ${roundTo(d / v, 2) === d / v ? '=' : '≈'} ${n(roundTo(d / v, 2))} h, soit ${d} ÷ ${v} × 60 = ${n(dw)} min. Pauses : ${np} × ${dp} = ${np * dp} min. Total : ${n(dw)} + ${np * dp} = ${n(tot)} min${tot >= 60 ? `, soit ${Math.floor(tot / 60)} h ${tot % 60} min` : ''}. L’altitude ne sert pas.` };
  }

  addEx('Géométrie', [geoToit, geoBassin]);
  addEx('Pourcentages', [pctElec, pctScooter]);
  addEx('Statistiques', [statGlaces, statClasses]);
  addEx('Fonctions', [foncVelo, foncCarre]);
  addEx('Probabilités', [probaTirs, probaNumeros]);
  addEx('Tâche ouverte', [openTrainVoiture, openRando]);
})(typeof window !== 'undefined' ? window : globalThis);
