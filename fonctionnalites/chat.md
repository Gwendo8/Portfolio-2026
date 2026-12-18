# Chat « posez-moi une question »

Statut : fait, validé par l'utilisatrice en téléphone et en ordinateur (2026-12-18), en ligne sur gwendo.fr.

Idée « plus tard » du cahier des charges : des questions préparées (personnalité, ping, loisirs) avec les réponses écrites par Gwendoline, sans IA qui répond en direct.

## Fichiers

- `client/src/components/layout/Layout.jsx` : monte `<ChatWidget />` après `<main>` : le chat est sur toutes les pages et toutes les sections.
- `client/src/components/chat/ChatWidget.jsx` : la balle (« ? » fermée, « × » ouverte), le mot « Une question ? » et la case ; relie les hooks.
- `ChatPanneau.jsx` : la case ouverte (dialog, en-tête, conversation en `aria-live="polite"`, pilules, ligne de fin et lien « Écrivez-moi » une fois les 6 questions posées, mention « Réponses écrites par moi, à l'avance. »). `Message.jsx` : une bulle. `ElleEcrit.jsx` : les 3 balles.
- `client/src/hooks/chat/useChat.js` : état (ouvert, numéros des questions posées, nombre de réponses arrivées) ; une réponse à la fois, 0,8 s chacune. `useMotAccueil.js` : le mot visible 5 s ou jusqu'à l'ouverture. `useChatPage.js` : Échap, verrou de la page et hauteur de l'en-tête (`--haut-entete`), fermeture au clic sur un lien de l'en-tête (téléphone).
- `client/src/styles/chat.css` : position fixe, case (trame, ombre dure), animation « elle écrit », mouvement réduit, bascule téléphone / ordinateur à 860 px.
- Textes : bloc `chat` de `client/src/i18n/fr.js` et `en.js` (les 6 questions sont un tableau `{ q, r }`).
- Tests : `useChat.test.jsx`, `useMotAccueil.test.jsx`, `ChatWidget.test.jsx` (ouverture, focus, Échap, question et réponse, conversation gardée et retraduite, fin, menu en téléphone, axe) ; e2e `e2e/chat.spec.js` (parcours « Café ou thé ? » puis Échap ; 320 px sans débordement ni recouvrement par la balle ; en bas de page la balle ne cache aucun lien).
- Références de design : `DESIGN.md` (composant « Chat »), `design/variantes/chat-bulle.html`, `design/inspirations/chat/`.

## Fonctionnement

- Ouvrir : clic sur la balle ; fermer : la balle (« × ») ou Échap (le focus revient sur la balle) ; pas de bouton « Fermer », qui ferait doublon avec la balle (choix de l'utilisatrice, 2026-12-18). Le focus entre sur le titre de la case.
- Ordinateur : case non modale de 440 × 600 (moins haute si l'écran est petit) au-dessus de la balle, page utilisable derrière. Téléphone (≤ 860 px) : plein écran sous l'en-tête, page bloquée (`html.chat-ouvert`), un clic sur un onglet du menu ou sur la signature ferme le chat.
- La conversation est gardée à la fermeture et au changement de langue (on stocke des numéros de questions, pas des textes), perdue au rechargement.
- Après les 6 questions : ligne de fin et lien « Écrivez-moi » vers `#contact`, qui ferme le chat.

## Questions et réponses

Validées par l'utilisatrice (2026-12-18), dans cet ordre. Recopiées dans `fr.js` / `en.js` (bloc `chat.questions`).

| #   | Français                                                                                                                                                                                          | English                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Trois mots pour vous décrire ?** Sportive, drôle, et un peu geek sur les bords 🤓                                                                                                               | **Three words to describe you?** Sporty, funny, and a bit of a geek 🤓                                                                                                                       |
| 2   | **Le ping, depuis quand ?** J'ai commencé à 7 ans 🏓 Vers 14 ans, j'ai fait une pause de 5 ans, puis j'ai repris.                                                                                 | **Table tennis, since when?** I started at 7 🏓 Around 14, I took a 5-year break, then came back to it.                                                                                      |
| 3   | **Votre animé préféré, et pourquoi ?** Naruto ! J'aime vraiment le passé des personnages et ce qu'il fait ressortir : les liens entre eux, surtout l'amitié et la haine entre Naruto et Sasuke 🍥 | **Favourite anime, and why?** Naruto! I really love the characters' pasts and what they bring out: the bonds between them, especially the friendship and hatred between Naruto and Sasuke 🍥 |
| 4   | **Une chose qu'on ne devinerait pas sur vous ?** Je tricote super bien 🧶                                                                                                                         | **Something people wouldn't guess about you?** I'm really good at knitting 🧶                                                                                                                |
| 5   | **Café ou thé ?** Ni l'un ni l'autre : chocolat chaud. Encore une enfant 😄                                                                                                                       | **Coffee or tea?** Neither: hot chocolate. Still a kid at heart 😄                                                                                                                           |
| 6   | **Si vous n'étiez pas développeuse ?** Architecte d'intérieur, peut-être ! Plus jeune, c'est le métier dont je rêvais : créer de beaux intérieurs 🏡                                              | **If you weren't a developer?** An interior designer, maybe! When I was younger, that was my dream job: creating beautiful interiors 🏡                                                      |

Les autres textes du chat (accueil, sous-titre, mention, noms accessibles, fin) sont dans le bloc `chat` de `fr.js` / `en.js`.

## Décisions

- **But du chat : faire connaissance** (choix de l'utilisatrice, 2026-12-18) : les questions portent sur sa personnalité et sa vie de tous les jours, pas sur son parcours ni ses compétences (déjà sur le site).
- **Une bulle visible partout, pas de nouvelle section** (choix de l'utilisatrice) : la page est déjà longue, et une bulle se reconnaît tout de suite comme un chat.
- **Mélange retenu : balle de ping fermée, case de manga ouverte** (choix de l'utilisatrice, 2026-12-18, à partir des formes A et B) ; c'est son choix de design, sans autre raison à noter (2026-12-18).
- **6 questions, un ou deux emojis par réponse au plus** (choix de l'utilisatrice, 2026-12-18) : un lecteur d'écran lit chaque emoji à voix haute.
- **Mention « Réponses écrites par moi, à l'avance. »** (choix de l'utilisatrice, 2026-12-18) : elle suffit à montrer qu'aucune IA ne répond, sans le dire en toutes lettres.

## Pièges

- Le mini-jeu cache la balle du chat : `ChatWidget` ne rend rien tant que `useJeu().ouvert`, et ferme un chat resté ouvert (conversation gardée).
- En téléphone, la page est bloquée par `overflow: hidden` sur `html` **seulement** (corrigé 2026-12-18) : avec `body` aussi, l'en-tête collé quittait l'écran quand la page était défilée et la case sortait de l'écran. Test : `e2e/chat.spec.js` (page défilée).

- Forme C : à 320 px, un bouton « Question ? » en toutes lettres fait déborder l'en-tête de 45 px (mesuré) ; en téléphone, il se réduit à « ? ».
- En téléphone, la balle (58 px) est posée sur le coin bas droit de la case : la mention garde 76 px de haut et 84 px de marge à droite pour que ni elle ni la dernière pilule ne passent dessous. La conversation garde 120 px au moins ; si les pilules sont trop hautes (écran bas), c'est leur liste qui défile.
- Case d'ordinateur agrandie de 380 × 390 à 440 × 600 à la demande de l'utilisatrice (2026-12-18) : à 390 px de haut, on ne voyait ni la question ni la réponse en entier.
- Le test de la mention mesure le texte (`Range`) et non le bloc, car le bloc garde volontairement la place de la balle.
- `useChat` : les réponses s'enchaînent par un effet (une minuterie par réponse) ; dans un test, avancer le temps réponse par réponse.
