# Portfolio

Nouveau portfolio de Gwendoline Dardari, pour les recruteurs (France et Luxembourg). Une seule page qui défile : accueil, projets (cartes à retourner), spécialité IA, parcours (balle de ping qui suit le défilement), hors du code, contact. Français par défaut, anglais disponible (bouton FR/EN). Le besoin complet est dans `CAHIER-DES-CHARGES.md`.

**Stack** : React + Vite + Tailwind (`client/`), sans API ni base de données. Hébergement Cloudflare Pages, adresse `gwendo.fr`.

## Règles du projet

- Code, commentaires et documentation en français ; textes du site en français **et** en anglais, rangés à part du code (jamais de texte écrit en dur dans un composant).
- V1 simple d'abord : seuls deux effets (cartes à retourner, balle de ping). Les idées « plus tard » du cahier des charges attendent la mise en ligne de la V1.
- Chaque écran se vérifie en téléphone (dès 320 px) et en ordinateur.
- `explorations/` contient les pages d'essai et les photos d'origine : source d'inspiration, pas du code du site.
- Respecter l'organisation décrite dans `client/README.md`.

## Démarrer

```bash
cd client && npm run dev   # → http://localhost:5173
```

Autres commandes : `npm test`, `npm run lint`, `npm run build` (dans `client/`) ; `npm run test:e2e` et `npm run format` (racine).

## Carte du projet

PROJET.md décrit les fonctionnalités, les fichiers qui les composent, les décisions et les pièges. Avant de chercher dans le code pour modifier ou réparer une fonctionnalité, consulte sa section dans PROJET.md pour savoir directement quels fichiers ouvrir.
