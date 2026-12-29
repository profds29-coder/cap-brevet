/* =====================================================================
   Cap Brevet – enrichissements hebdomadaires de la banque de questions
   Ce fichier ajoute des générateurs aux notions de notions.js, et de
   nouvelles notions. Même contrat que dans notions.js : chaque générateur
   tire ses valeurs au hasard et renvoie énoncé, réponse attendue,
   correction, indices et erreurs fréquentes. Les tests automatiques
   (tests/test-banque.js) vérifient chaque générateur sur 400 tirages.
   ===================================================================== */
(function (G) {
  'use strict';
  const { R, pick, nz, sgn, shuffle, gcd, roundTo } = G.M;
  const B = G.BANK, { n, F, FR, fa, a, p, poly, lin, linA, htable, script, SB, SBloop, TRIPLES } = B;
  const { rightTri, thalesFig, graphFig } = B.fig;
  const M_ = s => `<span class="math">${s}</span>`;
  const H = (...h) => h;
  const errsF = (v, list) => list.filter(e => e.v === undefined || Math.abs(e.v - v) > 1e-9);
  const YN = ['Oui', 'Non'];
  const UL = ['cm', 'cm²', 'cm³'];
  const pt = (x, y) => `(${n(x)} ; ${n(y)})`;
  const sup = e => `<sup>${e < 0 ? '−' + -e : e}</sup>`;
  /* QCM : la bonne réponse et jusqu'à trois distracteurs distincts, mélangés */
  function qcm(html, good, wrong, corr, hints, keep) {
    const w = [...new Set(wrong.map(String))].filter(x => x !== String(good)).slice(0, 3);
    const choices = keep ? keep : shuffle([String(good), ...w]);
    const correct = choices.indexOf(String(good));
    return { type: 'qcm', html, choices, correct, ans: String(correct), corr, hints };
  }
  function add(id, gens) { B.byId[id].gens.push(...gens); }

  /* =====================================================================
     Semaine du 22 novembre 2026
     ===================================================================== */

  /* ---------- Nouvelle notion : transformations et repérage ---------- */
  const transfo = {
    id: 'transfo', name: 'Transformations et repérage', dom: 'eg', cls: '5e-3e',
    flash: `<b>Symétrie centrale</b> de centre O : O est le milieu de [AA′]. Le symétrique de A(x ; y) par rapport à l’origine est A′(−x ; −y).<br><b>Translation</b> : un glissement, sans tourner. Elle conserve les longueurs, les angles et les aires, comme les symétries et les rotations.<br><b>Homothétie de rapport k</b> : longueurs × |k|, aires × k². Si k est négatif, l’image est de l’autre côté du centre.<br><b>Milieu</b> de [AB] : on fait la moyenne des abscisses et la moyenne des ordonnées.`,
    gens: [
      { id: 'tf-sym', lv: [1, 2], auto: true, f(L) {
        const x = nz(-9, 9), y = nz(-9, 9);
        if (L === 1) {
          const t = pick(['O', 'abs', 'ord']);
          const good = t === 'O' ? pt(-x, -y) : t === 'abs' ? pt(x, -y) : pt(-x, y);
          const txt = t === 'O' ? 'par la symétrie centrale de centre O, l’origine du repère' : t === 'abs' ? 'par la symétrie axiale d’axe l’axe des abscisses' : 'par la symétrie axiale d’axe l’axe des ordonnées';
          const corr = t === 'O' ? `O est le milieu de [AA′] : les deux coordonnées changent de signe. A′${good}.` : t === 'abs' ? `L’abscisse ne change pas, l’ordonnée change de signe : A′${good}.` : `L’ordonnée ne change pas, l’abscisse change de signe : A′${good}.`;
          return qcm(`Dans un repère, on considère le point A${pt(x, y)}. Quelles sont les coordonnées de son image A′ ${txt} ?`, good, [pt(-x, -y), pt(x, -y), pt(-x, y), pt(y, x), pt(-y, -x)], corr,
            H('Fais un petit schéma dans le repère.', 'Symétrie par rapport à O : deux signes changent. Par rapport à un axe : seule l’autre coordonnée change de signe.', 'Exemple : A(2 ; −3) a pour symétrique (−2 ; 3) par rapport à O.'));
        }
        const cx = nz(-4, 4), cy = nz(-4, 4), good = pt(2 * cx - x, 2 * cy - y);
        return qcm(`Dans un repère, on considère les points A${pt(x, y)} et I${pt(cx, cy)}. Quelles sont les coordonnées de l’image A′ de A par la symétrie centrale de centre I ?`, good,
          [pt(cx - x, cy - y), pt(x - 2 * cx, y - 2 * cy), pt(-x, -y), pt(2 * cx + x, 2 * cy + y), pt(x + cx, y + cy)],
          `I est le milieu de [AA′]. Donc x′ = 2 × ${p(cx)} − ${p(x)} = ${n(2 * cx - x)} et y′ = 2 × ${p(cy)} − ${p(y)} = ${n(2 * cy - y)}.`,
          H('I est le milieu du segment [AA′].', 'Pour aller de A à I, on ajoute un certain déplacement ; pour aller de I à A′, on ajoute le même.', 'Exemple : A(1 ; 0), I(2 ; 1) : A′(3 ; 2).'));
      } },
      { id: 'tf-trans', lv: [2, 3], auto: true, f(L) {
        const xa = R(-5, 5), ya = R(-5, 5), dx = nz(-6, 6), dy = nz(-6, 6), xb = xa + dx, yb = ya + dy, xc = R(-6, 6), yc = R(-6, 6);
        const img = L === 2, good = img ? pt(xc + dx, yc + dy) : pt(xc - dx, yc - dy);
        return qcm(`Dans un repère, la translation qui transforme A${pt(xa, ya)} en B${pt(xb, yb)} transforme ${img ? `le point C${pt(xc, yc)} en D. Quelles sont les coordonnées de D` : `un point E en C${pt(xc, yc)}. Quelles sont les coordonnées de E`} ?`, good,
          [pt(xc + dx, yc + dy), pt(xc - dx, yc - dy), pt(xc + dy, yc + dx), pt(dx, dy), pt(xc + xb, yc + yb), pt(xc + dx, yc - dy)],
          `Pour aller de A à B, on ajoute ${n(dx)} à l’abscisse et ${n(dy)} à l’ordonnée. ${img ? `D${good}` : `On fait le déplacement inverse à partir de C : E${good}`}.`,
          H('Calcule le déplacement de A vers B.', 'Déplacement : xB − xA et yB − yA. On applique le même déplacement au point.', 'Exemple : A(0 ; 0) → B(2 ; 1), alors C(3 ; 3) → (5 ; 4).'));
      } },
      { id: 'tf-homo', lv: [2, 3, 4], auto: true, f(L) {
        if (L === 3) {
          const k = pick([2, 3, 0.5, 1.5]), A = 4 * R(1, 15), v = A * k * k;
          return { html: `Le triangle A′B′C′ est l’image du triangle ABC par une homothétie de rapport ${n(k)}. L’aire du triangle ABC est ${A} cm². Quelle est l’aire du triangle A′B′C′ ?`, v, suffix: 'cm²', ans: a(v),
            corr: `Les aires sont multipliées par k² = ${n(k)}² = ${n(k * k)}. ${A} × ${n(k * k)} = ${n(v)} cm².`,
            errs: errsF(v, [{ v: A * k, m: 'Les longueurs sont multipliées par k, mais les aires par k².' }]),
            hints: H('Que deviennent les aires dans une homothétie ?', 'Aires × k².', 'Exemple : rapport 3, aire 5 cm² → 45 cm².') };
        }
        const k = L === 2 ? pick([2, 3, 4, 0.5, 1.5]) : pick([-2, -3, -0.5, -1.5]), l = 2 * R(1, 10), v = l * Math.abs(k);
        return { html: `Le triangle A′B′C′ est l’image du triangle ABC par une homothétie de rapport ${n(k)}. On sait que AB = ${l} cm. Calculer A′B′.`, v, suffix: 'cm', ans: a(v),
          corr: `Les longueurs sont multipliées par ${k < 0 ? `|k| = ${n(-k)} (une longueur est toujours positive)` : n(k)} : ${l} × ${n(Math.abs(k))} = ${n(v)} cm.`,
          errs: errsF(v, [{ v: l * k, m: 'Une longueur est toujours positive : on multiplie par la distance à zéro du rapport.' }, { v: l + Math.abs(k), m: 'On multiplie par le rapport, on n’ajoute pas.' }, { v: l / Math.abs(k), m: 'L’image s’obtient en multipliant par le rapport, pas en divisant.' }, { v: l * k * k, m: 'k² concerne les aires ; pour une longueur, on multiplie par |k|.' }]),
          hints: H('Que deviennent les longueurs dans une homothétie ?', 'Longueurs × |k|.', 'Exemple : rapport −2, AB = 3 cm → A′B′ = 6 cm.') };
      } },
      { id: 'tf-homo-k', lv: [3, 4], auto: true, f(L) {
        if (L === 3) {
          const k = pick([2, 3, 4, 0.5, 0.25, 1.5, 2.5, 0.75]), AB = 4 * R(1, 6), A2 = AB * k;
          return { html: `Le triangle A′B′C′ est l’image du triangle ABC par une homothétie de rapport positif. On sait que AB = ${AB} cm et A′B′ = ${n(A2)} cm. Quel est le rapport de l’homothétie ?`, v: k, ans: a(k),
            corr: `k = A′B′ ÷ AB = ${n(A2)} ÷ ${AB} = ${n(k)}. ${k < 1 ? 'Le rapport est plus petit que 1 : c’est une réduction.' : 'Le rapport est plus grand que 1 : c’est un agrandissement.'}`,
            errs: errsF(k, [{ v: 1 / k, m: 'Tu as fait le quotient à l’envers : longueur de l’image ÷ longueur de départ.' }, { v: A2 - AB, m: 'Le rapport est un quotient, pas une différence.' }]),
            hints: H('Le rapport compare l’image à la figure de départ.', 'k = A′B′ ÷ AB.', 'Exemple : AB = 4 cm, A′B′ = 6 cm → k = 1,5.') };
        }
        const k = pick([2, 3, 0.5]), S = 4 * R(2, 12), S2 = S * k * k;
        return { html: `Une figure a une aire de ${S} cm². Son image par une homothétie de rapport positif a une aire de ${n(S2)} cm². Quel est le rapport de l’homothétie ?`, v: k, ans: a(k),
          corr: `Les aires sont multipliées par k² = ${n(S2)} ÷ ${S} = ${n(k * k)}. Donc k = √${n(k * k)} = ${n(k)}.`,
          errs: errsF(k, [{ v: k * k, m: 'Le quotient des aires donne k², pas k : prends la racine carrée.' }, { v: 1 / k, m: 'Fais le quotient image ÷ départ.' }]),
          hints: H('Les aires sont multipliées par k².', 'Calcule le quotient des aires, puis sa racine carrée.', '') };
      } },
      { id: 'tf-mil', lv: [1, 2], auto: true, f(L) {
        const xa = R(-8, 8), ya = R(-8, 8);
        const xb = L === 1 ? xa + 2 * nz(-6, 6) : xa + nz(-9, 9), yb = L === 1 ? ya + 2 * nz(-6, 6) : ya + nz(-9, 9);
        const abs = R(0, 1) === 1, v = abs ? (xa + xb) / 2 : (ya + yb) / 2, u = abs ? [xa, xb] : [ya, yb];
        return { html: `Dans un repère, on considère les points A${pt(xa, ya)} et B${pt(xb, yb)}. Quelle est l’${abs ? 'abscisse' : 'ordonnée'} du milieu M du segment [AB] ?`, v, ans: a(v),
          corr: `${abs ? 'x' : 'y'}M = (${n(u[0])} + ${p(u[1])}) ÷ 2 = ${n(u[0] + u[1])} ÷ 2 = ${n(v)}.`,
          errs: errsF(v, [{ v: u[0] + u[1], m: 'N’oublie pas de diviser la somme par 2.' }, { v: (u[1] - u[0]) / 2, m: 'Pour le milieu, on additionne les coordonnées, on ne les soustrait pas.' }]),
          hints: H('Le milieu est « au centre » : on fait une moyenne.', `${abs ? 'xM = (xA + xB) ÷ 2' : 'yM = (yA + yB) ÷ 2'}.`, 'Exemple : A(1 ; 4) et B(5 ; −2) : M(3 ; 1).') };
      } },
      { id: 'tf-dist', lv: [3, 4], auto: true, f(L) {
        const xa = R(-5, 5), ya = R(-5, 5);
        let dx, dy, v, q = {};
        if (L === 3) { const t = pick(TRIPLES.slice(0, 6)), sw = R(0, 1); dx = sgn() * t[sw]; dy = sgn() * t[1 - sw]; v = t[2]; }
        else { do { dx = nz(-7, 7); dy = nz(-7, 7); } while (Number.isInteger(Math.sqrt(dx * dx + dy * dy))); v = Math.sqrt(dx * dx + dy * dy); q = { round: 1, calc: true }; }
        const xb = xa + dx, yb = ya + dy, s2 = dx * dx + dy * dy;
        return { ...q, html: `Dans un repère orthonormé, on considère les points A${pt(xa, ya)} et B${pt(xb, yb)}. Calculer la longueur AB${L === 4 ? ', arrondie au dixième' : ''}.`, v, ans: a(L === 4 ? roundTo(v, 1) : v),
          corr: `On utilise le théorème de Pythagore dans le triangle rectangle formé avec les déplacements horizontal (${n(dx)}) et vertical (${n(dy)}) : AB² = ${p(dx)}² + ${p(dy)}² = ${s2}, donc AB = √${s2} ${L === 4 ? '≈ ' + n(roundTo(v, 1)) : '= ' + n(v)}.`,
          errs: errsF(v, [{ v: Math.abs(dx) + Math.abs(dy), m: 'AB est la diagonale, pas la somme des déplacements : utilise le théorème de Pythagore.' }, { v: s2, m: 'Tu as trouvé AB². Il reste à prendre la racine carrée.' }]),
          hints: H('Trace le triangle rectangle qui a [AB] pour hypoténuse.', 'AB² = (xB − xA)² + (yB − yA)².', '') };
      } },
      { id: 'tf-prop', lv: [1, 2], auto: true, f(L) {
        const T = ['Une symétrie axiale', 'Une symétrie centrale', 'Une translation', 'Une rotation', 'Une homothétie'];
        const I1 = [
          ['Quelle transformation fait glisser une figure, sans la tourner ni la retourner ?', 'Une translation', T, 'Une translation est un glissement : tous les points se déplacent de la même façon.'],
          ['Quelle transformation peut agrandir ou réduire une figure ?', 'Une homothétie', T, 'Seule l’homothétie (de rapport différent de 1 et de −1) change les longueurs.'],
          ['Quelle transformation « retourne » une figure comme un pliage ?', 'Une symétrie axiale', T, 'La symétrie axiale correspond au pliage le long de l’axe.'],
          ['Une rotation de 180° autour d’un point O est la même transformation que :', 'la symétrie centrale de centre O', ['la symétrie centrale de centre O', 'une symétrie axiale', 'une translation', 'une homothétie de rapport 2'], 'Faire un demi-tour autour de O, c’est la symétrie centrale de centre O.'],
          ['Une rotation conserve :', 'les longueurs et les angles', ['les longueurs et les angles', 'seulement les angles', 'seulement les longueurs', 'ni les longueurs, ni les angles'], 'Symétries, translations et rotations conservent les longueurs, les angles et les aires.']
        ];
        const I2 = [
          ['Par une homothétie de rapport 3, les aires sont multipliées par :', '9', ['3', '6', '9', '27'], 'Les aires sont multipliées par k² = 3² = 9.'],
          ['Par une homothétie de rapport 0,5, les longueurs sont :', 'divisées par 2', ['divisées par 2', 'multipliées par 5', 'divisées par 4', 'inchangées'], 'Multiplier par 0,5, c’est diviser par 2.'],
          ['Une homothétie de rapport −1 est la même transformation que :', 'une symétrie centrale', ['une symétrie centrale', 'une symétrie axiale', 'une translation', 'une homothétie de rapport 1'], 'Rapport −1 : chaque point va de l’autre côté du centre, à la même distance. C’est la symétrie centrale.'],
          ['Par une homothétie de rapport 2, les volumes sont multipliés par :', '8', ['2', '4', '6', '8'], 'Les volumes sont multipliés par k³ = 2³ = 8.'],
          ['Par une homothétie de rapport −2, la longueur d’un segment de 3 cm devient :', '6 cm', ['6 cm', '−6 cm', '1,5 cm', '12 cm'], 'Les longueurs sont multipliées par |k| = 2 : 3 × 2 = 6 cm.'],
          ['Par une translation, l’image d’un triangle d’aire 12 cm² a une aire de :', '12 cm²', ['12 cm²', '24 cm²', '6 cm²', '144 cm²'], 'Une translation conserve les aires.']
        ];
        const [q, good, ch, corr] = pick(L === 1 ? I1 : I2);
        return qcm(q, good, ch, corr, H('Pense à l’effet de la transformation sur une figure simple.', 'Symétries, translation, rotation : rien ne change de taille. Homothétie de rapport k : longueurs × |k|, aires × k².', ''));
      } }
    ]
  };
  B.NOTIONS.push(transfo); B.byId.transfo = transfo;

  /* ---------- Angles ---------- */
  add('angles', [
    { id: 'an-par', lv: [2, 3], auto: true, f(L) {
      if (L === 2) {
        let x; do { x = R(25, 155); } while (x === 90);
        const rel = pick(['alt', 'corr', 'opp', 'supp']), v = rel === 'supp' ? 180 - x : x;
        const lab = { alt: 'qui lui est alterne-interne', corr: 'qui lui est correspondant', opp: 'qui lui est opposé par le sommet', supp: 'adjacent qui lui est supplémentaire' }[rel];
        return { html: `Les droites (d) et (d′) sont parallèles et coupées par une sécante (s). Un des angles formés mesure ${x}°. Quelle est la mesure de l’angle ${lab} ?`, v, suffix: '°', ans: String(v),
          corr: rel === 'supp' ? `Deux angles adjacents supplémentaires forment un angle plat : 180 − ${x} = ${v}°.` : rel === 'opp' ? `Deux angles opposés par le sommet ont la même mesure : ${v}°.` : `Les droites sont parallèles, donc deux angles ${rel === 'alt' ? 'alternes-internes' : 'correspondants'} ont la même mesure : ${v}°.`,
          errs: errsF(v, [{ v: 180 - v, m: rel === 'supp' ? 'Des angles supplémentaires ont une somme de 180°.' : 'Ces deux angles ont la même mesure : ils ne sont pas supplémentaires.' }, { v: Math.abs(90 - x), m: 'On ne cherche pas l’angle complémentaire.' }]),
          hints: H('Repère la position des deux angles sur une figure.', 'Avec des parallèles : alternes-internes et correspondants sont égaux. Opposés par le sommet : toujours égaux. Adjacents supplémentaires : somme 180°.', '') };
      }
      const x = R(30, 150), good = R(0, 1) === 1, y = good ? x : x + pick([-3, -2, -1, 1, 2, 3]);
      return qcm(`Deux droites (d) et (d′) sont coupées par une sécante. Deux angles alternes-internes mesurent ${x}° et ${y}°.<br>Les droites (d) et (d′) sont-elles parallèles ?`, good ? 'Oui' : 'Non', ['Oui', 'Non'],
        good ? 'Les angles alternes-internes ont la même mesure, donc les droites sont parallèles.' : `Les angles alternes-internes n’ont pas la même mesure (${x}° ≠ ${y}°), donc les droites ne sont pas parallèles.`,
        H('Compare les deux mesures.', 'Si deux angles alternes-internes sont égaux, les droites sont parallèles. S’ils sont différents, elles ne le sont pas.', ''), YN);
    } },
    { id: 'an-comp', lv: [1], auto: true, f() {
      const su = R(0, 1) === 1, x = su ? R(15, 165) : R(5, 85), v = (su ? 180 : 90) - x;
      return { html: `Un angle mesure ${x}°. Quelle est la mesure de son angle ${su ? 'supplémentaire' : 'complémentaire'} ?`, v, suffix: '°', ans: String(v),
        corr: `Deux angles ${su ? 'supplémentaires ont une somme de 180°' : 'complémentaires ont une somme de 90°'} : ${su ? 180 : 90} − ${x} = ${v}°.`,
        errs: errsF(v, [{ v: (su ? 90 : 180) - x, m: su ? 'Supplémentaires : somme 180° (et non 90°).' : 'Complémentaires : somme 90° (et non 180°).' }]),
        hints: H('Complémentaires ou supplémentaires ?', 'Complémentaires : somme 90°. Supplémentaires : somme 180°.', 'Exemple : le complémentaire de 30° mesure 60°.') };
    } },
    { id: 'an-rect', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const x = R(12, 78), v = 90 - x;
        return { html: `Le triangle ABC est rectangle en A, et l’angle ABĈ mesure ${x}°. Quelle est la mesure de l’angle ACB̂ ?`, v, suffix: '°', ans: String(v),
          corr: `La somme des angles vaut 180° et l’angle droit mesure 90° : 180 − 90 − ${x} = ${v}°.`,
          errs: errsF(v, [{ v: 180 - x, m: 'N’oublie pas l’angle droit : il mesure 90°.' }]),
          hints: H('La somme des angles d’un triangle vaut 180°.', 'Dans un triangle rectangle, les deux angles aigus ont une somme de 90°.', '') }; }
      const C = R(15, 50), Bv = 2 * C, A = 180 - 3 * C;
      return { html: `Dans un triangle ABC, l’angle Â mesure ${A}° et l’angle B̂ est le double de l’angle Ĉ. Quelle est la mesure de l’angle Ĉ ?`, v: C, suffix: '°', ans: String(C),
        corr: `B̂ + Ĉ = 180 − ${A} = ${180 - A}°. Comme B̂ = 2Ĉ, on a 3Ĉ = ${180 - A}, donc Ĉ = ${C}° (et B̂ = ${Bv}°).`,
        errs: errsF(C, [{ v: (180 - A) / 2, m: 'B̂ et Ĉ ne sont pas égaux : B̂ vaut deux fois Ĉ, donc B̂ + Ĉ = 3 fois Ĉ.' }, { v: Bv, m: 'Tu as trouvé B̂. On demande Ĉ.' }]),
        hints: H('Calcule d’abord B̂ + Ĉ.', 'B̂ + Ĉ = Ĉ + 2Ĉ = 3Ĉ.', '') };
    } },
    { id: 'an-poly', lv: [3, 4], auto: true, f(L) {
      const k = pick([3, 4, 5, 6, 8, 9, 10, 12]), nm = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier (9 côtés)', 10: 'un décagone régulier (10 côtés)', 12: 'un dodécagone régulier (12 côtés)' }[k];
      const c = 360 / k, i = 180 * (k - 2) / k;
      if (L === 3) return { html: `On veut construire ${nm} inscrit dans un cercle de centre O. Quelle est la mesure de l’angle au centre entre deux sommets consécutifs ?`, v: c, suffix: '°', ans: String(c),
        corr: `Les ${k} angles au centre sont égaux et font un tour complet : 360 ÷ ${k} = ${c}°.`,
        errs: errsF(c, [{ v: i, m: 'C’est l’angle intérieur du polygone. L’angle au centre vaut 360 ÷ nombre de côtés.' }, { v: 180 / k, m: 'Un tour complet mesure 360°, pas 180°.' }]),
        hints: H('Un tour complet autour de O mesure 360°.', `Partage 360° en ${k} angles égaux.`, '') };
      return { html: `Quelle est la mesure de chaque angle intérieur d’${nm} ?`, v: i, suffix: '°', ans: String(i),
        corr: `Angle au centre : 360 ÷ ${k} = ${c}°. Chaque triangle formé avec O est isocèle, ses angles à la base mesurent (180 − ${c}) ÷ 2 = ${n(i / 2)}°. L’angle intérieur vaut 2 × ${n(i / 2)} = ${i}°.`,
        errs: errsF(i, [{ v: c, m: 'C’est l’angle au centre. L’angle intérieur vaut 180° − angle au centre.' }]), hints: [] };
    } },
    { id: 'an-para', lv: [2, 3], auto: true, f(L) {
      let x; do { x = R(35, 145); } while (x === 90);
      if (L === 2) { const opp = R(0, 1) === 1, v = opp ? x : 180 - x;
        return { html: `ABCD est un parallélogramme et l’angle Â mesure ${x}°. Quelle est la mesure de l’angle ${opp ? 'Ĉ' : 'B̂'} ?`, v, suffix: '°', ans: String(v),
          corr: opp ? `Dans un parallélogramme, les angles opposés ont la même mesure : Ĉ = Â = ${x}°.` : `Dans un parallélogramme, deux angles consécutifs sont supplémentaires : B̂ = 180 − ${x} = ${v}°.`,
          errs: errsF(v, [{ v: 180 - v, m: opp ? 'Â et Ĉ sont opposés : ils sont égaux.' : 'Â et B̂ sont consécutifs : leur somme vaut 180°.' }]),
          hints: H('Fais un schéma du parallélogramme ABCD.', 'Angles opposés : égaux. Angles consécutifs : somme 180°.', '') }; }
      const v = 360 - x;
      return { html: `ABCD est un parallélogramme et l’angle Â mesure ${x}°. Calculer la somme B̂ + Ĉ + D̂.`, v, suffix: '°', ans: String(v),
        corr: `La somme des angles d’un quadrilatère vaut 360° : 360 − ${x} = ${v}°. (Vérification : B̂ = D̂ = ${180 - x}° et Ĉ = ${x}°.)`,
        errs: errsF(v, [{ v: 180 - x, m: 'La somme des angles d’un quadrilatère vaut 360°, pas 180°.' }]),
        hints: H('Un quadrilatère se découpe en deux triangles.', 'Somme des angles d’un quadrilatère : 360°.', '') };
    } }
  ]);

  /* ---------- Conversions et grandeurs ---------- */
  const hm = t => `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, '0')}`;
  add('conv', [
    { id: 'cv-hor', lv: [1, 2], auto: true, f(L) {
      const t1 = R(7, 17) * 60 + 5 * R(0, 11), dur = L === 1 ? 5 * R(5, 30) : 6 * R(12, 50), t2 = t1 + dur;
      const naive = (Math.floor(t2 / 60) * 100 + t2 % 60) - (Math.floor(t1 / 60) * 100 + t1 % 60);
      if (L === 1) return { html: `Un film commence à ${hm(t1)} et se termine à ${hm(t2)}. Combien de minutes dure-t-il ?`, v: dur, suffix: 'min', ans: String(dur),
        corr: `De ${hm(t1)} à ${hm(t2)}, il s’écoule ${dur >= 60 ? `${Math.floor(dur / 60)} h ${dur % 60} min, soit ${dur} min` : `${dur} min`}.`,
        errs: errsF(dur, [{ v: naive, m: 'Une heure compte 60 minutes : on ne soustrait pas les horaires comme des nombres décimaux. Compte jusqu’à l’heure pile, puis ajoute.' }]),
        hints: H('Compte d’abord jusqu’à l’heure pile suivante.', '1 h = 60 min.', 'Exemple : de 9 h 50 à 10 h 15, il y a 10 + 15 = 25 min.') };
      const v = dur / 60, bad = Math.floor(dur / 60) + (dur % 60) / 100;
      return { html: `Un trajet commence à ${hm(t1)} et se termine à ${hm(t2)}. Quelle est sa durée en heures, sous forme d’un nombre décimal ?`, v, suffix: 'h', ans: a(v),
        corr: `La durée est ${Math.floor(dur / 60)} h ${dur % 60} min = ${dur} min. ${dur} ÷ 60 = ${n(v)} h.`,
        errs: errsF(v, [{ v: bad, m: `${Math.floor(dur / 60)} h ${dur % 60} min ne s’écrit pas ${n(bad)} h : divise les minutes par 60.` }]),
        hints: H('Calcule d’abord la durée en minutes.', 'Puis divise par 60.', 'Exemple : 1 h 30 min = 90 min = 1,5 h.') };
    } },
    { id: 'cv-ech', lv: [2, 3], auto: true, f(L) {
      const k = pick([10000, 20000, 25000, 50000, 100000, 200000]), d = pick([R(2, 15), R(3, 29) / 2]), D = roundTo(d * k / 100000, 8);
      if (L === 2) return { html: `Sur une carte à l’échelle 1/${n(k)}, deux villages sont distants de ${n(d)} cm. Quelle est la distance réelle, en km ?`, v: D, suffix: 'km', ans: a(D),
        corr: `1 cm sur la carte représente ${n(k)} cm en réalité. ${n(d)} × ${n(k)} = ${n(d * k)} cm = ${n(D)} km (1 km = 100 000 cm).`,
        errs: errsF(D, [{ v: d * k / 1000, m: '1 km = 100 000 cm (et non 1 000 cm).' }, { v: d * k / 100, m: 'Tu as obtenu des mètres. Convertis en km.' }, { v: d * k, m: 'Ce résultat est en cm : convertis-le en km.' }]),
        hints: H('Que représente 1 cm sur la carte ?', 'Multiplie par le dénominateur de l’échelle, puis convertis les cm en km.', 'Exemple : 1/50 000, 3 cm → 150 000 cm = 1,5 km.') };
      return { html: `Sur une carte à l’échelle 1/${n(k)}, quelle longueur, en cm, représente une distance réelle de ${n(D)} km ?`, v: d, suffix: 'cm', ans: a(d),
        corr: `${n(D)} km = ${n(d * k)} cm. ${n(d * k)} ÷ ${n(k)} = ${n(d)} cm sur la carte.`,
        errs: errsF(d, [{ v: D * 1000 / k, m: '1 km = 100 000 cm.' }, { v: D * k, m: 'Sur la carte, la longueur est plus petite : on divise.' }]),
        hints: H('Convertis d’abord la distance réelle en cm.', 'Puis divise par le dénominateur de l’échelle.', '') };
    } },
    { id: 'cv-cont', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const x = 10 * R(3, 10), y = 10 * R(2, 5), z = 10 * R(2, 6), V = x * y * z, v = V / 1000;
        return { html: `Un aquarium a la forme d’un pavé droit de ${x} cm de long, ${y} cm de large et ${z} cm de haut. Quelle est sa contenance, en litres ?`, v, suffix: 'L', ans: a(v),
          corr: `V = ${x} × ${y} × ${z} = ${n(V)} cm³. Or 1 L = 1 dm³ = 1 000 cm³, donc ${n(V)} cm³ = ${n(v)} L.`,
          errs: errsF(v, [{ v: V, m: 'Ce résultat est en cm³. 1 L = 1 000 cm³.' }, { v: V / 100, m: '1 L = 1 000 cm³ (et non 100).' }]),
          hints: H('Calcule le volume en cm³.', '1 L = 1 dm³ = 1 000 cm³.', '') }; }
      const x = R(10, 40) / 10, y = R(5, 20) / 10, z = R(5, 15) / 10, V = roundTo(x * y * z, 6), v = roundTo(V * 1000, 6);
      return { html: `Un bac à eau a la forme d’un pavé droit de ${n(x)} m de long, ${n(y)} m de large et ${n(z)} m de profondeur. Combien de litres d’eau contient-il quand il est plein ?`, v, suffix: 'L', ans: a(v),
        corr: `V = ${n(x)} × ${n(y)} × ${n(z)} = ${n(V)} m³. 1 m³ = 1 000 L, donc ${n(v)} L.`,
        errs: errsF(v, [{ v: V, m: 'Ce résultat est en m³. 1 m³ = 1 000 L.' }, { v: V * 100, m: '1 m³ = 1 000 L (et non 100).' }]),
        hints: H('Calcule le volume en m³.', '1 m³ = 1 000 dm³ = 1 000 L.', '') };
    } },
    { id: 'cv-debit', lv: [3, 4], auto: true, f(L) {
      if (L === 3) { const q = pick([5, 6, 8, 10, 12, 15, 20, 25]), t = R(4, 30), V = q * t;
        return { html: `Un robinet a un débit de ${q} L par minute. Combien de minutes faut-il pour remplir une cuve de ${V} L ?`, v: t, suffix: 'min', ans: String(t),
          corr: `t = volume ÷ débit = ${V} ÷ ${q} = ${t} min.`,
          errs: errsF(t, [{ v: V * q, m: 'Le temps s’obtient par une division : volume ÷ débit.' }]),
          hints: H('Chaque minute, ' + q + ' L coulent.', 'Durée = volume ÷ débit.', '') }; }
      const q = pick([0.5, 2, 2.5, 4, 5]), t = R(2, 20), V = q * 60 * t;
      return { html: `Une pompe a un débit de ${n(q)} L par seconde. Combien de minutes faut-il pour vider une citerne de ${n(V)} L ?`, v: t, suffix: 'min', ans: String(t),
        corr: `Durée = ${n(V)} ÷ ${n(q)} = ${n(V / q)} s. ${n(V / q)} ÷ 60 = ${t} min.`,
        errs: errsF(t, [{ v: V / q, m: 'Ce résultat est en secondes : convertis-le en minutes.' }, { v: V / q / 100, m: '1 min = 60 s.' }]), hints: [] };
    } },
    { id: 'cv-mv', lv: [3, 4], auto: true, f(L) {
      const [mat, nom, rho] = pick([['de l’aluminium', 'aluminium', 2.7], ['du fer', 'fer', 7.8], ['du cuivre', 'cuivre', 8.9], ['de l’or', 'or', 19.3], ['du verre', 'verre', 2.5], ['du chêne', 'chêne', 0.7]]);
      const V = R(5, 40), m = roundTo(rho * V, 6);
      if (L === 3) return { html: `La masse volumique ${mat} est ${n(rho)} g/cm³. Quelle est la masse d’un objet plein en ${nom} de ${V} cm³ ?`, v: m, suffix: 'g', ans: a(m),
        corr: `1 cm³ pèse ${n(rho)} g. m = ${n(rho)} × ${V} = ${n(m)} g.`,
        errs: errsF(m, [{ v: roundTo(V / rho, 6), m: 'La masse s’obtient par une multiplication : masse volumique × volume.' }]),
        hints: H('Que signifie « ' + n(rho) + ' g/cm³ » ?', 'Masse = masse volumique × volume.', '') };
      return { html: `La masse volumique ${mat} est ${n(rho)} g/cm³. Un objet plein en ${nom} a une masse de ${n(m)} g. Quel est son volume, en cm³ ?`, v: V, suffix: 'cm³', ans: String(V),
        corr: `V = masse ÷ masse volumique = ${n(m)} ÷ ${n(rho)} = ${V} cm³.`,
        errs: errsF(V, [{ v: roundTo(m * rho, 6), m: 'Le volume s’obtient en divisant la masse par la masse volumique.' }]), hints: [] };
    } }
  ]);

  /* ---------- Pythagore ---------- */
  add('pyth', [
    { id: 'py-diag', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const c = R(2, 12), v = c * Math.SQRT2;
        return { html: `Un carré a des côtés de ${c} cm. Donner la valeur exacte de la longueur de sa diagonale.`, v, suffix: 'cm', ans: `${c}√2`,
          approx: 'La consigne demande la valeur exacte : écris-la avec le symbole √.',
          corr: `La diagonale est l’hypoténuse d’un triangle rectangle isocèle : d² = ${c}² + ${c}² = ${2 * c * c}, donc d = √${2 * c * c} = ${c}√2 cm (environ ${n(roundTo(v, 2))} cm).`,
          errs: errsF(v, [{ v: 2 * c, m: 'La diagonale n’est pas le double du côté : utilise le théorème de Pythagore.' }, { v: 2 * c * c, m: 'Tu as trouvé d². Il reste à prendre la racine carrée.' }]),
          hints: H('La diagonale coupe le carré en deux triangles rectangles.', 'd² = côté² + côté², puis d = √(…).', 'Exemple : côté 3 cm → d = √18 = 3√2 cm.') }; }
      const t = pick(TRIPLES.slice(0, 7)), k = pick([1, 1, 2, 3]), x = t[0] * k, y = t[1] * k, v = t[2] * k;
      return { html: `Un rectangle mesure ${x} cm sur ${y} cm. Calculer la longueur de sa diagonale.`, v, suffix: 'cm', ans: String(v),
        corr: `d² = ${x}² + ${y}² = ${x * x + y * y}, donc d = √${x * x + y * y} = ${v} cm.`,
        errs: errsF(v, [{ v: x + y, m: 'La diagonale est plus courte que le chemin par les côtés : utilise le théorème de Pythagore.' }, { v: x * x + y * y, m: 'Tu as trouvé d². Prends la racine carrée.' }]),
        hints: H('La diagonale est l’hypoténuse d’un triangle rectangle.', 'd² = longueur² + largeur².', '') };
    } },
    { id: 'py-terr', lv: [3, 4], auto: false, f(L) {
      let x, y, z, q = {};
      if (L === 3) { const t = pick(TRIPLES.slice(0, 7)), k = pick([2, 3, 4, 5, 10]); [x, y, z] = [t[0] * k, t[1] * k, t[2] * k]; }
      else { do { x = R(15, 80); y = R(15, 80); } while (Number.isInteger(Math.sqrt(x * x + y * y))); z = Math.sqrt(x * x + y * y); q = { round: 0, calc: true }; }
      const v = x + y - z;
      return { ...q, html: `Un terrain a la forme d’un rectangle ABCD avec AB = ${x} m et BC = ${y} m. Pour aller de A à C, Noa longe les côtés [AB] puis [BC]. Combien de mètres économiserait-il en traversant tout droit de A à C ?${L === 4 ? ' Arrondir au mètre.' : ''}`, v, suffix: 'm', ans: a(L === 4 ? roundTo(v, 0) : v),
        corr: `AC² = ${x}² + ${y}² = ${x * x + y * y}, donc AC ${L === 4 ? '≈ ' + n(roundTo(z, 2)) : '= ' + z} m. Le chemin par les côtés mesure ${x + y} m. Économie : ${x + y} − ${L === 4 ? n(roundTo(z, 2)) : z} ${L === 4 ? '≈ ' + n(roundTo(v, 0)) : '= ' + v} m.`,
        errs: errsF(v, [{ v: z, m: 'Tu as calculé AC. On demande la distance économisée : (AB + BC) − AC.' }, { v: x + y, m: 'C’est la longueur du chemin par les côtés. Calcule AC, puis la différence.' }]),
        hints: H('Calcule d’abord la diagonale AC.', 'Distance économisée = (AB + BC) − AC.', '') };
    } }
  ]);

  /* ---------- Thalès ---------- */
  add('thales', [
    { id: 'th-seg', lv: [2, 3], auto: true, f(L) {
      const k = pick([2, 3, 4, 1.5, 2.5]), AM = 2 * R(1, 6), AB = AM * k, AN = 2 * R(1, 7), AC = AN * k, NC = AC - AN, v = L === 2 ? AC : NC;
      return { html: `M est un point du segment [AB] et N un point du segment [AC]. Les droites (MN) et (BC) sont parallèles. On donne AM = ${AM} cm, AB = ${n(AB)} cm et AN = ${AN} cm. Calculer ${L === 2 ? 'AC' : 'NC'}.${thalesFig(['A', 'B', 'C', 'M', 'N'])}`, v, suffix: 'cm', ans: a(v),
        corr: `D’après le théorème de Thalès : AM/AB = AN/AC, soit ${AM}/${n(AB)} = ${AN}/AC. AC = ${AN} × ${n(AB)} ÷ ${AM} = ${n(AC)} cm.${L === 3 ? ` Comme N est sur [AC] : NC = ${n(AC)} − ${AN} = ${n(NC)} cm.` : ''}`,
        errs: errsF(v, [{ v: AC, m: 'Tu as trouvé AC. Il reste à calculer NC = AC − AN.' }, { v: AN * AM / AB, m: 'Vérifie l’égalité des rapports : AM/AB = AN/AC (petit côté sur grand côté des deux côtés).' }, { v: NC, m: 'NC est une partie de [AC]. On demande AC entier.' }]),
        hints: H('Écris l’égalité des rapports de Thalès.', 'AM/AB = AN/AC, puis produit en croix.', '') };
    } },
    { id: 'th-red', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const AM = R(2, 9), AB = AM + R(1, 9);
        return { html: `M est sur [AB], N est sur [AC] et (MN) // (BC). On donne AM = ${AM} cm et AB = ${AB} cm. Le triangle AMN est une réduction du triangle ABC. Quel est le coefficient de réduction ? Donner une fraction irréductible.`, v: AM / AB, ans: fa(AM, AB), form: 'irr',
          corr: `Coefficient = AM ÷ AB = ${F(AM, AB)}${gcd(AM, AB) > 1 ? ' = ' + FR(AM, AB) : ''}.`,
          errs: errsF(AM / AB, [{ v: AB / AM, m: 'Une réduction a un coefficient plus petit que 1 : petite longueur ÷ grande longueur.' }]),
          hints: H('Compare une longueur du petit triangle à la longueur correspondante du grand.', 'k = AM ÷ AB.', '') }; }
      const [u, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]), S = d * d * R(1, 6), v = S * u * u / (d * d);
      return { html: `Dans une configuration de Thalès, le triangle AMN est une réduction de coefficient ${F(u, d)} du triangle ABC. L’aire du triangle ABC est ${S} cm². Quelle est l’aire du triangle AMN ?`, v, suffix: 'cm²', ans: a(v),
        corr: `Les aires sont multipliées par k² = (${F(u, d)})² = ${F(u * u, d * d)}. ${S} × ${F(u * u, d * d)} = ${n(v)} cm².`,
        errs: errsF(v, [{ v: S * u / d, m: 'Les aires sont multipliées par k², pas par k.' }]),
        hints: H('Les aires d’une réduction de coefficient k sont multipliées par k².', `Calcule ${S} × (${u}/${d})².`, '') };
    } }
  ]);

  /* ---------- Trigonométrie ---------- */
  add('trigo', [
    { id: 'tr-choix', lv: [1, 2], auto: true, f() {
      const T = pick(['ABC', 'EFG', 'RST', 'MNP', 'IJK']), [P, Q, S] = T.split(''), ang = `l’angle ${P}${S}${Q}̂`;
      const C = [[`${Q}${S} et ${P}${S}`, ang, 0], [`${P}${Q} et ${P}${S}`, ang, 1], [`${P}${Q} et ${Q}${S}`, ang, 2], [`${ang} et ${Q}${S}`, `${P}${Q}`, 2], [`${ang} et ${P}${S}`, `${Q}${S}`, 0], [`${ang} et ${P}${S}`, `${P}${Q}`, 1], [`${Q}${S} et ${P}${S}`, `${P}${Q}`, 3]];
      const [k, w, g] = pick(C), O = ['le cosinus', 'le sinus', 'la tangente', 'le théorème de Pythagore'];
      return qcm(`Le triangle ${T} est rectangle en ${Q}. On connaît ${k}, et on cherche ${w}. Quel outil faut-il utiliser ?${rightTri(P, Q, S, {}, 'S')}`, O[g], O,
        g === 3 ? 'On connaît deux côtés et on cherche le troisième, sans angle : c’est le théorème de Pythagore.' : `Par rapport à l’angle en ${S} : [${P}${S}] est l’hypoténuse, [${Q}${S}] le côté adjacent, [${P}${Q}] le côté opposé. On utilise ${O[g]} (${['adjacent ÷ hypoténuse', 'opposé ÷ hypoténuse', 'opposé ÷ adjacent'][g]}).`,
        H('Repère l’hypoténuse, puis les côtés adjacent et opposé à l’angle.', 'CAH : cos = adjacent ÷ hypoténuse ; SOH : sin = opposé ÷ hypoténuse ; TOA : tan = opposé ÷ adjacent.', ''));
    } },
    { id: 'tr-hyp', lv: [3, 4], auto: false, calc: true, f() {
      const T = pick(['ABC', 'EFG', 'RST', 'MNP']), [P, Q, S] = T.split(''), ang = R(20, 70), t = pick(['cos', 'sin']), s = R(3, 15);
      const rad = ang * Math.PI / 180, v = t === 'cos' ? s / Math.cos(rad) : s / Math.sin(rad), side = t === 'cos' ? `${Q}${S}` : `${P}${Q}`;
      return { html: `Le triangle ${T} est rectangle en ${Q}, avec ${side} = ${s} cm et l’angle ${P}${S}${Q}̂ = ${ang}°. Calculer l’hypoténuse ${P}${S}, arrondie au dixième.${rightTri(P, Q, S, { [t === 'cos' ? 'QS' : 'PQ']: s + ' cm', PS: '?' }, 'S')}`, v, round: 1, suffix: 'cm', ans: a(roundTo(v, 1)),
        corr: `${t}(${P}${S}${Q}̂) = ${side} ÷ ${P}${S}, donc ${P}${S} = ${s} ÷ ${t}(${ang}°) ≈ ${n(roundTo(v, 1))} cm.`,
        errs: errsF(v, [{ v: t === 'cos' ? s * Math.cos(rad) : s * Math.sin(rad), m: `L’hypoténuse est au dénominateur : ${P}${S} = ${side} ÷ ${t}(${ang}°).` }]),
        hints: H(`Quel côté connais-tu par rapport à l’angle en ${S} ?`, `${t} = ${t === 'cos' ? 'adjacent' : 'opposé'} ÷ hypoténuse, donc hypoténuse = ${t === 'cos' ? 'adjacent' : 'opposé'} ÷ ${t}.`, '') };
    } },
    { id: 'tr-haut', lv: [4], auto: false, calc: true, f() {
      const d = R(10, 60), ang = R(20, 60), e = pick([0, 1.5, 1.6, 1.7]), t = Math.tan(ang * Math.PI / 180), v = d * t + e;
      return { html: `Pour estimer la hauteur d’un arbre vertical, Inès se place à ${d} m de son pied, sur un sol horizontal. Elle vise le sommet avec un angle de ${ang}° par rapport à l’horizontale${e ? `, ses yeux étant à ${n(e)} m du sol` : ', depuis le sol'}. Quelle est la hauteur de l’arbre ? Arrondir au dixième de mètre.`, v, round: 1, suffix: 'm', ans: a(roundTo(v, 1)),
        corr: `Dans le triangle rectangle formé : tan(${ang}°) = hauteur au-dessus des yeux ÷ ${d}, donc cette hauteur vaut ${d} × tan(${ang}°) ≈ ${n(roundTo(d * t, 2))} m.${e ? ` On ajoute la hauteur des yeux : ${n(roundTo(d * t, 2))} + ${n(e)} ≈ ${n(roundTo(v, 1))} m.` : ''}`,
        errs: errsF(v, [...(e ? [{ v: d * t, m: 'N’oublie pas d’ajouter la hauteur des yeux d’Inès.' }] : []), { v: d * Math.sin(ang * Math.PI / 180) + e, m: 'On connaît le côté adjacent : utilise la tangente.' }]), hints: [] };
    } }
  ]);

  /* ---------- Nombres relatifs ---------- */
  add('calc', [
    { id: 'rel-signe', lv: [2, 3], auto: true, f(L) {
      let expr, neg, corr;
      if (L === 2) { const f = Array.from({ length: R(3, 5) }, () => nz(-9, 9)); neg = f.filter(x => x < 0).length;
        expr = f.map(p).join(' × '); corr = `Il y a ${neg} facteur${neg > 1 ? 's' : ''} négatif${neg > 1 ? 's' : ''}. ${neg % 2 ? 'Ce nombre est impair' : 'Ce nombre est pair'} : le produit est ${neg % 2 ? 'négatif' : 'positif'}.`; }
      else { const b = R(2, 9), e = R(2, 7), c = nz(-9, 9), d = nz(-9, 9); neg = (e % 2) + (c < 0) + (d < 0);
        expr = `(−${b})${sup(e)} × ${p(c)} ÷ ${p(d)}`; corr = `(−${b})${sup(e)} est ${e % 2 ? 'négatif (exposant impair)' : 'positif (exposant pair)'}. Avec ${p(c)} et ${p(d)}, il y a ${neg} nombre${neg > 1 ? 's' : ''} négatif${neg > 1 ? 's' : ''} : le résultat est ${neg % 2 ? 'négatif' : 'positif'}.`; }
      const good = neg % 2 ? 'négatif' : 'positif';
      return qcm(`Sans effectuer le calcul, donner le signe de : ${M_(expr)}`, good, ['positif', 'négatif'], corr,
        H('Compte les nombres négatifs.', 'Un nombre pair de facteurs négatifs donne un résultat positif ; un nombre impair, un résultat négatif.', 'Exemple : (−2) × (−3) × (−1) est négatif (3 facteurs négatifs).'), ['positif', 'négatif']);
    } },
    { id: 'rel-ctx', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const t0 = R(-12, 4), d = R(3, 15), up = R(0, 1) === 1, v = up ? t0 + d : t0 - d;
        return { html: `Le matin, il fait ${n(t0)} °C. La température ${up ? 'monte' : 'baisse'} de ${d} °C dans la journée. Quelle température fait-il le soir ?`, v, suffix: '°C', ans: a(v),
          corr: `${n(t0)} ${up ? '+' : '−'} ${d} = ${n(v)} °C.`,
          errs: errsF(v, [{ v: up ? t0 - d : t0 + d, m: up ? 'La température monte : on ajoute.' : 'La température baisse : on soustrait.' }, { v: -v, m: 'Attention au signe du résultat. Aide-toi d’un thermomètre.' }]),
          hints: H('Imagine un thermomètre.', up ? 'Monter, c’est ajouter.' : 'Baisser, c’est soustraire.', 'Exemple : −3 °C, puis +5 °C → 2 °C.') }; }
      const ctx = R(0, 1);
      if (ctx) { const mn = R(-25, -1), mx = R(1, 30), v = mx - mn;
        return { html: `Dans une ville, la température la plus basse de l’année a été ${n(mn)} °C et la plus haute ${mx} °C. Quel est l’écart entre ces deux températures ?`, v, suffix: '°C', ans: String(v),
          corr: `Écart = ${mx} − ${p(mn)} = ${mx} + ${-mn} = ${v} °C.`,
          errs: errsF(v, [{ v: mx + mn, m: 'Soustraire un nombre négatif, c’est ajouter son opposé : ' + mx + ' − ' + p(mn) + ' = ' + mx + ' + ' + -mn + '.' }]),
          hints: H('L’écart = la plus grande valeur − la plus petite.', 'Soustraire un nombre négatif revient à ajouter son opposé.', '') }; }
      const z = -R(5, 60), d = R(2, 40), v = z + d;
      return { html: `Un plongeur se trouve à l’altitude ${n(z)} m (sous le niveau de la mer). Il remonte de ${d} m. À quelle altitude se trouve-t-il ?`, v, suffix: 'm', ans: a(v),
        corr: `${n(z)} + ${d} = ${n(v)} m.${v > 0 ? ' Il est sorti de l’eau… sur un plongeoir !' : ''}`,
        errs: errsF(v, [{ v: z - d, m: 'Remonter, c’est ajouter.' }, { v: -v, m: 'Attention au signe du résultat.' }]),
        hints: H('Le niveau de la mer correspond à 0.', 'Remonter : on ajoute.', '') };
    } },
    { id: 'rel-chain', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const x = nz(-9, 9), y = nz(-9, 9), z = nz(-5, 5), v = x * y * z;
        return { html: `Calculer : ${M_(`${n(x)} × ${p(y)} × ${p(z)}`)}`, v, ans: a(v), corr: `${n(x)} × ${p(y)} = ${n(x * y)}, puis ${n(x * y)} × ${p(z)} = ${n(v)}.`,
          errs: errsF(v, [{ v: -v, m: 'Revois le signe : compte les facteurs négatifs.' }]),
          hints: H('Commence par le signe.', 'Compte les facteurs négatifs, puis multiplie les distances à zéro.', '') }; }
      const z = nz(-6, 6), x = z * nz(-5, 5), y = nz(-9, 9), v = x * y / z;
      return { html: `Calculer : ${M_(`${n(x)} × ${p(y)} ÷ ${p(z)}`)}`, v, ans: a(v), corr: `${n(x)} × ${p(y)} = ${n(x * y)}, puis ${n(x * y)} ÷ ${p(z)} = ${n(v)}.`,
        errs: errsF(v, [{ v: -v, m: 'Revois le signe : compte les nombres négatifs.' }]),
        hints: H('Calcule de gauche à droite (× et ÷ ont la même priorité).', 'Signe : compte les nombres négatifs.', '') };
    } }
  ]);

  /* ---------- Puissances ---------- */
  add('pui', [
    { id: 'pw-prefix', lv: [2, 3], auto: true, f(L) {
      const [nom, sym, base, e] = pick([['kilomètre', 'km', 'm', 3], ['mégawatt', 'MW', 'W', 6], ['gigaoctet', 'Go', 'octets', 9], ['téraoctet', 'To', 'octets', 12], ['milligramme', 'mg', 'g', -3], ['micromètre', 'µm', 'm', -6], ['nanomètre', 'nm', 'm', -9], ['mégaoctet', 'Mo', 'octets', 6]]);
      if (L === 2) return { html: `1 ${nom} (${sym}) = 10<sup>?</sup> ${base}. Quel est l’exposant ?`, v: e, ans: String(e),
        corr: `Le préfixe ${nom.replace(/(mètre|watt|octet|gramme)$/, '')} correspond à 10${sup(e)} : 1 ${sym} = 10${sup(e)} ${base}.`,
        errs: errsF(e, [{ v: -e, m: e > 0 ? 'Ce préfixe désigne un multiple : l’exposant est positif.' : 'Ce préfixe désigne une petite partie : l’exposant est négatif.' }]),
        hints: H('kilo, méga, giga, téra : 3, 6, 9, 12.', 'milli, micro, nano : −3, −6, −9.', '') };
      const x = R(2, 9), v = x * 10 ** e;
      return { html: `Écrire ${x} ${sym} en ${base}, en notation scientifique.`, v, form: 'sci', suffix: base, ans: `${x}*10^${e}`, tol: 1e-9 * v / Math.max(1, v),
        corr: `1 ${sym} = 10${sup(e)} ${base}, donc ${x} ${sym} = ${x} × 10${sup(e)} ${base}.`,
        errs: errsF(v, [{ v: x * 10 ** -e, m: 'Vérifie le signe de l’exposant du préfixe.' }]),
        hints: H('Commence par 1 ' + sym + ' en ' + base + '.', 'kilo 10³, méga 10⁶, giga 10⁹, téra 10¹², milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹.', '') };
    } },
    { id: 'pw-cmp', lv: [3, 4], auto: true, f(L) {
      let vals; do {
        vals = Array.from({ length: 4 }, () => { const m = R(11, 99) / 10, e = R(-4, 8); return { m, e, v: m * 10 ** e }; });
        if (L === 4) { const k = R(0, 3), sh = pick([1, -1]); vals[k] = { m: vals[k].m * 10 ** sh, e: vals[k].e - sh, v: vals[k].v }; }
      } while (new Set(vals.map(x => x.v.toPrecision(6))).size < 4);
      const big = R(0, 1) === 1, t = vals.reduce((b, x) => (big ? x.v > b.v : x.v < b.v) ? x : b);
      const lab = x => `${n(roundTo(x.m, 6))} × 10${sup(x.e)}`;
      return qcm(`Quel est le plus ${big ? 'grand' : 'petit'} de ces nombres ?`, lab(t), vals.map(lab),
        `On compare d’abord les puissances de 10 (quand les nombres sont en notation scientifique), puis les premiers facteurs. Le plus ${big ? 'grand' : 'petit'} est ${lab(t)}.`,
        H('Écris chaque nombre en notation scientifique.', 'Le nombre qui a la plus grande puissance de 10 est le plus grand.', ''));
    } }
  ]);

  /* ---------- Aires et volumes ---------- */
  add('aire', [
    { id: 'ar-prisme', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const x = R(2, 10), y = 2 * R(1, 6), h = R(3, 15), v = x * y / 2 * h;
        return { html: `Un prisme droit a pour base un triangle rectangle dont les côtés de l’angle droit mesurent ${x} cm et ${y} cm. Sa hauteur est ${h} cm. Calculer son volume.`, v, unit: 'cm³', units: UL, ans: a(v),
          corr: `Aire de la base : ${x} × ${y} ÷ 2 = ${x * y / 2} cm². V = ${x * y / 2} × ${h} = ${v} cm³.`,
          errs: errsF(v, [{ v: x * y * h, m: 'La base est un triangle : son aire est la moitié de ' + x + ' × ' + y + '.' }, { v: v / 3, m: 'On ne divise par 3 que pour les pyramides et les cônes.' }]),
          hints: H('Volume d’un prisme = aire de la base × hauteur.', 'Aire d’un triangle rectangle = produit des côtés de l’angle droit ÷ 2.', '') }; }
      const x = R(2, 12), y = R(2, 10), h = 3 * R(1, 6), v = x * y * h / 3;
      return { html: `Une pyramide a pour base un rectangle de ${x} cm sur ${y} cm, et une hauteur de ${h} cm. Calculer son volume.`, v, unit: 'cm³', units: UL, ans: a(v),
        corr: `Aire de la base : ${x} × ${y} = ${x * y} cm². V = ${x * y} × ${h} ÷ 3 = ${n(v)} cm³.`,
        errs: errsF(v, [{ v: x * y * h, m: 'Pour une pyramide, on divise par 3.' }]),
        hints: H('Volume d’une pyramide = aire de la base × hauteur ÷ 3.', `Aire de la base : ${x} × ${y}.`, '') };
    } },
    { id: 'ar-inv', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const c = R(2, 15);
        if (R(0, 1)) return { html: `Un carré a une aire de ${c * c} cm². Quelle est la longueur de son côté ?`, v: c, unit: 'cm', units: UL, ans: String(c),
          corr: `Côté × côté = ${c * c}, donc côté = √${c * c} = ${c} cm.`, errs: errsF(c, [{ v: c * c / 4, m: 'L’aire n’est pas le périmètre : cherche le nombre qui, multiplié par lui-même, donne ' + c * c + '.' }, { v: c * c / 2, m: 'L’aire d’un carré est côté × côté, pas côté × 2.' }]),
          hints: H('Aire d’un carré = côté × côté.', `Quel nombre multiplié par lui-même donne ${c * c} ?`, '') };
        return { html: `Un carré a un périmètre de ${4 * c} cm. Quelle est son aire ?`, v: c * c, unit: 'cm²', units: UL, ans: String(c * c),
          corr: `Côté = ${4 * c} ÷ 4 = ${c} cm. Aire = ${c} × ${c} = ${c * c} cm².`, errs: errsF(c * c, [{ v: 16 * c * c, m: 'Calcule d’abord le côté : périmètre ÷ 4.' }, { v: c, m: 'Tu as trouvé le côté. Calcule l’aire.' }]),
          hints: H('Commence par la longueur du côté.', 'Côté = périmètre ÷ 4, puis aire = côté².', '') }; }
      if (R(0, 1)) { const r = R(2, 12);
        return { html: `Un disque a une aire de ${r * r}π cm². Quel est son rayon ?`, v: r, unit: 'cm', units: UL, ans: String(r),
          corr: `π × r² = ${r * r}π, donc r² = ${r * r} et r = ${r} cm.`, errs: errsF(r, [{ v: r * r / 2, m: 'r² signifie r × r : cherche le nombre dont le carré vaut ' + r * r + '.' }, { v: r * r, m: 'Tu as trouvé r². Prends la racine carrée.' }]),
          hints: H('Aire d’un disque = π × r².', `r² = ${r * r}.`, '') }; }
      const l = R(2, 12), Lg = l + R(1, 10), A = l * Lg, P = 2 * (l + Lg);
      return { html: `Un rectangle a une aire de ${A} cm² et une longueur de ${Lg} cm. Quel est son périmètre ?`, v: P, unit: 'cm', units: UL, ans: String(P),
        corr: `Largeur = ${A} ÷ ${Lg} = ${l} cm. Périmètre = 2 × (${Lg} + ${l}) = ${P} cm.`, errs: errsF(P, [{ v: l, m: 'Tu as trouvé la largeur. Calcule ensuite le périmètre.' }, { v: Lg + l, m: 'Le périmètre compte deux longueurs et deux largeurs.' }]),
        hints: H('Commence par la largeur.', 'Largeur = aire ÷ longueur, puis périmètre = 2 × (L + l).', '') };
    } },
    { id: 'ar-litre', lv: [3, 4], auto: false, calc: true, f(L) {
      if (L === 3) { const r = R(3, 15), h = R(10, 40), V = Math.PI * r * r * h, v = V / 1000;
        return { html: `Une casserole cylindrique a un rayon intérieur de ${r} cm et une hauteur de ${h} cm. Quelle est sa contenance, en litres, arrondie au dixième ?`, v, round: 1, suffix: 'L', ans: a(roundTo(v, 1)),
          corr: `V = π × ${r}² × ${h} = ${r * r * h}π ≈ ${n(roundTo(V, 0))} cm³. 1 L = 1 000 cm³, donc ≈ ${n(roundTo(v, 1))} L.`,
          errs: errsF(v, [{ v: V, m: 'Ce résultat est en cm³ : divise par 1 000 pour obtenir des litres.' }, { v: 2 * Math.PI * r * h / 1000, m: 'Le volume d’un cylindre est π × r² × h.' }]),
          hints: H('Calcule le volume en cm³.', 'V = π × r² × h, puis 1 L = 1 000 cm³.', '') }; }
      const d = 2 * R(2, 8), v = 4 / 3 * Math.PI * (d / 2) ** 3;
      return { html: `Une balle a la forme d’une boule de ${d} cm de diamètre. Calculer son volume, arrondi au cm³.`, v, round: 0, unit: 'cm³', units: UL, ans: a(roundTo(v, 0)),
        corr: `Le rayon vaut ${d / 2} cm. V = 4/3 × π × ${d / 2}³ ≈ ${n(roundTo(v, 0))} cm³.`,
        errs: errsF(v, [{ v: roundTo(4 / 3 * Math.PI * d ** 3, 0), m: 'La formule utilise le rayon, qui est la moitié du diamètre.' }]), hints: [] };
    } }
  ]);

  /* ---------- Calcul littéral ---------- */
  add('litt', [
    { id: 'li-model', lv: [2, 3], auto: true, f(L) {
      const c = R(1, 9);
      if (L === 2) { const t = pick(['rect', 'tri', 'prix']);
        if (t === 'rect') return { html: `Un rectangle a une largeur de x cm et une longueur de (x + ${c}) cm. Exprimer son périmètre en fonction de x, sous forme réduite.`, f: x => 4 * x + 2 * c, form: 'red', ans: linA(4, 2 * c),
          corr: `P = 2 × (x + x + ${c}) = 2 × (2x + ${c}) = ${lin(4, 2 * c)}.`,
          errs: [{ f: x => 2 * x + c, m: 'Le périmètre compte deux longueurs et deux largeurs.' }, { f: x => 2 * x + 2 * c, m: 'Il y a deux largeurs (x) et deux longueurs (x + ' + c + ') : cela fait 4x.' }],
          hints: H('Périmètre d’un rectangle = 2 × (longueur + largeur).', 'Additionne, puis réduis.', '') };
        if (t === 'tri') return { html: `Un triangle équilatéral a des côtés de (x + ${c}) cm. Exprimer son périmètre en fonction de x, sous forme réduite.`, f: x => 3 * x + 3 * c, form: 'red', ans: linA(3, 3 * c),
          corr: `P = 3 × (x + ${c}) = ${lin(3, 3 * c)}.`,
          errs: [{ f: x => 3 * x + c, m: 'Le 3 multiplie tout le côté, donc aussi ' + c + '.' }],
          hints: H('Un triangle équilatéral a trois côtés égaux.', 'P = 3 × côté, puis développe.', '') };
        const pu = R(2, 6), s = R(5, 30);
        return { html: `Un cahier coûte ${pu} € et un sac coûte ${s} €. Exprimer, en fonction de x, le prix de x cahiers et d’un sac.`, f: x => pu * x + s, form: 'red', ans: linA(pu, s),
          corr: `x cahiers coûtent ${pu} × x = ${pu}x €. Avec le sac : ${lin(pu, s)}.`,
          errs: [{ f: x => (pu + s) * x, m: 'Il n’y a qu’un seul sac : ' + s + ' n’est pas multiplié par x.' }],
          hints: H('Combien coûtent x cahiers ?', 'Prix = (prix d’un cahier) × x + prix du sac.', '') }; }
      if (R(0, 1)) return { html: `Un rectangle a une largeur de x cm et une longueur de (x + ${c}) cm. Exprimer son aire en fonction de x, sous forme développée.`, f: x => x * x + c * x, form: 'dev', ans: poly([1, c, 0], 'x', true),
        corr: `A = x × (x + ${c}) = ${poly([1, c, 0])}.`,
        errs: [{ f: x => 4 * x + 2 * c, m: 'Tu as calculé le périmètre. L’aire = longueur × largeur.' }, { f: x => x * x + c, m: 'Distribue x sur les deux termes : x × ' + c + ' = ' + c + 'x.' }],
        hints: H('Aire = longueur × largeur.', 'Développe x(x + ' + c + ').', '') };
      return { html: `Un carré a des côtés de (x + ${c}) cm. Exprimer son aire en fonction de x, sous forme développée et réduite.`, f: x => (x + c) ** 2, form: 'dev', ans: poly([1, 2 * c, c * c], 'x', true),
        corr: `A = (x + ${c})² = x² + 2 × x × ${c} + ${c}² = ${poly([1, 2 * c, c * c])}.`,
        errs: [{ f: x => x * x + c * c, m: '(a + b)² = a² + 2ab + b² : il manque le double produit.' }, { f: x => 4 * x + 4 * c, m: 'Tu as calculé le périmètre. L’aire = côté².' }],
        hints: H('Aire d’un carré = côté².', '(a + b)² = a² + 2ab + b².', '') };
    } },
    { id: 'li-prod', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const k1 = R(2, 9), k2 = R(2, 9), sq = R(0, 1) === 1, K = k1 * k2;
        return { html: `Réduire : ${M_(sq ? `${k1}x × ${k2}x` : `${k1}x × ${k2}`)}`, f: sq ? x => K * x * x : x => K * x, form: 'red', ans: sq ? `${K}x^2` : `${K}x`,
          corr: sq ? `${k1} × ${k2} = ${K} et x × x = x², donc ${K}x².` : `${k1} × ${k2} = ${K}, donc ${K}x.`,
          errs: sq ? [{ f: x => K * x, m: 'x × x = x².' }, { f: x => (k1 + k2) * x * x, m: 'On multiplie les nombres, on ne les additionne pas.' }, { f: x => (k1 + k2) * x, m: 'C’est un produit, pas une somme.' }] : [{ f: x => (k1 + k2) * x, m: 'On multiplie les nombres, on ne les additionne pas.' }],
          hints: H('Multiplie les nombres entre eux, puis les lettres entre elles.', 'x × x = x².', 'Exemple : 3x × 4x = 12x².') }; }
      const k1 = nz(-9, 9), k2 = nz(-9, 9), cube = R(0, 1) === 1, K = k1 * k2;
      const t2 = k2 < 0 ? `(${n(k2)}x)` : `${n(k2)}x`;
      return { html: `Réduire : ${M_(cube ? `${n(k1)}x² × ${t2}` : `${n(k1)}x × ${t2}`)}`, f: cube ? x => K * x ** 3 : x => K * x * x, form: 'red', ans: cube ? `${K}x^3` : `${K}x^2`,
        corr: `${n(k1)} × ${p(k2)} = ${n(K)} et ${cube ? 'x² × x = x³' : 'x × x = x²'}, donc ${n(K)}x${cube ? '³' : '²'}.`,
        errs: [{ f: cube ? x => -K * x ** 3 : x => -K * x * x, m: 'Revois la règle des signes.' }, { f: cube ? x => K * x * x : x => K * x, m: cube ? 'x² × x = x³.' : 'x × x = x².' }],
        hints: H('Commence par le signe.', 'Multiplie les nombres, puis les puissances de x (on additionne les exposants).', 'Exemple : −2x² × 3x = −6x³.') };
    } }
  ]);

  /* ---------- Équations ---------- */
  add('eq', [
    { id: 'eq-frac', lv: [3], auto: true, f() {
      const k = pick([2, 3, 4, 5]), b = nz(-9, 9), c = R(-10, 10), s = k * (c - b);
      return { html: `Résoudre l’équation : ${M_(`${F('x', k)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${n(c)}`)}`, v: s, ans: `x=${s}`,
        corr: `${F('x', k)} = ${n(c)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${n(c - b)}, donc x = ${n(c - b)} × ${k} = ${n(s)}.`,
        errs: errsF(s, [{ v: c - b, m: 'Il reste à multiplier par ' + k + ' pour trouver x.' }, { v: (c - b) / k, m: 'x divisé par ' + k + ' vaut ' + n(c - b) + ' : on multiplie par ' + k + ', on ne divise pas.' }, { v: k * (c + b), m: 'Attention au signe quand tu changes ' + n(b) + ' de membre.' }]),
        hints: H('Isole d’abord la fraction.', `Puis multiplie les deux membres par ${k}.`, '') };
    } },
    { id: 'eq-model', lv: [2, 3], auto: true, f(L) {
      const k = R(2, 9), b = R(1, 12), c = R(15, 60);
      const E = { ax: `${k}x + ${b} = ${c}`, par: `${k}(x + ${b}) = ${c}`, swap: `${b}x + ${k} = ${c}`, sum: `x + ${k} + ${b} = ${c}`, mul: `${k}x × ${b} = ${c}` };
      if (L === 2) return qcm(`Je choisis un nombre x. Je le multiplie par ${k}, puis j’ajoute ${b}. J’obtiens ${c}.<br>Quelle équation traduit ce problème ?`, E.ax, [E.par, E.swap, E.sum, E.mul],
        `On multiplie x par ${k} : ${k}x. Puis on ajoute ${b} : ${k}x + ${b}. Le résultat est ${c} : ${E.ax}.`,
        H('Traduis les étapes dans l’ordre.', '« Multiplier x par ' + k + ' » s’écrit ' + k + 'x.', ''));
      return qcm(`Je choisis un nombre x. J’ajoute ${b}, puis je multiplie le résultat par ${k}. J’obtiens ${c}.<br>Quelle équation traduit ce problème ?`, E.par, [E.ax, E.swap, E.sum, E.mul],
        `On ajoute d’abord ${b} : x + ${b}. Puis on multiplie tout le résultat par ${k} : ${E.par}. Les parenthèses sont indispensables.`,
        H('Traduis les étapes dans l’ordre.', 'Quand on multiplie « le résultat », il faut des parenthèses.', ''));
    } }
  ]);

  /* ---------- Fonctions ---------- */
  add('fonc', [
    { id: 'fo-coef', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const k = nz(-9, 9), b = nz(-9, 9), askA = R(0, 1) === 1, v = askA ? k : b;
        return { html: `f est la fonction affine définie par ${M_(`f(x) = ${n(b)} ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x`)}. On écrit f(x) = ax + b. Quelle est la valeur de ${askA ? 'a (le coefficient directeur)' : 'b (l’ordonnée à l’origine)'} ?`, v, ans: a(v),
          corr: `f(x) = ${lin(k, b)} : a = ${n(k)} et b = ${n(b)}.`,
          errs: errsF(v, [{ v: askA ? b : k, m: askA ? 'a est le nombre qui multiplie x, même s’il est écrit en second.' : 'b est le nombre seul, sans x.' }, { v: -v, m: 'Garde le signe qui précède le nombre.' }]),
          hints: H('Réécris f(x) sous la forme ax + b.', 'a multiplie x ; b est le nombre seul.', '') }; }
      const k = pick([-2, -1, 1, 2, 0.5, -0.5]), b = R(-3, 3);
      return { html: `La droite ci-dessous représente une fonction affine f. Lire son coefficient directeur.${graphFig(k, b)}`, v: k, ans: a(k),
        corr: `Quand x augmente de ${Math.abs(k) < 1 ? 2 : 1}, f(x) ${k > 0 ? 'augmente' : 'diminue'} de ${n(Math.abs(k) < 1 ? 1 : Math.abs(k))}. Le coefficient directeur vaut ${n(k)}.`,
        errs: errsF(k, [{ v: b, m: 'C’est l’ordonnée à l’origine (là où la droite coupe l’axe vertical). Le coefficient directeur mesure la pente.' }, { v: -k, m: 'La droite ' + (k > 0 ? 'monte' : 'descend') + ' : le coefficient est ' + (k > 0 ? 'positif.' : 'négatif.') }, { v: 1 / k, m: 'On divise le déplacement vertical par le déplacement horizontal.' }]),
        hints: H('Choisis deux points de la droite sur des nœuds du quadrillage.', 'Coefficient = déplacement vertical ÷ déplacement horizontal.', '') };
    } },
    { id: 'fo-cmp', lv: [3, 4], auto: true, f(L) {
      const [quoi, u] = pick([['séances de piscine', 'séance'], ['heures de location de vélo', 'heure'], ['places de cinéma', 'place']]);
      const pB = R(5, 12), pA = R(2, pB - 2), aA = (pB - pA) * R(3, 12) + R(0, pB - pA - 1);
      const intro = `Tarif A : abonnement de ${aA} € puis ${pA} € par ${u}.<br>Tarif B : ${pB} € par ${u}, sans abonnement.`;
      if (L === 3) { const x = R(2, 25), cA = aA + pA * x, cB = pB * x, g = cA < cB ? 'Le tarif A' : cA > cB ? 'Le tarif B' : 'Les deux coûtent autant';
        return qcm(`${intro}<br>Pour ${x} ${quoi}, quel tarif est le plus avantageux ?`, g, ['Le tarif A', 'Le tarif B', 'Les deux coûtent autant'],
          `Tarif A : ${aA} + ${pA} × ${x} = ${cA} €. Tarif B : ${pB} × ${x} = ${cB} €. ${g === 'Les deux coûtent autant' ? 'Les deux prix sont égaux.' : g + ' est le moins cher.'}`,
          H('Calcule le prix avec chaque tarif.', 'Tarif A : abonnement + prix unitaire × nombre ; tarif B : prix unitaire × nombre.', ''), ['Le tarif A', 'Le tarif B', 'Les deux coûtent autant']); }
      const v = Math.floor(aA / (pB - pA)) + 1;
      return { html: `${intro}<br>À partir de combien de ${quoi} le tarif A devient-il strictement moins cher que le tarif B ?`, v, ans: String(v),
        corr: `On cherche x tel que ${aA} + ${pA}x &lt; ${pB}x, soit ${aA} &lt; ${pB - pA}x, donc x &gt; ${n(roundTo(aA / (pB - pA), 2))}. Le premier nombre entier qui convient est ${v}. (Pour ${v} : A = ${aA + pA * v} €, B = ${pB * v} €.)`,
        errs: errsF(v, [{ v: v - 1, m: `Pour ${v - 1}, le tarif A n’est pas strictement moins cher : vérifie en calculant les deux prix.` }, { v: Math.round(aA / pB), m: 'Compare les deux tarifs : la différence de prix par ' + u + ' est ' + (pB - pA) + ' €.' }]), hints: [] };
    } }
  ]);

  /* ---------- Statistiques ---------- */
  function barFig(labs, vals) {
    const mx = Math.max(...vals), top = mx + (mx % 2 ? 1 : 2), h = 140 / top, w = 200 / labs.length; let g = '';
    for (let i = 0; i <= top; i++) g += `<line x1="40" y1="${160 - i * h}" x2="250" y2="${160 - i * h}" stroke="var(--line)"/>${i % 2 === 0 ? `<text x="34" y="${163 - i * h}" text-anchor="end" style="font-size:9px">${i}</text>` : ''}`;
    const bars = vals.map((v, i) => `<rect x="${48 + i * w}" y="${160 - v * h}" width="${w - 14}" height="${v * h}" fill="currentColor" style="color:var(--accent)" opacity=".85"/><text x="${48 + i * w + (w - 14) / 2}" y="174" text-anchor="middle" style="font-size:10px">${labs[i]}</text>`).join('');
    return `<div class="fig"><svg viewBox="0 0 260 180" role="img" aria-label="Diagramme en barres : ${labs.map((l, i) => l + ' ' + vals[i]).join(', ')}">${g}<line x1="40" y1="160" x2="250" y2="160" stroke="var(--muted)" stroke-width="1.5"/>${bars}</svg><span class="small muted">Chaque ligne horizontale correspond à 1.</span></div>`;
  }
  add('stat', [
    { id: 'st-circ', lv: [2, 3], auto: true, f(L) {
      const T = pick([20, 24, 30, 36, 40, 60, 72, 90, 120, 180]), g = T / gcd(T, 360), m = T / g;
      const k1 = R(1, m - 2), k2 = R(1, m - 1 - k1), k3 = m - k1 - k2, e = [k1 * g, k2 * g, k3 * g];
      const cats = pick([['Football', 'Basket', 'Natation'], ['Rap', 'Pop', 'Rock'], ['Bus', 'Vélo', 'À pied'], ['Chat', 'Chien', 'Aucun animal']]), i = R(0, 2), ang = 360 * e[i] / T;
      if (L === 2) return { html: `Voici les réponses de ${T} élèves à un sondage :${htable('Réponse', cats, 'Effectif', e)}On représente cette série par un diagramme circulaire. Quelle est la mesure de l’angle du secteur « ${cats[i]} » ?`, v: ang, suffix: '°', ans: a(ang),
        corr: `Les ${T} élèves correspondent à 360°. Angle = ${e[i]} ÷ ${T} × 360 = ${n(ang)}°.`,
        errs: errsF(ang, [{ v: e[i] / T * 100, m: 'Tu as calculé un pourcentage. Le disque entier fait 360°, pas 100.' }, { v: 360 / e[i], m: 'L’angle est proportionnel à l’effectif : effectif ÷ total × 360.' }]),
        hints: H('Le disque entier (360°) représente tous les élèves.', 'Angle = effectif ÷ effectif total × 360.', '') };
      return { html: `Un diagramme circulaire représente les réponses de ${T} élèves. Le secteur « ${cats[i]} » a un angle de ${n(ang)}°. Combien d’élèves ont répondu « ${cats[i]} » ?`, v: e[i], ans: String(e[i]),
        corr: `360° correspondent à ${T} élèves. ${n(ang)} ÷ 360 × ${T} = ${e[i]} élèves.`,
        errs: errsF(e[i], [{ v: ang / 100 * T, m: 'Le disque entier fait 360°, pas 100.' }]),
        hints: H('Le disque entier représente les ' + T + ' élèves.', 'Effectif = angle ÷ 360 × total.', '') };
    } },
    { id: 'st-bar', lv: [1, 2], auto: true, f(L) {
      const labs = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
      if (L === 1) { const vals = labs.map(() => R(1, 12)), tot = vals.reduce((s, x) => s + x, 0);
        return { html: `Le diagramme indique le nombre de livres empruntés au CDI chaque jour d’une semaine. Combien de livres ont été empruntés en tout ?${barFig(labs, vals)}`, v: tot, ans: String(tot),
          corr: `${vals.join(' + ')} = ${tot} livres.`, errs: errsF(tot, [{ v: Math.max(...vals), m: 'On demande le total de la semaine : additionne les cinq barres.' }]),
          hints: H('Lis la hauteur de chaque barre.', 'Additionne les cinq effectifs.', '') }; }
      const T = pick([20, 25, 40, 50]); let vals, tries = 0;
      const q5 = T / 5, lo = Math.max(1, q5 - 4), hi = q5 + 4, okv = x => x >= 1 && x <= hi + 2;
      do { const v4 = [R(lo, hi), R(lo, hi), R(lo, hi), R(lo, hi)]; vals = [...v4, T - v4.reduce((s, x) => s + x, 0)]; tries++; } while (!okv(vals[4]) && tries < 300);
      if (!okv(vals[4])) { vals = T === 20 ? [3, 5, 4, 2, 6] : T === 25 ? [4, 6, 5, 3, 7] : T === 40 ? [8, 9, 7, 6, 10] : [10, 11, 9, 8, 12]; }
      const i = R(0, 4), v = vals[i] / T * 100;
      return { html: `Le diagramme indique le nombre de livres empruntés au CDI chaque jour d’une semaine (${T} livres en tout). Quel pourcentage des livres a été emprunté le ${['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'][i]} ?${barFig(labs, vals)}`, v, suffix: '%', ans: a(v),
        corr: `${vals[i]} ÷ ${T} = ${n(vals[i] / T)}, soit ${n(v)} %.`, errs: errsF(v, [{ v: vals[i], m: 'C’est l’effectif. La fréquence en % = effectif ÷ total × 100.' }]),
        hints: H('Lis la hauteur de la barre.', 'Pourcentage = effectif ÷ total × 100.', '') };
    } }
  ]);

  /* ---------- Probabilités ---------- */
  add('proba', [
    { id: 'pb-mot', lv: [1, 2], auto: true, f(L) {
      const w = pick(['MATHEMATIQUES', 'BREVET', 'COLLEGE', 'PROBABILITE', 'GEOMETRIE', 'TRIANGLE', 'PYTHAGORE', 'FONCTION', 'EQUATION']), len = w.length;
      let k, what;
      if (L === 1) { const letters = [...new Set(w)]; const c = pick(letters); k = [...w].filter(x => x === c).length; what = `la lettre ${c}`; }
      else { k = [...w].filter(x => 'AEIOUY'.includes(x)).length; what = 'une voyelle (A, E, I, O, U, Y)'; }
      const v = k / len;
      return { html: `On écrit chaque lettre du mot <b>${w}</b> sur un carton, puis on tire un carton au hasard. Quelle est la probabilité de tirer ${what} ?`, v, ans: `${k}/${len}`,
        corr: `Le mot compte ${len} lettres, dont ${k} favorable${k > 1 ? 's' : ''}. P = ${F(k, len)}${gcd(k, len) > 1 ? ' = ' + FR(k, len) : ''}.`,
        errs: errsF(v, [{ v: 1 / len, m: 'Compte combien de fois l’issue apparaît dans le mot.' }, { v: k / new Set(w).size, m: 'Chaque carton compte, même si une lettre est répétée : le total est ' + len + '.' }]),
        hints: H('Combien y a-t-il de cartons en tout ?', 'P = nombre de cartons favorables ÷ nombre total de cartons.', '') };
    } },
    { id: 'pb-inv', lv: [3, 4], auto: true, f(L) {
      if (L === 3) { const r = R(2, 9), T = r * pick([2, 3, 4, 5]) + (R(0, 1) ? 0 : r), bl = T - r;
        return { html: `Une urne contient ${r} boules rouges et des boules bleues, indiscernables au toucher. La probabilité de tirer une boule rouge est ${FR(r, T)}. Combien y a-t-il de boules bleues ?`, v: bl, ans: String(bl),
          corr: `${r} boules rouges représentent ${FR(r, T)} des boules : il y a ${r} ÷ ${FR(r, T)} = ${T} boules en tout, donc ${T} − ${r} = ${bl} bleues.`,
          errs: errsF(bl, [{ v: T, m: 'C’est le nombre total de boules. Enlève les rouges.' }]),
          hints: H('Trouve d’abord le nombre total de boules.', 'Total = nombre de rouges ÷ probabilité.', '') }; }
      const r = R(1, 6), b = r + R(2, 10), half = R(0, 1) === 1, x = half ? b - r : 2 * b - r;
      return { html: `Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et ${b} boules bleues. Combien de boules rouges faut-il ajouter pour que la probabilité de tirer une boule rouge soit égale à ${half ? F(1, 2) : F(2, 3)} ?`, v: x, ans: String(x),
        corr: half ? `Il faut autant de rouges que de bleues : ${b} rouges, donc ajouter ${b} − ${r} = ${x} boules.` : `Il faut deux fois plus de rouges que de bleues : ${2 * b} rouges, donc ajouter ${2 * b} − ${r} = ${x} boules.`,
        errs: errsF(x, [{ v: half ? b : 2 * b, m: 'C’est le nombre de rouges nécessaire. Il y en a déjà ' + r + '.' }]), hints: [] };
    } }
  ]);

  /* ---------- Arithmétique ---------- */
  add('arith', [
    { id: 'ar-crit', lv: [1], auto: true, f() {
      const d = pick([2, 3, 4, 5, 9, 10]), good = R(0, 1) === 1; let N;
      do { N = R(100, 9999); if (good) N -= N % d; } while (N < 100 || (N % d === 0) !== good);
      const s = [...String(N)].reduce((t, c) => t + +c, 0);
      const why = { 2: `son chiffre des unités est ${N % 10}`, 5: `son chiffre des unités est ${N % 10}`, 10: `son chiffre des unités est ${N % 10}`, 3: `la somme de ses chiffres vaut ${s}`, 9: `la somme de ses chiffres vaut ${s}`, 4: `le nombre formé par ses deux derniers chiffres est ${N % 100}` }[d];
      const rule = { 2: 'unités 0, 2, 4, 6 ou 8', 5: 'unités 0 ou 5', 10: 'unités 0', 3: 'somme des chiffres divisible par 3', 9: 'somme des chiffres divisible par 9', 4: 'deux derniers chiffres divisibles par 4' }[d];
      return qcm(`Le nombre ${n(N)} est-il divisible par ${d} ?`, good ? 'Oui' : 'Non', YN, `${good ? 'Oui' : 'Non'} : ${why} (critère : ${rule}).`,
        H(`Quel est le critère de divisibilité par ${d} ?`, `Divisible par ${d} : ${rule}.`, ''), YN);
    } }
  ]);

  /* ---------- Fractions ---------- */
  add('frac', [
    { id: 'fr-cmp', lv: [1, 2], auto: true, f(L) {
      let n1, d1, n2, d2;
      if (L === 1) { if (R(0, 1)) { d1 = d2 = R(3, 15); n1 = R(1, 20); do { n2 = R(1, 20); } while (n2 === n1); } else { n1 = n2 = R(1, 9); d1 = R(2, 15); do { d2 = R(2, 15); } while (d2 === d1); } }
      else { d1 = R(2, 8); d2 = d1 * R(2, 4); n1 = R(1, 2 * d1); n2 = R(1, 2 * d2); if (R(0, 1)) [n1, d1, n2, d2] = [n2, d2, n1, d1]; }
      const c = n1 * d2 - n2 * d1, s = c < 0 ? '<' : c > 0 ? '>' : '=';
      const corr = d1 === d2 ? `Même dénominateur : on compare les numérateurs, ${n1} ${s} ${n2}.` : n1 === n2 ? `Même numérateur : la fraction qui a le plus petit dénominateur est la plus grande (on partage en moins de parts).` : `On met au même dénominateur : ${d1 < d2 ? `${F(n1, d1)} = ${F(n1 * d2 / d1, d2)}, à comparer avec ${F(n2, d2)}` : `${F(n2, d2)} = ${F(n2 * d1 / d2, d1)}, à comparer avec ${F(n1, d1)}`}.`;
      return qcm(`Comparer les deux fractions : ${M_(`${F(n1, d1)} … ${F(n2, d2)}`)}<br>Quel symbole remplace les points ?`, s, ['<', '>', '='], `${corr} Donc ${F(n1, d1)} ${s} ${F(n2, d2)}.`,
        H('Les dénominateurs sont-ils égaux ?', 'Mets les fractions au même dénominateur, puis compare les numérateurs.', 'Exemple : 2/3 = 4/6, et 4/6 > 3/6.'), ['<', '>', '=']);
    } }
  ]);

  /* ---------- Programmes en blocs ---------- */
  add('algo', [
    { id: 'al-xy', lv: [2, 3], auto: true, f(L) {
      const x0 = R(-100, 100) * 1, y0 = R(-100, 100), k = R(3, 8), dx = 5 * nz(-6, 6), dy = L === 2 ? 5 * nz(-4, 4) : -5 * R(1, 6), extra = L === 3 ? 10 * R(1, 5) : 0;
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('mo', `aller à x : ${n(x0)} y : ${n(y0)}`) + SBloop(`répéter ${k} fois`, SB('mo', `ajouter ${n(dx)} à x`) + SB('mo', `ajouter ${n(dy)} à y`)) + (L === 3 ? SB('mo', `ajouter ${extra} à y`) : ''));
      const askX = L === 2, v = askX ? x0 + k * dx : y0 + k * dy + extra;
      return { html: `Voici un script :${sc}Quelle est ${askX ? 'l’abscisse x' : 'l’ordonnée y'} du lutin à la fin du programme ?`, v, ans: a(v),
        corr: askX ? `x part de ${n(x0)} et augmente de ${n(dx)} à chaque tour, ${k} fois : ${n(x0)} + ${k} × ${p(dx)} = ${n(v)}.` : `y part de ${n(y0)}, change de ${n(dy)} à chaque tour (${k} fois), puis augmente de ${extra} : ${n(y0)} + ${k} × ${p(dy)} + ${extra} = ${n(v)}.`,
        errs: errsF(v, [{ v: askX ? x0 + dx : y0 + dy + extra, m: 'La boucle est répétée ' + k + ' fois.' }, ...(L === 3 ? [{ v: y0 + k * dy, m: 'N’oublie pas le dernier bloc, après la boucle.' }] : [])]),
        hints: H('Combien de fois la boucle est-elle répétée ?', 'Valeur finale = valeur de départ + nombre de tours × ajout.', '') };
    } },
    { id: 'al-until', lv: [3, 4], auto: true, f(L) {
      const s0 = R(0, 10), c = R(3, 9), lim = R(30, 80); let S = s0, k = 0; while (!(S > lim)) { S += c; k++; }
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('va', `mettre S à ${s0}`) + SB('va', 'mettre n à 0') + SBloop(`répéter jusqu’à S > ${lim}`, SB('va', `ajouter ${c} à S`) + SB('va', 'ajouter 1 à n')) + SB('lo', L === 3 ? 'dire n' : 'dire S'));
      const v = L === 3 ? k : S;
      return { html: `Voici un script :${sc}Quel nombre le programme affiche-t-il ?`, v, ans: String(v),
        corr: `S prend les valeurs ${Array.from({ length: Math.min(k, 6) + 1 }, (_, i) => s0 + i * c).join(', ')}${k > 6 ? ', …' : ''}, ${S}. La boucle s’arrête dès que S > ${lim}, c’est-à-dire après ${k} tours : S = ${S} et n = ${k}. Le programme dit ${v}.`,
        errs: errsF(v, L === 3 ? [{ v: k - 1, m: 'La boucle continue tant que S n’est pas strictement plus grand que ' + lim + '.' }, { v: S, m: 'Le programme dit n, pas S.' }] : [{ v: S - c, m: 'La boucle continue tant que S n’est pas strictement plus grand que ' + lim + '.' }, { v: k, m: 'Le programme dit S, pas n.' }]),
        hints: H('Fais un tableau des valeurs de S et de n.', `On s’arrête dès que S dépasse ${lim}.`, '') };
    } }
  ]);

  /* =====================================================================
     Semaine du 29 novembre 2026
     ===================================================================== */
  const tolR = v => 1e-9 * Math.abs(v) / Math.max(1, Math.abs(v)); // tolérance relative, même pour 10⁻⁹
  const VF = ['Vrai', 'Faux'];
  const SBif2 = (cond, a1, a2) => `<div class="sb sb-ctl">si ${cond} alors<div class="sb-in">${a1}</div>sinon<div class="sb-in">${a2}</div><div class="sb-end"></div></div>`;
  function papFig(L) { // L=[A,B,C,D,E] ; B,A,D alignés ; C,A,E alignés ; (BC)//(DE)
    return `<div class="fig"><svg viewBox="0 0 260 175" role="img" aria-label="Configuration papillon : points ${L[1]}, ${L[0]}, ${L[3]} alignés, points ${L[2]}, ${L[0]}, ${L[4]} alignés, droites (${L[1]}${L[2]}) et (${L[3]}${L[4]}) parallèles">
      <line x1="40" y1="30" x2="184" y2="129" stroke="currentColor" stroke-width="2.5" style="color:var(--accent)"/>
      <line x1="160" y1="30" x2="88" y2="129" stroke="currentColor" stroke-width="2.5" style="color:var(--accent)"/>
      <line x1="40" y1="30" x2="160" y2="30" stroke="currentColor" stroke-width="2.5" style="color:var(--sun)"/>
      <line x1="88" y1="129" x2="184" y2="129" stroke="currentColor" stroke-width="2.5" style="color:var(--sun)"/>
      <text x="26" y="26">${L[1]}</text><text x="166" y="26">${L[2]}</text><text x="104" y="92">${L[0]}</text><text x="190" y="146">${L[3]}</text><text x="72" y="146">${L[4]}</text></svg>
      <span class="small muted">La figure n'est pas à l'échelle.</span></div>`;
  }

  /* ---------- Puissances ---------- */
  add('pui', [
    { id: 'pw-quot', lv: [3, 4], auto: true, f(L) {
      let A, Bn, m, k, v, html, corr, bad;
      if (L === 3) { A = R(2, 9); Bn = R(2, 9); m = R(-5, 8); k = R(-5, 8); const P = A * Bn, e = m + k + (P >= 10 ? 1 : 0), M = P >= 10 ? P / 10 : P; v = M * 10 ** e;
        html = `Calculer et donner le résultat en notation scientifique :<br>${M_(`(${A} × 10${sup(m)}) × (${Bn} × 10${sup(k)})`)}`;
        corr = `${A} × ${Bn} = ${P} et 10${sup(m)} × 10${sup(k)} = 10${sup(m + k)}. ${P >= 10 ? `${P} × 10${sup(m + k)} = ${n(M)} × 10${sup(e)}.` : `Résultat : ${P} × 10${sup(e)}.`}`;
        bad = [{ v: P * 10 ** (m * k), m: 'Pour multiplier des puissances de 10, on additionne les exposants.' }];
        return { html, v, form: 'sci', ans: `${a(M)}*10^${e}`, tol: tolR(v), corr, errs: errsF(v, bad), hints: H('Regroupe les nombres d’un côté et les puissances de 10 de l’autre.', '10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ, puis vérifie que le premier facteur est entre 1 et 10.', 'Exemple : (3 × 10²) × (4 × 10⁵) = 12 × 10⁷ = 1,2 × 10⁸.') }; }
      const r = R(11, 99) / 10; Bn = R(2, 5); A = roundTo(r * Bn, 6); m = R(-3, 9); k = R(-4, 6); v = r * 10 ** (m - k);
      return { html: `Calculer et donner le résultat en notation scientifique :<br>${M_(`${F(`${n(A)} × 10${sup(m)}`, `${Bn} × 10${sup(k)}`)}`)}`, v, form: 'sci', ans: `${a(r)}*10^${m - k}`, tol: tolR(v),
        corr: `${n(A)} ÷ ${Bn} = ${n(r)} et 10${sup(m)} ÷ 10${sup(k)} = 10${sup(m - k)}. Résultat : ${n(r)} × 10${sup(m - k)}.`,
        errs: errsF(v, [{ v: r * 10 ** (m + k), m: 'Pour diviser des puissances de 10, on soustrait les exposants.' }]), hints: [] };
    } },
    { id: 'pw-dec', lv: [2, 3], auto: true, f(L) {
      const m = R(11, 99) / 10, e = L === 2 ? R(2, 6) : -R(1, 5), v = m * 10 ** e;
      const show = x => n(roundTo(x, 12));
      const good = show(v), wr = [show(m * 10 ** (e + 1)), show(m * 10 ** (e - 1)), show(m * 10 ** -e), show(m * 10 ** (e + 2))];
      return qcm(`Le nombre ${M_(`${n(m)} × 10${sup(e)}`)} est égal à :`, good, wr,
        `${e > 0 ? `Multiplier par 10${sup(e)}, c’est décaler la virgule de ${e} rangs vers la droite` : `Multiplier par 10${sup(e)}, c’est décaler la virgule de ${-e} rang${e < -1 ? 's' : ''} vers la gauche`} : ${n(m)} × 10${sup(e)} = ${good}.`,
        H('Le signe de l’exposant indique le sens du décalage.', 'Exposant positif : la virgule va vers la droite. Exposant négatif : vers la gauche.', 'Exemple : 2,5 × 10³ = 2 500 et 2,5 × 10⁻² = 0,025.'));
    } }
  ]);

  /* ---------- Arithmétique ---------- */
  add('arith', [
    { id: 'ar-vf', lv: [2, 3], auto: true, f(L) {
      if (R(0, 2) === 0) { let k; do { k = R(21, 99); } while (k % 2 === 0 || k % 5 === 0); const pr = G.M.isPrime(k); let d = 3; while (!pr && k % d) d += 2;
        return qcm(`Vrai ou faux ? « ${k} est un nombre premier. »`, pr ? 'Vrai' : 'Faux', VF, pr ? `Vrai : ${k} n’est divisible par aucun nombre premier inférieur ou égal à ${Math.floor(Math.sqrt(k))}.` : `Faux : ${k} = ${d} × ${k / d}.`,
          H('Un nombre premier a exactement deux diviseurs : 1 et lui-même.', 'Teste la divisibilité par 3, 7, 11…', ''), VF); }
      const S1 = [['La somme de deux nombres impairs est toujours paire.', 1, '(2k + 1) + (2m + 1) = 2(k + m + 1), qui est pair.'],
        ['Le produit de deux nombres impairs est toujours pair.', 0, 'Contre-exemple : 3 × 5 = 15, qui est impair.'],
        ['Tout nombre premier est impair.', 0, 'Contre-exemple : 2 est premier et pair.'],
        ['1 est un nombre premier.', 0, '1 n’a qu’un seul diviseur : il n’est pas premier.'],
        ['La somme de trois entiers consécutifs est toujours un multiple de 3.', 1, 'n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).'],
        ['Le produit de deux entiers consécutifs est toujours pair.', 1, 'L’un des deux entiers est pair, donc le produit est pair.']];
      const S2 = [['Si un nombre est divisible par 6, alors il est divisible par 3.', 1, '6 = 2 × 3 : un multiple de 6 est aussi un multiple de 3.'],
        ['Si un nombre est divisible par 3, alors il est divisible par 6.', 0, 'Contre-exemple : 9 est divisible par 3, mais pas par 6.'],
        ['Un nombre divisible par 2 et par 5 est divisible par 10.', 1, '2 et 5 sont premiers entre eux, donc le nombre est divisible par 2 × 5 = 10.'],
        ['Un nombre divisible par 4 et par 6 est divisible par 24.', 0, 'Contre-exemple : 12 est divisible par 4 et par 6, mais pas par 24.'],
        ['La somme de deux nombres premiers est toujours paire.', 0, 'Contre-exemple : 2 + 3 = 5.'],
        ['Le carré d’un nombre pair est toujours un multiple de 4.', 1, '(2k)² = 4k².']];
      const [s, t, c] = pick(L === 2 ? S1 : S2);
      return qcm(`Vrai ou faux ? « ${s} »`, t ? 'Vrai' : 'Faux', VF, `${t ? 'Vrai' : 'Faux'}. ${c}`,
        H('Essaie avec quelques exemples.', 'Un seul contre-exemple suffit pour montrer qu’une affirmation est fausse. Pour montrer qu’elle est vraie, il faut un raisonnement général.', ''), VF);
    } },
    { id: 'ar-ndiv', lv: [2, 3], auto: true, f(L) {
      const N = L === 2 ? R(12, 60) : R(61, 200), ds = []; for (let d = 1; d <= N; d++) if (N % d === 0) ds.push(d);
      return { html: `Combien le nombre ${N} a-t-il de diviseurs (en comptant 1 et ${N}) ?`, v: ds.length, ans: String(ds.length),
        corr: `Diviseurs de ${N} : ${ds.join(', ')}. Il y en a ${ds.length}.`,
        errs: errsF(ds.length, [{ v: ds.length - 2, m: '1 et le nombre lui-même sont aussi des diviseurs.' }, { v: Math.ceil(ds.length / 2), m: 'Chaque diviseur d va avec un autre : ' + N + ' ÷ d. N’oublie pas les deux.' }]),
        hints: H('Cherche les diviseurs par paires.', `Teste 1, 2, 3… jusqu’à ${Math.floor(Math.sqrt(N))} : chaque diviseur d donne aussi ${N} ÷ d.`, 'Exemple : 12 → 1 et 12, 2 et 6, 3 et 4 : 6 diviseurs.') };
    } }
  ]);

  /* ---------- Pythagore ---------- */
  add('pyth', [
    { id: 'py-iso', lv: [2, 3], auto: true, f(L) {
      const t = pick(TRIPLES.slice(0, 7)), k = pick([1, 1, 2]), c = t[2] * k, hb = t[0] * k, h = t[1] * k, b = 2 * hb;
      if (L === 2) return { html: `ABC est un triangle isocèle en A avec AB = AC = ${c} cm et BC = ${b} cm. H est le milieu de [BC], et (AH) est perpendiculaire à (BC). Calculer AH.`, v: h, suffix: 'cm', ans: String(h),
        corr: `BH = ${b} ÷ 2 = ${hb} cm. Dans le triangle ABH rectangle en H : AH² = ${c}² − ${hb}² = ${c * c - hb * hb}, donc AH = ${h} cm.`,
        errs: errsF(h, [{ v: Math.sqrt(c * c - b * b) || -1, m: 'H est le milieu de [BC] : BH = BC ÷ 2.' }, { v: Math.sqrt(c * c + hb * hb), m: '[AB] est l’hypoténuse : on soustrait, AH² = AB² − BH².' }]),
        hints: H('Le triangle ABH est rectangle en H.', `BH = BC ÷ 2 = ${hb} cm, puis AH² = AB² − BH².`, '') };
      const A = b * h / 2;
      return { html: `ABC est un triangle isocèle en A avec AB = AC = ${c} cm et BC = ${b} cm. Calculer l’aire du triangle ABC.`, v: A, unit: 'cm²', units: UL, ans: String(A),
        corr: `La hauteur issue de A coupe [BC] en son milieu H : BH = ${hb} cm. AH² = ${c}² − ${hb}² = ${h * h}, donc AH = ${h} cm. Aire = ${b} × ${h} ÷ 2 = ${A} cm².`,
        errs: errsF(A, [{ v: b * h, m: 'L’aire d’un triangle est base × hauteur ÷ 2.' }, { v: b * c / 2, m: '[AB] n’est pas la hauteur : calcule d’abord AH avec le théorème de Pythagore.' }]),
        hints: H('Il faut la hauteur AH.', 'Calcule AH dans le triangle ABH rectangle en H, puis aire = BC × AH ÷ 2.', '') };
    } },
    { id: 'py-cadre', lv: [2, 3], auto: true, f(L) {
      const t = pick(TRIPLES.slice(0, 6)), k = L === 2 ? pick([10, 20, 5]) : pick([1.2, 1.5, 2.5, 0.5]), good = R(0, 1) === 1;
      const x = roundTo(t[0] * k, 6), y = roundTo(t[1] * k, 6), z = roundTo(t[2] * k + (good ? 0 : pick([-1, 1]) * (L === 2 ? 2 : 0.1)), 6);
      const s2 = roundTo(x * x + y * y, 6), z2 = roundTo(z * z, 6);
      return qcm(`Un menuisier fabrique un cadre rectangulaire de ${n(x)} cm sur ${n(y)} cm. Il mesure la diagonale : ${n(z)} cm.<br>Les angles du cadre sont-ils droits ?`, good ? 'Oui' : 'Non', YN,
        `${n(x)}² + ${n(y)}² = ${n(s2)} et ${n(z)}² = ${n(z2)}. ${good ? 'L’égalité est vérifiée : d’après la réciproque du théorème de Pythagore, l’angle est droit.' : 'Les deux résultats sont différents : l’angle n’est pas droit (contraposée du théorème de Pythagore).'}`,
        H('Compare le carré de la diagonale à la somme des carrés des côtés.', 'Égalité : angle droit (réciproque de Pythagore). Sinon : pas d’angle droit.', ''), YN);
    } }
  ]);

  /* ---------- Thalès ---------- */
  add('thales', [
    { id: 'th-pap2', lv: [2, 3], auto: true, f(L) {
      const k = pick([2, 3, 1.5, 0.5, 2.5]), AB = 2 * R(1, 5), AD = AB * k, BC = 2 * R(1, 6), AC = 2 * R(1, 6), DE = BC * k, AE = AC * k, v = L === 2 ? DE : AE;
      return { html: `Les points B, A, D sont alignés, ainsi que C, A, E, et les droites (BC) et (DE) sont parallèles. On donne AB = ${AB} cm, AD = ${n(AD)} cm, ${L === 2 ? `BC = ${BC} cm. Calculer DE.` : `AC = ${AC} cm. Calculer AE.`}${papFig(['A', 'B', 'C', 'D', 'E'])}`, v, suffix: 'cm', ans: a(v),
        corr: `D’après le théorème de Thalès : AD/AB = AE/AC = DE/BC. ${L === 2 ? `DE = ${BC} × ${n(AD)} ÷ ${AB} = ${n(DE)} cm.` : `AE = ${AC} × ${n(AD)} ÷ ${AB} = ${n(AE)} cm.`}`,
        errs: errsF(v, [{ v: (L === 2 ? BC : AC) * AB / AD, m: 'Vérifie l’ordre des rapports : AD/AB = DE/BC (petit triangle sur grand triangle, ou l’inverse, mais dans le même ordre).' }]),
        hints: H('C’est une configuration « papillon » de Thalès.', 'AD/AB = AE/AC = DE/BC, puis produit en croix.', '') };
    } },
    { id: 'th-rec2', lv: [3, 4], auto: true, f() {
      const k = pick([1.5, 2, 2.5, 0.5, 3]), AB = R(2, 9), AC = R(2, 9), good = R(0, 1) === 1, AD = roundTo(AB * k, 6), AE = roundTo(AC * k + (good ? 0 : pick([-0.5, 0.5])), 6);
      return qcm(`Les points B, A, D sont alignés dans cet ordre, ainsi que C, A, E. On donne AB = ${AB} cm, AD = ${n(AD)} cm, AC = ${AC} cm et AE = ${n(AE)} cm.<br>Les droites (BC) et (DE) sont-elles parallèles ?${papFig(['A', 'B', 'C', 'D', 'E'])}`, good ? 'Oui' : 'Non', YN,
        `AD/AB = ${n(AD)} ÷ ${AB} = ${n(roundTo(AD / AB, 4))} et AE/AC = ${n(AE)} ÷ ${AC} ${Number.isInteger(roundTo(AE / AC * 1e4, 6)) ? '=' : '≈'} ${n(roundTo(AE / AC, 4))}. ${good ? 'Les rapports sont égaux et les points sont alignés dans le même ordre : d’après la réciproque du théorème de Thalès, (BC) // (DE).' : 'Les rapports sont différents : les droites ne sont pas parallèles.'}`,
        H('Calcule les deux rapports AD/AB et AE/AC.', 'S’ils sont égaux (et les points dans le même ordre), les droites sont parallèles.', ''), YN);
    } }
  ]);

  /* ---------- Programmes en blocs ---------- */
  add('algo', [
    { id: 'al-inv', lv: [2, 3], auto: true, f(L) {
      const k = R(2, 6), b = L === 2 ? R(1, 9) : -R(1, 9), x = L === 2 ? R(1, 12) : R(-8, 12), r = k * x + b;
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('se', 'demander « Choisis un nombre » et attendre') + SB('va', `mettre résultat à (réponse × ${k})`) + SB('va', `ajouter ${n(b)} à résultat`) + SB('lo', 'dire résultat'));
      return { html: `Voici un script :${sc}Le lutin a dit <b>${n(r)}</b>. Quel nombre avait-on répondu ?`, v: x, ans: a(x),
        corr: `On remonte le programme : ${n(r)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${n(r - b)}, puis ${n(r - b)} ÷ ${k} = ${n(x)}. Vérification : ${n(x)} × ${k} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${n(r)}.`,
        errs: errsF(x, [{ v: k * r + b, m: 'On cherche le nombre de départ : il faut faire les opérations inverses, dans l’ordre inverse.' }, { v: (r + b) / k, m: 'L’inverse d’« ajouter ' + n(b) + ' » est « soustraire ' + n(b) + ' ».' }, { v: r / k - b, m: 'Commence par défaire la dernière étape (l’ajout), puis la multiplication.' }]),
        hints: H('Pars du résultat et remonte le programme.', 'Fais les opérations inverses : d’abord soustraire, puis diviser.', '') };
    } },
    { id: 'al-reste', lv: [1, 2], auto: true, f(L) {
      const d = pick([2, 3, 5]), x = R(10, 99), s = R(20, 80);
      const cond = L === 1 ? `(reste de réponse ÷ ${d}) = 0` : `(reste de réponse ÷ ${d}) = 0 et réponse > ${s}`;
      const ok = x % d === 0 && (L === 1 || x > s);
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('se', 'demander « Choisis un nombre » et attendre') + SBif2(cond, SB('lo', 'dire « Gagné »'), SB('lo', 'dire « Perdu »')));
      return qcm(`On exécute ce script et on répond <b>${x}</b> :${sc}Que dit le lutin ?`, ok ? 'Gagné' : 'Perdu', ['Gagné', 'Perdu'],
        `Le reste de ${x} ÷ ${d} est ${x % d}${L === 2 ? ` et ${x} ${x > s ? '>' : '≤'} ${s}` : ''}. ${ok ? 'La condition est vraie : le lutin dit « Gagné ».' : 'La condition est fausse : le lutin dit « Perdu ».'}`,
        H(`Calcule le reste de la division de ${x} par ${d}.`, L === 2 ? 'Avec « et », les deux conditions doivent être vraies.' : 'Reste 0 : la condition est vraie.', ''), ['Gagné', 'Perdu']);
    } }
  ]);

  /* ---------- Fonctions ---------- */
  add('fonc', [
    { id: 'fo-trad', lv: [1, 2], auto: true, f(L) {
      const k = R(2, 9), b = R(1, 9);
      const E = { a: `f(x) = ${k}x − ${b}`, p: `f(x) = ${k}(x − ${b})`, s: `f(x) = x − ${k * b}`, w: `f(x) = ${b}x − ${k}`, q: `f(x) = ${k} − ${b}x` };
      if (L === 1) return qcm(`Une fonction f associe à un nombre x le résultat de ce programme : « multiplier par ${k}, puis soustraire ${b} ». Quelle est son expression ?`, E.a, [E.p, E.s, E.w, E.q],
        `On multiplie x par ${k} : ${k}x. Puis on soustrait ${b} : ${E.a}.`, H('Traduis les étapes dans l’ordre.', '« Multiplier x par ' + k + ' » s’écrit ' + k + 'x.', ''));
      return qcm(`Une fonction f associe à un nombre x le résultat de ce programme : « soustraire ${b}, puis multiplier le résultat par ${k} ». Quelle est son expression ?`, E.p, [E.a, E.s, E.w, E.q],
        `On soustrait d’abord ${b} : x − ${b}. Puis on multiplie tout par ${k} : ${E.p}. Les parenthèses sont indispensables.`, H('Traduis les étapes dans l’ordre.', 'Multiplier « le résultat » demande des parenthèses.', ''));
    } },
    { id: 'fo-pt', lv: [2, 3], auto: true, f(L) {
      const x0 = R(-5, 5), good = R(0, 1) === 1; let expr, y;
      if (L === 2) { const k = nz(-6, 6), b = nz(-9, 9); expr = lin(k, b); y = k * x0 + b; }
      else { const A = nz(-3, 3), c = nz(-9, 9); expr = poly([A, 0, c]); y = A * x0 * x0 + c; }
      const y0 = good ? y : y + nz(-3, 3);
      return qcm(`On considère la fonction ${M_(`f(x) = ${expr}`)}. Le point A${pt(x0, y0)} appartient-il à la représentation graphique de f ?`, good ? 'Oui' : 'Non', YN,
        `f(${n(x0)}) = ${n(y)}. ${good ? `C’est bien l’ordonnée de A : A appartient à la courbe.` : `L’ordonnée de A est ${n(y0)} ≠ ${n(y)} : A n’appartient pas à la courbe.`}`,
        H('Calcule l’image de l’abscisse de A.', 'A(x ; y) est sur la courbe de f si et seulement si f(x) = y.', ''), YN);
    } }
  ]);

  /* ---------- Probabilités ---------- */
  add('proba', [
    { id: 'pb-freq', lv: [1, 2], auto: true, f(L) {
      const N = pick([50, 100, 200, 250, 500]), m = R(Math.round(N / 8), Math.round(N / 4)), v = m / N * 100;
      if (L === 1) return { html: `On a lancé un dé ${N} fois. Le 6 est sorti ${m} fois. Quelle est la fréquence d’apparition du 6, en pourcentage ?`, v, suffix: '%', ans: a(v),
        corr: `Fréquence = ${m} ÷ ${N} = ${n(m / N)}, soit ${n(v)} %.`, errs: errsF(v, [{ v: m / N, m: 'Tu as la fréquence sous forme décimale : multiplie par 100 pour l’avoir en %.' }, { v: m, m: 'C’est l’effectif. La fréquence = effectif ÷ effectif total.' }]),
        hints: H('Fréquence = effectif ÷ effectif total.', 'Puis multiplie par 100 pour l’avoir en %.', '') };
      return qcm(`On a lancé un dé équilibré ${N} fois. Le 6 est sorti ${m} fois (fréquence ${n(v)} %). Si on lance ce dé un très grand nombre de fois, la fréquence d’apparition du 6 :`, 'se rapprochera de 1/6, soit environ 16,7 %',
        ['se rapprochera de 1/6, soit environ 16,7 %', `restera égale à ${n(v)} %`, 'se rapprochera de 50 %', 'augmentera jusqu’à 100 %'],
        'Quand on répète une expérience un grand nombre de fois, la fréquence se rapproche de la probabilité. Le dé est équilibré : P(6) = 1/6 ≈ 16,7 %.',
        H('Quelle est la probabilité d’obtenir 6 avec un dé équilibré ?', 'Sur un grand nombre d’essais, la fréquence se rapproche de la probabilité.', ''));
    } },
    { id: 'pb-equi', lv: [2, 3], auto: true, f(L) {
      const C = ['Oui, le jeu est équitable', 'Non, Ali a plus de chances de gagner', 'Non, Zoé a plus de chances de gagner'];
      let txt, pa, pbb, corr;
      if (L === 2) { const S = [['un nombre pair', [2, 4, 6]], ['un nombre impair', [1, 3, 5]], ['un multiple de 3', [3, 6]], ['un nombre premier', [2, 3, 5]], ['un nombre inférieur ou égal à 2', [1, 2]], ['un 5 ou un 6', [5, 6]], ['un nombre supérieur ou égal à 4', [4, 5, 6]]];
        let A, Bq; do { A = pick(S); Bq = pick(S); } while (A === Bq || A[1].some(x => Bq[1].includes(x)));
        pa = A[1].length; pbb = Bq[1].length; txt = `On lance un dé équilibré à six faces. Ali gagne s’il obtient ${A[0]}, Zoé gagne si elle obtient ${Bq[0]}. Sinon, personne ne gagne.`;
        corr = `Ali : ${A[1].join(', ')}, soit ${pa} chance${pa > 1 ? 's' : ''} sur 6. Zoé : ${Bq[1].join(', ')}, soit ${pbb} chance${pbb > 1 ? 's' : ''} sur 6.`; }
      else { const s = R(4, 10); pa = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j <= s) pa++; pbb = 36 - pa;
        txt = `On lance deux dés équilibrés et on additionne les résultats. Ali gagne si la somme est inférieure ou égale à ${s}, Zoé gagne sinon.`;
        corr = `Sur les 36 issues équiprobables, ${pa} donnent une somme inférieure ou égale à ${s}, et ${pbb} une somme supérieure. P(Ali) = ${pa}/36 et P(Zoé) = ${pbb}/36.`; }
      const g = pa === pbb ? C[0] : pa > pbb ? C[1] : C[2];
      return qcm(`${txt}<br>Ce jeu est-il équitable ?`, g, C, `${corr} ${g === C[0] ? 'Les probabilités sont égales : le jeu est équitable.' : 'Les probabilités sont différentes : le jeu n’est pas équitable.'}`,
        H('Calcule la probabilité de gagner de chaque joueur.', L === 3 ? 'Fais un tableau à double entrée des 36 sommes possibles.' : 'Compte les issues favorables à chacun.', ''), C);
    } }
  ]);

  /* ---------- Statistiques ---------- */
  add('stat', [
    { id: 'st-ajout', lv: [2, 3], auto: true, f(L) {
      let k, m, x, nm; do { k = L === 2 ? R(3, 6) : R(5, 9); m = L === 2 ? R(8, 15) : R(80, 150) / 10; nm = R(Math.ceil(m) - 2, Math.floor(m) + 2); x = roundTo(nm * (k + 1) - k * m, 6); } while (x < 0 || x > 20 || !Number.isInteger(x * 2) || nm === m);
      return { html: `La moyenne des ${k} premières notes de Sacha est ${n(m)} sur 20. Sacha obtient ${n(x)} à la note suivante. Quelle est sa nouvelle moyenne ?`, v: nm, ans: a(nm),
        corr: `Somme des ${k} premières notes : ${k} × ${n(m)} = ${n(k * m)}. Nouvelle somme : ${n(k * m)} + ${n(x)} = ${n(k * m + x)}. Nouvelle moyenne : ${n(k * m + x)} ÷ ${k + 1} = ${n(nm)}.`,
        errs: errsF(nm, [{ v: (m + x) / 2, m: 'La moyenne ' + n(m) + ' compte pour ' + k + ' notes, pas pour une seule.' }, { v: (k * m + x) / k, m: 'Il y a maintenant ' + (k + 1) + ' notes.' }]),
        hints: H('Retrouve d’abord la somme des premières notes.', 'Somme = moyenne × nombre de notes. Ajoute la nouvelle note, puis divise par le nouveau nombre de notes.', '') };
    } },
    { id: 'st-vf', lv: [2, 3], auto: true, f(L) {
      const vals = Array.from({ length: L === 2 ? 7 : 8 }, () => R(2, 20)), s = vals.slice().sort((x, y) => x - y), c = s.length;
      const med = c % 2 ? s[(c - 1) / 2] : (s[c / 2 - 1] + s[c / 2]) / 2, moy = vals.reduce((t, x) => t + x, 0) / c, et = s[c - 1] - s[0];
      const T = [[`La médiane de cette série est ${n(med)}.`, `La médiane de cette série est ${n(med + pick([-1, 1]))}.`],
        [`L’étendue de cette série est ${et}.`, `L’étendue de cette série est ${s[c - 1]}.`],
        [`La moyenne de cette série est ${moy > med ? 'supérieure' : moy < med ? 'inférieure' : 'égale'} à sa médiane.`, `La moyenne de cette série est ${moy > med ? 'inférieure' : 'supérieure'} à sa médiane.`],
        [`Au moins la moitié des valeurs sont supérieures ou égales à ${n(med)}.`, `Plus de la moitié des valeurs sont strictement supérieures à ${s[c - 1] - 1}.`]];
      const [tv, fv] = pick(T), good = R(0, 1) === 1;
      return qcm(`Voici une série de valeurs : ${M_(vals.join(' ; '))}.<br>Vrai ou faux ? « ${good ? tv : fv} »`, good ? 'Vrai' : 'Faux', VF,
        `Série rangée : ${s.join(' ; ')}. Médiane : ${n(med)} ; moyenne : ${n(roundTo(moy, 2))} ; étendue : ${s[c - 1]} − ${s[0]} = ${et}. L’affirmation est donc ${good ? 'vraie' : 'fausse'}.`,
        H('Range d’abord les valeurs dans l’ordre croissant.', 'Médiane : valeur du milieu. Étendue : plus grande − plus petite. Moyenne : somme ÷ effectif.', ''), VF);
    } }
  ]);

  /* ---------- Proportionnalité ---------- */
  add('prop', [
    { id: 'pr-recette', lv: [1, 2], auto: true, f(L) {
      const [ing, u, base] = pick([['de farine', 'g', 50], ['de sucre', 'g', 25], ['de lait', 'cL', 10], ['de beurre', 'g', 20], ['de chocolat', 'g', 25]]);
      const p = pick([4, 6, 8]), p2 = L === 1 ? p * pick([2, 3]) : pick([2, 3, 5, 10, 12].filter(x => x !== p)), q = base * p * R(1, 4), v = q * p2 / p;
      return { html: `Une recette pour ${p} personnes demande ${n(q)} ${u} ${ing}. Quelle quantité ${ing} faut-il pour ${p2} personnes ?`, v, suffix: u, ans: a(v),
        corr: `Pour 1 personne : ${n(q)} ÷ ${p} = ${n(q / p)} ${u}. Pour ${p2} personnes : ${n(q / p)} × ${p2} = ${n(v)} ${u}.`,
        errs: errsF(v, [{ v: q + p2 - p, m: 'La quantité est proportionnelle au nombre de personnes : on multiplie, on n’ajoute pas.' }, { v: q * p / p2, m: 'Plus de personnes demande plus d’ingrédients (et inversement).' }]),
        hints: H('Combien faut-il pour une seule personne ?', 'Passe par l’unité, ou utilise un coefficient de proportionnalité.', '') };
    } },
    { id: 'pr-cmp', lv: [2, 3], auto: true, f(L) {
      const C = ['Le paquet A', 'Le paquet B', 'Le même prix au kilo'];
      const pk1 = R(40, 160) / 10, pk2 = pk1 + pick([-1, 1]) * R(1, 15) / 10 * (R(0, 4) ? 1 : 0), m1 = pick([200, 400, 500, 600]), m2 = pick([300, 800, 1000, 200].filter(x => x !== m1));
      const p1 = roundTo(pk1 * m1 / 1000, 2), p2 = roundTo(pk2 * m2 / 1000, 2), k1 = p1 / m1 * 1000, k2 = p2 / m2 * 1000;
      const g = Math.abs(k1 - k2) < 1e-9 ? C[2] : k1 < k2 ? C[0] : C[1];
      return qcm(`Paquet A : ${m1} g de ${L === 2 ? 'café' : 'fromage'} pour ${n(p1)} €.<br>Paquet B : ${m2} g pour ${n(p2)} €.<br>Quel paquet est le moins cher au kilogramme ?`, g, C,
        `Prix au kilo : A : ${n(p1)} ÷ ${m1} × 1 000 ${Number.isInteger(roundTo(k1 * 100, 6)) ? '=' : '≈'} ${n(roundTo(k1, 2))} € ; B : ${n(p2)} ÷ ${m2} × 1 000 ${Number.isInteger(roundTo(k2 * 100, 6)) ? '=' : '≈'} ${n(roundTo(k2, 2))} €.`,
        H('Compare les prix pour une même masse.', 'Prix au kilo = prix ÷ masse en g × 1 000.', ''), C);
    } }
  ]);

  /* ---------- Calcul littéral ---------- */
  add('litt', [
    { id: 'li-astuce', lv: [3, 4], auto: true, f(L) {
      const base = pick([100, 1000, 50]), d = R(1, 9), t = pick(['plus', 'moins', 'prod']);
      const v = t === 'plus' ? (base + d) ** 2 : t === 'moins' ? (base - d) ** 2 : (base + d) * (base - d);
      const ex = t === 'plus' ? `${base + d}²` : t === 'moins' ? `${base - d}²` : `${base + d} × ${base - d}`;
      const id = t === 'plus' ? `(${base} + ${d})² = ${base}² + 2 × ${base} × ${d} + ${d}² = ${base * base} + ${2 * base * d} + ${d * d}` : t === 'moins' ? `(${base} − ${d})² = ${base}² − 2 × ${base} × ${d} + ${d}² = ${base * base} − ${2 * base * d} + ${d * d}` : `(${base} + ${d})(${base} − ${d}) = ${base}² − ${d}² = ${base * base} − ${d * d}`;
      return { html: `Calculer sans calculatrice, à l’aide d’une identité remarquable : ${M_(ex)}`, v, ans: String(v),
        corr: `${id} = ${n(v)}.`,
        errs: errsF(v, [{ v: t === 'prod' ? base * base + d * d : base * base + d * d, m: t === 'prod' ? '(a + b)(a − b) = a² − b².' : 'Il manque le double produit 2ab.' }, { v: t === 'moins' ? base * base - d * d : NaN, m: '(a − b)² = a² − 2ab + b².' }]),
        hints: L === 4 ? [] : H(`Écris ${t === 'prod' ? 'les deux nombres' : 'le nombre'} à partir de ${base}.`, '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².', 'Exemple : 101² = 10 000 + 200 + 1 = 10 201.') };
    } },
    { id: 'li-vf', lv: [2, 3], auto: true, f(L) {
      const c = R(2, 9);
      const S = [[`(x + ${c})² = x² + ${c * c}`, 0, x => (x + c) ** 2, x => x * x + c * c], [`(x + ${c})(x − ${c}) = x² − ${c * c}`, 1], [`2(x + ${c}) = 2x + ${c}`, 0, x => 2 * (x + c), x => 2 * x + c],
        [`(x − ${c})² = x² − ${2 * c}x + ${c * c}`, 1], [`−(x − ${c}) = −x + ${c}`, 1], [`${c}x + 2x = ${c + 2}x²`, 0, x => (c + 2) * x, x => (c + 2) * x * x], [`x × x × x = 3x`, 0, x => x ** 3, x => 3 * x], [`(${c}x)² = ${c * c}x²`, 1]];
      const [s, t, f1, f2] = pick(L === 2 ? S.slice(0, 4).concat(S.slice(4, 5)) : S.slice(3));
      return qcm(`Vrai ou faux ? « Pour tout nombre x, ${s}. »`, t ? 'Vrai' : 'Faux', VF,
        t ? `Vrai : en développant (ou en réduisant) le membre de gauche, on obtient exactement le membre de droite.` : `Faux : un contre-exemple suffit. Pour x = 1, le membre de gauche vaut ${n(f1(1))} et celui de droite ${n(f2(1))}.`,
        H('Teste l’égalité avec une valeur de x, par exemple x = 1.', 'Un seul contre-exemple suffit pour prouver qu’une égalité est fausse. Pour prouver qu’elle est vraie, on développe.', ''), VF);
    } }
  ]);

  /* ---------- Équations ---------- */
  add('eq', [
    { id: 'eq-dist', lv: [3], auto: true, f() {
      let k, b, m, s, d; do { k = R(2, 6); b = nz(-7, 7); m = R(1, 9); s = R(-6, 9); d = k * (s + b) - m * s; } while (m === k || d === 0);
      return { html: `Résoudre l’équation : ${M_(`${k}(${lin(1, b)}) = ${lin(m, d)}`)}`, v: s, ans: `x=${s}`,
        corr: `On développe : ${lin(k, k * b)} = ${lin(m, d)}. Donc ${k}x − ${m}x = ${n(d)} ${k * b < 0 ? '+' : '−'} ${Math.abs(k * b)}, soit ${lin(k - m, 0)} = ${n(d - k * b)}, et x = ${n(s)}.`,
        errs: errsF(s, [{ v: (d - b) / (k - m), m: `Développe bien : ${k} multiplie aussi ${n(b)}.` }]),
        hints: H('Commence par développer le membre de gauche.', 'Regroupe les x d’un côté et les nombres de l’autre.', '') };
    } },
    { id: 'eq-nsol', lv: [3, 4], auto: true, f(L) {
      const C = ['Aucune solution', 'Une seule solution', 'Deux solutions'];
      let html, g, corr;
      if (L === 3) { const k = pick([R(1, 12) ** 2, R(2, 50), 0, -R(1, 20)]); html = `Combien de solutions l’équation ${M_(`x² = ${n(k)}`)} a-t-elle ?`;
        g = k > 0 ? 2 : k === 0 ? 1 : 0; corr = k > 0 ? `${n(k)} > 0 : deux solutions, √${k} et −√${k}.` : k === 0 ? 'x² = 0 a une seule solution : 0.' : 'Un carré n’est jamais négatif : aucune solution.'; }
      else { const p1 = nz(-9, 9), same = R(0, 2) === 0, p2 = same ? p1 : nz(-9, 9); html = `Combien de solutions l’équation ${M_(`(${lin(1, -p1)})(${lin(1, -p2)}) = 0`)} a-t-elle ?`;
        g = p1 === p2 ? 1 : 2; corr = `Un produit est nul si l’un de ses facteurs est nul : x = ${n(p1)} ou x = ${n(p2)}. ${p1 === p2 ? 'C’est la même valeur : une seule solution.' : 'Deux solutions différentes.'}`; }
      return qcm(html, C[g], C, corr, L === 4 ? [] : H('Un carré peut-il être négatif ?', 'x² = k : deux solutions si k > 0, une si k = 0, aucune si k < 0.', ''), C);
    } }
  ]);

  /* ---------- Transformations et repérage ---------- */
  add('transfo', [
    { id: 'tf-rot', lv: [3, 4], auto: true, f(L) {
      const x = nz(-8, 8), y = nz(-8, 8), t = L === 3 ? pick(['anti', '180']) : pick(['horaire', 'anti']);
      const good = t === 'anti' ? pt(-y, x) : t === 'horaire' ? pt(y, -x) : pt(-x, -y);
      const lab = t === 'anti' ? 'd’angle 90° dans le sens inverse des aiguilles d’une montre' : t === 'horaire' ? 'd’angle 90° dans le sens des aiguilles d’une montre' : 'd’angle 180°';
      return qcm(`Dans un repère orthonormé, on fait tourner le point A${pt(x, y)} autour de l’origine O, ${lab}. Quelles sont les coordonnées de son image A′ ?`, good, [pt(-y, x), pt(y, -x), pt(-x, -y), pt(y, x), pt(-x, y)],
        `${t === '180' ? 'Une rotation de 180° est une symétrie centrale de centre O : les deux coordonnées changent de signe.' : t === 'anti' ? 'Un quart de tour dans le sens inverse des aiguilles : (x ; y) devient (−y ; x).' : 'Un quart de tour dans le sens des aiguilles : (x ; y) devient (y ; −x).'} A′${good}.`,
        L === 4 ? [] : H('Place le point dans un repère et fais tourner ta feuille.', 'Quart de tour inverse des aiguilles : (x ; y) → (−y ; x). Demi-tour : (x ; y) → (−x ; −y).', ''));
    } },
    { id: 'tf-pave', lv: [2, 3], auto: true, f(L) {
      const Lg = R(2, 9), lg = R(2, 9), h = R(2, 9), P = { B: [Lg, 0, 0], C: [Lg, lg, 0], D: [0, lg, 0], E: [0, 0, h], F: [Lg, 0, h], G: [Lg, lg, h], H: [0, lg, h] };
      const k = pick(L === 2 ? ['B', 'D', 'E', 'C'] : ['F', 'G', 'H', 'C']), c = P[k], f3 = q => `(${q[0]} ; ${q[1]} ; ${q[2]})`;
      return qcm(`ABCDEFGH est un pavé droit : ABCD est la face du bas, et E, F, G, H sont au-dessus de A, B, C, D. On choisit le repère d’origine A, avec B sur l’axe des abscisses, D sur l’axe des ordonnées et E sur l’axe des altitudes. On a AB = ${Lg}, AD = ${lg} et AE = ${h}.<br>Quelles sont les coordonnées du point ${k} ?`, f3(c),
        Object.values(P).map(f3).concat([f3([c[1], c[0], c[2]]), f3([c[0], c[2], c[1]])]),
        `Pour aller de A à ${k} : ${c[0] ? `${Lg} selon AB` : '0 selon AB'}, ${c[1] ? `${lg} selon AD` : '0 selon AD'}, ${c[2] ? `${h} selon AE` : '0 selon AE'}. Donc ${k}${f3(c)}.`,
        H('Dans l’espace, un point a trois coordonnées : abscisse, ordonnée, altitude.', 'Compte le déplacement depuis A le long de [AB], puis de [AD], puis de [AE].', ''));
    } }
  ]);

  /* ---------- Trigonométrie ---------- */
  add('trigo', [
    { id: 'tr-val', lv: [2, 3], auto: true, f(L) {
      const T = pick(['ABC', 'EFG', 'RST', 'MNP', 'IJK']), [P, Q, S] = T.split(''), t = pick(TRIPLES.slice(0, 6)), fn = L === 2 ? pick(['cos', 'sin']) : pick(['cos', 'sin', 'tan']);
      const opp = t[0], adj = t[1], hyp = t[2], num = fn === 'sin' ? opp : adj, den = fn === 'tan' ? adj : hyp, nu = fn === 'tan' ? opp : num;
      return { html: `Le triangle ${T} est rectangle en ${Q}, avec ${P}${Q} = ${opp} cm, ${Q}${S} = ${adj} cm et ${P}${S} = ${hyp} cm. Donner la valeur exacte de ${M_(`${fn}(${P}${S}${Q}̂)`)} sous forme de fraction irréductible.${rightTri(P, Q, S, { PQ: opp + ' cm', QS: adj + ' cm', PS: hyp + ' cm' }, 'S')}`, v: nu / den, form: 'irr', ans: fa(nu, den),
        corr: `${fn}(${P}${S}${Q}̂) = ${fn === 'cos' ? 'côté adjacent ÷ hypoténuse' : fn === 'sin' ? 'côté opposé ÷ hypoténuse' : 'côté opposé ÷ côté adjacent'} = ${F(nu, den)}${gcd(nu, den) > 1 ? ' = ' + FR(nu, den) : ''}.`,
        errs: errsF(nu / den, [{ v: den / nu, m: 'Tu as inversé la fraction.' }, { v: fn === 'cos' ? opp / hyp : fn === 'sin' ? adj / hyp : adj / opp, m: 'Repère bien le côté opposé et le côté adjacent à l’angle en ' + S + '.' }]),
        hints: H(`Par rapport à l’angle en ${S} : quel est le côté opposé ? le côté adjacent ?`, 'CAH : cos = adjacent ÷ hypoténuse ; SOH : sin = opposé ÷ hypoténuse ; TOA : tan = opposé ÷ adjacent.', '') };
    } }
  ]);

  /* ---------- Aires et volumes ---------- */
  add('aire', [
    { id: 'ar-sph', lv: [3, 4], auto: false, calc: true, f(L) {
      const r = R(2, 15);
      if (L === 3) { const v = 4 * Math.PI * r * r;
        return { html: `Calculer l’aire d’une sphère de rayon ${r} cm, arrondie au cm².`, v, round: 0, unit: 'cm²', units: UL, ans: a(roundTo(v, 0)),
          corr: `A = 4 × π × ${r}² = ${4 * r * r}π ≈ ${n(roundTo(v, 0))} cm².`, errs: errsF(v, [{ v: roundTo(Math.PI * r * r, 0), m: 'C’est l’aire d’un disque. L’aire de la sphère vaut 4 fois plus : 4πr².' }, { v: roundTo(4 / 3 * Math.PI * r ** 3, 0), m: 'C’est le volume de la boule, pas l’aire de la sphère.' }]),
          hints: H('Formule de l’aire d’une sphère.', 'A = 4 × π × r².', '') }; }
      const v = 4 / 3 * Math.PI * r ** 3, ex = 4 * r ** 3;
      return { html: `Donner la valeur exacte du volume d’une boule de rayon ${r} cm, en fonction de π.`, v, form: 'pi', unit: 'cm³', units: UL, ans: `${fa(ex, 3)}pi`,
        approx: 'La consigne demande la valeur exacte : garde π dans ta réponse.',
        corr: `V = 4/3 × π × ${r}³ = ${FR(ex, 3)}π cm³.`, errs: errsF(v, [{ v: 4 * Math.PI * r * r, m: 'C’est l’aire de la sphère. Le volume de la boule est 4/3 × π × r³.' }]), hints: [] };
    } }
  ]);

  /* ---------- Fractions ---------- */
  add('frac', [
    { id: 'fr-reste', lv: [3, 4], auto: true, f(L) {
      const [a1, b1] = pick([[1, 2], [1, 3], [1, 4], [2, 5], [1, 5], [2, 3]]), [a2, b2] = pick([[1, 2], [1, 3], [1, 4], [3, 4], [1, 5], [2, 5]]);
      const rn = (b1 - a1) * (b2 - a2), rd = b1 * b2, [x, y] = (() => { const g = gcd(rn, rd); return [rn / g, rd / g]; })();
      const txt = `Léa dépense ${F(a1, b1)} de son argent de poche pour un livre, puis ${F(a2, b2)} de ce qui lui reste pour une place de cinéma.`;
      if (L === 3) return { html: `${txt}<br>Quelle fraction de son argent de poche lui reste-t-il ? Donner une fraction irréductible.`, v: rn / rd, form: 'irr', ans: fa(rn, rd),
        corr: `Après le livre, il lui reste 1 − ${F(a1, b1)} = ${F(b1 - a1, b1)}. Elle dépense ${F(a2, b2)} de ce reste, il lui en reste ${F(b2 - a2, b2)} : ${F(b1 - a1, b1)} × ${F(b2 - a2, b2)} = ${F(rn, rd)}${gcd(rn, rd) > 1 ? ' = ' + FR(rn, rd) : ''}.`,
        errs: errsF(rn / rd, [{ v: 1 - a1 / b1 - a2 / b2, m: `La deuxième fraction porte sur ce qui reste, pas sur tout l’argent.` }, { v: (b1 - a1) / b1 * a2 / b2, m: 'Ceci est la part dépensée au cinéma. On demande ce qui reste.' }]),
        hints: H('Quelle fraction reste-t-il après le livre ?', `Prendre ${a2}/${b2} d’une quantité, c’est la multiplier par ${a2}/${b2} ; il reste alors ${b2 - a2}/${b2} de cette quantité.`, '') };
      const S = y * R(2, 6) * 5, left = S * x / y;
      return { html: `${txt} Il lui reste ${n(left)} €. Combien avait-elle au départ ?`, v: S, suffix: '€', ans: String(S),
        corr: `Il lui reste ${F(b1 - a1, b1)} × ${F(b2 - a2, b2)} = ${FR(rn, rd)} de son argent. Donc ${FR(rn, rd)} de la somme = ${n(left)} €, et la somme vaut ${n(left)} ÷ ${FR(rn, rd)} = ${S} €.`,
        errs: errsF(S, [{ v: left * x / y, m: 'On cherche la somme de départ : on divise par la fraction restante.' }]), hints: [] };
    } }
  ]);

  /* ---------- Conversions et vitesses ---------- */
  add('conv', [
    { id: 'cv-allure', lv: [3, 4], auto: true, f(L) {
      if (L === 3) { const m = pick([4, 5, 6, 8, 10, 12, 15, 20]), v = 60 / m;
        return { html: `Une coureuse parcourt 1 km en ${m} minutes, à vitesse constante. Quelle est sa vitesse en km/h ?`, v, suffix: 'km/h', ans: a(v),
          corr: `En 60 min, elle parcourt 60 ÷ ${m} = ${n(v)} km. Sa vitesse est ${n(v)} km/h.`,
          errs: errsF(v, [{ v: m, m: `${m} est une durée (en minutes pour 1 km), pas une vitesse.` }, { v: m / 60, m: 'Combien de kilomètres en 60 minutes ? 60 ÷ ' + m + '.' }]),
          hints: H('Combien de kilomètres parcourt-elle en 1 heure ?', '1 h = 60 min : divise 60 par la durée pour 1 km.', '') }; }
      const vv = pick([8, 9, 10, 12, 15]), t = pick([20, 30, 40, 45, 50, 75, 90]), d = vv * t / 60;
      if (!Number.isInteger(d * 2)) return B.byId.conv.gens.find(g => g.id === 'cv-allure').f(4);
      return { html: `Un coureur parcourt ${n(d)} km en ${t} minutes. Quelle est sa vitesse moyenne en km/h ?`, v: vv, suffix: 'km/h', ans: String(vv),
        corr: `${t} min = ${n(t / 60)} h. v = ${n(d)} ÷ ${n(t / 60)} = ${vv} km/h.`, errs: errsF(vv, [{ v: d / t, m: 'Cette vitesse est en km par minute. Convertis la durée en heures.' }, { v: d / (t / 100), m: '1 h = 60 min, pas 100.' }]), hints: [] };
    } }
  ]);

  /* =====================================================================
     Semaine du 6 décembre 2026 — priorité aux classes les moins fournies
     (6e, 5e, 3e). Chaque générateur porte sa classe (champ cls).
     ===================================================================== */

  /* ---------- 6e ---------- */
  add('calc', [
    { id: 'c6-arr', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const x = roundTo(R(1000, 99999) / 1000, 3), k = L === 1 ? pick([0, 1]) : pick([1, 2]), v = roundTo(x, k), lab = ['à l’unité', 'au dixième', 'au centième'][k];
      const tr = Math.trunc(x * 10 ** k) / 10 ** k;
      return { html: `Arrondir le nombre ${M_(n(x))} ${lab}.`, v, ans: a(v), form: 'dec',
        corr: `On regarde le chiffre juste après le rang ${['des unités', 'des dixièmes', 'des centièmes'][k]} : ${[...plainDigits(x, k)].pop()}. ${v !== tr ? 'Il est supérieur ou égal à 5 : on arrondit au-dessus.' : 'Il est inférieur à 5 : on garde le chiffre.'} ${n(x)} ≈ ${n(v)}.`,
        errs: errsF(v, [{ v: roundTo(tr, 3), m: 'Arrondir n’est pas tronquer : regarde le chiffre suivant. S’il vaut 5 ou plus, on arrondit au-dessus.' }]),
        hints: H(`Repère le chiffre ${['des unités', 'des dixièmes', 'des centièmes'][k]}.`, 'Regarde le chiffre suivant : de 0 à 4, on garde ; de 5 à 9, on augmente de 1.', 'Exemple : 3,47 arrondi au dixième donne 3,5.') };
    } }
  ]);
  function plainDigits(x, k) { const s = x.toFixed(3).replace('.', ''); const i = String(Math.trunc(x)).length + k; return s.slice(0, i + 1); }

  add('frac', [
    { id: 'f6-dec', cls: '6e', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const d = pick([10, 100, 1000]), nn = R(1, d * 3 - 1), v = nn / d;
        return { html: `Écrire la fraction ${F(nn, d)} sous forme d’un nombre décimal.`, v, ans: a(v), form: 'dec',
          corr: `${F(nn, d)} = ${nn} ÷ ${d} = ${n(v)}.`, errs: errsF(v, [{ v: nn / (d / 10), m: `Le dénominateur ${d} indique des ${{ 10: 'dixièmes', 100: 'centièmes', 1000: 'millièmes' }[d]}.` }]),
          hints: H('Lis la fraction : « ' + nn + ' ' + { 10: 'dixièmes', 100: 'centièmes', 1000: 'millièmes' }[d] + ' ».', 'Divise le numérateur par le dénominateur.', 'Exemple : 37/100 = 0,37.') }; }
      const [nn, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 4], [7, 2], [9, 4], [7, 5]]), v = nn / d;
      return { html: `Écrire la fraction ${F(nn, d)} sous forme d’un nombre décimal.`, v, ans: a(v), form: 'dec',
        corr: `${F(nn, d)} = ${nn} ÷ ${d} = ${n(v)}.`, errs: errsF(v, [{ v: d / nn, m: 'On divise le numérateur par le dénominateur, pas l’inverse.' }, { v: nn + d / 10, m: 'Une fraction n’est pas un nombre « numérateur virgule dénominateur » : effectue la division.' }]),
        hints: H('Une fraction est un quotient.', `Calcule ${nn} ÷ ${d}.`, 'Exemple : 3/4 = 0,75.') };
    } },
    { id: 'f6-egal', cls: '6e', lv: [1, 2], auto: true, f(L) {
      let nn, d; do { d = R(2, 9); nn = R(1, d - 1 + (L === 2 ? 5 : 0)); } while (gcd(nn, d) !== 1);
      const k = L === 1 ? R(2, 5) : R(3, 12), asked = R(0, 1) === 1;
      const html = asked ? `Compléter l’égalité : ${M_(`${F(nn, d)} = ${F('…', d * k)}`)}` : `Compléter l’égalité : ${M_(`${F(nn, d)} = ${F(nn * k, '…')}`)}`;
      const v = asked ? nn * k : d * k;
      return { html, v, ans: String(v), corr: `On multiplie le numérateur et le dénominateur par le même nombre, ${k} : ${F(nn, d)} = ${F(nn * k, d * k)}.`,
        errs: errsF(v, [{ v: asked ? nn + (d * k - d) : d + (nn * k - nn), m: 'On ne peut pas ajouter le même nombre en haut et en bas : il faut multiplier.' }]),
        hints: H(asked ? `Par combien a-t-on multiplié ${d} pour obtenir ${d * k} ?` : `Par combien a-t-on multiplié ${nn} pour obtenir ${nn * k} ?`, 'Multiplie l’autre terme par le même nombre.', 'Exemple : 2/3 = 8/12 (× 4 en haut et en bas).') };
    } }
  ]);

  add('angles', [
    { id: 'a6-type', cls: '6e', lv: [1], auto: true, f() {
      const x = pick([R(5, 85), 90, R(95, 175), 180, R(5, 85), R(95, 175)]), t = x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : 'plat';
      return qcm(`Un angle mesure ${x}°. Comment s’appelle cet angle ?`, `un angle ${t}`, ['un angle aigu', 'un angle droit', 'un angle obtus', 'un angle plat'],
        `Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°. Ici ${x}° : c’est un angle ${t}.`,
        H('Compare la mesure à 90° et à 180°.', 'Aigu < 90° ; droit = 90° ; 90° < obtus < 180° ; plat = 180°.', ''), ['un angle aigu', 'un angle droit', 'un angle obtus', 'un angle plat']);
    } }
  ]);

  add('conv', [
    { id: 'c6-dur', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const h1 = R(0, 3), m1 = 5 * R(1, 11), h2 = R(1, 3), m2 = 5 * R(1, 11), t = 60 * (h1 + h2) + m1 + m2;
      const fm = (h, m) => `${h ? h + ' h ' : ''}${m} min`;
      if (L === 1) return { html: `Un élève révise ${fm(h1, m1)} le samedi et ${fm(h2, m2)} le dimanche. Combien de minutes a-t-il révisé en tout ?`, v: t, suffix: 'min', ans: String(t),
        corr: `${h1 ? `${fm(h1, m1)} = ${60 * h1 + m1} min et ` : ''}${fm(h2, m2)} = ${60 * h2 + m2} min. Total : ${60 * h1 + m1} + ${60 * h2 + m2} = ${t} min.`,
        errs: errsF(t, [{ v: 100 * (h1 + h2) + m1 + m2, m: '1 h = 60 min, pas 100 min.' }, { v: h1 + h2 + m1 + m2, m: 'Convertis d’abord les heures en minutes.' }]),
        hints: H('Convertis chaque durée en minutes.', '1 h = 60 min.', 'Exemple : 1 h 20 min = 80 min.') };
      const H2 = Math.floor(t / 60), M2 = t % 60;
      return { html: `Un film dure ${fm(h1 + 1, m1)} et le suivant ${fm(h2, m2)}. Quelle est la durée totale ? Donner la réponse en minutes.`, v: t + 60, suffix: 'min', ans: String(t + 60),
        corr: `${60 * (h1 + 1) + m1} min + ${60 * h2 + m2} min = ${t + 60} min, soit ${Math.floor((t + 60) / 60)} h ${(t + 60) % 60} min.`,
        errs: errsF(t + 60, [{ v: 100 * (h1 + 1 + h2) + m1 + m2, m: '1 h = 60 min, pas 100 min.' }]), hints: H('Convertis chaque durée en minutes.', 'Puis additionne.', '') };
    } }
  ]);

  add('prop', [
    { id: 'p6-pct', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const t = L === 1 ? pick([10, 50, 25]) : pick([20, 75, 5, 30]), x = 20 * R(2, 30), v = x * t / 100;
      const tip = { 10: 'diviser par 10', 50: 'prendre la moitié', 25: 'prendre le quart', 20: 'diviser par 5', 75: 'prendre les trois quarts', 5: 'diviser par 20', 30: 'prendre 3 fois 10 %' }[t];
      return { html: `Dans un collège de ${x} élèves, ${t} % sont externes. Combien d’élèves sont externes ?`, v, suffix: 'élèves', ans: a(v),
        corr: `${t} % de ${x}, c’est ${tip} : ${x} × ${t} ÷ 100 = ${n(v)} élèves.`,
        errs: errsF(v, [{ v: x - v, m: 'Tu as calculé ceux qui ne sont pas externes.' }, { v: x / t, m: `${t} % signifie ${t} pour 100 : on multiplie par ${t} puis on divise par 100.` }]),
        hints: H(`${t} % = ${t}/100.`, `Pour ${t} %, on peut ${tip}.`, 'Exemple : 25 % de 80 = 80 ÷ 4 = 20.') };
    } }
  ]);

  add('aire', [
    { id: 'a6-per', cls: '6e', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const sides = Array.from({ length: R(3, 5) }, () => R(2, 15)), v = sides.reduce((s, x) => s + x, 0), nm = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone' }[sides.length];
        return { html: `Un ${nm} a des côtés de ${sides.join(' cm, ')} cm. Calculer son périmètre.`, v, unit: 'cm', units: UL, ans: String(v),
          corr: `Périmètre = ${sides.join(' + ')} = ${v} cm.`, errs: errsF(v, [{ v: sides.reduce((s, x) => s * x, 1), m: 'Le périmètre est une somme de longueurs, pas un produit.' }]),
          hints: H('Le périmètre est la longueur du tour de la figure.', 'Additionne toutes les longueurs des côtés.', '') }; }
      const c = R(2, 20), sq = R(0, 1) === 1;
      if (sq) return { html: `Un carré a un périmètre de ${4 * c} cm. Quelle est la longueur de son côté ?`, v: c, unit: 'cm', units: UL, ans: String(c),
        corr: `Un carré a 4 côtés égaux : ${4 * c} ÷ 4 = ${c} cm.`, errs: errsF(c, [{ v: 2 * c, m: 'Un carré a 4 côtés, pas 2.' }]), hints: H('Combien de côtés a un carré ?', 'Côté = périmètre ÷ 4.', '') };
      const v = 3 * c;
      return { html: `Un triangle équilatéral a des côtés de ${c} cm. Calculer son périmètre.`, v, unit: 'cm', units: UL, ans: String(v),
        corr: `3 côtés égaux : 3 × ${c} = ${v} cm.`, errs: errsF(v, [{ v: c * c, m: 'Le périmètre est une somme de longueurs.' }]), hints: H('Les trois côtés sont égaux.', 'Périmètre = 3 × côté.', '') };
    } }
  ]);

  /* ---------- 5e ---------- */
  add('calc', [
    { id: 'c5-dist', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const x = R(-15, 15); let y; do { y = R(-15, 15); } while (y === x || (L === 2 && (x > 0) === (y > 0)));
      const v = Math.abs(x - y);
      return { html: `Sur une droite graduée, le point A a pour abscisse ${n(x)} et le point B a pour abscisse ${n(y)}. Quelle est la distance AB ?`, v, ans: String(v),
        corr: `AB = plus grande abscisse − plus petite abscisse = ${n(Math.max(x, y))} − ${p(Math.min(x, y))} = ${v}.`,
        errs: errsF(v, [{ v: Math.abs(Math.abs(x) - Math.abs(y)), m: 'Les deux points ne sont pas du même côté de zéro : les distances à zéro s’ajoutent.' }]),
        hints: H('Une distance est toujours positive.', 'Distance = plus grande abscisse − plus petite abscisse.', 'Exemple : entre −3 et 5, la distance est 5 − (−3) = 8.') };
    } }
  ]);
  add('litt', [
    { id: 'l5-test', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const k = R(2, 6), b = R(1, 9), m = R(1, k - 1 || 1), x = R(1, 6); let c = k * x + b - m * x; const good = R(0, 1) === 1; if (!good) c += pick([-2, -1, 1, 2]);
      const lhs = k * x + b, rhs = m * x + c;
      return qcm(`L’égalité ${M_(`${k}x + ${b} = ${m === 1 ? '' : m}x + ${c}`)} est-elle vraie pour x = ${x} ?`, good ? 'Oui' : 'Non', YN,
        `Pour x = ${x} : membre de gauche ${k} × ${x} + ${b} = ${lhs} ; membre de droite ${m === 1 ? '' : m + ' × '}${x} + ${c} = ${rhs}. ${good ? 'Les deux membres sont égaux : l’égalité est vraie.' : 'Les deux membres sont différents : l’égalité est fausse.'}`,
        H('Remplace x par ' + x + ' dans chaque membre.', 'Calcule séparément les deux membres, puis compare.', ''), YN);
    } }
  ]);
  add('prop', [
    { id: 'p5-tab', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const k = L === 1 ? R(2, 9) : pick([1.5, 2.5, 0.5, 1.2, 3.5]), xs = shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 4).sort((u, v) => u - v), good = R(0, 1) === 1;
      const ys = xs.map(x => roundTo(x * k, 6)); if (!good) { const i = R(1, 3); ys[i] = roundTo(ys[i] + pick([1, -1]) * (L === 1 ? 1 : 0.5), 6); }
      return qcm(`Ce tableau est-il un tableau de proportionnalité ?${htable('Masse (kg)', xs, 'Prix (€)', ys.map(n))}`, good ? 'Oui' : 'Non', YN,
        `On calcule prix ÷ masse pour chaque colonne : ${xs.map((x, i) => `${n(ys[i])} ÷ ${x} = ${n(roundTo(ys[i] / x, 3))}`).join(' ; ')}. ${good ? `On trouve toujours ${n(k)} : c’est un tableau de proportionnalité.` : 'Les quotients ne sont pas tous égaux : ce n’est pas un tableau de proportionnalité.'}`,
        H('Calcule le quotient de la 2e ligne par la 1re ligne, colonne par colonne.', 'Le tableau est proportionnel si tous ces quotients sont égaux.', ''), YN);
    } }
  ]);
  add('stat', [
    { id: 's5-eff', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const xs = [1, 2, 3, 4], ef = xs.map(() => R(1, 6)), N = ef.reduce((s, x) => s + x, 0), S = xs.reduce((s, x, i) => s + x * ef[i], 0);
      if (L === 1) return { html: `On a demandé aux élèves d’un club combien d’heures de sport ils font par semaine :${htable('Heures', xs, 'Effectif', ef)}Combien d’élèves ont répondu ?`, v: N, ans: String(N),
        corr: `${ef.join(' + ')} = ${N} élèves.`, errs: errsF(N, [{ v: S, m: 'On additionne les effectifs (la 2e ligne).' }, { v: xs.reduce((s, x) => s + x, 0), m: 'On additionne les effectifs, pas les heures.' }]), hints: H('L’effectif total est la somme des effectifs.', 'Additionne les nombres de la ligne « Effectif ».', '') };
      const v = S / N;
      return { html: `On a demandé aux élèves d’un club combien d’heures de sport ils font par semaine :${htable('Heures', xs, 'Effectif', ef)}Calculer le nombre moyen d’heures de sport, arrondi au dixième.`, v, round: 1, ans: a(roundTo(v, 1)),
        corr: `(${xs.map((x, i) => `${x} × ${ef[i]}`).join(' + ')}) ÷ ${N} = ${S} ÷ ${N} ≈ ${n(roundTo(v, 1))}.`,
        errs: errsF(v, [{ v: 2.5, m: 'Chaque valeur compte autant de fois que son effectif.' }, { v: S / 4, m: 'On divise par l’effectif total (' + N + '), pas par le nombre de colonnes.' }]), hints: H('Multiplie chaque valeur par son effectif.', 'Moyenne = somme des produits ÷ effectif total.', '') };
    } }
  ]);
  add('proba', [
    { id: 'pr5-voc', cls: '5e', lv: [1], auto: true, f() {
      const E = [['obtenir 7 avec un dé à six faces', 'impossible'], ['obtenir un nombre entre 1 et 6 avec un dé à six faces', 'certain'], ['obtenir un nombre pair avec un dé à six faces', 'une chance sur deux'],
        ['tirer une boule rouge dans une urne qui ne contient que des boules rouges', 'certain'], ['tirer une boule verte dans une urne qui ne contient que des boules rouges et bleues', 'impossible'],
        ['obtenir pile en lançant une pièce équilibrée', 'une chance sur deux'], ['obtenir 6 avec un dé à six faces', 'peu probable'], ['ne pas obtenir 6 avec un dé à six faces', 'très probable']];
      const [e, t] = pick(E), C = ['impossible', 'peu probable', 'une chance sur deux', 'très probable', 'certain'];
      return qcm(`Comment qualifier l’événement : « ${e} » ?`, t, C, `Cet événement est ${t}.`, H('Combien d’issues sont favorables, sur combien ?', 'Impossible : 0 issue favorable. Certain : toutes les issues sont favorables.', ''), C);
    } }
  ]);
  add('aire', [
    { id: 'a5-par', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const b = R(3, 15), h = R(2, 12);
      if (L === 1) { const v = b * h; return { html: `Un parallélogramme a une base de ${b} cm et une hauteur relative à cette base de ${h} cm. Calculer son aire.`, v, unit: 'cm²', units: UL, ans: String(v),
        corr: `Aire = base × hauteur = ${b} × ${h} = ${v} cm².`, errs: errsF(v, [{ v: v / 2, m: 'Pas de division par 2 pour un parallélogramme (c’est pour le triangle).' }, { v: 2 * (b + h), m: 'Tu as calculé un périmètre.' }]), hints: H('Un parallélogramme se transforme en rectangle en déplaçant un triangle.', 'Aire = base × hauteur.', '') }; }
      const A = b * h, tri = R(0, 1) === 1, AA = tri ? A / 2 : A;
      return { html: `Un ${tri ? 'triangle' : 'parallélogramme'} a une aire de ${n(AA)} cm² et une base de ${b} cm. Quelle est la hauteur relative à cette base ?`, v: h, unit: 'cm', units: UL, ans: String(h),
        corr: tri ? `Aire = base × hauteur ÷ 2, donc hauteur = 2 × ${n(AA)} ÷ ${b} = ${h} cm.` : `Aire = base × hauteur, donc hauteur = ${n(AA)} ÷ ${b} = ${h} cm.`,
        errs: errsF(h, tri ? [{ v: AA / b, m: 'Pour un triangle, aire = base × hauteur ÷ 2 : multiplie l’aire par 2 avant de diviser.' }] : [{ v: 2 * AA / b, m: 'Pour un parallélogramme, on ne divise pas par 2.' }]),
        hints: H('Écris la formule de l’aire.', tri ? 'hauteur = 2 × aire ÷ base.' : 'hauteur = aire ÷ base.', '') };
    } }
  ]);
  add('conv', [
    { id: 'c5-cmp', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const T = L === 1 ? [['L', 'cL', 100], ['kg', 'g', 1000], ['m', 'cm', 100], ['km', 'm', 1000]] : [['L', 'mL', 1000], ['dm³', 'cm³', 1000], ['m²', 'dm²', 100], ['t', 'kg', 1000]];
      const [u1, u2, f] = pick(T), x = R(11, 49) / 10, y0 = roundTo(x * f, 6), y = roundTo(y0 + pick([-1, 1, 0]) * f / 10, 6);
      const s = x * f > y + 1e-9 ? '>' : x * f < y - 1e-9 ? '<' : '=';
      return qcm(`Comparer : ${M_(`${n(x)} ${u1} … ${n(y)} ${u2}`)}<br>Quel symbole remplace les points ?`, s, ['<', '>', '='],
        `1 ${u1} = ${n(f)} ${u2}, donc ${n(x)} ${u1} = ${n(y0)} ${u2}. On compare ${n(y0)} et ${n(y)} : ${n(x)} ${u1} ${s} ${n(y)} ${u2}.`,
        H('Exprime les deux quantités dans la même unité.', `1 ${u1} = ${n(f)} ${u2}.`, ''), ['<', '>', '=']);
    } }
  ]);
  add('arith', [
    { id: 'ar5-mult', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const d = L === 1 ? R(3, 9) : R(11, 25), lo = R(20, 80), k = Math.ceil(lo / d), first = k * d;
      return { html: `Quel est le plus petit multiple de ${d} supérieur ou égal à ${lo} ?`, v: first, ans: String(first),
        corr: `${d} × ${k - 1} = ${d * (k - 1)} < ${lo} et ${d} × ${k} = ${first} ≥ ${lo}. La réponse est ${first}.`,
        errs: errsF(first, [{ v: (k - 1) * d, m: `${(k - 1) * d} est plus petit que ${lo}.` }, { v: lo, m: `${lo} n’est pas un multiple de ${d}.` }]),
        hints: H(`Récite la table de ${d}.`, `Cherche le premier résultat de la table de ${d} qui atteint ${lo}.`, '') };
    } }
  ]);

  /* ---------- 4e ---------- */
  add('pui', [
    { id: 'p4-neg', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const b = pick([2, 3, 4, 5, 10]), e = L === 2 ? R(1, 2) : R(1, 3), v = 1 / b ** e;
      return { html: `Écrire ${M_(`${b}${sup(-e)}`)} sous forme d’une fraction.`, v, form: 'frac', ans: `1/${b ** e}`,
        corr: `${b}${sup(-e)} = ${F(1, `${b}${sup(e)}`)} = ${F(1, b ** e)}.`, errs: errsF(v, [{ v: -(b ** e), m: 'Un exposant négatif ne rend pas le nombre négatif : c’est l’inverse.' }, { v: -b * e, m: 'a⁻ⁿ = 1/aⁿ.' }]),
        hints: H('Un exposant négatif indique un inverse.', 'a⁻ⁿ = 1 ÷ aⁿ.', 'Exemple : 2⁻³ = 1/8.') };
    } }
  ]);

  /* ---------- 3e ---------- */
  add('fonc', [
    { id: 'f3-pct', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const t = pick([5, 10, 15, 20, 25, 30, 40]), up = R(0, 1) === 1, k = roundTo(1 + (up ? t : -t) / 100, 6);
      if (L === 3) return { html: `Le prix d’un article ${up ? 'augmente' : 'baisse'}. On modélise le nouveau prix par la fonction linéaire ${M_(`f(x) = ${n(k)}x`)}, où x est l’ancien prix. De quel pourcentage le prix ${up ? 'augmente' : 'baisse'}-t-il ?`, v: t, suffix: '%', ans: String(t),
        corr: `Multiplier par ${n(k)}, c’est ${up ? `multiplier par 1 + ${t}/100 : une hausse` : `multiplier par 1 − ${t}/100 : une baisse`} de ${t} %.`,
        errs: errsF(t, [{ v: k * 100, m: `Le coefficient ${n(k)} correspond à ${n(k * 100)} % du prix de départ, soit une ${up ? 'hausse' : 'baisse'} de ${t} %.` }, { v: 100 - t, m: 'Compare le coefficient à 1.' }]),
        hints: H('Compare le coefficient à 1.', 'Hausse de t % : × (1 + t/100). Baisse de t % : × (1 − t/100).', '') };
      return { html: `Le prix d’un article ${up ? 'augmente' : 'baisse'} de ${t} %. On note x l’ancien prix et f(x) le nouveau prix. Donner l’expression de f(x).`, f: x => k * x, ans: `f(x)=${a(k)}x`,
        corr: `${up ? 'Augmenter' : 'Baisser'} de ${t} %, c’est multiplier par ${up ? '1 + ' : '1 − '}${t}/100 = ${n(k)} : f(x) = ${n(k)}x. C’est une fonction linéaire.`,
        errs: [{ f: x => x + (up ? t : -t), m: 'Un pourcentage s’applique en multipliant, pas en ajoutant ' + t + '.' }, { f: x => (t / 100) * x, m: 'Ceci est le montant de la ' + (up ? 'hausse' : 'baisse') + ', pas le nouveau prix.' }], hints: [] };
    } },
    { id: 'f3-var', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const k = nz(-5, 5) * (L === 3 ? pick([1, 0.5]) : 1), b = nz(-9, 9), C = ['croissante', 'décroissante', 'constante'];
      const expr = L === 2 ? lin(k, b) : `${n(b)} ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : n(Math.abs(k))}x`;
      const g = k > 0 ? 0 : 1;
      return qcm(`La fonction affine ${M_(`f(x) = ${expr}`)} est-elle croissante ou décroissante ?`, C[g], C,
        `Le coefficient de x est a = ${n(k)}. ${k > 0 ? 'Il est positif : f est croissante (la droite monte).' : 'Il est négatif : f est décroissante (la droite descend).'}`,
        H('Repère le coefficient de x.', 'a > 0 : croissante ; a < 0 : décroissante ; a = 0 : constante.', ''), C);
    } }
  ]);
  add('arith', [
    { id: 'a3-pgcd', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const g = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]); let u, v; do { u = R(2, 9); v = R(2, 9); } while (u === v || gcd(u, v) !== 1);
      const A = g * u, Bn = g * v;
      if (L === 3) return { html: `Quel est le plus grand diviseur commun à ${A} et ${Bn} ?`, v: g, ans: String(g),
        corr: `${A} = ${g} × ${u} et ${Bn} = ${g} × ${v}, avec ${u} et ${v} sans diviseur commun autre que 1. Le plus grand diviseur commun est ${g}.`,
        errs: errsF(g, [{ v: A * Bn / g, m: 'Tu as trouvé le plus petit multiple commun. On cherche un diviseur commun.' }, { v: 1, m: 'Cherche un diviseur commun plus grand que 1.' }]),
        hints: H('Décompose les deux nombres en facteurs premiers.', 'Le plus grand diviseur commun est le produit des facteurs communs.', '') };
      const [who, o1, o2, lot] = pick([['Un fleuriste a', 'roses', 'tulipes', 'bouquets'], ['Une enseignante a', 'crayons', 'gommes', 'lots'], ['Un club a', 'billes rouges', 'billes bleues', 'sachets']]);
      return { html: `${who} ${A} ${o1} et ${Bn} ${o2}. Il faut faire le plus grand nombre possible de ${lot} identiques, en utilisant tout. Combien de ${lot} peut-on faire ?`,
        v: g, ans: String(g), corr: `Le nombre de ${lot} doit diviser ${A} et ${Bn}. Le plus grand diviseur commun est ${g} (${A} = ${g} × ${u} ; ${Bn} = ${g} × ${v}). Chacun contient ${u} ${o1} et ${v} ${o2}.`,
        errs: errsF(g, [{ v: u + v, m: 'C’est le contenu d’un lot. On demande le nombre de lots.' }]), hints: [] };
    } }
  ]);
  add('proba', [
    { id: 'p3-sans', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const r = R(2, 6), b = R(2, 6), T = r + b, same = L === 3;
      const num = same ? r * (r - 1) : 2 * r * b, den = T * (T - 1);
      return { html: `Une urne contient ${r} boules rouges et ${b} boules bleues. On tire une boule, on la garde (<b>sans remise</b>), puis on tire une deuxième boule. Quelle est la probabilité d’obtenir ${same ? 'deux boules rouges' : 'deux boules de couleurs différentes'} ?`, v: num / den, ans: fa(num, den),
        corr: same ? `P = ${F(r, T)} × ${F(r - 1, T - 1)} = ${F(num, den)}${gcd(num, den) > 1 ? ' = ' + FR(num, den) : ''} : après le premier tirage, il reste ${r - 1} rouges sur ${T - 1} boules.` : `Rouge puis bleue : ${F(r, T)} × ${F(b, T - 1)} ; bleue puis rouge : ${F(b, T)} × ${F(r, T - 1)}. P = ${F(2 * r * b, den)}${gcd(num, den) > 1 ? ' = ' + FR(num, den) : ''}.`,
        errs: errsF(num / den, same ? [{ v: r * r / (T * T), m: 'Sans remise : au 2e tirage il reste ' + (T - 1) + ' boules, dont ' + (r - 1) + ' rouges.' }] : [{ v: r * b / den, m: 'Il y a deux ordres possibles : rouge puis bleue, ou bleue puis rouge.' }]),
        hints: L === 4 ? [] : H('Fais un arbre des possibles.', 'Sans remise, le nombre de boules diminue de 1 au deuxième tirage.', '') };
    } }
  ]);
  add('litt', [
    { id: 'l3-fid', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const m = L === 3 ? 1 : R(2, 5), c = R(1, 9), t = pick(['plus', 'moins']), s = t === 'plus' ? 1 : -1;
      return { html: `Factoriser à l’aide d’une identité remarquable : ${M_(poly([m * m, 2 * m * c * s, c * c]))}`, f: x => (m * x + s * c) ** 2, form: 'fac', ans: `(${linA(m, s * c)})^2`,
        corr: `${poly([m * m, 2 * m * c * s, c * c])} = (${lin(m, 0)})² ${t === 'plus' ? '+' : '−'} 2 × ${lin(m, 0)} × ${c} + ${c}² = (${lin(m, s * c)})².`,
        errs: [{ f: x => (m * x - s * c) ** 2, m: 'Regarde le signe du terme en x : il donne le signe dans la parenthèse.' }, { f: x => (m * x + c) * (m * x - c), m: '(a + b)(a − b) = a² − b² : ici le dernier terme est positif et il y a un terme en x.' }],
        hints: L === 4 ? [] : H('Repère a² et b².', 'a² + 2ab + b² = (a + b)² ; a² − 2ab + b² = (a − b)².', '') };
    } }
  ]);
  add('eq', [
    { id: 'e3-carre', cls: '3e', lv: [4], auto: true, f() {
      const c = nz(-6, 6), k = R(1, 9), r1 = -c + k, r2 = -c - k;
      return { type: 'set', html: `Résoudre l’équation : ${M_(`(${lin(1, c)})² = ${k * k}`)}`, set: [r1, r2], ans: `x=${r1} ou x=${r2}`,
        corr: `${lin(1, c)} = ${k} ou ${lin(1, c)} = −${k}. Donc x = ${n(r1)} ou x = ${n(r2)}.`,
        errs: [{ set: [r1], m: 'Un carré égal à ' + k * k + ' : le nombre peut valoir ' + k + ' ou −' + k + '.' }], hints: [] };
    } }
  ]);
  add('stat', [
    { id: 's3-med', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const xs = L === 3 ? [8, 10, 12, 14, 16] : [1, 2, 3, 4, 5, 6], ef = xs.map(() => R(1, 8)), N = ef.reduce((s, x) => s + x, 0), all = xs.flatMap((x, i) => Array(ef[i]).fill(x));
      const med = N % 2 ? all[(N - 1) / 2] : (all[N / 2 - 1] + all[N / 2]) / 2;
      return { html: `Voici une série statistique :${htable(L === 3 ? 'Note' : 'Livres lus', xs, 'Effectif', ef)}Déterminer la médiane de cette série.`, v: med, ans: a(med),
        corr: `L’effectif total est ${N}. ${N % 2 ? `La médiane est la ${(N + 1) / 2}e valeur` : `La médiane est la moyenne des ${N / 2}e et ${N / 2 + 1}e valeurs`}. Effectifs cumulés : ${ef.map((_, i) => ef.slice(0, i + 1).reduce((s, x) => s + x, 0)).join(', ')}. Médiane : ${n(med)}.`,
        errs: errsF(med, [{ v: xs[2], m: 'La médiane tient compte des effectifs : utilise les effectifs cumulés.' }, { v: (xs[0] + xs[xs.length - 1]) / 2, m: 'La médiane n’est pas le milieu entre la plus petite et la plus grande valeur.' }]),
        hints: L === 4 ? [] : H('Calcule l’effectif total.', 'Utilise les effectifs cumulés pour trouver la (ou les) valeur(s) du milieu.', '') };
    } }
  ]);
  add('conv', [
    { id: 'c3-ener', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const [app, P] = pick([['un four', 2000], ['un radiateur', 1500], ['une télévision', 100], ['un ordinateur', 50], ['un aspirateur', 800], ['une bouilloire', 2000]]);
      const t = L === 3 ? pick([2, 3, 4, 5, 0.5]) : pick([30, 45, 90, 15]), th = L === 3 ? t : t / 60, E = P * th / 1000;
      if (L === 3) return { html: `${app[0].toUpperCase() + app.slice(1)} a une puissance de ${n(P)} W. Il fonctionne pendant ${n(t)} h. Quelle énergie consomme-t-il, en kWh ?`, v: E, suffix: 'kWh', ans: a(E),
        corr: `E = P × t = ${n(P / 1000)} kW × ${n(t)} h = ${n(E)} kWh.`, errs: errsF(E, [{ v: P * t, m: 'Ce résultat est en Wh : 1 kWh = 1 000 Wh.' }]), hints: H('Énergie = puissance × durée.', 'Convertis les W en kW (÷ 1 000), avec la durée en heures.', '') };
      const prix = pick([0.2, 0.25]), c = roundTo(E * prix, 6);
      return { html: `${app[0].toUpperCase() + app.slice(1)} a une puissance de ${n(P)} W et fonctionne ${t} min. Le kWh coûte ${n(prix)} €. Quel est le coût de cette utilisation, en € ? Arrondir au centime.`, v: c, round: 2, suffix: '€', ans: a(roundTo(c, 2)),
        corr: `${t} min = ${n(roundTo(th, 4))} h. E = ${n(P / 1000)} × ${n(roundTo(th, 4))} = ${n(roundTo(E, 4))} kWh. Coût : ${n(roundTo(E, 4))} × ${n(prix)} ≈ ${n(roundTo(c, 2))} €.`,
        errs: errsF(c, [{ v: roundTo(P / 1000 * t * prix, 2), m: 'La durée doit être en heures : ' + t + ' min = ' + n(roundTo(th, 4)) + ' h.' }]), hints: [] };
    } }
  ]);
  add('transfo', [
    { id: 't3-homo', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const x = nz(-5, 5), y = nz(-5, 5), k = L === 3 ? pick([2, 3, 0.5]) : pick([-1, -2, -0.5, -3]), good = pt(k * x, k * y);
      return qcm(`Dans un repère, on considère le point A${pt(x, y)}. Quelles sont les coordonnées de son image A′ par l’homothétie de centre O (l’origine) et de rapport ${n(k)} ?`, good,
        [pt(k * x, k * y), pt(x + k, y + k), pt(-k * x, -k * y), pt(k * x, y), pt(x / k, y / k)],
        `Avec le centre O, on multiplie les deux coordonnées par le rapport ${n(k)} : A′${good}.${k < 0 ? ' Le rapport est négatif : A′ est de l’autre côté de O.' : ''}`,
        L === 4 ? [] : H('Avec le centre à l’origine, l’homothétie multiplie les coordonnées.', 'A(x ; y) devient A′(kx ; ky).', ''));
    } }
  ]);
  add('trigo', [
    { id: 't3-vf', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const S = [['Dans un triangle rectangle, le cosinus d’un angle aigu est toujours compris entre 0 et 1.', 1, 'Le côté adjacent est plus court que l’hypoténuse, donc le quotient est entre 0 et 1.'],
        ['Le sinus d’un angle aigu peut être égal à 1,2.', 0, 'Le côté opposé est plus court que l’hypoténuse : le sinus est toujours plus petit que 1.'],
        ['La tangente d’un angle aigu peut être plus grande que 1.', 1, 'Par exemple tan(60°) ≈ 1,73 : quand le côté opposé est plus long que le côté adjacent, la tangente dépasse 1.'],
        ['Dans un triangle rectangle, si l’angle aigu augmente, son cosinus augmente.', 0, 'C’est l’inverse : cos(30°) ≈ 0,87 et cos(60°) = 0,5. Le cosinus diminue.'],
        ['Dans un triangle rectangle, les deux angles aigus ont une somme de 90°.', 1, 'La somme des angles vaut 180° et l’angle droit mesure 90°.'],
        ['cos(45°) = sin(45°).', 1, 'Le triangle rectangle isocèle a ses deux côtés de l’angle droit égaux.']];
      const [s, t, c] = pick(L === 2 ? S.slice(0, 3).concat([S[4]]) : S.slice(2));
      return qcm(`Vrai ou faux ? « ${s} »`, t ? 'Vrai' : 'Faux', VF, `${t ? 'Vrai' : 'Faux'}. ${c}`, H('Pense à la définition : quotient de deux longueurs.', 'L’hypoténuse est le plus long côté du triangle rectangle.', ''), VF);
    } }
  ]);
  add('pui', [
    { id: 'p3-ctx', cls: '3e', lv: [3, 4], auto: false, calc: true, f(L) {
      const C = [['la Terre', 'de la Terre', 'elle', 'e', 5.97, 24, 'la Lune', 'de la Lune', 7.35, 22], ['le Soleil', 'du Soleil', 'il', '', 1.99, 30, 'la Terre', 'de la Terre', 5.97, 24], ['Jupiter', 'de Jupiter', 'il', '', 1.9, 27, 'la Terre', 'de la Terre', 5.97, 24]];
      const [A, deA, pr, ac, ma, ea, Bn, deB, mb, eb] = pick(C), v = ma * 10 ** ea / (mb * 10 ** eb);
      return { html: `La masse ${deA} est environ ${n(ma)} × 10${sup(ea)} kg et celle ${deB} environ ${n(mb)} × 10${sup(eb)} kg. Combien de fois ${A} est-${pr} plus lourd${ac} que ${Bn} ? Arrondir à l’unité.`, v, round: 0, ans: a(roundTo(v, 0)),
        corr: `${n(ma)} × 10${sup(ea)} ÷ (${n(mb)} × 10${sup(eb)}) = (${n(ma)} ÷ ${n(mb)}) × 10${sup(ea - eb)} ≈ ${n(roundTo(v, 0))}.`,
        errs: errsF(v, [{ v: roundTo(mb * 10 ** eb / (ma * 10 ** ea), 6), m: 'On divise la plus grande masse par la plus petite.' }]),
        hints: L === 4 ? [] : H('« Combien de fois plus » : on fait un quotient.', 'Divise les premiers facteurs entre eux, et les puissances de 10 entre elles (on soustrait les exposants).', '') };
    } }
  ]);

  /* =====================================================================
     Semaine du 13 décembre 2026 — géométrie du brevet (Pythagore, Thalès,
     trigonométrie), angles, programmes en blocs, et toujours la 6e
     ===================================================================== */
  const DEG = Math.PI / 180;
  const TRI_ISO = [['A', 'B', 'C'], ['I', 'J', 'K'], ['R', 'S', 'T'], ['M', 'N', 'P']];
  add('angles', [
    { id: 'an-plat', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const tot = L === 1 ? 90 : 180, x = R(12, tot - 12), v = tot - x, [o, u, w, z] = pick([['O', 'x', 'y', 'z'], ['A', 'u', 'v', 'w'], ['S', 'a', 'b', 'c']]);
      return { html: `Les angles ${u}${o}${w} et ${w}${o}${z} sont adjacents. Ensemble, ils forment un angle ${L === 1 ? 'droit' : 'plat'} ${u}${o}${z}. L’angle ${u}${o}${w} mesure ${x}°. Quelle est la mesure de l’angle ${w}${o}${z} ?`, v, suffix: '°', ans: String(v),
        corr: `Un angle ${L === 1 ? 'droit mesure 90°' : 'plat mesure 180°'}. ${tot} − ${x} = ${v}°.`,
        errs: errsF(v, [{ v: (L === 1 ? 180 : 90) - x, m: L === 1 ? 'Un angle droit mesure 90°, pas 180°.' : 'Un angle plat mesure 180°, pas 90°.' }, { v: x, m: 'Les deux angles ne sont pas forcément égaux : on calcule ce qui manque.' }]),
        hints: H(`Combien mesure un angle ${L === 1 ? 'droit' : 'plat'} ?`, `On enlève ${x}° à ${tot}°.`, `Exemple : un angle ${L === 1 ? 'droit partagé en 30° et 60°' : 'plat partagé en 50° et 130°'}.`) };
    } },
    { id: 'an-iso', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const [A, B, C] = pick(TRI_ISO);
      if (L === 1) { const b = R(20, 85), v = 180 - 2 * b;
        return { html: `Le triangle ${A}${B}${C} est isocèle en ${A}. L’angle ${A}${B}${C} mesure ${b}°. Quelle est la mesure de l’angle ${B}${A}${C} ?`, v, suffix: '°', ans: String(v),
          corr: `Le triangle est isocèle en ${A} : les angles à la base ${A}${B}${C} et ${A}${C}${B} sont égaux, ils mesurent ${b}° chacun. ${B}${A}${C} = 180 − 2 × ${b} = ${v}°.`,
          errs: errsF(v, [{ v: 180 - b, m: 'Les deux angles à la base sont égaux : on enlève deux fois ' + b + '°.' }, { v: b, m: 'L’angle au sommet principal n’est pas égal aux angles à la base.' }]),
          hints: H('Dans un triangle isocèle, les deux angles à la base sont égaux.', 'La somme des angles d’un triangle vaut 180°.', 'Exemple : angles à la base de 70° → sommet 180 − 140 = 40°.') }; }
      const s = 2 * R(10, 75), v = (180 - s) / 2;
      return { html: `Le triangle ${A}${B}${C} est isocèle en ${A}. L’angle ${B}${A}${C} mesure ${s}°. Quelle est la mesure de l’angle ${A}${B}${C} ?`, v, suffix: '°', ans: a(v),
        corr: `Les deux angles à la base sont égaux. Ensemble, ils mesurent 180 − ${s} = ${180 - s}°, donc chacun mesure ${180 - s} ÷ 2 = ${n(v)}°.`,
        errs: errsF(v, [{ v: 180 - s, m: 'Il y a deux angles à la base : on partage en deux.' }, { v: s, m: 'Les angles à la base ne sont pas égaux à l’angle au sommet.' }]),
        hints: H('Les deux angles à la base sont égaux.', `On enlève ${s}° à 180°, puis on partage en deux.`, 'Exemple : sommet 40° → base (180 − 40) ÷ 2 = 70°.') };
    } },
    { id: 'an-alt', cls: '5e', lv: [2, 3], auto: true, f(L) {
      if (L === 2) { const x = R(25, 155), t = pick(['alternes-internes', 'correspondants']);
        return { html: `Les droites (d) et (d′) sont parallèles. Une droite sécante les coupe. Deux angles ${t} formés par ces droites : l’un mesure ${x}°. Combien mesure l’autre ?`, v: x, suffix: '°', ans: String(x),
          corr: `Si deux droites parallèles sont coupées par une sécante, deux angles ${t} sont égaux : ${x}°.`,
          errs: errsF(x, [{ v: 180 - x, m: `Les angles ${t} sont égaux, ils ne sont pas supplémentaires.` }]),
          hints: H('Que sait-on des angles alternes-internes ou correspondants quand les droites sont parallèles ?', 'Ils ont la même mesure.', '') }; }
      const x = R(30, 150), ok = R(0, 1), y = ok ? x : x + nz(-4, 4);
      return { type: 'qcm', html: `Deux droites (d) et (d′) sont coupées par une sécante. Deux angles alternes-internes mesurent ${x}° et ${y}°. Les droites (d) et (d′) sont-elles parallèles ?`, choices: YN, correct: ok ? 0 : 1, ans: ok ? '0' : '1',
        corr: ok ? 'Les angles alternes-internes ont la même mesure : les droites sont parallèles.' : `${x}° ≠ ${y}° : les angles alternes-internes ne sont pas égaux, donc les droites ne sont pas parallèles.`,
        hints: H('Si deux angles alternes-internes sont égaux, que peut-on dire des droites ?', 'Ils sont égaux exactement quand les droites sont parallèles.', '') };
    } }
  ]);

  add('aire', [
    { id: 'a6-cercle', cls: '6e', lv: [2, 3], auto: false, calc: true, f(L) {
      const diam = L === 3, r = R(2, 15), d = 2 * r, v = 2 * Math.PI * r, obj = pick(['un cercle', 'une roue', 'un rond-point', 'une table ronde']);
      return { html: `${obj[0].toUpperCase() + obj.slice(1)} a ${diam ? `un diamètre de ${d}` : `un rayon de ${r}`} ${obj === 'un rond-point' ? 'm' : 'cm'}. Calculer ${obj === 'un cercle' ? 'son périmètre, arrondi' : 'la longueur de son contour, arrondie'} au dixième.`, v, round: 1, suffix: obj === 'un rond-point' ? 'm' : 'cm', ans: a(roundTo(v, 1)),
        corr: `Périmètre = ${diam ? `π × diamètre = π × ${d}` : `2 × π × rayon = 2 × π × ${r}`} ≈ ${n(roundTo(v, 1))} ${obj === 'un rond-point' ? 'm' : 'cm'}.`,
        errs: errsF(v, [{ v: Math.PI * r * r, m: 'π × r² donne l’aire du disque, pas le périmètre.' }, { v: Math.PI * r, m: diam ? 'Le diamètre vaut deux fois le rayon : périmètre = π × diamètre.' : 'Il faut multiplier par 2 : périmètre = 2 × π × r.' }, ...(diam ? [{ v: 2 * Math.PI * d, m: `${d} est le diamètre, pas le rayon.` }] : [])]),
        hints: H('Périmètre d’un cercle : 2 × π × rayon, ou π × diamètre.', diam ? `Ici, le diamètre est ${d}.` : `Ici, le rayon est ${r}.`, 'Exemple : rayon 5 cm → 2 × π × 5 ≈ 31,4 cm.') };
    } },
    { id: 'a6-rect', cls: '6e', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const c = R(3, 25), P = 4 * c;
        return { html: `Un carré a un périmètre de ${P} cm. Quelle est la longueur de son côté ?`, v: c, suffix: 'cm', ans: String(c),
          corr: `Le carré a 4 côtés égaux : ${P} ÷ 4 = ${c} cm.`, errs: errsF(c, [{ v: P / 2, m: 'Un carré a 4 côtés, on divise par 4.' }, { v: Math.sqrt(P), m: 'C’est le périmètre, pas l’aire : on divise par 4.' }]),
          hints: H('Combien de côtés a un carré ?', 'Périmètre = 4 × côté.', 'Exemple : périmètre 20 cm → côté 5 cm.') }; }
      const Lg = R(6, 30), l = R(2, Lg - 1), P = 2 * (Lg + l);
      return { html: `Un rectangle a un périmètre de ${P} m. Sa longueur mesure ${Lg} m. Quelle est sa largeur ?`, v: l, suffix: 'm', ans: String(l),
        corr: `Longueur + largeur = ${P} ÷ 2 = ${P / 2} m. Largeur = ${P / 2} − ${Lg} = ${l} m.`,
        errs: errsF(l, [{ v: P - Lg, m: 'Le périmètre compte deux longueurs et deux largeurs.' }, { v: P - 2 * Lg, m: 'Il reste deux largeurs : on divise encore par 2.' }]),
        hints: H('Le périmètre compte deux longueurs et deux largeurs.', 'Demi-périmètre = longueur + largeur.', 'Exemple : périmètre 30 m, longueur 10 m → largeur 15 − 10 = 5 m.') };
    } },
    { id: 'ar5-tri', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const b = R(3, 20), h = 2 * R(2, 10), A = b * h / 2;
      if (L === 1) return { html: `Un triangle a une base de ${b} cm et une hauteur relative à cette base de ${h} cm. Calculer son aire.`, v: A, suffix: 'cm²', ans: a(A),
        corr: `Aire = base × hauteur ÷ 2 = ${b} × ${h} ÷ 2 = ${n(A)} cm².`, errs: errsF(A, [{ v: b * h, m: 'Il ne faut pas oublier de diviser par 2.' }, { v: b + h, m: 'L’aire se calcule avec un produit.' }]),
        hints: H('Aire d’un triangle = base × hauteur ÷ 2.', `${b} × ${h}, puis ÷ 2.`, 'Exemple : base 6 cm, hauteur 4 cm → 12 cm².') };
      return { html: `Un triangle a une aire de ${n(A)} cm². Sa base mesure ${b} cm. Quelle est la hauteur relative à cette base ?`, v: h, suffix: 'cm', ans: String(h),
        corr: `Aire = base × hauteur ÷ 2, donc hauteur = 2 × aire ÷ base = 2 × ${n(A)} ÷ ${b} = ${h} cm.`, errs: errsF(h, [{ v: A / b, m: 'N’oublie pas le « ÷ 2 » de la formule : hauteur = 2 × aire ÷ base.' }]),
        hints: H('Pars de la formule : aire = base × hauteur ÷ 2.', 'Hauteur = 2 × aire ÷ base.', '') };
    } },
    { id: 'ar3-cone', cls: '3e', lv: [3, 4], auto: false, calc: true, f(L) {
      const r = R(2, 12), h = R(4, 20), cone = L === 3 || R(0, 1), v = cone ? Math.PI * r * r * h / 3 : 4 / 3 * Math.PI * r ** 3;
      if (cone) return { html: `Un cône de révolution a pour rayon de base ${r} cm et pour hauteur ${h} cm. Calculer son volume, arrondi au cm³.`, v, round: 0, suffix: 'cm³', ans: a(roundTo(v, 0)),
        corr: `V = π × r² × h ÷ 3 = π × ${r}² × ${h} ÷ 3 ≈ ${n(roundTo(v, 0))} cm³.`, errs: errsF(v, [{ v: Math.PI * r * r * h, m: 'Pour un cône, on divise par 3.' }, { v: Math.PI * 2 * r * h / 3, m: 'L’aire de la base est π × r², pas 2 × π × r.' }]),
        hints: L === 4 ? [] : H('Volume d’un cône = aire de la base × hauteur ÷ 3.', 'Aire de la base : π × r².', '') };
      return { html: `Une boule a un rayon de ${r} cm. Calculer son volume, arrondi au cm³.`, v, round: 0, suffix: 'cm³', ans: a(roundTo(v, 0)),
        corr: `V = 4/3 × π × r³ = 4/3 × π × ${r}³ ≈ ${n(roundTo(v, 0))} cm³.`, errs: errsF(v, [{ v: 4 * Math.PI * r * r, m: '4 × π × r² est l’aire de la sphère, pas le volume.' }]), hints: [] };
    } }
  ]);

  add('frac', [
    { id: 'f6-part', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const [obj, deObj, part, eg] = pick([['une pizza', 'de la pizza', 'parts', 'égales'], ['une tablette de chocolat', 'de la tablette', 'carreaux', 'égaux'], ['un gâteau', 'du gâteau', 'parts', 'égales'], ['une tarte', 'de la tarte', 'parts', 'égales']]), q = pick([6, 8, 10, 12]), pp = R(1, q - 1);
      const [who, il] = pick([['Lina', 'elle'], ['Tom', 'il'], ['Nour', 'elle'], ['Hugo', 'il']]), v = L === 1 ? pp / q : (q - pp) / q, num = L === 1 ? pp : q - pp;
      return { html: `${who} partage ${obj} en ${q} ${part} ${eg} et en mange ${pp}. ${L === 1 ? `Quelle fraction ${deObj} a-t-${il} mangée ?` : `Quelle fraction ${deObj} reste-t-il ?`} (Réponds par une fraction, par exemple 1/${q}.)`, v, form: 'frac', ans: `${num}/${q}`,
        corr: L === 1 ? `${pp} ${pp > 1 ? part : part.slice(0, -1)} sur ${q} : ${F(pp, q)}${gcd(pp, q) > 1 ? ' = ' + FR(pp, q) : ''}.` : `Il reste ${q} − ${pp} = ${num} ${num > 1 ? part : part.slice(0, -1)} sur ${q} : ${F(num, q)}${gcd(num, q) > 1 ? ' = ' + FR(num, q) : ''}.`,
        errs: errsF(v, [{ v: L === 1 ? (q - pp) / q : pp / q, m: L === 1 ? 'On demande ce qui a été mangé.' : 'On demande ce qui reste, pas ce qui a été mangé.' }, { v: q / num, m: 'Le nombre total de parts va au dénominateur (en bas).' }]),
        hints: H('Au dénominateur : le nombre total de parts. Au numérateur : les parts qui nous intéressent.', L === 1 ? `${pp} parts sur ${q}.` : `Combien de parts reste-t-il sur ${q} ?`, 'Exemple : 3 parts mangées sur 8 → 3/8.') };
    } }
  ]);

  add('stat', [
    { id: 's6-tab', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const SP = shuffle([['Football', 'le football'], ['Danse', 'la danse'], ['Natation', 'la natation'], ['Judo', 'le judo'], ['Basket', 'le basket']]).slice(0, 3), sports = SP.map(x => x[0]), fi = sports.map(() => R(2, 15)), ga = sports.map(() => R(2, 15));
      const tbl = `<div class="tbl"><table class="res-table"><tr><th></th>${sports.map(s => `<th>${s}</th>`).join('')}</tr><tr><th>Filles</th>${fi.map(x => `<td class="num">${x}</td>`).join('')}</tr><tr><th>Garçons</th>${ga.map(x => `<td class="num">${x}</td>`).join('')}</tr></table></div>`;
      const i = R(0, 2);
      if (L === 1) { const g = R(0, 1), v = g ? ga[i] : fi[i];
        return { html: `Ce tableau donne le sport pratiqué par les élèves d’un club :${tbl}Combien de ${g ? 'garçons' : 'filles'} pratiquent ${SP[i][1]} ?`, v, ans: String(v),
          corr: `On lit la case à l’intersection de la ligne « ${g ? 'Garçons' : 'Filles'} » et de la colonne « ${sports[i]} » : ${v}.`, errs: errsF(v, [{ v: g ? fi[i] : ga[i], m: 'Vérifie la ligne : filles ou garçons ?' }, { v: fi[i] + ga[i], m: 'On demande seulement les ' + (g ? 'garçons' : 'filles') + '.' }]),
          hints: H('Repère la bonne ligne et la bonne colonne.', 'La réponse est dans la case où elles se croisent.', '') }; }
      const g = R(0, 1), v = g ? ga.reduce((s, x) => s + x, 0) : fi[i] + ga[i];
      return { html: `Ce tableau donne le sport pratiqué par les élèves d’un club :${tbl}${g ? 'Combien de garçons y a-t-il dans le club ?' : `Combien d’élèves pratiquent le sport « ${sports[i]} » ?`}`, v, ans: String(v),
        corr: g ? `On additionne la ligne « Garçons » : ${ga.join(' + ')} = ${v}.` : `On additionne la colonne « ${sports[i]} » : ${fi[i]} + ${ga[i]} = ${v}.`,
        errs: errsF(v, g ? [{ v: fi.reduce((s, x) => s + x, 0), m: 'C’est la ligne des filles.' }] : [{ v: fi[i], m: 'Il faut compter les filles et les garçons.' }, { v: ga[i], m: 'Il faut compter les filles et les garçons.' }]),
        hints: H(g ? 'Il faut additionner toute une ligne.' : 'Il faut additionner toute une colonne.', 'Ajoute les nombres un par un.', '') };
    } }
  ]);

  add('calc', [
    { id: 'c6-ordre', cls: '6e', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const x = R(2, 9) * 100 + R(-12, 12), y = R(1, 9) * 100 + R(-12, 12), gx = Math.round(x / 100) * 100, gy = Math.round(y / 100) * 100, good = gx + gy;
        return qcm(`Sans poser l’opération, choisir le meilleur ordre de grandeur de ${n(x)} + ${n(y)}.`, n(good), [n(good * 10), n(good / 10), n(good + 1000), n(Math.abs(gx - gy) || good + 300)],
          `${n(x)} ≈ ${n(gx)} et ${n(y)} ≈ ${n(gy)}, donc la somme est proche de ${n(gx)} + ${n(gy)} = ${n(good)}.`,
          H('Arrondis chaque nombre à la centaine la plus proche.', `${n(x)} ≈ ${n(gx)}.`, 'Exemple : 398 + 207 ≈ 400 + 200 = 600.')); }
      const x = R(2, 9) * 10 + R(-2, 2) + R(1, 9) / 10, y = R(2, 9) * 10 + R(-2, 2), gx = Math.round(x / 10) * 10, gy = Math.round(y / 10) * 10, good = gx * gy;
      return qcm(`Sans poser l’opération, choisir le meilleur ordre de grandeur de ${n(roundTo(x, 1))} × ${n(y)}.`, n(good), [n(good * 10), n(good / 10), n(gx + gy), n(good * 100)],
        `${n(roundTo(x, 1))} ≈ ${gx} et ${n(y)} ≈ ${gy}, donc le produit est proche de ${gx} × ${gy} = ${n(good)}.`,
        H('Arrondis chaque nombre à la dizaine la plus proche.', `Calcule ${gx} × ${gy} de tête.`, 'Exemple : 49,7 × 21 ≈ 50 × 20 = 1 000.'));
    } },
    { id: 'c5-temp', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const ville = pick(['Moscou', 'Montréal', 'Oslo', 'Chamonix', 'Helsinki']);
      if (L === 1) { const t = -R(2, 15), up = R(3, 20), v = t + up;
        return { html: `À ${ville}, il fait ${n(t)} °C à 7 h. À midi, la température a augmenté de ${up} °C. Quelle température fait-il à midi ?`, v, suffix: '°C', ans: a(v),
          corr: `${n(t)} + ${up} = ${n(v)} °C.`, errs: errsF(v, [{ v: -(Math.abs(t) + up), m: 'La température monte : on ajoute ' + up + '.' }, { v: Math.abs(t) + up, m: 'On part de ' + n(t) + ', un nombre négatif.' }]),
          hints: H('La température monte : on ajoute.', `Calcule ${n(t)} + ${up}. Tu peux t’aider d’un thermomètre.`, 'Exemple : −4 + 7 = 3.') }; }
      const t1 = -R(2, 20), t2 = R(1, 15), v = t2 - t1;
      return { html: `À ${ville}, la température la plus basse de la journée a été ${n(t1)} °C et la plus haute ${n(t2)} °C. Quel est l’écart entre ces deux températures ?`, v, suffix: '°C', ans: String(v),
        corr: `Écart = ${n(t2)} − ${p(t1)} = ${n(t2)} + ${-t1} = ${v} °C.`, errs: errsF(v, [{ v: t2 + t1, m: 'Soustraire un nombre négatif revient à ajouter son opposé.' }]),
        hints: H('L’écart, c’est la plus grande moins la plus petite.', `${n(t2)} − ${p(t1)} = ${n(t2)} + ${-t1}.`, 'Exemple : de −3 °C à 5 °C, l’écart est 8 °C.') };
    } },
    { id: 'c4-quot', cls: '4e', lv: [1, 2], auto: true, f(L) {
      if (L === 1) { const q = nz(-12, 12), d = nz(-9, 9), nu = q * d;
        return { html: `Calculer : ${M_(`${p(nu)} ÷ ${p(d)}`)}`, v: q, ans: a(q), corr: `${nu * d > 0 ? 'Les deux nombres ont le même signe : le quotient est positif' : 'Les deux nombres sont de signes contraires : le quotient est négatif'}. ${Math.abs(nu)} ÷ ${Math.abs(d)} = ${Math.abs(q)}, donc le résultat est ${n(q)}.`,
          errs: errsF(q, [{ v: -q, m: 'Attention à la règle des signes.' }]), hints: H('Commence par trouver le signe du résultat.', 'Même signe → positif ; signes contraires → négatif.', 'Exemple : (−24) ÷ 6 = −4.') }; }
      const z = pick([-4, -3, -2, 2, 3, 4]), x = z * nz(-3, 3), y = nz(-6, 6), v = x * y / z;
      return { html: `Calculer : ${M_(`${p(x)} × ${p(y)} ÷ ${p(z)}`)}`, v, ans: a(v),
        corr: `On calcule de gauche à droite : ${p(x)} × ${p(y)} = ${n(x * y)}, puis ${p(x * y)} ÷ ${p(z)} = ${n(v)}.`,
        errs: errsF(v, [{ v: -v, m: 'Compte les facteurs négatifs : un nombre pair donne un résultat positif.' }]), hints: H('Compte le nombre de nombres négatifs.', 'Nombre pair de négatifs → positif ; impair → négatif.', '') };
    } }
  ]);

  add('conv', [
    { id: 'cv6-masse', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const cas = L === 1 ? pick([['kg', 'g', 1000], ['g', 'kg', 0.001], ['g', 'mg', 1000]]) : pick([['t', 'kg', 1000], ['kg', 't', 0.001], ['mg', 'g', 0.001], ['g', 'kg', 0.001]]);
      const [u1, u2, k] = cas, x = L === 1 ? R(2, 95) / (R(0, 1) ? 1 : 10) : R(15, 4800) / pick([1, 10]), v = roundTo(x * k, 6);
      return { html: `Convertir : ${n(x)} ${u1} = … ${u2}`, v, suffix: u2, ans: a(v),
        corr: `1 ${u1} = ${n(k)} ${u2}, donc ${n(x)} ${u1} = ${n(x)} × ${n(k)} = ${n(v)} ${u2}.`,
        errs: errsF(v, [{ v: roundTo(x / k, 6), m: k > 1 ? 'On passe à une unité plus petite : le nombre devient plus grand.' : 'On passe à une unité plus grande : le nombre devient plus petit.' }, { v: roundTo(x * (k > 1 ? 100 : 0.01), 6), m: '1 000 et pas 100 : kg, hg, dag, g, dg, cg, mg.' }]),
        hints: H('Utilise un tableau : t, …, kg, hg, dag, g, dg, cg, mg.', `1 ${u1} = ${n(k)} ${u2}.`, 'Exemple : 2,5 kg = 2 500 g.') };
    } },
    { id: 'cv5-aire', cls: '5e', lv: [2, 3], auto: true, f(L) {
      const cas = L === 2 ? pick([['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['cm²', 'mm²', 100], ['dm²', 'm²', 0.01]]) : pick([['m²', 'cm²', 10000], ['cm²', 'm²', 0.0001], ['ha', 'm²', 10000], ['km²', 'ha', 100]]);
      const [u1, u2, k] = cas, x = R(2, 90) / pick([1, 10]), v = roundTo(x * k, 8);
      return { html: `Convertir : ${n(x)} ${u1} = … ${u2}`, v, suffix: u2, ans: a(v),
        corr: `1 ${u1} = ${n(k)} ${u2}${['ha', 'km²'].includes(u1) ? ' (1 ha = 1 hm² = 10 000 m²)' : ' : pour les aires, on utilise deux colonnes par unité'}. ${n(x)} × ${n(k)} = ${n(v)} ${u2}.`,
        errs: errsF(v, [{ v: roundTo(x * (k > 1 ? Math.sqrt(k) : Math.sqrt(k)), 8), m: 'Pour les aires, chaque unité compte deux colonnes : 1 m² = 100 dm², et non 10.' }, { v: roundTo(x / k, 8), m: 'Vérifie le sens : vers une unité plus petite, le nombre devient plus grand.' }]),
        hints: H('Dans le tableau des aires, chaque unité a deux colonnes.', `1 ${u1} = ${n(k)} ${u2}.`, 'Exemple : 3 m² = 300 dm² = 30 000 cm².') };
    } }
  ]);

  add('prop', [
    { id: 'pr6-unit', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const [obj, objs] = pick([['cahier', 'cahiers'], ['croissant', 'croissants'], ['stylo', 'stylos'], ['ticket de bus', 'tickets de bus']]), u = R(2, 30) / (L === 1 ? 2 : 4), k = R(2, 8), m = L === 1 ? k * R(2, 4) : R(2, 15), P = roundTo(k * u, 2), v = roundTo(m * u, 2);
      return { html: `${k} ${objs} coûtent ${n(P)} €. Combien coûtent ${m} ${m > 1 ? objs : obj} ?`, v, suffix: '€', ans: a(v),
        corr: L === 1 ? `${m} = ${k} × ${m / k} : le prix est multiplié par ${m / k}. ${n(P)} × ${m / k} = ${n(v)} €.` : `Prix d’un ${obj} : ${n(P)} ÷ ${k} = ${n(u)} €. Prix de ${m} ${objs} : ${m} × ${n(u)} = ${n(v)} €.`,
        errs: errsF(v, [{ v: roundTo(P + (m - k), 2), m: 'Le prix est proportionnel à la quantité : on ne peut pas ajouter.' }, { v: roundTo(P * m, 2), m: `${n(P)} € est le prix de ${k} ${objs}, pas d’un seul.` }]),
        hints: H('Le prix est proportionnel à la quantité.', `Cherche d’abord le prix d’un ${obj} : ${n(P)} ÷ ${k}.`, 'Exemple : 3 cahiers à 6 € → 1 cahier à 2 € → 5 cahiers à 10 €.') };
    } }
  ]);

  add('algo', [
    { id: 'al6-fig', cls: { 1: '6e', 2: '5e' }, lv: [1, 2], auto: true, f(L) {
      const figs = [[3, 'Un triangle équilatéral'], [4, 'Un carré'], [5, 'Un pentagone régulier'], [6, 'Un hexagone régulier'], [8, 'Un octogone régulier']], [k, nom] = pick(L === 1 ? figs.slice(0, 4) : figs), ang = 360 / k, c = R(5, 12) * 10;
      if (L === 1) { const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('pe', 'stylo en position d’écriture') + SBloop(`répéter ${k} fois`, SB('mo', `avancer de ${c}`) + SB('mo', `tourner ↻ de ${ang} degrés`)));
        return qcm(`Voici un script :${sc}Quelle figure le lutin trace-t-il ?`, nom, figs.map(f => f[1]).concat(['Un cercle']), `Le lutin trace ${k} côtés de même longueur (${c} pas) et tourne de ${ang}° à chaque fois (${k} × ${ang} = 360°) : c’est ${nom.toLowerCase()}.`,
          H('Compte le nombre de répétitions : c’est le nombre de côtés.', 'Tous les côtés ont la même longueur et le lutin tourne toujours du même angle.', '')); }
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('pe', 'stylo en position d’écriture') + SBloop(`répéter ${k} fois`, SB('mo', `avancer de ${c}`) + SB('mo', 'tourner ↻ de … degrés')));
      return { html: `On veut tracer ${nom.toLowerCase()} avec ce script :${sc}Quel nombre faut-il écrire à la place des pointillés ?`, v: ang, suffix: 'degrés', ans: a(ang),
        corr: `Le lutin fait un tour complet (360°) en ${k} virages égaux : 360 ÷ ${k} = ${n(ang)}°.`,
        errs: errsF(ang, [{ v: 180 - ang, m: 'Ce n’est pas l’angle intérieur de la figure, mais l’angle dont le lutin tourne : 360 ÷ ' + k + '.' }, { v: 90, m: '90° convient seulement pour un carré.' }]),
        hints: H('À la fin, le lutin a fait un tour complet sur lui-même.', `360° partagés en ${k} virages.`, 'Exemple : pour un carré, 360 ÷ 4 = 90°.') };
    } },
    { id: 'al-som', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const k = R(4, 9), sq = L === 3, v = sq ? k * (k + 1) * (2 * k + 1) / 6 : k * (k + 1) / 2;
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('va', 'mettre S à 0') + SB('va', 'mettre i à 1') + SBloop(`répéter ${k} fois`, SB('va', sq ? 'ajouter (i × i) à S' : 'ajouter i à S') + SB('va', 'ajouter 1 à i')) + SB('lo', 'dire S'));
      const terms = Array.from({ length: k }, (_, j) => sq ? (j + 1) ** 2 : j + 1);
      return { html: `Voici un script :${sc}Quel nombre le programme affiche-t-il ?`, v, ans: String(v),
        corr: `À chaque tour, on ajoute ${sq ? 'i × i' : 'i'} à S, puis i augmente de 1. S = ${terms.join(' + ')} = ${v}.`,
        errs: errsF(v, [{ v: v - terms[k - 1], m: 'La boucle est répétée ' + k + ' fois : n’oublie pas le dernier tour.' }, sq ? { v: k * (k + 1) / 2, m: 'On ajoute i × i à chaque tour, pas i.' } : { v: k, m: 'S additionne les valeurs de i : il ne compte pas seulement les tours.' }]),
        hints: H('Fais un tableau avec les valeurs de i et de S à chaque tour.', `Au premier tour, i = 1 et S devient 1.`, '') };
    } }
  ]);

  add('pyth', [
    { id: 'py-vf', cls: '4e', lv: [1], auto: true, f() {
      const T = pick(B.TRI), [A, Bb, C] = T.split(''), r = pick([A, Bb, C]), o = [A, Bb, C].filter(x => x !== r), hyp = o[0] + o[1], s1 = o[0] + r, s2 = r + o[1];
      return qcm(`Le triangle ${T} est rectangle en ${r}. Quelle égalité est vraie ?`, `${hyp}² = ${s1}² + ${s2}²`, [`${s1}² = ${hyp}² + ${s2}²`, `${s2}² = ${s1}² + ${hyp}²`, `${hyp} = ${s1} + ${s2}`],
        `L’angle droit est en ${r} : l’hypoténuse est le côté opposé, [${hyp}]. D’après le théorème de Pythagore, ${hyp}² = ${s1}² + ${s2}².`,
        H('Repère l’hypoténuse : le côté en face de l’angle droit.', 'Le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.', ''));
    } },
    { id: 'py-coord', cls: '4e', lv: [3], auto: false, calc: true, f() {
      let x1, y1, x2, y2; do { x1 = R(-6, 6); y1 = R(-6, 6); x2 = R(-6, 6); y2 = R(-6, 6); } while (x1 === x2 || y1 === y2 || Number.isInteger(Math.hypot(x2 - x1, y2 - y1)));
      const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1), v = Math.hypot(dx, dy);
      return { html: `Dans un repère orthonormé dont l’unité est le centimètre, on place A${pt(x1, y1)} et B${pt(x2, y2)}. Calculer la longueur AB, arrondie au dixième.`, v, round: 1, suffix: 'cm', ans: a(roundTo(v, 1)),
        corr: `On trace le triangle rectangle qui a [AB] pour hypoténuse : côté horizontal ${dx} cm, côté vertical ${dy} cm. AB² = ${dx}² + ${dy}² = ${dx * dx + dy * dy}, donc AB = √${dx * dx + dy * dy} ≈ ${n(roundTo(v, 1))} cm.`,
        errs: errsF(v, [{ v: dx + dy, m: 'On ne peut pas additionner les déplacements : utilise le théorème de Pythagore.' }, { v: dx * dx + dy * dy, m: 'Prends la racine carrée.' }]),
        hints: H('Dessine le triangle rectangle : un côté horizontal, un côté vertical, et [AB].', `Côtés : |${n(x2)} − ${p(x1)}| et |${n(y2)} − ${p(y1)}|.`, '') };
    } },
    { id: 'py-pave', cls: '3e', lv: [3, 4], auto: false, calc: true, f(L) {
      const Lg = R(5, 12), l = R(2, Lg - 1), h = R(2, 10), d1 = Math.hypot(Lg, l), d = Math.hypot(Lg, l, h);
      if (L === 3) return { html: `Un pavé droit ABCDEFGH a pour longueur AB = ${Lg} cm, largeur BC = ${l} cm et hauteur AE = ${h} cm. Calculer la diagonale AC de la face ABCD, arrondie au dixième.`, v: d1, round: 1, suffix: 'cm', ans: a(roundTo(d1, 1)),
        corr: `Le triangle ABC est rectangle en B. AC² = ${Lg}² + ${l}² = ${Lg * Lg + l * l}, donc AC ≈ ${n(roundTo(d1, 1))} cm.`, errs: errsF(d1, [{ v: Lg + l, m: 'Utilise le théorème de Pythagore.' }, { v: d, m: 'On demande la diagonale de la face ABCD, pas celle du pavé.' }]),
        hints: H('ABCD est un rectangle : le triangle ABC est rectangle en B.', 'AC² = AB² + BC².', '') };
      return { html: `Un pavé droit ABCDEFGH a pour longueur AB = ${Lg} cm, largeur BC = ${l} cm et hauteur CG = ${h} cm. Calculer la longueur de la grande diagonale AG, arrondie au dixième. (Le triangle ACG est rectangle en C.)`, v: d, round: 1, suffix: 'cm', ans: a(roundTo(d, 1)),
        corr: `Dans ABC rectangle en B : AC² = ${Lg}² + ${l}² = ${Lg * Lg + l * l}. Dans ACG rectangle en C : AG² = AC² + CG² = ${Lg * Lg + l * l} + ${h * h} = ${Lg * Lg + l * l + h * h}, donc AG ≈ ${n(roundTo(d, 1))} cm.`,
        errs: errsF(d, [{ v: d1, m: 'AC n’est qu’une étape : il faut encore utiliser la hauteur.' }]), hints: [] };
    } }
  ]);

  add('thales', [
    { id: 'th-choix', cls: '4e', lv: [1, 2], auto: true, f(L) {
      const [A, B, C, Mm, N] = pick([['A', 'B', 'C', 'M', 'N'], ['E', 'F', 'G', 'K', 'L'], ['R', 'S', 'T', 'U', 'V']]);
      const good = `${A}${Mm}/${A}${B} = ${A}${N}/${A}${C} = ${Mm}${N}/${B}${C}`;
      const wrong = L === 1 ? [`${A}${Mm}/${Mm}${B} = ${A}${N}/${N}${C} = ${Mm}${N}/${B}${C}`, `${A}${B}/${A}${Mm} = ${A}${N}/${A}${C} = ${Mm}${N}/${B}${C}`, `${A}${Mm}/${A}${B} = ${A}${N}/${A}${C} = ${B}${C}/${Mm}${N}`]
        : [`${A}${Mm}/${A}${C} = ${A}${N}/${A}${B} = ${Mm}${N}/${B}${C}`, `${A}${Mm}/${A}${B} = ${A}${N}/${A}${C} = ${Mm}${N}/${A}${C}`, `${Mm}${B}/${A}${B} = ${N}${C}/${A}${C} = ${Mm}${N}/${B}${C}`];
      return qcm(`Les points ${A}, ${Mm}, ${B} sont alignés, ainsi que ${A}, ${N}, ${C}, avec ${Mm} ∈ [${A}${B}] et ${N} ∈ [${A}${C}]. Les droites (${Mm}${N}) et (${B}${C}) sont parallèles. D’après le théorème de Thalès, quelle égalité est vraie ?`, good, wrong,
        `Le petit triangle ${A}${Mm}${N} et le grand triangle ${A}${B}${C} ont leurs côtés proportionnels : ${good} (longueurs du petit triangle en haut).`,
        H('Repère le petit triangle et le grand triangle.', 'Chaque rapport compare un côté du petit triangle au côté correspondant du grand.', ''));
    } },
    { id: 'th-perim', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const [u, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]), k = u / d, P = d * R(4, 15), A = d * d * R(2, 10);
      if (L === 2) { const v = P * k;
        return { html: `Dans le triangle ABC, M ∈ [AB] et N ∈ [AC], avec (MN) // (BC) et ${M_(`AM/AB = ${u}/${d}`)}. Le périmètre du triangle ABC est ${P} cm. Quel est le périmètre du triangle AMN ?`, v, suffix: 'cm', ans: a(v),
          corr: `Le triangle AMN est une réduction du triangle ABC de rapport ${F(u, d)} : toutes les longueurs, donc le périmètre, sont multipliées par ${F(u, d)}. ${P} × ${F(u, d)} = ${n(v)} cm.`,
          errs: errsF(v, [{ v: P / k, m: 'Le petit triangle a un périmètre plus petit : on multiplie par ' + u + '/' + d + '.' }, { v: P * k * k, m: 'k² concerne les aires ; pour un périmètre, on multiplie par k.' }]),
          hints: H('AMN est une réduction de ABC.', `Rapport de réduction : ${u}/${d}.`, '') }; }
      const v = A * k * k;
      return { html: `Dans le triangle ABC, M ∈ [AB] et N ∈ [AC], avec (MN) // (BC) et ${M_(`AM/AB = ${u}/${d}`)}. L’aire du triangle ABC est ${A} cm². Quelle est l’aire du triangle AMN ?`, v, suffix: 'cm²', ans: a(v),
        corr: `AMN est une réduction de ABC de rapport ${F(u, d)}. Les aires sont multipliées par (${F(u, d)})² = ${F(u * u, d * d)} : ${A} × ${F(u * u, d * d)} = ${n(v)} cm².`,
        errs: errsF(v, [{ v: A * k, m: 'Pour une aire, on multiplie par k², pas par k.' }]), hints: H('AMN est une réduction de ABC.', 'Les aires sont multipliées par k².', '') };
    } },
    { id: 'th-ombre', cls: '3e', lv: [3, 4], auto: false, calc: true, f(L) {
      const b = roundTo(R(10, 20) / 10, 1), s1 = roundTo(pick([R(5, 9), R(11, 30)]) / 10, 1), s2 = R(6, 30), v = b * s2 / s1, [obj, deO] = pick([['un arbre', 'de l’arbre'], ['un immeuble', 'de l’immeuble'], ['un poteau', 'du poteau'], ['une tour', 'de la tour']]);
      return { html: `Au même moment de la journée, un bâton vertical de ${n(b)} m a une ombre de ${n(s1)} m, et ${obj} a une ombre de ${s2} m. Les rayons du soleil sont parallèles. Quelle est la hauteur ${deO} ? Arrondir au dixième.`, v, round: 1, suffix: 'm', ans: a(roundTo(v, 1)),
        corr: `Les deux triangles (objet, ombre, rayon) sont en situation de Thalès : les hauteurs sont proportionnelles aux ombres. h = ${n(b)} × ${s2} ÷ ${n(s1)} ≈ ${n(roundTo(v, 1))} m.`,
        errs: errsF(v, [{ v: s1 * s2 / b, m: 'Hauteur ÷ ombre est le même rapport pour le bâton et pour l’objet.' }, { v: b + s2 - s1, m: 'Il s’agit de proportionnalité, pas d’un écart.' }]),
        hints: L === 4 ? [] : H('Les hauteurs sont proportionnelles aux longueurs des ombres.', `h ÷ ${s2} = ${n(b)} ÷ ${n(s1)}.`, '') };
    } }
  ]);

  add('trigo', [
    { id: 'tr-calc', cls: '3e', lv: [1, 2], auto: false, calc: true, f(L) {
      if (L === 1) { const fn = pick(['cos', 'sin', 'tan']), x = R(5, 85), v = Math[fn](x * DEG);
        return { html: `À l’aide de la calculatrice (réglée en degrés), donner la valeur de ${M_(`${fn}(${x}°)`)} arrondie au millième.`, v, round: 3, ans: a(roundTo(v, 3)),
          corr: `La calculatrice affiche ${fn}(${x}) ≈ ${n(roundTo(v, 6))}, soit ≈ ${roundTo(v, 3).toFixed(3).replace('.', ',').replace('-', '−')} au millième.`,
          errs: errsF(v, [{ v: Math[fn](x), m: 'Vérifie que la calculatrice est en mode degrés (D ou DEG).' }]), hints: H('Vérifie que la calculatrice est en degrés.', `Tape ${fn}(${x}).`, '') }; }
      const fn = pick(['cos', 'sin', 'tan']), x = R(10, 80), val = roundTo(Math[fn](x * DEG), 2), v = Math[{ cos: 'acos', sin: 'asin', tan: 'atan' }[fn]](val) / DEG;
      return { html: `À l’aide de la calculatrice, déterminer l’angle aigu x tel que ${M_(`${fn}(x) = ${n(val)}`)}. Arrondir au degré.`, v, round: 0, suffix: '°', ans: a(roundTo(v, 0)),
        corr: `On utilise la touche ${fn}⁻¹ (ou arc${fn}) : x = ${fn}⁻¹(${n(val)}) ≈ ${n(roundTo(v, 2))}, soit ≈ ${n(roundTo(v, 0))}°.`,
        errs: errsF(v, [{ v: Math[fn](val * DEG) , m: `On cherche l’angle : utilise ${fn}⁻¹, pas ${fn}.` }]), hints: H(`On connaît ${fn}(x), on cherche x.`, `Touche ${fn}⁻¹ (souvent seconde + ${fn}).`, '') };
    } },
    { id: 'tr-pente', cls: '3e', lv: [3, 4], auto: false, calc: true, f(L) {
      if (L === 3) { const d = R(10, 40) * 10, h = R(5, 60), v = Math.atan(h / d) / DEG;
        return { html: `Une route monte de ${h} m pour une distance horizontale de ${d} m. Quel angle fait-elle avec l’horizontale ? Arrondir au dixième de degré.`, v, round: 1, suffix: '°', ans: a(roundTo(v, 1)),
          corr: `Dans le triangle rectangle formé par l’horizontale (${d} m), le dénivelé (${h} m) et la route : tan(angle) = ${h} ÷ ${d}, donc angle = tan⁻¹(${h} ÷ ${d}) ≈ ${n(roundTo(v, 1))}°.`,
          errs: errsF(v, [{ v: Math.atan(d / h) / DEG, m: 'Côté opposé à l’angle : le dénivelé ; côté adjacent : l’horizontale.' }, { v: Math.asin(Math.min(1, h / d)) / DEG, m: 'La distance horizontale n’est pas l’hypoténuse : utilise la tangente.' }]),
          hints: H('Fais un schéma : un triangle rectangle.', 'tan = côté opposé ÷ côté adjacent.', '') }; }
      const Lr = R(2, 15) * 100, ang = R(2, 12), v = Lr * Math.sin(ang * DEG);
      return { html: `Un téléski a un câble de ${n(Lr)} m qui fait un angle de ${ang}° avec l’horizontale. De quelle hauteur monte-t-on ? Arrondir au mètre.`, v, round: 0, suffix: 'm', ans: a(roundTo(v, 0)),
        corr: `Le câble est l’hypoténuse. sin(${ang}°) = h ÷ ${n(Lr)}, donc h = ${n(Lr)} × sin(${ang}°) ≈ ${n(roundTo(v, 0))} m.`,
        errs: errsF(v, [{ v: Lr * Math.cos(ang * DEG), m: 'La hauteur est le côté opposé à l’angle : utilise le sinus.' }, { v: Lr * Math.tan(ang * DEG), m: 'Le câble est l’hypoténuse : utilise le sinus.' }]), hints: [] };
    } }
  ]);

  add('eq', [
    { id: 'e3-prod', cls: '3e', lv: [3, 4], auto: true, f(L) {
      if (L === 3) { let r1, r2; do { r1 = R(-9, 9); r2 = R(-9, 9); } while (r1 === r2);
        return { type: 'set', html: `Résoudre l’équation : ${M_(`(${lin(1, -r1)})(${lin(1, -r2)}) = 0`)}`, set: [r1, r2], ans: `x=${r1} ou x=${r2}`,
          corr: `Un produit est nul si l’un de ses facteurs est nul. ${lin(1, -r1)} = 0 ou ${lin(1, -r2)} = 0, donc x = ${n(r1)} ou x = ${n(r2)}.`,
          errs: [{ set: [-r1, -r2], m: 'Attention aux signes : x − 3 = 0 donne x = 3.' }, { set: [r1], m: 'Il y a deux solutions : une pour chaque facteur.' }],
          hints: H('Un produit est nul si l’un de ses facteurs est nul.', 'Résous deux petites équations.', 'Exemple : (x − 2)(x + 5) = 0 → x = 2 ou x = −5.') }; }
      let k, r1, b, r2; do { k = R(2, 5); r1 = nz(-6, 6); b = nz(-9, 9); r2 = -b; } while (r1 === r2 || (k * r1) === 0);
      return { type: 'set', html: `Résoudre l’équation : ${M_(`(${lin(k, -k * r1)})(${lin(1, b)}) = 0`)}`, set: [r1, r2], ans: `x=${r1} ou x=${r2}`,
        corr: `${lin(k, -k * r1)} = 0 donne ${k}x = ${n(k * r1)}, soit x = ${n(r1)}. ${lin(1, b)} = 0 donne x = ${n(r2)}.`,
        errs: [{ set: [k * r1, r2], m: `${k}x = ${n(k * r1)} : il faut encore diviser par ${k}.` }, { set: [r1], m: 'Il y a deux solutions.' }], hints: [] };
    } }
  ]);

  add('litt', [
    { id: 'l3-fcom', cls: '3e', lv: [3, 4], auto: true, f(L) {
      let a1, b1, c1, d1; do { a1 = nz(-9, 9); b1 = nz(-9, 9); c1 = L === 3 ? R(2, 5) : nz(-5, 5); d1 = nz(-9, 9); } while (b1 === a1 || 1 + c1 === 0 || (b1 + d1) === 0 || (c1 === 1 && d1 === a1) || (1 + c1 === 1 && b1 + d1 === a1));
      const f1 = lin(1, a1), m = 1 + c1, q = b1 + d1;
      return { html: `Factoriser : ${M_(`(${f1})(${lin(1, b1)}) + (${f1})(${lin(c1, d1)})`)}`, f: x => (x + a1) * (m * x + q), form: 'fac', ans: `(${linA(1, a1)})(${linA(m, q)})`,
        corr: `(${f1}) est un facteur commun : (${f1})[(${lin(1, b1)}) + (${lin(c1, d1)})] = (${f1})(${lin(m, q)}).`,
        errs: [{ f: x => (x + a1) * ((1 + c1) * x + b1 - d1), m: 'Dans le crochet, on additionne les deux facteurs : attention aux signes.' }],
        hints: L === 4 ? [] : H('Repère le facteur qui apparaît deux fois.', `Mets (${f1}) en facteur, puis réduis ce qui reste dans le crochet.`, 'Exemple : (x + 1)(x + 2) + (x + 1)(2x − 5) = (x + 1)(3x − 3).') };
    } }
  ]);

  /* =====================================================================
     Semaine du 20 décembre 2026 — notions les moins fournies :
     puissances, arithmétique, probabilités, fonctions, équations,
     transformations, programmes en blocs
     ===================================================================== */
  add('pui', [
    { id: 'p4-signe', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const b = R(2, 5), e = L === 2 ? R(2, 4) : R(3, 5), paren = R(0, 1) === 1, v = paren ? (-b) ** e : -(b ** e);
      return { html: `Calculer : ${M_(paren ? `(−${b})${sup(e)}` : `−${b}${sup(e)}`)}`, v, ans: a(v),
        corr: paren ? `(−${b})${sup(e)} = ${Array(e).fill(`(−${b})`).join(' × ')} = ${n(v)}. ${e % 2 ? 'Nombre impair de facteurs négatifs : résultat négatif.' : 'Nombre pair de facteurs négatifs : résultat positif.'}` : `Sans parenthèses, la puissance ne porte que sur ${b} : −${b}${sup(e)} = −(${Array(e).fill(b).join(' × ')}) = ${n(v)}.`,
        errs: errsF(v, [{ v: -v, m: paren ? 'Compte les facteurs négatifs pour trouver le signe.' : 'Sans parenthèses, l’exposant ne s’applique pas au signe −.' }, { v: -b * e, m: `${b}${sup(e)} n’est pas ${b} × ${e}.` }]),
        hints: H('L’exposant porte-t-il sur le signe − ?', paren ? 'Avec des parenthèses, on multiplie (−' + b + ') plusieurs fois par lui-même.' : 'Sans parenthèses, on calcule d’abord la puissance, puis on met le signe −.', 'Exemple : (−2)⁴ = 16 mais −2⁴ = −16.') };
    } },
    { id: 'p4-sci-cmp', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const m1 = roundTo(R(11, 99) / 10, 1), e1 = nz(-6, 9), sU = e => String(e).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); let m2, e2; do { m2 = roundTo(R(11, 99) / 10, 1); e2 = L === 2 ? e1 + nz(-2, 2) : e1; } while (m2 === m1);
      const x = m1 * 10 ** e1, y = m2 * 10 ** e2, A = `${n(m1)} × 10${sU(e1)}`, Bx = `${n(m2)} × 10${sU(e2)}`, good = x > y ? A : Bx;
      return { type: 'qcm', html: `Quel est le plus grand de ces deux nombres ?`, choices: [A, Bx], correct: x > y ? 0 : 1, ans: x > y ? '0' : '1',
        corr: e1 !== e2 ? `On compare d’abord les puissances de 10 : 10${sup(Math.max(e1, e2))} &gt; 10${sup(Math.min(e1, e2))}. Le plus grand est ${good}.` : `Les puissances de 10 sont les mêmes : on compare ${n(m1)} et ${n(m2)}. Le plus grand est ${good}.`,
        hints: H('En notation scientifique, on compare d’abord les exposants.', 'Si les exposants sont égaux, on compare les nombres devant.', 'Exemple : 2 × 10⁵ &gt; 9 × 10⁴.') };
    } }
  ]);

  add('arith', [
    { id: 'a3-irr', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const P = [2, 3, 5, 7], g = pick(L === 3 ? [6, 10, 12, 15, 14] : [18, 30, 42, 36, 45, 70]);
      let u, w; do { u = pick([1, 2, 3, 5, 7, 11, 13]); w = pick([2, 3, 5, 7, 11, 13, 17]); } while (u === w || gcd(u, w) > 1);
      const nu = u * g, de = w * g, dec2 = m => { const f = []; for (const p of [...P, 11, 13, 17]) while (m % p === 0) { f.push(p); m /= p; } return f.join(' × '); };
      return { html: `En utilisant la décomposition en produit de facteurs premiers, rendre irréductible la fraction ${M_(F(nu, de))}.`, v: u / w, form: 'irr', ans: `${u}/${w}`,
        corr: `${nu} = ${dec2(nu)} et ${de} = ${dec2(de)}. On simplifie par les facteurs communs (${dec2(g)} = ${g}) : ${F(nu, de)} = ${F(u, w)}.`,
        errs: errsF(u / w, []), hints: L === 4 ? [] : H('Décompose le numérateur et le dénominateur en produit de facteurs premiers.', 'Barre les facteurs communs.', 'Exemple : 12/18 = (2 × 2 × 3)/(2 × 3 × 3) = 2/3.') };
    } },
    { id: 'a5-ndiv', cls: '5e', lv: [2, 3], auto: true, f(L) {
      const N = pick(L === 2 ? [12, 15, 16, 18, 20, 21, 28, 30] : [24, 36, 40, 42, 45, 48, 60, 72]), divs = Array.from({ length: N }, (_, i) => i + 1).filter(d => N % d === 0), v = divs.length;
      return { html: `Combien le nombre ${N} a-t-il de diviseurs (en comptant 1 et ${N}) ?`, v, ans: String(v),
        corr: `On cherche les produits égaux à ${N} : ${divs.slice(0, Math.ceil(v / 2)).map(d => `${d} × ${N / d}`).join(' ; ')}. Les diviseurs sont ${divs.join(', ')} : il y en a ${v}.`,
        errs: errsF(v, [{ v: v - 2, m: 'N’oublie pas 1 et ' + N + ' eux-mêmes.' }, { v: Math.ceil(v / 2), m: 'Chaque produit donne deux diviseurs.' }]),
        hints: H('Cherche toutes les façons d’écrire ' + N + ' comme un produit de deux entiers.', 'Essaie 1, 2, 3, … et arrête-toi quand les facteurs se croisent.', 'Exemple : 12 = 1 × 12 = 2 × 6 = 3 × 4 → 6 diviseurs.') };
    } }
  ]);

  add('proba', [
    { id: 'p4-contr', cls: '4e', lv: [1, 2], auto: true, f(L) {
      const ev = pick([['qu’il pleuve demain', 'qu’il ne pleuve pas demain'], ['que le bus soit en retard', 'que le bus ne soit pas en retard'], ['que l’équipe gagne le match', 'que l’équipe ne gagne pas le match'], ['que la pièce soit défectueuse', 'que la pièce ne soit pas défectueuse']]);
      if (L === 1) { const p = roundTo(R(5, 95) / 100, 2), v = roundTo(1 - p, 2);
        return { html: `La probabilité ${ev[0]} est ${n(p)}. Quelle est la probabilité ${ev[1]} ?`, v, ans: a(v),
          corr: `Ce sont deux événements contraires : la somme de leurs probabilités vaut 1. 1 − ${n(p)} = ${n(v)}.`, errs: errsF(v, [{ v: p, m: 'On demande l’événement contraire.' }]),
          hints: H('Les deux événements sont contraires.', 'P(contraire) = 1 − P(événement).', 'Exemple : 1 − 0,3 = 0,7.') }; }
      const p = R(5, 95), v = 100 - p;
      return { html: `Il y a ${p} % de chances ${ev[0]}. Quelle est, en pourcentage, la probabilité ${ev[1]} ?`, v, suffix: '%', ans: String(v),
        corr: `Événements contraires : 100 − ${p} = ${v} %.`, errs: errsF(v, [{ v: p, m: 'On demande l’événement contraire.' }]),
        hints: H('Les deux événements sont contraires.', 'Ensemble, ils font 100 %.', '') };
    } },
    { id: 'p3-remise', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const r = R(2, 6), b = R(2, 6), N = r + b, rem = L === 3, v = rem ? r * r / (N * N) : r * (r - 1) / (N * (N - 1));
      return { html: `Une urne contient ${r} boules rouges et ${b} boules bleues. On tire une boule au hasard, ${rem ? 'on note sa couleur et on la remet dans l’urne' : 'on la garde (on ne la remet pas)'}, puis on tire une deuxième boule. Quelle est la probabilité d’obtenir deux boules rouges ? (Donner une fraction.)`, v, form: 'frac', ans: rem ? `${r * r}/${N * N}` : `${r * (r - 1)}/${N * (N - 1)}`,
        corr: rem ? `Premier tirage : ${F(r, N)}. La boule est remise, donc deuxième tirage : ${F(r, N)} aussi. P = ${F(r, N)} × ${F(r, N)} = ${F(r * r, N * N)}.` : `Premier tirage : ${F(r, N)}. Il reste ${r - 1} rouge${r - 1 > 1 ? 's' : ''} sur ${N - 1} boules : ${F(r - 1, N - 1)}. P = ${F(r, N)} × ${F(r - 1, N - 1)} = ${F(r * (r - 1), N * (N - 1))}.`,
        errs: errsF(v, [{ v: rem ? r * (r - 1) / (N * (N - 1)) : r * r / (N * N), m: rem ? 'La boule est remise : l’urne est la même au deuxième tirage.' : 'La boule n’est pas remise : il reste une boule de moins.' }, { v: 2 * r / N, m: 'On multiplie les probabilités des deux tirages, on ne les additionne pas.' }, { v: r / N, m: 'Il faut tenir compte des deux tirages.' }]),
        hints: L === 4 ? [] : H('Calcule la probabilité de tirer une rouge au premier tirage, puis au deuxième.', 'Pour deux tirages successifs, on multiplie les probabilités (arbre).', '') };
    } },
    { id: 'p3-freq', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const N = pick([200, 500, 1000, 2000]), [obj, ev, p, truq] = pick([['une pièce', 'pile', 0.5, 'La pièce est truquée'], ['un dé à six faces', 'un 6', 1 / 6, 'Le dé est truqué'], ['un dé à quatre faces', 'un 1', 0.25, 'Le dé est truqué']]), k = Math.round(N * p) + nz(-N / 50, N / 50);
      if (L === 2) { const v = k / N;
        return { html: `On lance ${obj} ${n(N)} fois. On obtient ${ev} ${k} fois. Quelle est la fréquence d’apparition de ${ev} ? (Donner un nombre décimal.)`, v, ans: a(v),
          corr: `Fréquence = ${k} ÷ ${n(N)} = ${n(v)}. Elle est proche de la probabilité théorique, ${p === 0.5 ? '0,5' : p === 0.25 ? '0,25' : '1/6 ≈ 0,167'} : plus on fait de lancers, plus la fréquence s’en rapproche.`,
          errs: errsF(v, [{ v: p, m: 'On demande la fréquence observée, pas la probabilité.' }, { v: N / k, m: 'Fréquence = effectif ÷ nombre total de lancers.' }]), hints: H('Fréquence = nombre de fois où l’événement s’est produit ÷ nombre total d’essais.', `${k} ÷ ${N}.`, '') }; }
      return qcm(`On lance ${obj} ${n(N)} fois et on obtient ${ev} ${k} fois. Que peut-on dire ?`, `La fréquence observée est proche de la probabilité, mais pas forcément égale`, [`${truq}, car la fréquence n’est pas exactement égale à la probabilité`, 'La probabilité est égale à la fréquence observée', 'Au prochain lancer, on est sûr d’obtenir ' + ev],
        `Fréquence : ${k} ÷ ${n(N)} = ${n(k / N)}. Avec beaucoup de lancers, la fréquence se rapproche de la probabilité, sans être forcément égale. Un petit écart ne prouve pas que l’objet est truqué.`,
        H('Compare la fréquence observée et la probabilité théorique.', 'Plus il y a de lancers, plus la fréquence se rapproche de la probabilité.', ''));
    } }
  ]);

  add('stat', [
    { id: 's3-etd', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const m = R(10, 14); let A, Bs; do { A = Array.from({ length: 5 }, () => m + R(-2, 2)); Bs = Array.from({ length: 5 }, () => m + R(-6, 6)); } while (Math.max(...A) - Math.min(...A) >= Math.max(...Bs) - Math.min(...Bs));
      const eA = Math.max(...A) - Math.min(...A), eB = Math.max(...Bs) - Math.min(...Bs), sw = R(0, 1), [nA, nB] = sw ? ['Léa', 'Malik'] : ['Malik', 'Léa'];
      if (L === 2) { const v = eB;
        return { html: `Voici les notes de ${nB} : ${Bs.join(' ; ')}. Quelle est l’étendue de cette série ?`, v, ans: String(v), corr: `${Math.max(...Bs)} − ${Math.min(...Bs)} = ${v}.`,
          errs: errsF(v, [{ v: Bs.reduce((s, x) => s + x, 0) / 5, m: 'L’étendue n’est pas la moyenne : plus grande valeur − plus petite.' }, { v: Math.max(...Bs), m: 'Il faut soustraire la plus petite valeur.' }]), hints: H('Étendue = plus grande valeur − plus petite valeur.', 'Repère le maximum et le minimum.', '') }; }
      return qcm(`Notes de ${nA} : ${A.join(' ; ')}.<br>Notes de ${nB} : ${Bs.join(' ; ')}.<br>Qui a les résultats les plus réguliers ?`, nA, [nB, 'On ne peut pas savoir'],
        `Étendue de ${nA} : ${eA}. Étendue de ${nB} : ${eB}. Plus l’étendue est petite, plus les notes sont regroupées : ${nA} est plus régulier${nA === 'Léa' ? 'e' : ''}.`,
        H('Calcule l’étendue de chaque série.', 'Plus l’étendue est petite, plus la série est régulière.', ''));
    } },
    { id: 's4-cumul', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const xs = [0, 1, 2, 3, 4, 5], ef = xs.map(() => R(1, 9)), k = R(1, 4), N = ef.reduce((s, x) => s + x, 0), v = L === 2 ? ef.slice(0, k + 1).reduce((s, x) => s + x, 0) : N - ef.slice(0, k).reduce((s, x) => s + x, 0);
      return { html: `On a relevé le nombre de jours d’absence des élèves d’un collège sur un mois :${htable('Jours', xs, 'Effectif', ef)}Combien d’élèves ont été absents ${L === 2 ? `au plus ${k} jour${k > 1 ? 's' : ''}` : `au moins ${k} jour${k > 1 ? 's' : ''}`} ?`, v, ans: String(v),
        corr: L === 2 ? `« Au plus ${k} » : de 0 à ${k} jours. ${ef.slice(0, k + 1).join(' + ')} = ${v} élèves.` : `« Au moins ${k} » : de ${k} à 5 jours. ${ef.slice(k).join(' + ')} = ${v} élèves.`,
        errs: errsF(v, [{ v: ef[k], m: `On compte aussi les autres valeurs, pas seulement ${k}.` }, { v: L === 2 ? v - ef[k] : v - ef[k], m: L === 2 ? `« Au plus ${k} » inclut ${k}.` : `« Au moins ${k} » inclut ${k}.` }]),
        hints: H(L === 2 ? `« Au plus ${k} » veut dire ${k} ou moins.` : `« Au moins ${k} » veut dire ${k} ou plus.`, 'Additionne les effectifs correspondants.', '') };
    } }
  ]);

  add('algo', [
    { id: 'a5-var', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const x0 = R(2, 9), k = R(2, 6), c = R(1, 9), steps = L === 1 ? [['mettre a à ' + x0, s => ({ ...s, a: x0 })], [`mettre b à a + ${c}`, s => ({ ...s, b: s.a + c })], [`mettre a à b × ${k}`, s => ({ ...s, a: s.b * k })]]
        : [['mettre a à ' + x0, s => ({ ...s, a: x0 })], [`mettre b à a × ${k}`, s => ({ ...s, b: s.a * k })], [`mettre a à b − ${c}`, s => ({ ...s, a: s.b - c })], ['mettre b à a + b', s => ({ ...s, b: s.a + s.b })]];
      const ask = L === 1 ? 'a' : 'b', st = steps.reduce((s, [, f]) => f(s), {}), v = st[ask];
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + steps.map(([t]) => SB('va', t)).join('') + SB('lo', `dire ${ask}`));
      const trace = steps.reduce((acc, [t, f]) => { acc.s = f(acc.s); acc.out.push(`${t} → a = ${acc.s.a ?? '…'}, b = ${acc.s.b ?? '…'}`); return acc; }, { s: {}, out: [] }).out;
      return { html: `Voici un script :${sc}Quel nombre le programme affiche-t-il ?`, v, ans: String(v),
        corr: `On suit les instructions dans l’ordre :<br>${trace.join('<br>')}<br>Le programme dit ${v}.`,
        errs: errsF(v, [{ v: L === 1 ? x0 + c : x0 * k, m: 'Les instructions changent la valeur des variables : suis-les toutes, dans l’ordre.' }]),
        hints: H('Fais un tableau avec la valeur de a et de b après chaque instruction.', '« mettre a à … » remplace l’ancienne valeur de a.', '') };
    } },
    { id: 'a6-dist', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const k = R(3, 9), a1 = R(2, 9) * 10, a2 = R(1, 5) * 10, v = L === 1 ? k * a1 : k * (a1 + a2);
      const inner = L === 1 ? SB('mo', `avancer de ${a1}`) + SB('mo', 'tourner ↻ de 90 degrés') : SB('mo', `avancer de ${a1}`) + SB('mo', 'tourner ↻ de 90 degrés') + SB('mo', `avancer de ${a2}`) + SB('mo', 'tourner ↺ de 90 degrés');
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SBloop(`répéter ${k} fois`, inner));
      return { html: `Voici un script :${sc}Combien de pas le lutin a-t-il parcourus en tout ?`, v, suffix: 'pas', ans: String(v),
        corr: `À chaque tour, il avance de ${L === 1 ? a1 : `${a1} + ${a2} = ${a1 + a2}`} pas (tourner ne le fait pas avancer). ${k} tours : ${k} × ${L === 1 ? a1 : a1 + a2} = ${v} pas.`,
        errs: errsF(v, [{ v: L === 1 ? a1 : a1 + a2, m: 'La boucle est répétée ' + k + ' fois.' }, { v: L === 1 ? k * a1 + 90 * k : k * a1, m: L === 1 ? 'Tourner ne fait pas avancer le lutin.' : 'Il y a deux blocs « avancer » dans la boucle.' }]),
        hints: H('Combien de pas le lutin avance-t-il pendant un tour de boucle ?', `Multiplie par le nombre de répétitions (${k}).`, '') };
    } }
  ]);

  add('fonc', [
    { id: 'f3-carre', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const k = L === 2 ? 1 : pick([2, 3, -1, -2]), b = nz(-6, 6), c = R(-9, 9), x = -R(1, 5), v = k * x * x + b * x + c;
      return { html: `On considère la fonction ${M_(`f(x) = ${poly([k, b, c])}`)}. Calculer l’image de ${n(x)} par f.`, v, ans: a(v),
        corr: `f(${n(x)}) = ${k === 1 ? '' : k === -1 ? '−' : n(k) + ' × '}${p(x)}² ${b < 0 ? '−' : '+'} ${Math.abs(b)} × ${p(x)}${c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : ''} = ${n(k * x * x)} ${b * x < 0 ? '−' : '+'} ${Math.abs(b * x)}${c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : ''} = ${n(v)}.`,
        errs: errsF(v, [{ v: -k * x * x + b * x + c, m: `${p(x)}² = ${x * x} : un carré est toujours positif.` }, { v: k * 2 * x + b * x + c, m: 'x² = x × x, pas 2 × x.' }]),
        hints: H(`Remplace chaque x par ${p(x)}, avec des parenthèses.`, `${p(x)}² = ${p(x)} × ${p(x)} = ${x * x}.`, 'Exemple : si f(x) = x² − 3x, f(−2) = 4 + 6 = 10.') };
    } },
    { id: 'f3-2pts', cls: '3e', lv: [3, 4], auto: true, f(L) {
      const k = nz(-5, 5), b = nz(-9, 9), x1 = R(-3, 2), x2 = x1 + R(1, 4), y1 = k * x1 + b, y2 = k * x2 + b, askA = L === 3, v = askA ? k : b;
      return { html: `f est une fonction affine telle que ${M_(`f(${n(x1)}) = ${n(y1)}`)} et ${M_(`f(${n(x2)}) = ${n(y2)}`)}. On écrit f(x) = ax + b. ${askA ? 'Calculer a.' : 'Calculer b.'}`, v, ans: a(v),
        corr: `a = (f(${n(x2)}) − f(${n(x1)})) ÷ (${n(x2)} − ${p(x1)}) = (${n(y2)} − ${p(y1)}) ÷ ${x2 - x1} = ${n(k)}.${askA ? '' : ` Puis f(${n(x1)}) = ${n(k)} × ${p(x1)} + b = ${n(y1)}, donc b = ${n(y1)} − ${p(k * x1)} = ${n(b)}.`}`,
        errs: errsF(v, askA ? [{ v: (x2 - x1) / (y2 - y1), m: 'a = écart des images ÷ écart des nombres, pas l’inverse.' }, { v: y2 / x2, m: 'f n’est pas linéaire : utilise les deux points.' }] : [{ v: y1, m: 'b est l’image de 0, pas de ' + n(x1) + '.' }]),
        hints: L === 4 ? [] : H('Le coefficient a se calcule avec les deux points.', 'a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁).', 'Exemple : f(1) = 5 et f(3) = 11 → a = 6 ÷ 2 = 3.') };
    } }
  ]);

  add('eq', [
    { id: 'e4-perim', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const x = R(2, 15), d = R(1, 9), P = 2 * (x + d + x), tri = L === 3, s = R(1, 6), P3 = 3 * x + 2 * s;
      if (!tri) return { html: `Un rectangle a pour largeur x cm et pour longueur (x + ${d}) cm. Son périmètre est ${P} cm. Calculer x.`, v: x, suffix: 'cm', ans: String(x),
        corr: `Périmètre : 2 × (x + x + ${d}) = 4x + ${2 * d}. On résout 4x + ${2 * d} = ${P} : 4x = ${P - 2 * d}, donc x = ${x} cm.`,
        errs: errsF(x, [{ v: (P - d) / 2, m: 'Le périmètre compte deux longueurs et deux largeurs.' }, { v: P / 4, m: 'La longueur vaut x + ' + d + ' : n’oublie pas le ' + d + '.' }]),
        hints: H('Exprime le périmètre en fonction de x.', `Périmètre = 2 × (largeur + longueur) = 4x + ${2 * d}.`, '') };
      return { html: `Un triangle a des côtés de longueurs x, (x + ${s}) et (x + ${s}) cm. Son périmètre est ${P3} cm. Calculer x.`, v: x, suffix: 'cm', ans: String(x),
        corr: `x + x + ${s} + x + ${s} = 3x + ${2 * s} = ${P3}, donc 3x = ${P3 - 2 * s} et x = ${x} cm.`,
        errs: errsF(x, [{ v: (P3 - s) / 3, m: 'Il y a deux côtés de longueur x + ' + s + '.' }, { v: P3 / 3, m: 'N’oublie pas les + ' + s + '.' }]), hints: H('Additionne les trois côtés.', `On obtient 3x + ${2 * s}.`, '') };
    } },
    { id: 'e4-age', cls: '4e', lv: [3, 4], auto: true, f(L) {
      const fr = R(3, 12), k = pick([2, 3, 4]), who = pick([['Léa', 'son frère'], ['Tom', 'sa sœur'], ['Inès', 'son cousin']]);
      if (L === 3) { const tot = fr + k * fr;
        return { html: `${who[0]} a ${k} fois l’âge de ${who[1]}. À eux deux, ils ont ${tot} ans. Quel âge a ${who[1]} ?`, v: fr, suffix: 'ans', ans: String(fr),
          corr: `Si x est l’âge de ${who[1]}, ${who[0]} a ${k}x ans. x + ${k}x = ${tot}, soit ${k + 1}x = ${tot}, donc x = ${fr} ans.`,
          errs: errsF(fr, [{ v: tot / k, m: `On additionne les deux âges : x + ${k}x = ${k + 1}x.` }, { v: k * fr, m: 'C’est l’âge de ' + who[0] + '.' }]), hints: H('Appelle x l’âge de ' + who[1] + '.', `${who[0]} a ${k}x ans ; écris l’équation de la somme.`, '') }; }
      let f2, m2, ans; do { f2 = R(2, 12); ans = R(1, 15); m2 = k * f2 + (k - 1) * ans; } while (m2 - f2 < 18 || m2 > 60);
      return { html: `Aujourd’hui, une mère a ${m2} ans et sa fille ${f2} ans. Dans combien d’années la mère aura-t-elle ${k} fois l’âge de sa fille ?`, v: ans, suffix: 'ans', ans: String(ans),
        corr: `Dans x années : ${m2} + x = ${k}(${f2} + x), soit ${m2} + x = ${k * f2} + ${k}x, donc ${k - 1}x = ${m2 - k * f2} et x = ${ans} ans.`,
        errs: errsF(ans, [{ v: (m2 - k * f2) / k, m: 'Développe bien ' + k + '(' + f2 + ' + x) : les deux termes sont multipliés par ' + k + '.' }]), hints: [] };
    } }
  ]);

  add('transfo', [
    { id: 't6-axes', cls: '6e', lv: [1], auto: true, f() {
      const F6 = [['un carré', '4'], ['un rectangle (qui n’est pas un carré)', '2'], ['un losange (qui n’est pas un carré)', '2'], ['un triangle équilatéral', '3'], ['un triangle isocèle (non équilatéral)', '1'], ['un parallélogramme quelconque', '0'], ['un hexagone régulier', '6']], [nom, good] = pick(F6);
      return qcm(`Combien d’axes de symétrie a ${nom} ?`, good, ['0', '1', '2', '3', '4', '6'].filter(x => x !== good),
        `${nom[0].toUpperCase() + nom.slice(1)} a ${good} axe${+good > 1 ? 's' : ''} de symétrie.${nom.includes('rectangle') ? ' Les diagonales d’un rectangle ne sont pas des axes de symétrie.' : nom.includes('parallélogramme') ? ' Il a un centre de symétrie, mais pas d’axe.' : ''}`,
        H('Imagine qu’on plie la figure : les deux moitiés doivent se superposer.', 'Teste les médiatrices des côtés et les diagonales.', ''));
    } },
    { id: 't5-symc', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const Q = L === 1 ? pick([['Par une symétrie centrale, l’image d’un segment de 6 cm est :', 'un segment de 6 cm', ['un segment de 3 cm', 'un segment de 12 cm', 'un point']], ['Par une symétrie centrale, l’image d’un angle de 40° est :', 'un angle de 40°', ['un angle de 140°', 'un angle de 80°', 'un angle de 320°']], ['Le centre O d’une symétrie centrale, pour un point A et son image A′, est :', 'le milieu de [AA′]', ['un point de la médiatrice de [AA′]', 'le point A′', 'un point quelconque']]])
        : pick([['Par une symétrie centrale, l’image d’une droite (d) est :', 'une droite parallèle à (d)', ['une droite perpendiculaire à (d)', 'toujours la droite (d) elle-même', 'un segment']], ['Quelle figure a un centre de symétrie ?', 'un parallélogramme', ['un triangle isocèle', 'un trapèze quelconque', 'un triangle équilatéral']], ['Par une symétrie centrale, l’image d’un triangle d’aire 12 cm² a pour aire :', '12 cm²', ['24 cm²', '6 cm²', '48 cm²']]]);
      return qcm(Q[0], Q[1], Q[2], `${Q[1][0].toUpperCase() + Q[1].slice(1)}. La symétrie centrale conserve les longueurs, les angles et les aires ; elle transforme une droite en une droite parallèle.`,
        H('Une symétrie centrale, c’est un demi-tour autour du point O.', 'Elle conserve les longueurs, les angles et les aires.', ''));
    } }
  ]);

  add('litt', [
    { id: 'l5-ecr', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const k = R(2, 9), Q = L === 1 ? pick([[`${k} × x`, `${k}x`, [`${k} + x`, `x${k}`, `${k}x²`]], ['x × x', 'x²', ['2x', 'x + x', 'xx2']], [`x × ${k} × x`, `${k}x²`, [`${2 * k}x`, `${k}x`, `${k} + x²`]]])
        : pick([[`x + x + x`, '3x', ['x³', '3 + x', 'x + 3']], [`${k}x + x`, `${k + 1}x`, [`${k}x²`, `${k + 1}x²`, `${k}x + 1`]], [`${k} × a × b`, `${k}ab`, [`${k} + ab`, `${k}a + b`, `ab${k}`]]]);
      return qcm(`Écrire plus simplement : ${M_(Q[0])}`, Q[1], Q[2], Q[0].includes('+') ? `${Q[0]} = ${Q[1]} : dans une somme, on compte combien de fois on a x (x = 1x).` : `${Q[0]} = ${Q[1]}. On peut supprimer le signe × devant une lettre, et x × x s’écrit x².`,
        H('Le signe × peut être sous-entendu entre un nombre et une lettre.', 'x × x = x² ; x + x = 2x.', 'Exemple : 5 × y = 5y.'));
    } }
  ]);

  add('aire', [
    { id: 'a4-pyr', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const c = R(2, 12), h = 3 * R(1, 8), base = L === 2 ? c * c : c * R(2, 9), v = base * h / 3, lw = L === 2 ? `une base carrée de côté ${c} cm` : `une base rectangulaire de ${c} cm sur ${base / c} cm`;
      return { html: `Une pyramide a ${lw} et une hauteur de ${h} cm. Calculer son volume.`, v, suffix: 'cm³', ans: a(v),
        corr: `V = aire de la base × hauteur ÷ 3 = ${L === 2 ? `${c}²` : `${c} × ${base / c}`} × ${h} ÷ 3 = ${base} × ${h} ÷ 3 = ${n(v)} cm³.`,
        errs: errsF(v, [{ v: base * h, m: 'Pour une pyramide, on divise par 3.' }, { v: base * h / 2, m: 'On divise par 3, pas par 2.' }]),
        hints: H('Volume d’une pyramide = aire de la base × hauteur ÷ 3.', `Aire de la base : ${base} cm².`, '') };
    } }
  ]);

  add('conv', [
    { id: 'c3-vmoy', cls: '3e', lv: [4], auto: true, f() {
      const [v1, v2] = pick([[60, 90], [40, 60], [30, 60], [60, 120], [90, 45], [80, 120], [20, 30]]), d = pick([60, 90, 120, 180, 240]), t = d / v1 + d / v2, v = 2 * d / t;
      return { html: `${Math.max(v1, v2) <= 30 ? 'Un cycliste' : 'Un automobiliste'} fait l’aller de ${d} km à ${v1} km/h, puis le retour à ${v2} km/h. Quelle est sa vitesse moyenne sur l’aller-retour ?`, v, suffix: 'km/h', ans: a(roundTo(v, 6)),
        corr: `Durée de l’aller : ${d} ÷ ${v1} = ${n(roundTo(d / v1, 4))} h. Retour : ${d} ÷ ${v2} = ${n(roundTo(d / v2, 4))} h. Vitesse moyenne = distance totale ÷ durée totale = ${2 * d} ÷ ${n(roundTo(t, 4))} = ${n(roundTo(v, 4))} km/h (et non ${(v1 + v2) / 2} km/h).`,
        errs: errsF(v, [{ v: (v1 + v2) / 2, m: 'On ne fait pas la moyenne des deux vitesses : vitesse moyenne = distance totale ÷ durée totale.' }]), hints: [] };
    } }
  ]);

  add('frac', [
    { id: 'f4-div', cls: '4e', lv: [2, 3], auto: true, f(L) {
      let n1, d1, n2, d2; do { n1 = R(1, 9); d1 = R(2, 9); n2 = R(1, 9); d2 = R(2, 9); } while (gcd(n1, d1) > 1 || gcd(n2, d2) > 1 || n1 * d2 === d1 * n2);
      const v = (n1 * d2) / (d1 * n2), A = L === 2 ? `${F(n1, d1)} ÷ ${F(n2, d2)}` : `${F(n1, d1)} ÷ ${n2}`, vv = L === 2 ? v : n1 / (d1 * n2);
      return { html: `Calculer et donner le résultat sous forme de fraction irréductible : ${M_(A)}`, v: vv, form: 'irr', ans: L === 2 ? fa(n1 * d2, d1 * n2) : fa(n1, d1 * n2),
        corr: L === 2 ? `Diviser par ${F(n2, d2)}, c’est multiplier par son inverse ${F(d2, n2)} : ${F(n1, d1)} × ${F(d2, n2)} = ${F(n1 * d2, d1 * n2)}${gcd(n1 * d2, d1 * n2) > 1 ? ' = ' + FR(n1 * d2, d1 * n2) : ''}.` : `Diviser par ${n2}, c’est multiplier par ${F(1, n2)} : ${F(n1, d1)} × ${F(1, n2)} = ${F(n1, d1 * n2)}${gcd(n1, d1 * n2) > 1 ? ' = ' + FR(n1, d1 * n2) : ''}.`,
        errs: errsF(vv, L === 2 ? [{ v: n1 * n2 / (d1 * d2), m: 'Pour diviser, on multiplie par l’inverse de la deuxième fraction.' }, { v: d1 * n2 / (n1 * d2), m: 'C’est la deuxième fraction qu’on inverse, pas la première.' }] : [{ v: n1 * n2 / d1, m: 'Diviser par ' + n2 + ' rend le résultat plus petit : on multiplie le dénominateur.' }]),
        hints: H('Diviser par un nombre, c’est multiplier par son inverse.', L === 2 ? `L’inverse de ${n2}/${d2} est ${d2}/${n2}.` : `L’inverse de ${n2} est 1/${n2}.`, 'Exemple : 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6.') };
    } }
  ]);

  /* =====================================================================
     Semaine du 27 décembre 2026 — 5e et 6e, proportionnalité en 4e-3e,
     géométrie du brevet
     ===================================================================== */
  add('prop', [
    { id: 'pr4-part', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const tot = pick([40, 50, 80, 120, 150, 200, 250, 400]), pc = L === 2 ? pick([10, 20, 25, 40, 75]) : pick([12, 15, 35, 45, 64, 85]), part = tot * pc / 100;
      const [qui, quoi] = pick([['Sur les', 'élèves du collège, {p} sont demi-pensionnaires'], ['Sur les', 'arbres d’un verger, {p} sont des pommiers'], ['Sur les', 'billets vendus, {p} sont des billets à tarif réduit']]);
      return { html: `${qui} ${tot} ${quoi.replace('{p}', n(part))}. Quel pourcentage cela représente-t-il ?`, v: pc, suffix: '%', ans: String(pc),
        corr: `${n(part)} ÷ ${tot} × 100 = ${pc} %.`, errs: errsF(pc, [{ v: tot / part, m: 'On divise la partie par le total, puis on multiplie par 100.' }, { v: part, m: 'C’est l’effectif, pas le pourcentage.' }]),
        hints: H('Pourcentage = partie ÷ total × 100.', `${n(part)} ÷ ${tot} × 100.`, 'Exemple : 6 sur 24 → 6 ÷ 24 × 100 = 25 %.') };
    } },
    { id: 'pr3-retour', cls: '3e', lv: [4], auto: false, calc: true, f() {
      const t = pick([25, 100, 20, 50, 10, 60]), v = (1 - 1 / (1 + t / 100)) * 100;
      return { html: `Un prix augmente de ${t} %. De quel pourcentage doit-il baisser pour revenir au prix de départ ? Arrondir au centième si besoin.`, v, round: 2, suffix: '%', ans: a(roundTo(v, 2)),
        corr: `Coefficient de la hausse : ${n(1 + t / 100)}. Pour revenir au départ, on multiplie par 1 ÷ ${n(1 + t / 100)} ≈ ${n(roundTo(1 / (1 + t / 100), 4))}, soit une baisse d’environ ${n(roundTo(v, 2))} % (et non ${t} %).`,
        errs: errsF(v, [{ v: t, m: 'Une baisse de ' + t + ' % ne compense pas une hausse de ' + t + ' % : elle porte sur un prix plus grand.' }]), hints: [] };
    } },
    { id: 'pr4-qt', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const [u1, u2, ctx] = pick([['L', 'min', 'Un robinet remplit {a} L d’eau en {b} minutes. Combien de litres remplit-il en {c} minutes ?'], ['g', 'personnes', 'Une recette demande {a} g de farine pour {b} personnes. Combien en faut-il pour {c} personnes ?'], ['€', 'm', 'Un tissu coûte {a} € pour {b} m. Combien coûtent {c} m ?']]);
      const b = pick([4, 5, 6, 8, 10]), k = L === 2 ? R(2, 9) : R(3, 30) / 4, a0 = roundTo(b * k, 2), c = R(3, 15), v = roundTo(c * k, 4);
      return { html: ctx.replace('{a}', n(a0)).replace('{b}', b).replace('{c}', c), v, suffix: u1, ans: a(v),
        corr: `Produit en croix : ${n(a0)} × ${c} ÷ ${b} = ${n(v)} ${u1}.`, errs: errsF(v, [{ v: roundTo(b * c / a0, 4), m: 'Vérifie le produit en croix : ' + n(a0) + ' × ' + c + ' ÷ ' + b + '.' }, { v: roundTo(a0 + c - b, 4), m: 'C’est une situation de proportionnalité : on ne peut pas ajouter.' }]),
        hints: H('Fais un tableau de proportionnalité.', 'Produit en croix : a × c ÷ b.', '') };
    } }
  ]);

  add('angles', [
    { id: 'an5-constr', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const x = R(2, 12), y = R(2, 12), ok = R(0, 1) === 1, z = ok ? R(Math.abs(x - y) + 1, x + y - 1) : (L === 1 ? x + y + R(1, 5) : x + y);
      const s = shuffle([x, y, z]), big = Math.max(...s), oth = s.filter((_, i) => i !== s.indexOf(big));
      return { type: 'qcm', html: `Peut-on construire un triangle dont les côtés mesurent ${s.join(' cm, ')} cm ?`, choices: YN, correct: ok ? 0 : 1, ans: ok ? '0' : '1',
        corr: `Le plus grand côté mesure ${big} cm. ${oth[0]} + ${oth[1]} = ${oth[0] + oth[1]}. ${ok ? `${big} &lt; ${oth[0] + oth[1]} : le triangle est constructible.` : big === oth[0] + oth[1] ? `${big} = ${oth[0] + oth[1]} : les trois points sont alignés, ce n’est pas un vrai triangle.` : `${big} &gt; ${oth[0] + oth[1]} : le triangle n’est pas constructible.`}`,
        hints: H('Compare le plus grand côté à la somme des deux autres.', 'Inégalité triangulaire : le plus grand côté doit être strictement plus petit que la somme des deux autres.', '') };
    } },
    { id: 'an5-quad', cls: '5e', lv: [2, 3], auto: true, f(L) {
      let a1, a2, a3, v; do { a1 = R(50, 130); a2 = R(50, 130); a3 = R(40, 130); v = 360 - a1 - a2 - a3; } while (v < 20 || v > 170);
      return { html: `Dans un quadrilatère ABCD, Â = ${a1}°, B̂ = ${a2}° et Ĉ = ${a3}°. Combien mesure D̂ ?`, v, suffix: '°', ans: String(v),
        corr: `Un quadrilatère se découpe en deux triangles : la somme de ses angles vaut 2 × 180 = 360°. D̂ = 360 − ${a1} − ${a2} − ${a3} = ${v}°.`,
        errs: errsF(v, [{ v: 180 - a1 - a2 - a3, m: 'Dans un quadrilatère, la somme des angles vaut 360°, pas 180°.' }]),
        hints: H('Coupe le quadrilatère en deux triangles par une diagonale.', 'La somme des angles vaut 360°.', '') };
    } },
    { id: 'an6-bis', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const x = 2 * R(15, 85), v = L === 1 ? x / 2 : x;
      return { html: L === 1 ? `La demi-droite [Oz) est la bissectrice de l’angle xOy, qui mesure ${x}°. Combien mesure l’angle xOz ?` : `La demi-droite [Oz) est la bissectrice de l’angle xOy. L’angle xOz mesure ${x / 2}°. Combien mesure l’angle xOy ?`, v, suffix: '°', ans: String(v),
        corr: `La bissectrice partage l’angle en deux angles égaux. ${L === 1 ? `${x} ÷ 2 = ${v}°.` : `${x / 2} × 2 = ${v}°.`}`,
        errs: errsF(v, [{ v: L === 1 ? x : x / 4, m: L === 1 ? 'La bissectrice coupe l’angle en deux.' : 'L’angle xOy est le double de xOz.' }]),
        hints: H('La bissectrice partage un angle en deux angles de même mesure.', L === 1 ? 'On divise par 2.' : 'On multiplie par 2.', '') };
    } }
  ]);

  add('pyth', [
    { id: 'py4-perim', cls: '4e', lv: [2, 3], auto: true, f(L) {
      const [x, y, z] = pick(TRIPLES), k = pick([1, 2, 3]), A = x * k, Bc = y * k, C = z * k, T = pick(B.TRI), [P, Q, S] = T.split('');
      if (L === 2) return { html: `Le triangle ${T} est rectangle en ${Q}, avec ${P}${Q} = ${A} cm et ${Q}${S} = ${Bc} cm. Calculer son périmètre.`, v: A + Bc + C, suffix: 'cm', ans: String(A + Bc + C),
        corr: `D’abord l’hypoténuse : ${P}${S}² = ${A}² + ${Bc}² = ${C * C}, donc ${P}${S} = ${C} cm. Périmètre : ${A} + ${Bc} + ${C} = ${A + Bc + C} cm.`,
        errs: errsF(A + Bc + C, [{ v: A + Bc, m: 'Il manque le troisième côté : calcule-le avec Pythagore.' }, { v: A * Bc / 2, m: 'C’est l’aire, pas le périmètre.' }]), hints: H('Il faut d’abord trouver le troisième côté.', 'Pythagore, puis on additionne les trois côtés.', '') };
      return { html: `Le triangle ${T} est rectangle en ${Q}, avec ${P}${S} = ${C} cm et ${Q}${S} = ${Bc} cm. Calculer son aire.`, v: A * Bc / 2, suffix: 'cm²', ans: a(A * Bc / 2),
        corr: `${P}${Q}² = ${C}² − ${Bc}² = ${A * A}, donc ${P}${Q} = ${A} cm. Aire = ${A} × ${Bc} ÷ 2 = ${n(A * Bc / 2)} cm².`,
        errs: errsF(A * Bc / 2, [{ v: C * Bc / 2, m: `[${P}${S}] est l’hypoténuse : la hauteur est [${P}${Q}].` }, { v: A * Bc, m: 'Aire d’un triangle : on divise par 2.' }]), hints: H(`Calcule d’abord ${P}${Q} avec Pythagore.`, `Les côtés de l’angle droit servent de base et de hauteur.`, '') };
    } },
    { id: 'py3-cone', cls: '3e', lv: [3, 4], auto: false, calc: true, f(L) {
      const r = R(3, 12), h = R(4, 20), g = Math.hypot(r, h), V = Math.PI * r * r * h / 3;
      if (L === 3) return { html: `Un cône de révolution a pour rayon de base ${r} cm et pour hauteur ${h} cm. Calculer la longueur de sa génératrice (le segment qui relie le sommet à un point du cercle de base), arrondie au dixième.`, v: g, round: 1, suffix: 'cm', ans: a(roundTo(g, 1)),
        corr: `La hauteur, le rayon et la génératrice forment un triangle rectangle. g² = ${h}² + ${r}² = ${h * h + r * r}, donc g ≈ ${n(roundTo(g, 1))} cm.`,
        errs: errsF(g, [{ v: r + h, m: 'Utilise le théorème de Pythagore.' }]), hints: H('Repère le triangle rectangle : hauteur, rayon, génératrice.', 'La génératrice est l’hypoténuse.', '') };
      const g2 = R(r + 2, r + 15), h2 = Math.sqrt(g2 * g2 - r * r), V2 = Math.PI * r * r * h2 / 3;
      return { html: `Un cône de révolution a pour rayon de base ${r} cm et une génératrice de ${g2} cm. Calculer son volume, arrondi au cm³.`, v: V2, round: 0, suffix: 'cm³', ans: a(roundTo(V2, 0)),
        corr: `Hauteur : h² = ${g2}² − ${r}² = ${g2 * g2 - r * r}, h ≈ ${n(roundTo(h2, 3))} cm. V = π × ${r}² × h ÷ 3 ≈ ${n(roundTo(V2, 0))} cm³.`,
        errs: errsF(V2, [{ v: Math.PI * r * r * g2 / 3, m: 'La génératrice n’est pas la hauteur : calcule d’abord la hauteur avec Pythagore.' }]), hints: [] };
    } },
    { id: 'py4-hyp', cls: '4e', lv: [1], auto: true, f() {
      const T = pick(B.TRI), [A, Bb, C] = T.split(''), r = pick([A, Bb, C]), o = [A, Bb, C].filter(x => x !== r), hyp = `[${o[0]}${o[1]}]`;
      return qcm(`Le triangle ${T} est rectangle en ${r}. Quelle est son hypoténuse ?`, hyp, [`[${o[0]}${r}]`, `[${r}${o[1]}]`, 'On ne peut pas savoir sans les longueurs'],
        `L’hypoténuse est le côté opposé à l’angle droit, donc opposé au sommet ${r} : c’est ${hyp}. C’est le plus long côté.`,
        H('L’hypoténuse est en face de l’angle droit.', `L’angle droit est en ${r} : cherche le côté qui ne passe pas par ${r}.`, ''));
    } }
  ]);

  add('thales', [
    { id: 'th3-ordre', cls: '3e', lv: [3], auto: true, f() {
      const ok = R(0, 1) === 1, [u, d] = pick([[2, 5], [3, 7], [1, 3], [3, 4]]), AB = d * R(1, 3), AM = u * AB / d, AC = d * R(2, 4), AN = u * AC / d;
      return { type: 'qcm', html: `Les points A, M, B sont alignés, ainsi que A, N, C. On a AM = ${n(AM)}, AB = ${AB}, AN = ${n(AN)} et AC = ${AC} (en cm). ${ok ? 'M est sur [AB] et N est sur [AC].' : 'M est sur [AB], mais N est sur la demi-droite opposée à [AC), de l’autre côté de A.'} Les droites (MN) et (BC) sont-elles parallèles ?`, choices: YN, correct: ok ? 0 : 1, ans: ok ? '0' : '1',
        corr: `AM/AB = ${n(AM)}/${AB} = ${F(u, d)} et AN/AC = ${n(AN)}/${AC} = ${F(u, d)} : les rapports sont égaux. ${ok ? 'Les points sont dans le même ordre : d’après la réciproque du théorème de Thalès, (MN) // (BC).' : 'Mais les points ne sont pas dans le même ordre : on ne peut pas appliquer la réciproque, et (MN) n’est pas parallèle à (BC).'}`,
        hints: H('Calcule AM/AB et AN/AC.', 'La réciproque demande aussi que les points soient alignés dans le même ordre.', '') };
    } }
  ]);

  add('trigo', [
    { id: 'tr3-iso', cls: '3e', lv: [4], auto: false, calc: true, f() {
      const b = 2 * R(3, 12), c = R(b / 2 + 1, b + 8), v = Math.acos((b / 2) / c) / DEG;
      return { html: `Le triangle ABC est isocèle en A, avec AB = AC = ${c} cm et BC = ${b} cm. Calculer l’angle ABC, arrondi au degré. (Indice : la hauteur issue de A coupe [BC] en son milieu H.)`, v, round: 0, suffix: '°', ans: a(roundTo(v, 0)),
        corr: `Le triangle ABH est rectangle en H, avec BH = ${b} ÷ 2 = ${b / 2} cm. cos(ABC) = BH ÷ AB = ${b / 2} ÷ ${c}, donc ABC ≈ ${n(roundTo(v, 0))}°.`,
        errs: errsF(v, [{ v: Math.acos(b / c > 1 ? 1 : b / c) / DEG, m: 'BH vaut la moitié de BC.' }]), hints: [] };
    } }
  ]);

  add('calc', [
    { id: 'c5-somme', cls: '5e', lv: [1, 2], auto: true, f(L) {
      const k = L === 1 ? 4 : 6, xs = Array.from({ length: k }, () => nz(-15, 15)), v = xs.reduce((s, x) => s + x, 0), pos = xs.filter(x => x > 0).reduce((s, x) => s + x, 0), neg = v - pos;
      return { html: `Calculer : ${M_(xs.map((x, i) => i === 0 ? n(x) : (x < 0 ? `− ${-x}` : `+ ${x}`)).join(' '))}`, v, ans: a(v),
        corr: `On regroupe les nombres positifs (${n(pos)}) et les nombres négatifs (${n(neg)}) : ${n(pos)} ${neg < 0 ? `− ${-neg}` : `+ ${neg}`} = ${n(v)}.`,
        errs: errsF(v, [{ v: xs.reduce((s, x) => s + Math.abs(x), 0), m: 'Attention aux signes −.' }]), hints: H('Regroupe les nombres positifs d’un côté, les négatifs de l’autre.', 'Additionne chaque groupe, puis fais la différence.', 'Exemple : 5 − 3 + 8 − 6 = 13 − 9 = 4.') };
    } },
    { id: 'c6-mental', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const [op, f, txt] = L === 1 ? pick([['× 10', 10, 'multiplier par 10'], ['× 0,5', 0.5, 'multiplier par 0,5, c’est prendre la moitié'], ['× 11', 11, 'multiplier par 11, c’est multiplier par 10 puis ajouter le nombre']]) : pick([['× 0,25', 0.25, 'multiplier par 0,25, c’est prendre le quart'], ['× 1,5', 1.5, 'multiplier par 1,5, c’est ajouter la moitié'], ['× 99', 99, 'multiplier par 99, c’est multiplier par 100 puis enlever le nombre'], ['× 0,1', 0.1, 'multiplier par 0,1, c’est diviser par 10']]);
      const x = f === 0.25 ? 4 * R(3, 25) : f === 0.5 || f === 1.5 ? 2 * R(6, 49) : R(12, 89), v = roundTo(x * f, 4);
      return { html: `Calculer de tête : ${M_(`${x} ${op}`)}`, v, ans: a(v), corr: `${txt[0].toUpperCase() + txt.slice(1)} : ${x} ${op} = ${n(v)}.`,
        errs: errsF(v, [{ v: roundTo(x / f, 4), m: 'Attention au sens : on multiplie.' }]), hints: H(txt[0].toUpperCase() + txt.slice(1) + '.', 'Décompose le calcul en étapes simples.', '') };
    } }
  ]);

  add('eq', [
    { id: 'e5-tete', cls: '5e', lv: [1], auto: true, f() {
      const x = R(2, 15), t = R(0, 2), c = R(2, 9), eq = [`x + ${c} = ${x + c}`, `${c}x = ${c * x}`, `x − ${c} = ${x - c}`][t];
      return { html: `Trouver de tête le nombre x tel que ${M_(eq)}.`, v: x, ans: String(x),
        corr: t === 0 ? `Quel nombre ajouté à ${c} donne ${x + c} ? ${x + c} − ${c} = ${x}.` : t === 1 ? `${c} fois quel nombre donne ${c * x} ? ${c * x} ÷ ${c} = ${x}.` : `Quel nombre diminué de ${c} donne ${x - c} ? ${x - c} + ${c} = ${x}.`,
        errs: errsF(x, [{ v: t === 0 ? x + 2 * c : t === 1 ? c * c * x : x - 2 * c, m: 'Fais l’opération inverse.' }]), hints: H('Tu peux tester ta réponse en remplaçant x.', 'Utilise l’opération inverse.', 'Exemple : x + 4 = 11 → x = 7.') };
    } }
  ]);

  add('litt', [
    { id: 'l4-red2', cls: '4e', lv: [2, 3], auto: true, f(L) {
      let a1, b1, a2, b2, c0; do { a1 = nz(-6, 6); b1 = nz(-9, 9); a2 = nz(-6, 6); b2 = nz(-9, 9); c0 = L === 3 ? nz(-9, 9) : 0; } while (a1 + a2 === 0 || b1 + b2 === 0);
      const t = (k, p) => (k < 0 ? `− ${Math.abs(k) === 1 && p ? '' : Math.abs(k)}` : `+ ${k === 1 && p ? '' : k}`) + p;
      const ex = `${a1 === 1 ? '' : a1 === -1 ? '−' : n(a1)}x² ${t(b1, 'x')} ${t(a2, 'x²')} ${t(b2, 'x')}${c0 ? ' ' + t(c0, '') : ''}`;
      return { html: `Réduire : ${M_(ex)}`, f: x => (a1 + a2) * x * x + (b1 + b2) * x + c0, form: 'red', ans: poly([a1 + a2, b1 + b2, c0], 'x', true),
        corr: `On regroupe les termes en x² : ${n(a1)} ${a2 < 0 ? '−' : '+'} ${Math.abs(a2)} = ${n(a1 + a2)}, et les termes en x : ${n(b1)} ${b2 < 0 ? '−' : '+'} ${Math.abs(b2)} = ${n(b1 + b2)}. Résultat : ${poly([a1 + a2, b1 + b2, c0])}.`,
        errs: [{ f: x => (a1 + a2 + b1 + b2) * x * x + c0, m: 'On ne peut pas additionner des x² et des x : ce ne sont pas les mêmes termes.' }],
        hints: H('Regroupe les termes de même nature : les x² ensemble, les x ensemble.', 'Additionne leurs coefficients.', 'Exemple : 3x² + 2x − x² + 5x = 2x² + 7x.') };
    } }
  ]);

  add('aire', [
    { id: 'a5-cyl', cls: '5e', lv: [2, 3], auto: false, calc: true, f(L) {
      const r = R(2, 10), h = R(3, 25), v = Math.PI * r * r * h, d = L === 3;
      return { html: `Un cylindre de révolution a ${d ? `un diamètre de ${2 * r}` : `un rayon de ${r}`} cm et une hauteur de ${h} cm. Calculer son volume, arrondi au cm³.`, v, round: 0, suffix: 'cm³', ans: a(roundTo(v, 0)),
        corr: `V = aire de la base × hauteur = π × ${r}² × ${h} ≈ ${n(roundTo(v, 0))} cm³.${d ? ` (Le rayon est la moitié du diamètre : ${r} cm.)` : ''}`,
        errs: errsF(v, [{ v: Math.PI * 4 * r * r * h, m: 'On utilise le rayon, pas le diamètre.' }, { v: 2 * Math.PI * r * h, m: '2 × π × r est le périmètre du cercle ; l’aire de la base est π × r².' }, { v: Math.PI * r * r * h / 3, m: 'On divise par 3 pour un cône, pas pour un cylindre.' }]),
        hints: H('Volume d’un cylindre = aire de la base × hauteur.', 'Aire de la base : π × r².', '') };
    } },
    { id: 'a6-cube', cls: '6e', lv: [1, 2], auto: true, f(L) {
      const c = R(2, 12), V = c ** 3;
      if (L === 1) return { html: `Un cube a une arête de ${c} cm. Calculer son volume.`, v: V, suffix: 'cm³', ans: String(V),
        corr: `V = arête × arête × arête = ${c} × ${c} × ${c} = ${V} cm³.`, errs: errsF(V, [{ v: 3 * c, m: 'On multiplie l’arête trois fois par elle-même.' }, { v: c * c, m: 'c × c donne l’aire d’une face. Pour le volume : c × c × c.' }, { v: 12 * c, m: 'Ça, c’est la longueur de toutes les arêtes.' }]),
        hints: H('Volume d’un cube = arête × arête × arête.', `${c} × ${c} × ${c}.`, 'Exemple : arête 3 cm → 27 cm³.') };
      return { html: `Un cube a un volume de ${V} cm³. Quelle est la longueur de son arête ?`, v: c, suffix: 'cm', ans: String(c),
        corr: `On cherche le nombre qui, multiplié trois fois par lui-même, donne ${V} : ${c} × ${c} × ${c} = ${V}. L’arête mesure ${c} cm.`, errs: errsF(c, [{ v: V / 3, m: 'On ne divise pas par 3 : on cherche c tel que c × c × c = ' + V + '.' }]),
        hints: H('Essaie des nombres entiers.', `Quel nombre c vérifie c × c × c = ${V} ?`, '') };
    } }
  ]);

  add('conv', [
    { id: 'c5-vol', cls: '5e', lv: [2, 3], auto: true, f(L) {
      const cas = L === 2 ? pick([['L', 'cm³', 1000], ['cm³', 'L', 0.001], ['dm³', 'L', 1], ['mL', 'cm³', 1]]) : pick([['m³', 'L', 1000], ['L', 'm³', 0.001], ['m³', 'dm³', 1000], ['cL', 'cm³', 10]]);
      const [u1, u2, k] = cas, x = R(2, 95) / pick([1, 10]), v = roundTo(x * k, 6);
      return { html: `Convertir : ${n(x)} ${u1} = … ${u2}`, v, suffix: u2, ans: a(v),
        corr: `1 ${u1} = ${n(k)} ${u2} (rappel : 1 L = 1 dm³ = 1 000 cm³, et 1 m³ = 1 000 L). ${n(x)} × ${n(k)} = ${n(v)} ${u2}.`,
        errs: errsF(v, [{ v: roundTo(x / k, 6), m: 'Vérifie le sens de la conversion.' }, { v: roundTo(x * (k === 1000 ? 100 : k === 0.001 ? 0.01 : k * 10), 6), m: 'Pour les volumes, il y a trois colonnes par unité : 1 dm³ = 1 000 cm³.' }]),
        hints: H('1 L = 1 dm³ = 1 000 cm³ ; 1 m³ = 1 000 L.', `1 ${u1} = ${n(k)} ${u2}.`, 'Exemple : 2,5 L = 2 500 cm³.') };
    } }
  ]);

  add('algo', [
    { id: 'a3-expr', cls: '3e', lv: [2, 3], auto: true, f(L) {
      const p1 = R(2, 9), k = R(2, 6), p2 = R(1, 9), x = R(2, 9);
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SB('se', 'demander « Choisis un nombre » et attendre') + SB('va', 'mettre x à réponse') + SB('va', `mettre y à x + ${p1}`) + SB('va', `mettre y à y × ${k}`) + (L === 3 ? SB('va', `mettre y à y − ${p2}`) : '') + SB('lo', 'dire y'));
      const good = L === 2 ? `${k}(x + ${p1})` : `${k}(x + ${p1}) − ${p2}`, wrong = L === 2 ? [`${k}x + ${p1}`, `x + ${p1 * k}`, `${k + p1}x`] : [`${k}x + ${p1} − ${p2}`, p1 === p2 ? `${k}x` : `${k}(x ${p1 - p2 < 0 ? '−' : '+'} ${Math.abs(p1 - p2)})`, `${k}(x + ${p1}) + ${p2}`];
      return qcm(`Voici un script :${sc}Quelle expression donne le nombre affiché quand on choisit x ?`, good, wrong,
        `y vaut d’abord x + ${p1}, puis on multiplie tout par ${k} : ${k}(x + ${p1})${L === 3 ? `, puis on enlève ${p2}` : ''}. Résultat : ${good}. (Vérification avec x = ${x} : ${L === 2 ? k * (x + p1) : k * (x + p1) - p2}.)`,
        H('Suis le script avec la lettre x à la place d’un nombre.', 'La multiplication porte sur toute la valeur de y : pense aux parenthèses.', ''));
    } },
    { id: 'a5-imbr', cls: '5e', lv: [2, 3], auto: true, f(L) {
      const m = R(2, 5), k = R(2, 5), extra = L === 3 ? R(1, 3) : 0, v = m * k + extra * m;
      const inner = SBloop(`répéter ${k} fois`, SB('lo', 'dire « Bip » pendant 1 seconde')) + (L === 3 ? SBloop(`répéter ${extra} fois`, SB('lo', 'dire « Bip » pendant 1 seconde')) : '');
      const sc = script(SB('ev', 'quand le drapeau est cliqué') + SBloop(`répéter ${m} fois`, inner));
      return { html: `Voici un script :${sc}Combien de fois le lutin dit-il « Bip » ?`, v, ans: String(v),
        corr: L === 2 ? `La boucle intérieure dit « Bip » ${k} fois, et elle est répétée ${m} fois : ${m} × ${k} = ${v}.` : `À chaque tour de la grande boucle : ${k} + ${extra} = ${k + extra} « Bip ». ${m} tours : ${m} × ${k + extra} = ${v}.`,
        errs: errsF(v, [{ v: m + k + extra, m: 'Les boucles sont imbriquées : on multiplie.' }, { v: L === 3 ? m * k + extra : k, m: L === 3 ? 'La deuxième petite boucle est aussi dans la grande boucle.' : 'La boucle intérieure est répétée ' + m + ' fois.' }]),
        hints: H('Combien de « Bip » pendant un tour de la grande boucle ?', 'Multiplie par le nombre de tours de la grande boucle.', '') };
    } }
  ]);

  add('frac', [
    { id: 'f5-un', cls: '5e', lv: [1], auto: true, f() {
      let nu, de; do { nu = R(1, 20); de = R(2, 15); } while (nu === de);
      const good = nu > de ? 'Plus grande que 1' : 'Plus petite que 1';
      return { type: 'qcm', html: `La fraction ${M_(F(nu, de))} est-elle plus grande ou plus petite que 1 ?`, choices: ['Plus grande que 1', 'Plus petite que 1'], correct: nu > de ? 0 : 1, ans: nu > de ? '0' : '1',
        corr: `${nu} ${nu > de ? '&gt;' : '&lt;'} ${de} : le numérateur est ${nu > de ? 'plus grand' : 'plus petit'} que le dénominateur, donc la fraction est ${good.toLowerCase()}.`,
        hints: H('Compare le numérateur et le dénominateur.', 'Si le numérateur est plus grand, la fraction dépasse 1.', 'Exemple : 7/5 &gt; 1 et 3/8 &lt; 1.') };
    } }
  ]);

  add('stat', [
    { id: 's5-total', cls: '5e', lv: [2, 3], auto: true, f(L) {
      const pc = L === 2 ? pick([10, 20, 25, 50]) : pick([15, 30, 35, 40, 60, 75]), tot = pick([20, 40, 60, 80, 120, 200].filter(t => t * pc % 100 === 0)), part = tot * pc / 100;
      return { html: `Dans un club, ${pc} % des adhérents font de la compétition, soit ${part} personnes. Combien le club a-t-il d’adhérents ?`, v: tot, suffix: 'adhérents', ans: String(tot),
        corr: `${pc} % correspondent à ${part} personnes, donc 1 % correspond à ${part} ÷ ${pc} = ${n(part / pc)}, et 100 % à ${n(part / pc)} × 100 = ${tot} adhérents.`,
        errs: errsF(tot, [{ v: part * pc / 100, m: 'On cherche le total : ' + part + ' en représente seulement ' + pc + ' %.' }, { v: part + 100 - pc, m: 'C’est une situation de proportionnalité.' }]),
        hints: H(`${part} personnes représentent ${pc} %.`, 'Cherche combien représente 1 %, puis 100 %.', 'Exemple : 25 % = 8 personnes → total = 32.') };
    } },
    { id: 's4-glob', cls: '4e', lv: [3, 4], auto: true, f(L) {
      const n1 = R(10, 30), n2 = R(10, 30), m1 = R(8, 15), m2 = R(8, 15), v = (n1 * m1 + n2 * m2) / (n1 + n2);
      return { html: `Dans la classe A, les ${n1} élèves ont une moyenne de ${m1}. Dans la classe B, les ${n2} élèves ont une moyenne de ${m2}. Quelle est la moyenne de l’ensemble des élèves ? Arrondir au centième.`, v, round: 2, ans: a(roundTo(v, 2)),
        corr: `Total des notes : ${n1} × ${m1} + ${n2} × ${m2} = ${n1 * m1 + n2 * m2}. Nombre d’élèves : ${n1 + n2}. Moyenne : ${n1 * m1 + n2 * m2} ÷ ${n1 + n2} ≈ ${n(roundTo(v, 2))}.`,
        errs: errsF(v, [{ v: (m1 + m2) / 2, m: 'Les classes n’ont pas le même nombre d’élèves : on fait une moyenne pondérée.' }]),
        hints: L === 4 ? [] : H('Les deux classes n’ont pas le même effectif.', 'Calcule le total des notes de chaque classe, puis divise par le nombre total d’élèves.', '') };
    } }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
