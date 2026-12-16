# portfolio — client

React + Vite + Tailwind CSS, navigation avec React Router.

## Lancer

```bash
npm install
npm run dev            # http://localhost:5173
```

## Scripts

| Script                  | Rôle                                                  |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Serveur de développement                              |
| `npm run build`         | Version de production dans `dist/`                    |
| `npm test`              | Tests (Vitest + Testing Library)                      |
| `npm run test:coverage` | Tests + rapport de couverture (lignes jamais testées) |
| `npm run lint`          | Vérifie le code (ESLint)                              |

## Organisation (`src/`)

Le code est rangé **par type, puis par domaine** (un domaine = un sujet : `projects`, `career`…). Le portfolio n'a pas d'API : pas de dossier `services/`.

| Dossier                 | Rôle                                                          |
| ----------------------- | ------------------------------------------------------------- |
| `pages/<domaine>/`      | Une page = un écran, branché dans `router.jsx`                |
| `components/<domaine>/` | Morceaux d'interface réutilisables (`layout/` = cadre commun) |
| `hooks/<domaine>/`      | Logique React réutilisable (état, effets)                     |
| `test/`                 | Configuration des tests                                       |

Les tests sont à côté du fichier testé : `HomePage.jsx` → `HomePage.test.jsx`.

## Règles

- Chaque couche a un seul rôle : **hooks** = état et effets, **composants et pages** = affichage.
- Chaque page a un test d'accessibilité : `expectNoA11yViolations(container)` (`src/test/axe.js`).
- Les variables `VITE_*` sont visibles par tout le monde dans le navigateur : aucun secret dedans.
- Le style se fait avec les classes Tailwind, pas de fichiers CSS par composant.
