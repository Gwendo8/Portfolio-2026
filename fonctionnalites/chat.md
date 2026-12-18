# Chat « posez-moi une question »

Statut : design validé par l'utilisatrice (2026-12-18), décrit dans `DESIGN.md` (composant « Chat « posez-moi une question » » et ligne « Chat : balles « elle écrit » » des animations) ; questions et réponses validées (FR et EN, 2026-12-18) ; prochaine étape : coder.

Idée « plus tard » du cahier des charges : des questions préparées (personnalité, ping, loisirs) avec les réponses écrites par Gwendoline, sans IA qui répond en direct.

## Fichiers

- `DESIGN.md` : la référence pour coder. Balle fermée (58 px, « ? », fixée en bas à droite sur toutes les sections), mot « Une question ? » qui disparaît après quelques secondes, case de manga ouverte (plein écran sous l'en-tête sous 860 px, 380 × 390 px au-dessus de la balle en ordinateur), messages en bulles (Gwendoline à gauche, visiteur à droite en or), trois balles « elle écrit » environ 0,8 s avant chaque réponse, questions en pilules qui disparaissent une fois posées, mention « pas une IA » fixe. Accessibilité : fenêtre `dialog`, focus dans la case à l'ouverture, Échap ferme et rend le focus à la balle, messages annoncés (`aria-live="polite"`). Mouvement réduit : balles « elle écrit » immobiles.
- `design/variantes/chat-bulle.html` : en tête, le mélange retenu (fermé : balle de ping orange avec « ? » en bas à droite, mot « Une question ? » à l'arrivée ; ouvert : case de manga, plein écran sous l'en-tête en téléphone, au-dessus de la balle en ordinateur, la balle refermant le chat). Puis les 3 formes d'origine (A balle de service en bas à droite, B bulle de manga qui se réduit en lisant, C bouton dans l'en-tête), en téléphone à 320 px (fermé et ouvert) et en ordinateur, clair et sombre. Les questions et réponses de la page sont les textes validés.
- `design/inspirations/chat/` : captures et `sources.md` de la recherche d'inspiration.

## Questions et réponses

Validées par l'utilisatrice (2026-12-18), dans cet ordre. À recopier dans `fr.js` / `en.js` au codage (ce tableau sert de référence jusque-là).

| #   | Français                                                                                                                                                                                          | English                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Trois mots pour vous décrire ?** Sportive, drôle, et un peu geek sur les bords 🤓                                                                                                               | **Three words to describe you?** Sporty, funny, and a bit of a geek 🤓                                                                                                                       |
| 2   | **Le ping, depuis quand ?** J'ai commencé à 7 ans 🏓 Vers 14 ans, j'ai fait une pause de 5 ans, puis j'ai repris.                                                                                 | **Table tennis, since when?** I started at 7 🏓 Around 14, I took a 5-year break, then came back to it.                                                                                      |
| 3   | **Votre animé préféré, et pourquoi ?** Naruto ! J'aime vraiment le passé des personnages et ce qu'il fait ressortir : les liens entre eux, surtout l'amitié et la haine entre Naruto et Sasuke 🍥 | **Favourite anime, and why?** Naruto! I really love the characters' pasts and what they bring out: the bonds between them, especially the friendship and hatred between Naruto and Sasuke 🍥 |
| 4   | **Une chose qu'on ne devinerait pas sur vous ?** Je tricote super bien 🧶                                                                                                                         | **Something people wouldn't guess about you?** I'm really good at knitting 🧶                                                                                                                |
| 5   | **Café ou thé ?** Ni l'un ni l'autre : chocolat chaud. Encore une enfant 😄                                                                                                                       | **Coffee or tea?** Neither: hot chocolate. Still a kid at heart 😄                                                                                                                           |
| 6   | **Si vous n'étiez pas développeuse ?** Architecte d'intérieur, peut-être ! Plus jeune, c'est le métier dont je rêvais : créer de beaux intérieurs 🏡                                              | **If you weren't a developer?** An interior designer, maybe! When I was younger, that was my dream job: creating beautiful interiors 🏡                                                      |

Restent à traduire au codage : le message d'accueil (« Bonjour ! Choisissez une question en bas, je vous réponds. »), le sous-titre (« je réponds tout de suite »), « Une question ? », la mention « pas une IA » et les noms accessibles.

## Décisions

- **But du chat : faire connaissance** (choix de l'utilisatrice, 2026-12-18) : les questions portent sur sa personnalité et sa vie de tous les jours, pas sur son parcours ni ses compétences (déjà sur le site).
- **Une bulle visible partout, pas de nouvelle section** (choix de l'utilisatrice) : la page est déjà longue, et une bulle se reconnaît tout de suite comme un chat.
- **Mélange retenu : balle de ping fermée, case de manga ouverte** (choix de l'utilisatrice, 2026-12-18, à partir des formes A et B) ; c'est son choix de design, sans autre raison à noter (2026-12-18).
- **6 questions, un ou deux emojis par réponse au plus** (choix de l'utilisatrice, 2026-12-18) : un lecteur d'écran lit chaque emoji à voix haute.
- **Le chat dit clairement qu'il n'y a pas d'IA** (« Réponses écrites à l'avance par moi, pas par une IA »), pour ne pas tromper un recruteur.

## Pièges

- Forme C : à 320 px, un bouton « Question ? » en toutes lettres fait déborder l'en-tête de 45 px (mesuré) ; en téléphone, il se réduit à « ? ».
