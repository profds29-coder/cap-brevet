# Cap Brevet Maths

Application gratuite de révision des mathématiques du collège, de la 6e à la 3e, et de préparation au brevet.
Elle marche sur téléphone et sur ordinateur, s'installe comme une appli et fonctionne **sans connexion** une fois ouverte une première fois.

**Adresse :** https://profds29-coder.github.io/cap-brevet/

## Ce qu'on y trouve
- 19 notions du programme, 269 modèles de questions tirées au hasard, 4 niveaux par notion.
- Le choix de la classe (6e, 5e, 4e, 3e ou tout le programme) : l'élève ne révise que les notions de sa classe, avec l'option de revoir aussi celles des classes d'avant.
- La révision du jour (6 questions).
- L'épreuve d'automatismes : 15 questions, 20 minutes, sur 6 points.
- L'épreuve de problèmes : 1 h 40, sur 14 points, avec erreur reportée.
  73 modèles d’exercices (géométrie, pourcentages, statistiques, fonctions, probabilités, tâche ouverte).
- Le brevet blanc complet sur 20, avec option tiers-temps.
- Après chaque erreur : une explication en mots simples et un rappel de cours avec un exemple.
- Les progrès par notion.

## Données personnelles
Aucun compte, seulement un pseudo. Tout reste **dans le navigateur de l'appareil** : rien n'est envoyé sur Internet.
Pour changer d'appareil ou par sécurité, utiliser **Réglages → Code de sauvegarde**.

## Installer l'appli
- **Android (Chrome)** : ouvrir l'adresse, menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **iPhone (Safari)** : ouvrir l'adresse, bouton Partager → « Sur l'écran d'accueil ».
- **Ordinateur (Chrome ou Edge)** : icône d'installation à droite de la barre d'adresse.

## Pour la personne qui modifie le code
- Le code est dans `src/` : `moteur.js` (correction), `notions.js` (questions), `banque-plus.js` (questions ajoutées chaque semaine), `niveaux.js` (questions de 6e et classe de chaque modèle de question), `lecons.js` (leçons par notion et par classe), `problemes.js` (épreuve de problèmes), `problemes-plus.js` (exercices ajoutés chaque semaine), `explications.js` (explication des erreurs et rappels de cours), `app.js` (écrans), `style.css` et `extra.css`.
- `sh build.sh` reconstruit le dossier `docs/`, qui est le site publié par GitHub Pages (avec le fichier `sw.js` qui garde l'appli hors connexion ; sa version change toute seule à chaque construction).
- Tests : `node tests/test-moteur.js`, `node tests/test-banque.js`, `node tests/test-problemes.js`, `node tests/test-niveaux.js`, `node tests/test-lecons.js`, `node tests/test-explications.js`.
- Chaque nouveau modèle de question doit avoir un rappel de cours : une ligne dans `RAPPELS` (ou `RAPPELS_PB` pour un problème) de `src/explications.js`. `test-explications.js` le vérifie.
- Chaque nouveau modèle de question doit avoir une classe : un champ `cls: '4e'` (ou `cls: { 1: '4e', 3: '3e' }` selon le niveau), ou une ligne dans le tableau `CLASSES` de `src/niveaux.js`. `test-niveaux.js` le vérifie.
- Polices libres (SIL Open Font License) copiées dans `pwa/fonts/` : Atkinson Hyperlegible et Bricolage Grotesque.
