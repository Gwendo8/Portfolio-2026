# Portfolio — Gwendoline Dardari

Mon portfolio de développeuse, pour les recruteurs : mes projets, ma spécialité en agents IA, mon parcours, et ce que je fais hors du code (tennis de table, animés, jeux vidéo). En français et en anglais. En ligne à l'adresse [gwendo.fr](https://gwendo.fr).

**Stack** : React + Vite + Tailwind, sans serveur. Hébergé sur Cloudflare Workers : chaque envoi sur `main` remet le site à jour.

## Démarrer

Prérequis : Node.js 24 (voir `.nvmrc`). Pas de base de données ni de variables d'environnement.

```bash
npm install                 # à la racine (outils de formatage et de tests)
cd client && npm install
npm run dev                 # → http://localhost:5173
```

Tests : `npm test` dans `client/`, `npm run test:e2e` à la racine (parcours dans Chrome).

## Pour aller plus loin

- `CAHIER-DES-CHARGES.md` : le besoin et le contenu prévu.
- `PROJET.md` : l'état du projet, les décisions et les pièges.
