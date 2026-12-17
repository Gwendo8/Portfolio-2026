# Audit

Statut : faite — rapport `AUDIT.md` (2026-12-17) ; les 3 importants et les 6 mineurs corrigés le jour même (choix de l'utilisatrice : tout corriger, icône = balle de ping orange).

- `AUDIT.md` : 0 critique, 3 importants (aperçu du lien vide, icône d'onglet manquante, e2e bloqués par le serveur de dev), 6 mineurs, 4 suggestions (restent ouvertes : images en WebP, menu en téléphone, React Router, mesure PageSpeed après la mise en ligne).
- Fichiers des corrections : `client/index.html` (titre, description et balises d'aperçu en dur, icônes), `client/public/og-image.png` (aperçu 1200 × 630, capture de l'accueil), `client/public/favicon.svg` et `apple-touch-icon.png` (balle de ping orange), `client/public/robots.txt`, `client/public/_headers` (en-têtes de sécurité Cloudflare) ; couleurs fixes en variables dans `client/src/index.css` (`--reflet-balle`, `--balle-blanche`, `--cadre-tel`, `--voile-inventaire-fond`, `--voile-inventaire`), utilisées par `client/src/styles/contact.css` (reflet et balles blanches de la pile), `cartes.css`, `parcours.css` et `HobbyCase.jsx` ; noms accessibles des cartes (« <nom>… retourner la carte ») : `ProjectCard.jsx`, tests `ProjectCard.test.jsx` et `ProjectsSection.test.jsx`, `e2e/projets.spec.js`.
- Tests de bout en bout : `e2e/robustesse.spec.js` ; `playwright.config.js` lance la version construite.
