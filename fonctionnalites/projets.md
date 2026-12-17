# Projets (cartes à retourner + autres projets)

Statut : faite (bloc 2) — textes EN validés par l'utilisatrice (2026-12-17).

- `client/src/components/projects/` : `ProjectsSection.jsx` (grille), `ProjectCard.jsx` (face avant = bouton, dos = description et lien ; face cachée `inert` ; Échap ramène à l'avant), `ProjectVisual.jsx` (`duo`, `ecrans`, `logo`), `OtherProjects.jsx` ; hook `client/src/hooks/projects/useFlipCard.js` (état et déplacement du focus) ; CSS de la 3D et des visuels : `client/src/styles/cartes.css` (importé par `index.css`).
- Données (années, liens, images) : `client/src/data/projets.js` ; textes : `t.projets` dans `fr.js` / `en.js`.
- Images : `client/public/img/` (9 captures + `claude.png`). Test e2e : `e2e/projets.spec.js` (retourner à la souris et au clavier, lien en anglais, lien d'évitement).

## Décisions

- **Mascotte Claude Code** (2026-12-16) : usage autorisé, confirmé par l'utilisatrice.

## Pièges

- **Retournement des cartes** : la face qui apparaît doit être visible tout de suite (`transition: visibility 0s`), sinon le focus donné à « Retourner » échoue ; seule la face qui se cache attend la fin du demi-tour (0,3 s). En plus, `inert` sur la face cachée.
