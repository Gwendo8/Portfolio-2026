# Chat « posez-moi une question »

Statut : design validé par l'utilisatrice (2026-12-18), décrit dans `DESIGN.md` (composant « Chat ») ; prochaine étape : écrire les questions et réponses, puis coder.

Idée « plus tard » du cahier des charges : des questions préparées (personnalité, ping, loisirs) avec les réponses écrites par Gwendoline, sans IA qui répond en direct.

## Fichiers

- `design/variantes/chat-bulle.html` : en tête, le mélange retenu (fermé : balle de ping orange avec « ? » en bas à droite, mot « Une question ? » à l'arrivée ; ouvert : case de manga, plein écran sous l'en-tête en téléphone, au-dessus de la balle en ordinateur, la balle refermant le chat). Puis les 3 formes d'origine (A balle de service en bas à droite, B bulle de manga qui se réduit en lisant, C bouton dans l'en-tête), en téléphone à 320 px (fermé et ouvert) et en ordinateur, clair et sombre. Questions et réponses de la page : brouillon.
- `design/inspirations/chat/` : captures et `sources.md` de la recherche d'inspiration.

## Décisions

- **Une bulle visible partout, pas de nouvelle section** (choix de l'utilisatrice) : la page est déjà longue, et une bulle se reconnaît tout de suite comme un chat.
- **Le chat dit clairement qu'il n'y a pas d'IA** (« Réponses écrites à l'avance par moi, pas par une IA »), pour ne pas tromper un recruteur.

## Pièges

- Forme C : à 320 px, un bouton « Question ? » en toutes lettres fait déborder l'en-tête de 45 px (mesuré) ; en téléphone, il se réduit à « ? ».
