# Socle client (squelette)

Statut : faite

- `client/` : squelette ia-kit (React, Vite, Tailwind, React Router, Vitest, ESLint), adapté à un site sans API.
- `client/src/pages/home/HomePage.jsx` : page provisoire ; `client/src/components/layout/Layout.jsx` : cadre commun ; `client/src/router.jsx`.
- `client/src/main.jsx` : point d'entrée (langues, routeur) ; `client/src/pages/not-found/NotFoundPage.jsx` : page introuvable (FR et EN).
- Composants communs : `client/src/components/ui/Button.jsx` (lien en forme de bouton, plein ou trait), `client/src/components/ui/LienExterne.jsx` (nouvel onglet, annoncé aux lecteurs d'écran), `client/src/components/ui/Case.jsx`, `client/src/components/ui/Section.jsx`.
- Tests de bout en bout : `playwright.config.js` (lance seulement le front, dans sa version construite : `npm run build` puis `vite preview`), `e2e/accueil.spec.js`, `e2e/robustesse.spec.js` (parcours de l'audit).

## Décisions

- **Squelette adapté** (2026-12-16) : retirés du modèle ia-kit les morceaux liés à une API (`services/`, `hooks/health/`, `utils/errorMessage.js`, proxy `/api` de Vite, `.env.example`, préparation de la base de test pour Playwright).
- **Page 404 gardée** (2026-12-17) : aux couleurs du site, FR et EN, bouton vers l'accueil.

## Pièges

- Le modèle ia-kit `templates/client/README.md` a un titre `# **NOM_PROJET** — client` (Prettier a transformé `__NOM_PROJET__`) : le remplacement automatique du nom ne s'y fait pas. Corrigé à la main ici.
