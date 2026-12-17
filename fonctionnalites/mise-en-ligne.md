# Mise en ligne (Cloudflare Workers, gwendo.fr)

Statut : faite (2026-12-17) — en ligne sur https://gwendo.fr ; faite à la main, ia-kit n'a pas de commande pour Cloudflare.

- `client/wrangler.jsonc` : réglages de mise en ligne, écrits pour **Cloudflare Workers** (site statique, sans code serveur) : nom `portfolio`, publication du dossier `client/dist/` construit par `npm run build`, une adresse inconnue renvoie `index.html` (`not_found_handling: single-page-application`, la page introuvable de React s'affiche). `client/public/_headers` est aussi lu par Workers.
- Réglages côté Cloudflare (tableau de bord, pas dans le code) : projet Workers `portfolio` relié au dépôt GitHub `Gwendo8/Portfolio-2026`, branche `main`, Path `/client`, Build `npm run build`, Deploy `npx wrangler deploy`, Preview builds activés. Adresse provisoire : `portfolio.gwendolinedardari7.workers.dev`. Domaine personnalisé : `gwendo.fr` seul.
- Mise à jour du site : chaque `git push` sur `main` reconstruit et republie le site.

## Décisions

- **Cloudflare Pages plutôt que le serveur maison** (2026-12-16) : un portfolio doit rester en ligne même si le mini PC s'arrête, et n'a besoin d'aucun serveur.
- **Cloudflare Workers plutôt que Pages** (2026-12-17, choix de l'utilisatrice) : Cloudflare présente désormais Pages comme « legacy » ; Workers évite une migration future, pour le prix d'un petit fichier `client/wrangler.jsonc`.
- **`gwendo.fr` sans `www`** (2026-12-17, choix de l'utilisatrice) : `www.gwendo.fr` n'est pas branché (pas de renvoi), après rappel qu'un visiteur qui le tape tombe sur une erreur.
