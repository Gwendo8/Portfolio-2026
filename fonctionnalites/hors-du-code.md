# Hors du code

Statut : faite — photo ping-3 et inventaire en images (forme B « images 1 ») codés et validés par l'utilisatrice, textes EN compris (2026-12-17).

- Bouton « Prenez la raquette » (`BoutonRaquette variante="panneau"`, ouvre le mini-jeu, voir [mini-jeu.md](mini-jeu.md)) : dans `BeyondSection.jsx`, sous les chiffres du ping (après le club), avant l'inventaire.
- `client/src/components/beyond/BeyondSection.jsx` (photo scotchée avec `.scotch-photo`, panneau « quêtes annexes », inventaire) et `StatBox.jsx` (case de chiffre, `dl`), `HobbyCase.jsx` (case d'inventaire : image en fond sous voile, nom blanc, étiquette animé/jeu ; 4 colonnes dès 1021 px, 2 en dessous) ; chiffres, club et liste `LOISIRS` (nom, type, image, cadrage) : `client/src/data/horsDuCode.js` ; textes : `t.hors` ; photo : `client/public/img/ping-3.jpg` ; images : `client/public/img/loisir-*.jpg` (osu! sans zoom).
