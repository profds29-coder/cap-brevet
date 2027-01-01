/* =====================================================================
   Cap Brevet – leçons
   Une leçon par notion, découpée en parties ; chaque partie porte la classe
   où elle est étudiée (mêmes repères que src/niveaux.js). L'élève voit les
   parties de sa classe, et peut ouvrir celles des classes d'avant en rappel.
   L(classe, titre, à retenir [...], exemple, étapes [...], piège, figure)
   tests/test-lecons.js vérifie que chaque notion a une partie pour chaque
   classe où elle est interrogée.
   ===================================================================== */
(function (G) {
  'use strict';
  const B = G.BANK, { F, htable, script, SB, SBloop } = B, { rightTri, thalesFig, graphFig } = B.fig;
  const L = (cls, t, ret, q, et, piege, fig) => ({ cls, t, ret, q, et, piege, fig: fig || '' });
  const svg = (w, h, alt, inner) => `<div class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg></div>`;
  const AC = 'fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--accent)"', SU = 'fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--sun)"';

  /* ---------- Figures propres aux leçons ---------- */
  const droiteRel = svg(270, 60, 'Droite graduée de −3 à 3, avec le point A en −2 et le point B en 3',
    `<line x1="10" y1="30" x2="260" y2="30" ${AC}/>` + [-3, -2, -1, 0, 1, 2, 3].map(i => `<line x1="${135 + i * 36}" y1="24" x2="${135 + i * 36}" y2="36" ${AC}/><text x="${135 + i * 36}" y="54" text-anchor="middle" style="font-size:12px">${i < 0 ? '−' + -i : i}</text>`).join('') + '<text x="63" y="17" text-anchor="middle">A</text><text x="243" y="17" text-anchor="middle">B</text>');
  const partage = svg(260, 60, 'Rectangle partagé en 4 parts égales, dont 3 coloriées',
    [0, 1, 2, 3].map(i => `<rect x="${10 + i * 60}" y="10" width="60" height="40" stroke="currentColor" stroke-width="2" fill="${i < 3 ? 'var(--accent)' : 'none'}" fill-opacity=".45" style="color:var(--accent)"/>`).join(''));
  const altInt = svg(260, 170, 'Deux droites parallèles coupées par une sécante, avec deux angles alternes-internes marqués',
    `<line x1="15" y1="50" x2="245" y2="50" ${AC}/><line x1="15" y1="120" x2="245" y2="120" ${AC}/><line x1="190" y1="10" x2="70" y2="160" stroke="currentColor" stroke-width="2"/>
    <path d="M136,50 A22,22 0 0 0 144.3,67.2" ${SU}/><path d="M124,120 A22,22 0 0 0 115.7,102.8" ${SU}/><text x="248" y="46" text-anchor="end">(d)</text><text x="248" y="116" text-anchor="end">(d′)</text>`);
  const papillon = svg(260, 160, 'Configuration papillon : B, A, D alignés, C, A, E alignés, droites (BC) et (DE) parallèles',
    `<line x1="40" y1="30" x2="184" y2="129" ${AC}/><line x1="160" y1="30" x2="88" y2="129" ${AC}/><line x1="40" y1="30" x2="160" y2="30" ${SU}/><line x1="88" y1="129" x2="184" y2="129" ${SU}/>
    <text x="26" y="26">B</text><text x="166" y="26">C</text><text x="104" y="92">A</text><text x="190" y="146">D</text><text x="72" y="146">E</text>`);
  const axe = svg(260, 110, 'Un rectangle et ses deux axes de symétrie',
    `<rect x="60" y="20" width="140" height="70" ${AC}/><line x1="130" y1="5" x2="130" y2="105" ${SU} stroke-dasharray="6 5"/><line x1="40" y1="55" x2="220" y2="55" ${SU} stroke-dasharray="6 5"/>`);
  const centrale = svg(260, 90, 'Symétrie centrale : O est le milieu du segment joignant A et A′',
    `<line x1="40" y1="70" x2="220" y2="20" ${AC}/><circle cx="40" cy="70" r="4"/><circle cx="130" cy="45" r="4"/><circle cx="220" cy="20" r="4"/><text x="22" y="66">A</text><text x="124" y="66">O</text><text x="226" y="36">A′</text>`);

  /* =====================================================================
     Les leçons : but (à quoi ça sert) et parties
     ===================================================================== */
  const LECONS = {
    deci: { but: 'À lire, comparer et calculer avec des nombres à virgule, par exemple des prix ou des mesures.', parts: [
      L('6e', 'Lire et comparer', ['Avant la virgule : … centaines, dizaines, <b>unités</b>. Après la virgule : <b>dixièmes</b>, <b>centièmes</b>, <b>millièmes</b>.', 'Pour comparer, je regarde d’abord la partie entière, puis les dixièmes, puis les centièmes.', `Une fraction décimale s’écrit facilement avec une virgule : ${F(37, 100)} = 0,37.`],
        'Quel est le plus grand : 2,5 ou 2,45 ?', ['Les parties entières sont égales : 2 et 2.', 'Je compare les dixièmes : 5 dixièmes contre 4 dixièmes.', 'Donc 2,5 est plus grand que 2,45.'],
        '2,45 a plus de chiffres que 2,5, mais il n’est pas plus grand. Écris 2,50 et 2,45 pour mieux voir.'),
      L('6e', 'Calculer', ['<b>× 10, × 100, × 1 000</b> : chaque chiffre prend une valeur 10, 100 ou 1 000 fois plus grande.', '<b>÷ 10, ÷ 100, ÷ 1 000</b> : chaque chiffre prend une valeur 10, 100 ou 1 000 fois plus petite.', 'Pour multiplier deux décimaux, je calcule sans les virgules, puis je place la virgule dans le résultat.'],
        'Calculer 4,8 × 7.', ['Je calcule sans la virgule : 48 × 7 = 336.', '4,8 est 10 fois plus petit que 48.', 'Le résultat est donc 10 fois plus petit que 336 : 33,6.'],
        'Pour multiplier par 10, on n’ajoute pas un zéro à la fin : 3,4 × 10 = 34, et pas 3,40.'),
      L('6e', 'Arrondir et encadrer', ['Arrondir au dixième, c’est garder un seul chiffre après la virgule.', 'Je regarde le chiffre juste après : s’il vaut 0, 1, 2, 3 ou 4, je garde ; s’il vaut 5 ou plus, j’ajoute 1 au dernier chiffre gardé.'],
        'Arrondir 43,17 au dixième.', ['Le chiffre des dixièmes est 1.', 'Le chiffre juste après est 7 : c’est 5 ou plus.', 'J’ajoute 1 au chiffre des dixièmes : 43,2.'],
        'Regarde seulement le chiffre juste après celui que tu gardes, pas les suivants.')] },

    calc: { but: 'À calculer juste, avec des nombres positifs ou négatifs, et dans le bon ordre.', parts: [
      L('6e', 'Ordre de grandeur et calcul de tête', ['Un <b>ordre de grandeur</b> est un résultat approché, facile à trouver de tête. Il permet de vérifier un calcul.', 'Pour calculer de tête, je peux couper un nombre en deux morceaux faciles.'],
        'Calculer de tête 14 × 1,5.', ['1,5, c’est 1 + 0,5.', '14 × 1 = 14 et 14 × 0,5 = 7.', '14 + 7 = 21.'],
        'Un ordre de grandeur n’est pas le résultat exact : 48,7 × 48 est proche de 50 × 50 = 2 500, mais n’est pas égal à 2 500.'),
      L('5e', 'Additionner et soustraire des nombres relatifs', ['<b>Même signe</b> : j’additionne les distances à zéro et je garde le signe.', '<b>Signes contraires</b> : je soustrais les distances à zéro et je prends le signe du nombre le plus loin de zéro.', '<b>Soustraire</b> un nombre, c’est ajouter son opposé : 5 − (−3) = 5 + 3.', 'La distance entre deux points est toujours positive : ici, AB = 3 − (−2) = 5.'],
        'Calculer −3 − (−8).', ['Soustraire −8, c’est ajouter 8 : −3 + 8.', 'Les signes sont contraires : 8 − 3 = 5.', '8 est le plus loin de zéro et il est positif : le résultat est 5.'],
        'Avec des négatifs, l’ordre est inversé : −7 est plus petit que −2.', droiteRel),
      L('5e', 'L’ordre des calculs', ['D’abord les <b>parenthèses</b>.', 'Ensuite les <b>multiplications et les divisions</b>.', 'Enfin les additions et les soustractions, de gauche à droite.'],
        'Calculer 10 − 2 × (7 − 4).', ['Les parenthèses : 7 − 4 = 3.', 'La multiplication : 2 × 3 = 6.', 'La soustraction : 10 − 6 = 4.'],
        'Ne calcule pas 10 − 2 en premier : la multiplication passe avant la soustraction.'),
      L('4e', 'Multiplier et diviser des nombres relatifs', ['<b>Même signe</b> : le résultat est positif. (−2) × (−3) = 6', '<b>Signes contraires</b> : le résultat est négatif. (−2) × 3 = −6', 'La règle est la même pour la division.', 'Les puissances se calculent juste après les parenthèses, avant les × et les ÷.'],
        'Calculer 3 × (1 − 5)² − 11.', ['Les parenthèses : 1 − 5 = −4.', 'Le carré : (−4)² = (−4) × (−4) = 16.', 'La multiplication : 3 × 16 = 48.', 'La soustraction : 48 − 11 = 37.'],
        '« Moins par moins donne plus » marche pour × et ÷, pas pour l’addition : −2 + (−3) = −5.')] },

    frac: { but: 'À exprimer une part, un partage ou un quotient exact.', parts: [
      L('6e', 'Comprendre une fraction', [`Dans ${F(3, 4)}, le <b>dénominateur</b> 4 dit en combien de parts égales on coupe. Le <b>numérateur</b> 3 dit combien de parts on prend.`, `${F(3, 4)} est aussi le résultat de 3 ÷ 4, donc 0,75.`, 'Si je multiplie le haut et le bas par un même nombre, la fraction reste égale.'],
        `Calculer les ${F(3, 4)} de 20 €.`, ['Je calcule un quart : 20 ÷ 4 = 5.', 'J’en prends trois : 3 × 5 = 15.', `Les ${F(3, 4)} de 20 € font 15 €.`],
        'Ce qui reste compte aussi : si on mange 4 parts sur 6, il reste 2 parts sur 6, pas 2 parts sur 4.', partage),
      L('5e', 'Simplifier, comparer, additionner', ['<b>Simplifier</b> : je divise le haut et le bas par un même nombre.', '<b>Comparer, additionner, soustraire</b> : je mets d’abord au même dénominateur.', 'Une fraction est plus grande que 1 quand son numérateur est plus grand que son dénominateur.'],
        `Calculer ${F(5, 4)} + ${F(5, 8)}.`, [`Je transforme : ${F(5, 4)} = ${F(10, 8)}.`, `J’additionne les numérateurs : ${F(10, 8)} + ${F(5, 8)} = ${F(15, 8)}.`, `${F(15, 8)} ne se simplifie pas : c’est fini.`],
        `On n’additionne jamais les dénominateurs : ${F(1, 2)} + ${F(1, 3)} n’est pas égal à ${F(2, 5)}.`),
      L('4e', 'Multiplier et diviser', ['<b>Multiplier</b> : les numérateurs entre eux, les dénominateurs entre eux.', `<b>Diviser</b> par une fraction, c’est multiplier par son <b>inverse</b>. L’inverse de ${F(7, 5)} est ${F(5, 7)}.`, 'Prendre une fraction <b>d’</b>une quantité, c’est multiplier.'],
        `Calculer 2 ÷ ${F(7, 5)}.`, [`L’inverse de ${F(7, 5)} est ${F(5, 7)}.`, `Je multiplie : 2 × ${F(5, 7)} = ${F(10, 7)}.`],
        'Pour multiplier, pas besoin du même dénominateur. C’est seulement pour additionner et soustraire.')] },

    pui: { but: 'À écrire simplement des nombres très grands ou très petits.', parts: [
      L('4e', 'Les puissances', ['<b>aⁿ</b> = a × a × … × a, avec n facteurs. Exemple : 2³ = 2 × 2 × 2 = 8.', `<b>a⁻ⁿ</b> est l’inverse de aⁿ. Exemple : 4⁻¹ = ${F(1, 4)}.`, 'a⁰ = 1 (si a n’est pas nul).'],
        'Calculer (−3)³.', ['J’écris le produit : (−3) × (−3) × (−3).', '(−3) × (−3) = 9.', '9 × (−3) = −27.'],
        '(−4)² = 16, mais −4² = −16 : sans parenthèses, le carré ne porte que sur 4.'),
      L('4e', 'Puissances de 10 et notation scientifique', ['10ⁿ s’écrit 1 suivi de n zéros : 10³ = 1 000. Et 10⁻³ = 0,001.', '10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ et 10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ.', '<b>Notation scientifique</b> : un nombre entre 1 et 10 (10 non compris), multiplié par une puissance de 10.'],
        'Écrire 7 × 10² × 2 × 10⁴ en notation scientifique.', ['Je regroupe : 7 × 2 = 14 et 10² × 10⁴ = 10⁶.', 'J’obtiens 14 × 10⁶, mais 14 est trop grand.', '14 = 1,4 × 10¹, donc le résultat est 1,4 × 10⁷.'],
        'Quand on multiplie des puissances de 10, on additionne les exposants, on ne les multiplie pas.'),
      L('3e', 'Comparer des grandeurs très différentes', ['« Combien de fois plus grand ? » : je <b>divise</b> le plus grand par le plus petit.', 'Je divise les nombres de devant d’un côté, et les puissances de 10 de l’autre.'],
        'Combien de fois 6 × 10⁸ est-il plus grand que 2 × 10³ ?', ['6 ÷ 2 = 3.', '10⁸ ÷ 10³ = 10⁵.', '6 × 10⁸ est 3 × 10⁵ fois plus grand, soit 300 000 fois.'],
        'Ne soustrais pas les deux nombres : « combien de fois » veut dire diviser.')] },

    arith: { but: 'À partager en parts égales et à simplifier des fractions.', parts: [
      L('6e', 'Diviser et reconnaître un multiple', ['<b>Division euclidienne</b> : nombre de départ = diviseur × quotient + reste. Le reste est toujours plus petit que le diviseur.', 'Divisible par <b>2</b> : le nombre finit par 0, 2, 4, 6 ou 8. Par <b>5</b> : il finit par 0 ou 5. Par <b>10</b> : il finit par 0.', 'Divisible par <b>3</b> (ou par <b>9</b>) : la somme des chiffres est divisible par 3 (ou par 9).', 'Divisible par <b>4</b> : les deux derniers chiffres forment un multiple de 4.'],
        'Quel est le reste de la division de 39 par 7 ?', ['Dans 39, il y a 5 fois 7, car 5 × 7 = 35.', 'Il reste 39 − 35 = 4.', '4 est plus petit que 7 : le reste est bien 4.'],
        'Pour 3 et 9, on additionne tous les chiffres. Regarder le dernier chiffre ne suffit pas : 13 finit par 3, mais n’est pas divisible par 3.'),
      L('5e', 'Diviseurs et nombres premiers', ['Un <b>nombre premier</b> a exactement deux diviseurs : 1 et lui-même. Les premiers sont 2, 3, 5, 7, 11, 13, 17, 19…', 'Les diviseurs vont souvent par deux : si 3 × 4 = 12, alors 3 et 4 sont des diviseurs de 12.'],
        'Trouver tous les diviseurs de 42.', ['Je cherche les produits qui donnent 42 : 1 × 42, 2 × 21, 3 × 14, 6 × 7.', 'Je les range : 1, 2, 3, 6, 7, 14, 21, 42.', '42 a 8 diviseurs.'],
        '1 n’est pas un nombre premier : il n’a qu’un seul diviseur.'),
      L('4e', 'Décomposer en facteurs premiers', ['Tout nombre entier plus grand que 1 est premier, ou s’écrit comme un produit de nombres premiers.', 'Je divise par 2 tant que je peux, puis par 3, puis par 5, puis par 7…'],
        'Décomposer 60.', ['60 = 2 × 30 et 30 = 2 × 15.', '15 = 3 × 5.', 'Donc 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.'],
        'Tous les facteurs doivent être premiers : 60 = 4 × 15 n’est pas une décomposition terminée.'),
      L('3e', 'Partager en lots identiques', ['Pour faire <b>le plus grand nombre de lots identiques</b> en utilisant tout, je cherche le plus grand diviseur commun aux deux nombres.', 'Je décompose les deux nombres et je garde les facteurs premiers communs.'],
        'Avec 12 crayons et 42 gommes, combien de lots identiques au maximum ?', ['12 = 2 × 2 × 3 et 42 = 2 × 3 × 7.', 'Les facteurs communs sont 2 et 3 : 2 × 3 = 6.', 'On fait 6 lots de 2 crayons et 7 gommes.'],
        'Lis bien la question : on demande parfois le nombre de lots, parfois ce qu’il y a dans chaque lot.')] },

    litt: { but: 'À calculer avec une lettre quand on ne connaît pas encore le nombre.', parts: [
      L('5e', 'Utiliser une lettre', ['Une lettre remplace un nombre. <b>5x</b> veut dire 5 × x.', 'Pour calculer une expression, je remplace la lettre par le nombre donné.', 'x + x + x = 3x, et x × x = x².'],
        'Calculer 5x − 9 pour x = 6.', ['Je remplace x par 6 : 5 × 6 − 9.', 'La multiplication d’abord : 30 − 9.', 'Le résultat est 21.'],
        'Si x = 6, alors 5x vaut 5 × 6 = 30, et pas 56 : le signe × est caché.'),
      L('4e', 'Réduire, développer, factoriser', ['<b>Réduire</b> : je regroupe les x² ensemble, les x ensemble et les nombres ensemble.', '<b>Développer</b> : k(a + b) = ka + kb.', '<b>Factoriser</b> : c’est l’inverse, ka + kb = k(a + b).'],
        'Développer et réduire −4(x + 4) + 6x.', ['Je distribue −4 : −4 × x = −4x et −4 × 4 = −16.', 'J’obtiens −4x − 16 + 6x.', 'Je regroupe les x : 2x − 16.'],
        'On ne mélange pas les familles : 3x + 5 ne fait pas 8x.'),
      L('3e', 'Double distributivité et identités remarquables', ['(a + b)(c + d) = ac + ad + bc + bd', '(a + b)² = a² + 2ab + b²', '(a − b)² = a² − 2ab + b²', '(a − b)(a + b) = a² − b²', 'Ces égalités se lisent dans les deux sens : développer ou factoriser.'],
        'Développer (x − 5)².', ['J’utilise (a − b)² avec a = x et b = 5.', 'x² − 2 × x × 5 + 5²', 'x² − 10x + 25'],
        '(x + 3)² n’est pas égal à x² + 9 : n’oublie pas le terme du milieu, 6x.')] },

    eq: { but: 'À trouver un nombre inconnu.', parts: [
      L('5e', 'Tester une égalité', ['Une équation est une égalité avec un nombre inconnu, souvent appelé x.', 'Un nombre est <b>solution</b> si, en remplaçant x par ce nombre, les deux côtés donnent le même résultat.'],
        '5 est-il solution de 4x + 1 = 3x + 6 ?', ['Côté gauche : 4 × 5 + 1 = 21.', 'Côté droit : 3 × 5 + 6 = 21.', 'Les deux résultats sont égaux : 5 est solution.'],
        'Calcule les deux côtés séparément, puis compare. Un seul côté ne suffit pas.'),
      L('4e', 'Résoudre une équation', ['Je peux ajouter ou soustraire le même nombre des deux côtés.', 'Je peux multiplier ou diviser les deux côtés par le même nombre, sauf zéro.', 'But : avoir x tout seul d’un côté.'],
        'Résoudre 4x − 28 = 7x − 31.', ['Je soustrais 4x des deux côtés : −28 = 3x − 31.', 'J’ajoute 31 des deux côtés : 3 = 3x.', 'Je divise par 3 : x = 1.', 'Je vérifie : 4 × 1 − 28 = −24 et 7 × 1 − 31 = −24.'],
        'Dans 2x = 10, on divise par 2 pour trouver x = 5. On ne soustrait pas 2.'),
      L('4e', 'Mettre un problème en équation', ['1. Je choisis l’inconnue x et j’écris ce qu’elle représente.', '2. Je traduis l’énoncé par une égalité.', '3. Je résous, puis je réponds par une phrase.'],
        'La longueur d’un rectangle mesure 7 cm de plus que sa largeur. Son périmètre est 26 cm. Quelle est sa largeur ?', ['J’appelle x la largeur. La longueur est x + 7.', 'Le périmètre : 2 × (x + x + 7) = 26, donc 4x + 14 = 26.', '4x = 12, donc x = 3.', 'La largeur est 3 cm (la longueur est 10 cm).'],
        'Vérifie que tu réponds bien à la question posée, et pas seulement « x = … ».'),
      L('3e', 'Équation produit nul', ['Si un <b>produit est égal à zéro</b>, alors au moins un des facteurs est égal à zéro.', 'A × B = 0 donne A = 0 ou B = 0 : je résous deux petites équations.', 'x² = a (avec a positif) a deux solutions : √a et −√a.'],
        'Résoudre (3x + 18)(x + 4) = 0.', ['3x + 18 = 0 ou x + 4 = 0.', '3x = −18, donc x = −6. Ou bien x = −4.', 'Les solutions sont −6 et −4.'],
        'Cette méthode ne marche que si le produit est égal à 0. Si ce n’est pas 0, il faut d’abord s’y ramener.')] },

    prop: { but: 'À adapter une recette, calculer un prix ou une réduction.', parts: [
      L('6e', 'Reconnaître et utiliser la proportionnalité', ['Deux grandeurs sont <b>proportionnelles</b> si on passe de l’une à l’autre en multipliant toujours par le même nombre.', 'Je peux passer par la valeur pour 1 : une personne, un objet, un kilo.', `Prendre t % d’une quantité, c’est en prendre ${F('t', 100)}.`],
        'Il faut 300 g de farine pour 6 personnes. Combien pour 8 personnes ?', ['Pour 1 personne : 300 ÷ 6 = 50 g.', 'Pour 8 personnes : 50 × 8 = 400 g.'],
        'Deux personnes de plus, ce n’est pas 2 g de plus. On multiplie, on n’ajoute pas.', htable('Personnes', [1, 6, 8], 'Farine (g)', [50, 300, 400])),
      L('5e', 'Pourcentage, ratio et comparaison de prix', ['<b>Trouver un pourcentage</b> : partie ÷ total × 100.', '<b>Ratio 3 : 4</b> : on partage en 3 + 4 = 7 parts égales. Le premier prend 3 parts, le second 4.', 'Pour comparer des prix, je calcule le prix pour la même quantité, par exemple 1 kg.'],
        'Partager 56 € dans le ratio 3 : 4.', ['Nombre de parts : 3 + 4 = 7.', 'Une part vaut 56 ÷ 7 = 8 €.', 'Le premier reçoit 3 × 8 = 24 €, le second 4 × 8 = 32 €.'],
        'Dans le ratio 3 : 4, le premier ne reçoit pas les trois quarts du total, mais 3 parts sur 7.'),
      L('4e', 'Quatrième proportionnelle et évolution de prix', ['Dans un tableau de proportionnalité, les <b>produits en croix</b> sont égaux.', 'Pour une baisse de 10 %, je calcule 10 % du prix, puis je le soustrais. Pour une hausse, je l’ajoute.'],
        '22 g pour 4 personnes. Combien pour 9 personnes ?', ['Produit en croix : 4 × x = 22 × 9.', 'x = 22 × 9 ÷ 4 = 198 ÷ 4.', 'x = 49,5 g.'],
        'Une baisse de 10 % sur 150 €, ce n’est pas 10 € de moins, mais 15 € de moins.'),
      L('3e', 'Coefficient multiplicateur', [`Augmenter de t %, c’est multiplier par 1 + ${F('t', 100)}.`, `Diminuer de t %, c’est multiplier par 1 − ${F('t', 100)}.`, 'Pour deux évolutions à la suite, je <b>multiplie</b> les deux coefficients.', 'Pour retrouver le prix de départ, je <b>divise</b> par le coefficient.'],
        'Après une réduction de 25 %, un article coûte 60 €. Quel était son prix avant ?', ['Baisser de 25 %, c’est multiplier par 0,75.', 'Prix de départ × 0,75 = 60.', 'Prix de départ = 60 ÷ 0,75 = 80 €.'],
        'Une hausse de 20 % puis une baisse de 20 % ne s’annulent pas : 1,2 × 0,8 = 0,96, soit une baisse de 4 %.')] },

    fonc: { but: 'À décrire comment une quantité dépend d’une autre, par exemple un prix selon une distance.', parts: [
      L('3e', 'Image et antécédent', ['Une fonction f associe à chaque nombre x un seul nombre, noté f(x).', 'Si f(3) = 7 : 7 est <b>l’image</b> de 3, et 3 est <b>un antécédent</b> de 7.', 'Un point (x ; y) est sur la courbe de f si y = f(x).'],
        'Avec f(x) = 4x − 9, trouver l’image de 2, puis l’antécédent de 7.', ['Image de 2 : je remplace x par 2. f(2) = 4 × 2 − 9 = −1.', 'Antécédent de 7 : je résous 4x − 9 = 7.', '4x = 16, donc x = 4. L’antécédent de 7 est 4.'],
        'Sur un graphique, l’image se lit sur l’axe vertical et l’antécédent sur l’axe horizontal. Ne les inverse pas.'),
      L('3e', 'Fonctions linéaires et affines', ['<b>Linéaire</b> : f(x) = ax. C’est une droite qui passe par l’origine : une situation de proportionnalité.', '<b>Affine</b> : f(x) = ax + b. C’est une droite.', '<b>a</b> est le coefficient directeur : quand x augmente de 1, f(x) augmente de a. Si a est positif, la droite monte ; si a est négatif, elle descend.', '<b>b</b> est l’ordonnée à l’origine : c’est f(0).'],
        'Trouver l’expression de la fonction affine f telle que f(0) = −6 et f(2) = −8.', ['b = f(0) = −6.', 'a = (−8 − (−6)) ÷ (2 − 0) = −2 ÷ 2 = −1.', 'f(x) = −x − 6.'],
        'Dans f(x) = 4 − x, le coefficient directeur est −1, et pas 4 : c’est le nombre qui multiplie x.', `<p class="small">Exemple, la droite de f(x) = 2x − 1 : elle coupe l’axe vertical en −1, puis monte de 2 quand on avance de 1.</p>${graphFig(2, -1)}`)] },

    stat: { but: 'À résumer et à comparer des données : notes, sondages, températures…', parts: [
      L('6e', 'Lire un tableau ou un diagramme', ['Dans un tableau, je croise la bonne ligne et la bonne colonne.', 'Dans un diagramme en barres, je lis la hauteur de la barre sur l’axe vertical.', 'Le total est la somme de toutes les valeurs.'],
        'Dans un club, 12 garçons font de la danse, 2 du judo et 4 du basket. Combien de garçons y a-t-il ?', ['Je lis toute la ligne « Garçons » : 12, 2 et 4.', 'J’additionne : 12 + 2 + 4 = 18.', 'Il y a 18 garçons.'],
        'Lis toujours le titre et la graduation : un carreau ne vaut pas toujours 1.', htable('Sport', ['Danse', 'Judo', 'Basket'], 'Garçons', [12, 2, 4])),
      L('5e', 'Moyenne et fréquence', ['<b>Moyenne</b> = somme des valeurs ÷ nombre de valeurs.', '<b>Fréquence</b> = effectif ÷ effectif total. On la multiplie par 100 pour l’avoir en %.', 'Dans un diagramme circulaire, le tour complet fait 360° : les angles sont proportionnels aux effectifs.'],
        'Calculer la moyenne de 14, 11, 6 et 13.', ['La somme : 14 + 11 + 6 + 13 = 44.', 'Il y a 4 notes : 44 ÷ 4 = 11.', 'La moyenne est 11.'],
        'La moyenne est toujours entre la plus petite et la plus grande valeur. Sinon, il y a une erreur.'),
      L('4e', 'Moyenne pondérée et médiane', ['<b>Avec des effectifs</b> : je multiplie chaque valeur par son effectif, j’additionne, puis je divise par l’effectif total.', '<b>Médiane</b> : je range les valeurs. La médiane partage la série en deux groupes de même taille.', 'S’il y a un nombre pair de valeurs, je prends le milieu des deux valeurs centrales.'],
        'Trouver la médiane de 3 ; 22 ; 16 ; 5 ; 25 ; 27.', ['Je range : 3 ; 5 ; 16 ; 22 ; 25 ; 27.', 'Il y a 6 valeurs : les deux du milieu sont 16 et 22.', 'La médiane est (16 + 22) ÷ 2 = 19.'],
        'Range toujours la série avant de chercher la médiane.'),
      L('3e', 'Étendue et comparaison de séries', ['<b>Étendue</b> = plus grande valeur − plus petite valeur.', 'Plus l’étendue est petite, plus les résultats sont <b>réguliers</b>.', 'Pour la médiane avec un tableau d’effectifs, je compte les effectifs un par un jusqu’au milieu.'],
        'Calculer l’étendue de −4 ; 23 ; 14 ; −1 ; 31.', ['Plus grande valeur : 31. Plus petite valeur : −4.', '31 − (−4) = 31 + 4 = 35.', 'L’étendue est 35.'],
        'Deux séries peuvent avoir la même moyenne et être très différentes : regarde aussi l’étendue.')] },

    proba: { but: 'À mesurer la chance qu’un événement se produise.', parts: [
      L('5e', 'Calculer une probabilité', ['Quand toutes les issues ont la même chance : probabilité = nombre de cas favorables ÷ nombre de cas possibles.', 'Une probabilité est toujours entre <b>0</b> (impossible) et <b>1</b> (certain).', 'Si on répète l’expérience un très grand nombre de fois, la fréquence se rapproche de la probabilité.'],
        'Une urne contient 4 boules rouges, 1 bleue et 5 vertes. Quelle est la probabilité de tirer une rouge ?', ['Cas possibles : 4 + 1 + 5 = 10 boules.', 'Cas favorables : 4 boules rouges.', `La probabilité est ${F(4, 10)} = 0,4.`],
        'Le dé n’a pas de mémoire : après trois 6 de suite, le 6 a toujours une chance sur six de sortir.'),
      L('4e', 'Événement contraire', ['L’événement contraire de A se produit quand A ne se produit pas.', 'Probabilité du contraire = <b>1 − probabilité de A</b> (ou 100 % − le pourcentage).'],
        `La probabilité de A est ${F(2, 3)}. Quelle est celle de son contraire ?`, [`1 − ${F(2, 3)} = ${F(3, 3)} − ${F(2, 3)}`, `La probabilité du contraire est ${F(1, 3)}.`],
        'Le contraire de « tirer un 6 » n’est pas « tirer un 1 », mais « tirer 1, 2, 3, 4 ou 5 ».'),
      L('3e', 'Deux épreuves à la suite', ['Je dessine un <b>arbre</b> ou un <b>tableau à double entrée</b> pour voir tous les cas.', 'Le long d’un chemin de l’arbre, je <b>multiplie</b> les probabilités.', 'Si plusieurs chemins conviennent, j’<b>additionne</b> leurs probabilités.'],
        'Une urne contient 4 rouges et 2 bleues. On tire deux boules sans remise. Probabilité d’avoir deux rouges ?', [`Première rouge : ${F(4, 6)}.`, `Il reste 3 rouges sur 5 boules. Deuxième rouge : ${F(3, 5)}.`, `${F(4, 6)} × ${F(3, 5)} = ${F(12, 30)} = ${F(2, 5)}.`],
        '« Sans remise » : au deuxième tirage, il y a une boule de moins dans l’urne.')] },

    aire: { but: 'À mesurer un contour, une surface ou un espace.', parts: [
      L('6e', 'Périmètre, aire et volume', ['<b>Périmètre</b> : la longueur du contour. Rectangle : 2 × (longueur + largeur). Cercle : 2 × π × rayon.', '<b>Aire</b> : la surface à l’intérieur. Rectangle : longueur × largeur.', '<b>Volume</b> : l’espace occupé. Pavé droit : longueur × largeur × hauteur.'],
        'Un rectangle a une aire de 18 cm² et une longueur de 9 cm. Quel est son périmètre ?', ['Largeur : 18 ÷ 9 = 2 cm.', 'Périmètre : 2 × (9 + 2) = 22 cm.'],
        'Regarde l’unité : cm pour un périmètre, cm² pour une aire, cm³ pour un volume.'),
      L('5e', 'Aire du triangle et volumes', ['Aire du triangle = base × hauteur ÷ 2. Aire du disque = π × rayon².', 'Volume du cylindre = aire de la base × hauteur, soit π × rayon² × hauteur.', 'Volume d’une pyramide ou d’un cône = aire de la base × hauteur ÷ 3.', `Volume d’une boule = ${F(4, 3)} × π × rayon³.`],
        'Calculer le volume d’un cylindre de rayon 4 cm et de hauteur 3 cm.', ['Aire de la base : π × 4² = 16π.', 'Volume : 16π × 3 = 48π.', '48π ≈ 151 cm³.'],
        'Si l’énoncé donne le diamètre, divise-le par 2 pour avoir le rayon.'),
      L('4e', 'Pyramides et cônes', ['Volume = <b>aire de la base × hauteur ÷ 3</b>.', 'Je calcule d’abord l’aire de la base : carré, rectangle, triangle ou disque.'],
        'Une pyramide a une base carrée de côté 5 cm et une hauteur de 9 cm. Quel est son volume ?', ['Aire de la base : 5 × 5 = 25 cm².', 'Volume : 25 × 9 ÷ 3 = 75 cm³.'],
        'N’oublie pas de diviser par 3 : sinon tu calcules le volume du pavé droit.'),
      L('3e', 'Agrandissement, réduction et boule', ['Dans un agrandissement de rapport k : les longueurs sont multipliées par <b>k</b>, les aires par <b>k²</b>, les volumes par <b>k³</b>.', `Volume d’une boule = ${F(4, 3)} × π × rayon³. Aire d’une sphère = 4 × π × rayon².`],
        'Une figure a une aire de 88 cm². On l’agrandit avec un rapport 3. Quelle est sa nouvelle aire ?', ['Les aires sont multipliées par 3² = 9.', '88 × 9 = 792 cm².'],
        'Si les longueurs doublent, l’aire ne double pas : elle est multipliée par 4.')] },

    conv: { but: 'À changer d’unité sans se tromper.', parts: [
      L('6e', 'Longueurs, masses, contenances et durées', ['1 km = 1 000 m, 1 m = 100 cm. 1 t = 1 000 kg, 1 kg = 1 000 g.', '<b>1 dm³ = 1 L</b>, 1 cm³ = 1 mL, 1 m³ = 1 000 L.', '1 h = 60 min. Pour passer des minutes aux heures, je divise par 60.'],
        'Convertir 2 h 15 min en heures.', ['15 min = 15 ÷ 60 = 0,25 h.', '2 + 0,25 = 2,25 h.'],
        '2 h 15 min ne font pas 2,15 h, car une heure compte 60 minutes, pas 100.'),
      L('5e', 'Aires, volumes et échelles', ['<b>Aires</b> : on multiplie ou on divise par 100 à chaque unité. 1 m² = 100 dm² = 10 000 cm².', '<b>Volumes</b> : on multiplie ou on divise par 1 000 à chaque unité. 1 m³ = 1 000 dm³.', '<b>Échelle 1/25 000</b> : 1 cm sur la carte représente 25 000 cm en vrai.'],
        'À l’échelle 1/25 000, quelle longueur représente 0,5 km ?', ['0,5 km = 500 m = 50 000 cm.', '50 000 ÷ 25 000 = 2.', 'La longueur sur la carte est 2 cm.'],
        '1 m² n’est pas égal à 100 cm². C’est un carré de 100 cm sur 100 cm, donc 10 000 cm².'),
      L('4e', 'Vitesse et débit', ['<b>vitesse = distance ÷ temps</b>', 'distance = vitesse × temps, et temps = distance ÷ vitesse.', 'Pour passer des km/h aux m/s, je divise par 3,6.'],
        'Un coureur parcourt 9 km en 45 minutes. Quelle est sa vitesse en km/h ?', ['45 min = 45 ÷ 60 = 0,75 h.', '9 ÷ 0,75 = 12.', 'Sa vitesse est 12 km/h.'],
        'Pour une vitesse en km/h, le temps doit être en heures. Convertis avant de calculer.'),
      L('3e', 'Masse volumique, énergie et vitesse moyenne', ['<b>Masse volumique = masse ÷ volume</b>, donc volume = masse ÷ masse volumique.', '<b>Énergie = puissance × temps</b>. En kWh : la puissance en kW et le temps en heures.', 'Vitesse moyenne = distance <b>totale</b> ÷ temps <b>total</b>.'],
        'Aller de 60 km à 30 km/h, retour à 60 km/h. Quelle est la vitesse moyenne ?', ['Temps : aller 60 ÷ 30 = 2 h, retour 60 ÷ 60 = 1 h.', 'En tout : 120 km en 3 h.', '120 ÷ 3 = 40 km/h.'],
        'La vitesse moyenne n’est pas la moyenne des deux vitesses : ici, ce n’est pas 45 km/h.')] },

    pyth: { but: 'À calculer une longueur dans un triangle rectangle, ou à vérifier un angle droit.', parts: [
      L('4e', 'Calculer une longueur', ['Dans un triangle rectangle, le carré du plus grand côté (<b>l’hypoténuse</b>) est égal à la somme des carrés des deux autres côtés.', 'L’hypoténuse est le côté en face de l’angle droit.', '<b>Triangle ABC rectangle en B : AC² = AB² + BC²</b>', 'Si je cherche un petit côté, je soustrais : AB² = AC² − BC².'],
        'AB = 3 cm et BC = 4 cm. Calculer AC.', ['ABC est rectangle en B, donc d’après le théorème de Pythagore : AC² = AB² + BC².', 'AC² = 3² + 4² = 9 + 16 = 25.', 'AC = √25 = 5 cm.'],
        'On n’additionne pas les longueurs, mais leurs <b>carrés</b>. Et à la fin, on n’oublie pas la racine carrée.', rightTri('A', 'B', 'C', { PQ: '3 cm', QS: '4 cm', PS: '?' })),
      L('4e', 'Savoir si un triangle est rectangle', ['Je calcule d’un côté le carré du plus grand côté.', 'Je calcule de l’autre la somme des carrés des deux autres côtés.', 'Si c’est <b>égal</b>, le triangle est rectangle (réciproque de Pythagore). Si c’est <b>différent</b>, il n’est pas rectangle.'],
        'MP = 21 cm, NP = 16 cm, MN = 12 cm. Le triangle est-il rectangle ?', ['Le plus grand côté : MP² = 21² = 441.', 'Les deux autres : 16² + 12² = 256 + 144 = 400.', '441 et 400 sont différents : le triangle n’est pas rectangle.'],
        'Calcule les deux résultats séparément. N’écris pas l’égalité avant de l’avoir vérifiée.'),
      L('3e', 'Pythagore dans l’espace', ['Dans un solide, je cherche un <b>triangle rectangle</b> qui contient la longueur demandée.', 'Dans un cône : le rayon, la hauteur et la génératrice forment un triangle rectangle. La génératrice est l’hypoténuse.'],
        'Un cône a un rayon de 3 cm et une génératrice de 5 cm. Quelle est sa hauteur ?', ['La génératrice est l’hypoténuse : 5² = 3² + h².', 'h² = 25 − 9 = 16.', 'h = √16 = 4 cm.'],
        'Dessine le triangle à plat avec ses trois sommets avant de calculer.')] },

    thales: { but: 'À calculer une longueur quand deux droites sont parallèles.', parts: [
      L('4e', 'Le théorème dans un triangle', ['M est sur [AB], N est sur [AC], et (MN) est parallèle à (BC).', `<b>Alors ${F('AM', 'AB')} = ${F('AN', 'AC')} = ${F('MN', 'BC')}</b>`, 'Les côtés du petit triangle sont en haut, ceux du grand triangle en bas.'],
        'AM = 2 cm, AB = 8 cm et MN = 3 cm. Calculer BC.', [`J’écris les rapports utiles : ${F('AM', 'AB')} = ${F('MN', 'BC')}, donc ${F(2, 8)} = ${F(3, 'BC')}.`, 'Produit en croix : 2 × BC = 8 × 3.', 'BC = 24 ÷ 2 = 12 cm.'],
        'Utilise AB, le côté entier, et pas MB. Les rapports partent toujours du point A.', thalesFig(['A', 'B', 'C', 'M', 'N'])),
      L('3e', 'Configuration papillon et réciproque', [`<b>Papillon</b> : les triangles ABC et ADE se touchent en A. Si (BC) // (DE), alors ${F('AB', 'AD')} = ${F('AC', 'AE')} = ${F('BC', 'DE')}.`, '<b>Réciproque</b> : si les points sont alignés dans le même ordre et si deux rapports sont égaux, alors les droites sont parallèles.', 'Si les deux rapports sont différents, les droites ne sont pas parallèles.'],
        'AB = 2 cm, AD = 3 cm et AC = 6 cm, avec (BC) // (DE). Calculer AE.', [`${F('AB', 'AD')} = ${F('AC', 'AE')}, donc ${F(2, 3)} = ${F(6, 'AE')}.`, 'Produit en croix : 2 × AE = 3 × 6 = 18.', 'AE = 9 cm.'],
        'Pour la réciproque, calcule les deux rapports séparément, et vérifie l’ordre des points.', papillon)] },

    trigo: { but: 'À trouver un angle ou une longueur dans un triangle rectangle.', parts: [
      L('3e', 'Cosinus, sinus et tangente', [`<b>cos</b> = ${F('côté adjacent', 'hypoténuse')}`, `<b>sin</b> = ${F('côté opposé', 'hypoténuse')}`, `<b>tan</b> = ${F('côté opposé', 'côté adjacent')}`, 'Ces formules servent pour un angle aigu d’un triangle rectangle. Pour m’en souvenir : <b>CAH SOH TOA</b>.', 'Sur la figure, pour l’angle en C : [BC] est le côté adjacent, [AB] le côté opposé et [AC] l’hypoténuse.'],
        'Triangle ABC rectangle en B, AC = 10 cm et l’angle en C mesure 30°. Calculer AB.', ['Je connais l’hypoténuse et je cherche le côté opposé : j’utilise le sinus.', `sin(30°) = ${F('AB', 'AC')}, donc AB = 10 × sin(30°).`, 'AB = 5 cm.'],
        'Le côté adjacent et le côté opposé changent selon l’angle choisi. Repère d’abord ton angle.', rightTri('A', 'B', 'C', { PQ: '', QS: '', PS: '' }, 'S')),
      L('3e', 'Calculer un angle', ['Je choisis cos, sin ou tan selon les deux côtés connus.', 'J’utilise la touche <b>cos⁻¹</b>, <b>sin⁻¹</b> ou <b>tan⁻¹</b> de la calculatrice (parfois notée Arccos, Arcsin, Arctan).'],
        'Une rampe mesure 7 m de long et monte de 0,5 m. Quel angle fait-elle avec le sol ?', ['La rampe est l’hypoténuse, la montée est le côté opposé : sinus.', 'sin(angle) = 0,5 ÷ 7.', 'angle = sin⁻¹(0,5 ÷ 7) ≈ 4°.'],
        'Vérifie que ta calculatrice est en mode degrés : cos(60) doit donner 0,5.')] },

    angles: { but: 'À calculer un angle sans le mesurer et à savoir si un triangle existe.', parts: [
      L('6e', 'Reconnaître les angles', ['<b>Aigu</b> : entre 0° et 90°. <b>Droit</b> : 90°. <b>Obtus</b> : entre 90° et 180°. <b>Plat</b> : 180°.', 'La <b>bissectrice</b> coupe un angle en deux angles égaux.', 'Deux angles <b>adjacents</b> sont côte à côte : ils ont le même sommet et un côté commun.'],
        'Les angles xOy et yOz sont adjacents et forment un angle plat. xOy = 78°. Combien mesure yOz ?', ['Un angle plat mesure 180°.', '180 − 78 = 102.', 'L’angle yOz mesure 102°.'],
        'La taille d’un angle ne dépend pas de la longueur de ses côtés dessinés, mais de leur écartement.'),
      L('5e', 'Angles et triangles', ['Dans un triangle, la somme des trois angles est <b>180°</b>. Dans un quadrilatère, elle est 360°.', 'Triangle <b>isocèle</b> : les deux angles à la base sont égaux. Triangle <b>équilatéral</b> : trois angles de 60°.', 'Deux angles <b>complémentaires</b> font 90° ensemble, deux angles <b>supplémentaires</b> font 180°.', 'Un triangle existe si le plus grand côté est plus petit que la somme des deux autres.'],
        'Un triangle isocèle a un angle de 84° entre ses deux côtés égaux. Combien mesurent les deux autres ?', ['Il reste 180 − 84 = 96°.', 'Les deux autres angles sont égaux : 96 ÷ 2 = 48.', 'Chacun mesure 48°.'],
        'Pour savoir si un triangle existe, compare le <b>plus grand</b> côté à la somme des deux autres.'),
      L('5e', 'Angles et droites parallèles', ['Deux droites coupées par une sécante forment des angles <b>alternes-internes</b> : entre les deux droites, de chaque côté de la sécante.', 'Si les droites sont parallèles, ces angles sont <b>égaux</b>.', 'Si ces angles sont égaux, les droites sont parallèles.'],
        'Deux angles alternes-internes mesurent 81° et 83°. Les droites sont-elles parallèles ?', ['Je compare les deux angles : 81° et 83°.', 'Ils ne sont pas égaux.', 'Les droites ne sont pas parallèles.'],
        'Presque égal ne suffit pas : les angles doivent être exactement égaux.', altInt),
      L('3e', 'Polygones réguliers', ['Un polygone <b>régulier</b> a tous ses côtés égaux et tous ses angles égaux.', 'Un polygone à n côtés se découpe en n − 2 triangles : la somme de ses angles est (n − 2) × 180°.'],
        'Combien mesure chaque angle d’un hexagone régulier ?', ['Un hexagone a 6 côtés : 6 − 2 = 4 triangles.', 'Somme des angles : 4 × 180 = 720°.', 'Un angle : 720 ÷ 6 = 120°.'],
        'Ne confonds pas l’angle intérieur (120°) et l’angle au centre (360 ÷ 6 = 60°).')] },

    algo: { but: 'À comprendre ce que fait un programme, bloc par bloc.', parts: [
      L('6e', 'Lire un programme', ['Le programme s’exécute <b>de haut en bas</b>, un bloc après l’autre.', '<b>Répéter n fois</b> : tout ce qui est à l’intérieur est fait n fois.', 'Pour tracer un polygone régulier à n côtés, on tourne de 360 ÷ n degrés à chaque sommet.'],
        'Que trace ce programme ?', ['On répète 4 fois : avancer, puis tourner.', 'Il y a donc 4 côtés de même longueur et des angles de 90°.', 'Le lutin trace un carré.'],
        'Seuls les blocs à l’intérieur de la boucle sont répétés. Les blocs placés après ne sont faits qu’une fois.', script(SB('ev', 'quand le drapeau est cliqué') + SB('pe', 'stylo en position d’écriture') + SBloop('répéter 4 fois', SB('mo', 'avancer de 50') + SB('mo', 'tourner ↻ de 90 degrés')))),
      L('5e', 'Variables et déplacements', ['Une <b>variable</b> est une boîte qui contient un nombre.', '<b>Mettre a à 5</b> : la boîte contient maintenant 5, l’ancien nombre est effacé.', '<b>Ajouter 3 à a</b> : on ajoute 3 au nombre déjà dans la boîte.', 'Pour un lutin, x dit la position de gauche à droite, et y de bas en haut.'],
        'mettre a à 5, mettre b à a × 2, mettre a à b − 7. Combien valent a et b à la fin ?', ['a vaut 5.', 'b vaut 5 × 2 = 10.', 'a est remplacé par 10 − 7 = 3.', 'À la fin : a = 3 et b = 10.'],
        'Quand a change, b ne change pas tout seul. Note les valeurs dans un petit tableau à chaque ligne.'),
      L('4e', 'Conditions et compteurs', ['<b>Si … alors … sinon</b> : un seul des deux blocs est exécuté.', '<b>Répéter jusqu’à …</b> : la boucle s’arrête dès que la condition devient vraie.', 'Dans une boucle avec des variables, je fais un tableau : une ligne par tour.'],
        'S commence à 0 et n à 3. On répète 3 fois : ajouter n à S, puis ajouter 1 à n. Combien vaut S ?', ['Tour 1 : S = 0 + 3 = 3, puis n = 4.', 'Tour 2 : S = 3 + 4 = 7, puis n = 5.', 'Tour 3 : S = 7 + 5 = 12, puis n = 6.', 'À la fin, S = 12.'],
        'L’ordre des blocs compte : ici, on ajoute n à S avant de changer n.'),
      L('3e', 'Du programme à l’expression', ['Je remplace le nombre choisi par <b>x</b> et je suis le programme ligne par ligne.', 'Quand on multiplie toute la valeur d’une variable, je mets des <b>parenthèses</b>.'],
        'mettre y à x + 5, mettre y à y × 2, mettre y à y − 7. Quelle expression donne y ?', ['y = x + 5.', 'y = (x + 5) × 2 = 2x + 10.', 'y = 2x + 10 − 7 = 2x + 3.'],
        'Sans parenthèses, x + 5 × 2 donnerait x + 10 : c’est faux.')] },

    transfo: { but: 'À déplacer, retourner, agrandir ou repérer une figure.', parts: [
      L('6e', 'Symétrie axiale', ['Une figure a un <b>axe de symétrie</b> si ses deux moitiés se superposent quand on plie le long de cet axe.', 'Carré : 4 axes. Rectangle : 2. Losange : 2. Triangle équilatéral : 3. Triangle isocèle : 1. Cercle : une infinité.'],
        'Combien d’axes de symétrie a un rectangle (qui n’est pas un carré) ?', ['Je plie dans la largeur : les moitiés se superposent.', 'Je plie dans la longueur : les moitiés se superposent aussi.', 'Il y a donc 2 axes.'],
        'Les diagonales d’un rectangle ne sont pas des axes de symétrie. Essaie de plier une feuille pour le voir.', axe),
      L('5e', 'Symétrie centrale et repérage', ['<b>Symétrie de centre O</b> : O est le milieu de [AA′]. C’est un demi-tour autour de O.', 'Un point se repère par ses coordonnées (x ; y) : d’abord l’horizontale, ensuite la verticale.', 'Le symétrique de (x ; y) par rapport à l’origine est (−x ; −y).', 'Le parallélogramme a un centre de symétrie : le point où ses diagonales se coupent.'],
        'Quel est le symétrique de A(−1 ; −9) par rapport à I(2 ; −3) ?', ['De A à I : on avance de 3 en x et de 6 en y.', 'On refait le même déplacement à partir de I.', 'A′ a pour coordonnées (2 + 3 ; −3 + 6), soit (5 ; 3).'],
        'Ne confonds pas avec la symétrie axiale : ici on tourne d’un demi-tour, on ne plie pas.', centrale),
      L('4e', 'Translation, rotation et milieu', ['<b>Translation</b> : on fait glisser la figure sans la tourner. Tous les points font le même déplacement.', '<b>Rotation</b> : on fait tourner la figure autour d’un centre, d’un angle et dans un sens donnés.', 'Ces transformations gardent les longueurs, les angles et les aires.', '<b>Milieu</b> de [AB] : je fais la moyenne des x et la moyenne des y.', 'Dans l’espace, il faut trois coordonnées : abscisse, ordonnée et altitude.'],
        'La translation qui transforme A(−1 ; −5) en B(2 ; −10) transforme E(1 ; 10) en quel point ?', ['De A à B : +3 en x et −5 en y.', 'Je fais le même déplacement depuis E : (1 + 3 ; 10 − 5).', 'L’image est le point (4 ; 5).'],
        'Si on donne l’image et qu’on cherche le point de départ, il faut faire le déplacement inverse.'),
      L('3e', 'Homothétie', ['Une <b>homothétie</b> agrandit ou réduit une figure à partir d’un centre, avec un rapport k.', 'Si k est positif, l’image est du même côté du centre. Si k est négatif, elle est de l’autre côté.', 'Longueurs : multipliées par k sans son signe. Aires : multipliées par k².', `Dans un repère orthonormé, la longueur AB se calcule avec Pythagore.`],
        'Homothétie de rapport −3 avec AB = 2 cm. Calculer A′B′.', ['Le rapport est −3 : sans son signe, c’est 3.', 'A′B′ = 3 × 2 = 6 cm.'],
        'Une longueur n’est jamais négative : le signe de k indique seulement le côté où se trouve l’image.')] }
  };

  /* Vidéos : simples liens vers la chaîne YouTube officielle d'Yvan Monka
     (maths-et-tiques), rien n'est copié ni intégré. Une entrée par partie, dans
     l'ordre des parties ; null quand aucune vidéo ne correspond bien.
     Liens, titres et auteur vérifiés le 1er janvier 2027. */
  const VIDEOS = {
    deci: [["fr5GemewG4Q", "Comparer les nombres décimaux - Sixième"], ["4YQi_icWTTI", "Poser une multiplication - Sixième"], ["KvYvKm70y00", "Arrondir un nombre - Sixième"]],
    calc: [["eWG8Fa3q-ZU", "Donner un ordre de grandeur d’un résultat - Calcul mental"], ["9L4lz1NMPoY", "Effectuer des additions et soustractions de nombres relatifs (1) - Cinquième"], ["TJH-fiwAt5s", "Effectuer des calculs avec des priorités (1) - Cinquième"], ["p_-4EYjsOiA", "Effectuer des calculs avec les nombres relatifs - Quatrième"]],
    frac: [["Q5nNel8scIw", "Calculer la fraction d’une quantité - Sixième"], ["lGShZVQlXMQ", "Effectuer des additions et soustractions de fractions (1) - Sixième - Cinquième"], ["7_hZWOoMBSA", "Effectuer des divisions de fractions - Quatrième"]],
    pui: [["4CEYTrvUP0I", "Calculer les puissances avec les nombres relatifs - Quatrième"], ["tzhNCpLRtCY", "Ecrire un nombre sous forme scientifique - Quatrième"], ["IKmReDkNGp8", "Effectuer des calculs de puissances (1) - Troisième"]],
    arith: [["BJDE6uOrmYQ", "EXERCICE : Appliquer les critères de divisibilité - Sixième"], ["jteZZBzyai8", "Déterminer tous les diviseurs d’un nombre - Cinquième"], ["BlGaIqNz_pk", "Décomposer un nombre en produits de facteurs premiers - Quatrième"], ["QoRWa45dQig", "Résoudre un problème de divisibilité - Troisième"]],
    litt: [["FOSVfFdDi7w", "Appliquer une formule (substitution) - Cinquième"], ["4PTioyfnmqc", "Développer et réduire une expression - Quatrième"], ["F78Sm4HCHxA", "LE COURS : Développements - Troisième"]],
    eq: [["xZCXVgGT_Bk", "Tester une égalité - Cinquième"], ["uV_EmbYu9_E", "Résoudre une équation (1) - Quatrième"], ["q3ijSWk1iF8", "Mettre un problème en équation - Quatrième"], ["APj1WPPNUgo", "Résoudre une équation-produit - Troisième"]],
    prop: [["Qy2ppBOEax4", "Appliquer une situation de proportionnalité (1) - Sixième"], ["LMwUa5oV1fw", "Partager une quantité dans un ratio donné - Quatrième"], ["2UDYG_hRCU4", "Appliquer la règle de la 4e proportionnelle - Quatrième"], ["1UV378tA_Hg", "LE COURS : Pourcentages - Troisième"]],
    fonc: [["E4SY8_L-DTA", "LE COURS : Notion de fonction - Troisième - Seconde"], ["n5_pRx4ozIg", "LE COURS : Fonctions affines - Troisième - Seconde"]],
    stat: [["aEPTqT8aAc0", "Lire un DIAGRAMME EN BARRES - Sixième"], ["h0urYAnMUNI", "Calculer une moyenne - Cinquième"], ["tf9fFDacKAQ", "Déterminer une MÉDIANE dans une liste de valeurs - Quatrième"], ["JicN3egTNPg", "Calculer une étendue - Troisième"]],
    proba: [["a9Mb5v7Z4Mw", "Effectuer des calculs de probabilités très simples - Sixième - Cinquième"], ["S6HpRIVaL5U", "Calculer la probabilité d’un évènement contraire - Quatrième"], ["5DGQ-49xzgI", "Calculer une probabilité à l’aide d’un tableau à double entrée (2 épreuves) - Troisième"]],
    aire: [["7tU_9CAcjJI", "LE COURS : Périmètres - Sixième"], ["eJ8BSaTIpYU", "Calculer le volume d’un cylindre - Cinquième"], ["RzIJ5Fq2fiU", "Calculer le volume d’une PYRAMIDE ou d’un CÔNE - Quatrième"], ["YQF7CBY-uEk", "Calculer l’aire et le volume d’une boule - Troisième"]],
    conv: [["ZV7VG7NzDwE", "Convertir les unités de temps - Sixième"], ["-nKF5P_xxyQ", "Utiliser une échelle - Cinquième"], ["1t6fCpwVT6o", "Effectuer des calculs de vitesse - Quatrième"], ["LIbVWVN5J9w", "Comprendre la masse volumique - Troisième"]],
    pyth: [["M9sceJ8gzNc", "Appliquer le théorème de Pythagore pour calculer une longueur (1) - Quatrième"], ["puXyHcU5Awg", "Appliquer l’égalité de Pythagore pour vérifier si un triangle est rectangle (1) - Quatrième"], ["NY75MafJJ3Y", "Calculer une longueur dans un solide - Troisième"]],
    thales: [["zP16D2Zrv1A", "Calculer une longueur à l’aide du théorème de Thalès (1) - Quatrième"], ["puuHhlf0jAQ", "LE COURS : Théorème de Thalès - Troisième"]],
    trigo: [["BscM5Iti3zI", "Calculer une longueur à l’aide de cosinus, sinus ou tangente (1) - Troisième"], ["md7hgVVKVI0", "Calculer un angle à l’aide de cosinus, sinus ou tangente (1) - Troisième"]],
    angles: [["9BKbMshCMZc", "Reconnaitre la NATURE des ANGLES (1) - Sixième"], ["x0UA6kbiDcM", "Calculer un angle dans un triangle (1) - Sixième / Cinquième"], ["v7XmtQhOP9I", "Utiliser les angles alternes-internes - Cinquième"], null],
    algo: [["pdtMUgnmRa4", "Apprendre à programmer avec SCRATCH #1"], null, null, ["7zL-41sUGnM", "SCRATCH au BREVET"]],
    transfo: [["Kt1VtKhlySA", "Reconnaître un AXE de SYMÉTRIE - Sixième"], ["-ZWAUCXmXB4", "LE COURS : Symétrie centrale - Cinquième"], ["SoVoMYDUgQY", "Déterminer l’image d’un point par une TRANSLATION - Quatrième"], ["rM73EdeggJM", "LE COURS : Les transformations Partie 2 (Homothéties) - Troisième"]]
  };
  for (const id in VIDEOS) VIDEOS[id].forEach((v, i) => { if (v) LECONS[id].parts[i].video = { url: 'https://www.youtube.com/watch?v=' + v[0], titre: v[1] }; });

  /* Parties à montrer : celles de la classe choisie (et des classes d'avant si
     l'élève l'a demandé), plus, à part, les rappels des classes précédentes. */
  function leconFor(id, classe, cumul) {
    const le = LECONS[id]; if (!le) return null;
    const i = B.CLASSES.indexOf(classe), rang = x => B.CLASSES.indexOf(x.cls);
    if (i < 0 || cumul) return { but: le.but, parts: le.parts.filter(x => i < 0 || rang(x) <= i), rappels: [] };
    const parts = le.parts.filter(x => rang(x) === i), rappels = le.parts.filter(x => rang(x) < i);
    return parts.length ? { but: le.but, parts, rappels } : { but: le.but, parts: rappels, rappels: [] };
  }
  B.LECONS = LECONS; B.leconFor = leconFor;
})(typeof window !== 'undefined' ? window : globalThis);
