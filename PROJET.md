# PROJET.md — Portfolio

Document vivant du projet : fonctionnalités et leurs fichiers, décisions, pièges, journal. Le besoin validé est dans `CAHIER-DES-CHARGES.md`.

## Fonctionnalités

Statuts : à faire / en cours / faite.

### Socle client (squelette)

Statut : faite

- `client/` : squelette ia-kit (React, Vite, Tailwind, React Router, Vitest, ESLint), adapté à un site sans API.
- `client/src/pages/home/HomePage.jsx` : page provisoire ; `client/src/components/layout/Layout.jsx` : cadre commun ; `client/src/router.jsx`.
- Tests de bout en bout : `playwright.config.js` (lance seulement le front), `e2e/accueil.spec.js`.

### Design

Statut : à faire — `DESIGN.md` et maquettes Figma.

### Langues FR / EN

Statut : à faire

### Accueil

Statut : à faire

### Projets (cartes à retourner + autres projets)

Statut : à faire

### Ma spécialité IA

Statut : à faire

### Parcours (balle de ping)

Statut : à faire

### Hors du code

Statut : à faire

### Contact

Statut : à faire

### Mise en ligne (Cloudflare Pages, gwendo.fr)

Statut : à faire — à la main, ia-kit n'a pas de commande pour Cloudflare Pages.

## Décisions

- **Front seul** (2026-12-16) : pas de base ni d'API, le contenu est écrit dans le projet. Étapes : design → front → audit (pas de `bdd` ni de `back`).
- **Squelette adapté** (2026-12-16) : retirés du modèle ia-kit les morceaux liés à une API (`services/`, `hooks/health/`, `utils/errorMessage.js`, proxy `/api` de Vite, `.env.example`, préparation de la base de test pour Playwright).
- **Cloudflare Pages plutôt que le serveur maison** (2026-12-16) : un portfolio doit rester en ligne même si le mini PC s'arrête, et n'a besoin d'aucun serveur.
- **FR + EN dès la V1** (2026-12-16) : candidatures possibles au Luxembourg.
- **Qui fait quoi** (2026-12-16) : design et audit faits dans la conversation principale (même modèle Opus que leurs agents) ; front confié à l'agent `front` (Sonnet) en 3 blocs ; sous-agents plutôt qu'équipe, un seul agent travaillant à la fois.
- `explorations/` et `.impeccable/` sont ignorés par Prettier ; `.impeccable/` (cache d'un outil local) n'est pas versionné.
- **Photos personnelles hors Git** (2026-12-16) : `explorations/photos/` est ignoré par Git (`.gitignore`) ; les photos d'origine restent en local et ne sont jamais publiées.

## Pièges

- Le modèle ia-kit `templates/client/README.md` a un titre `# **NOM_PROJET** — client` (Prettier a transformé `__NOM_PROJET__`) : le remplacement automatique du nom ne s'y fait pas. Corrigé à la main ici.

## Journal

- 2026-12-16 — Cadrage terminé, `CAHIER-DES-CHARGES.md` validé par l'utilisatrice ; plan validé (design, front en 3 blocs, audit, mise en ligne).
- 2026-12-16 — Squelette client posé (`/ia-kit:squelette-client portfolio mono`) et adapté à un site sans API ; lint, tests, build, Prettier et liste Playwright vérifiés.
- 2026-12-16 — `.gitignore` : `explorations/photos/` exclu du dépôt (photos personnelles gardées en local).

<!-- ia-kit:synchro arbre=f1960eec358934f01ffc2bea1fd9a46a63bc9f77 projet=f3c4d9fa83961a9233f8952b2b77d14f219b30ab : point de synchro des hooks ia-kit, ne pas modifier -->
