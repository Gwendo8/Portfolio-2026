# Accueil

Statut : faite (bloc 1) ; carte de joueuse (mélange A) ajoutée et validée par l'utilisatrice (2026-12-17) ; bouton « Prenez la raquette » ajouté sous la photo (2026-12-18, à regarder par l'utilisatrice).

- `client/src/components/home/HeroSection.jsx` (+ test), `PlayerCard.jsx` (carte de joueuse : 4e case, cadre or, photo `client/public/img/ping.jpg`, badge du classement en haut à gauche ; chiffres et club repris de `data/horsDuCode.js` ; textes `t.hero.carte*` et `t.hors.rang`), `client/public/img/portrait.jpg`, `client/src/pages/home/HomePage.jsx` (assemble les sections), `e2e/accueil.spec.js`.
- Blocs 2 et 3 : `HomePage.jsx` affiche pour l'instant les 5 autres sections vides (`Section` : ancre, h2, chapeau, textes dans `t.sections`). Pour une section, remplacer son entrée de `SECTIONS_A_VENIR` par son composant. Le menu pointe déjà sur les ancres `#projets`, `#ia`, `#parcours`, `#hors`, `#contact`.

- Carte de joueuse et mini-jeu : `PlayerCard.jsx` contient `BoutonRaquette variante="carte"` (sous la photo, avant la légende) ; la photo est moins haute (2/1 sous 761 px, `min-h-[110px]` en ordinateur). Détail du jeu : [mini-jeu.md](mini-jeu.md).

## Décisions

- **Phrase d'accroche « deux faces »** (2026-12-18, choix de l'utilisatrice, notée aussi dans `CAHIER-DES-CHARGES.md`) : « Deux faces : le code avec mes agents IA, et le tennis de table. » / « Two sides: coding with my AI agents, and table tennis. » (`t.hero.accroche` de `fr.js` / `en.js`). Elle reprend les deux faces du site (code et ping) ; la description du site (`client/index.html`, `meta.description`) la reprend.

- **Portrait en entier** (2026-12-16, demande de l'utilisatrice) : la photo est verticale ; dans l'accueil elle occupe une case haute sur toute la hauteur (ordinateur) ou au format 4/5 (téléphone), pour ne jamais couper la tête.
- **Ping dès l'accueil : mélange A** (2026-12-17, choix de l'utilisatrice) : une 4e case de manga à côté de la bulle, en carte de joueuse (cadre or, photo au service, badge « 280e française » en haut à gauche pour ne pas cacher le visage, « Tennis de table · SAV TT Verdun · 1653 pts »). Le portrait reste sans cadre. Sur téléphone, la carte vient après la bulle (validé). Droits des photos du club : confirmés par l'utilisatrice. La photo au service passe dans l'accueil ; « Hors du code » prendra une autre photo, pour éviter le doublon.
