# Menu des sections (en-tête)

Statut : fait, validé par l'utilisatrice en téléphone et en ordinateur (2026-12-18). En ordinateur, les liens des sections sont dans la barre de l'en-tête ; sous 860 px, ce sont les « intercalaires », une rangée d'onglets de carnet sous la barre (forme A de `design/variantes/menu-telephone.html`, choisie par l'utilisatrice). Répond à la suggestion S-2 de l'audit.

## Fichiers

- `client/src/components/layout/Header.jsx` : en-tête collé ; branche le menu et la section active.
- `client/src/components/layout/MenuSections.jsx` : un seul `<nav>` pour les deux largeurs (un lecteur d'écran n'entend pas deux fois la liste) ; marque l'onglet actif avec `aria-current` et fait glisser la rangée pour le centrer (saut sans glissement avec `prefers-reduced-motion`).
- `client/src/styles/intercalaires.css` : apparence des liens (barre) et des onglets (sous 860 px : deuxième ligne de l'en-tête, glisse au doigt, fondu sur les bords, onglet actif en or qui monte de 3 px).
- `client/src/hooks/layout/useSectionActive.js` : suit le défilement et renvoie la section en cours (null dans l'accueil).
- `client/src/utils/sectionActive.js` : le calcul (dernière section passée au-dessus de la ligne de lecture, à 35 % de la hauteur de la fenêtre ; en bas de page, la dernière section).
- `client/src/index.css` : `scroll-padding-top` de 118 px sous 860 px (en-tête sur deux lignes), 72 px au-dessus.
- Tests : `Header.test.jsx`, `useSectionActive.test.jsx`, `sectionActive.test.js` ; e2e `e2e/menu.spec.js` (onglet « Contact » en téléphone, aucun débordement à 320 px, en-tête d'une ligne en ordinateur) et `e2e/robustesse.spec.js` (chaque lien amène à sa section, titre sous l'en-tête, en ordinateur et en téléphone).

## Décisions

- En ordinateur aussi, le lien de la section en cours est surligné en or (demande de l'utilisatrice), comme l'onglet actif en téléphone.
- Toucher un onglet fait défiler en douceur (`scroll-behavior: smooth` existant).
