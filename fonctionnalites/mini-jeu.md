# Mini-jeu de ping

Statut : codé par l'agent `front` (2026-12-18) : lint, 166 tests, build et 39 parcours e2e passent ; reste à regarder par l'utilisatrice (téléphone et ordinateur, clair et sombre).

Idée « plus tard » du cahier des charges, deuxième dans l'ordre choisi par l'utilisatrice (chat, mini-jeu, infra, CV).

## Décisions

- **Forme A** (choix de l'utilisatrice, 2026-12-18) : table vue de dessus, raquette qui suit le doigt ou la souris (flèches au clavier), dans une fenêtre ouverte par-dessus le site depuis un bouton « Prenez la raquette » ; plein écran sous l'en-tête en téléphone, case au centre en ordinateur. Les formes B (vue de côté) et C (jongles) sont écartées : leur dessin ne lui plaît pas.
- **Deux onglets dans la même fenêtre** (idée de l'utilisatrice) : « Échange » (sans fin, on compte les échanges, record gardé) et « Match » (premier à 5 points contre moi). Changer d'onglet remet la table à zéro.
- **Habillage « La table »** (choix de l'utilisatrice, 2026-12-18) : onglets en intercalaires, score sur une ligne. « Le marqueur de club » et « L'impact » sont écartés.
- **Vitesse** (retours de l'utilisatrice, 2026-12-18 : A devenait dur trop vite, puis le début était trop long et trop lent) : départ à 0,8 hauteur de table par seconde, +1,5 % à chaque frappe, plafond à 1,25 (réglages `VITESSE` du script) ; à l'échange, je renvoie d'abord vers le milieu, puis de plus en plus large. Mêmes réglages au match, dont la difficulté convient à l'utilisatrice. Validée en jouant par l'utilisatrice, échange et match (2026-12-18).
- **Bruit de la balle** (choix de l'utilisatrice, 2026-12-18) : une vraie frappe enregistrée, tirée de la vidéo YouTube « Table Tennis Sound Effect » (chaîne « Sound Effects », `x9BNz7M3A5g`) ; licence non indiquée, l'utilisatrice assure qu'on peut l'utiliser. Un « toc » chaque fois que la balle part d'une raquette (frappes et services), joué par Web Audio ; votre raquette est lue 6 % plus vite (un peu plus aiguë). Retenue par l'utilisatrice (2026-12-18) : la frappe n° 1 de la vidéo, coupée longue (0,45 s, 6 Ko, `design/variantes/sons/balle.mp3`), sans écho ; la version de 0,2 s était trop sèche et trop courte.
- **Bouton « Son »** (accord de l'utilisatrice, 2026-12-18) : dans l'en-tête de la fenêtre, entre le titre et la croix ; son **coupé par défaut** (mot « Son » barré), activé = fond or ; choix gardé dans le navigateur (`localStorage`, clé `mini-jeu-son`).
- **Bouton « Prenez la raquette » à deux endroits** (choix de l'utilisatrice, 2026-12-18) : sur la carte de joueuse de l'accueil (`client/src/components/home/PlayerCard.jsx`), sous la photo au service, en réduisant la hauteur de la photo pour lui faire place ; et dans « Hors du code », sous les chiffres du ping.
- **Bouton « à la raquette »** (choix de l'utilisatrice, 2026-12-18, forme 2 de `design/variantes/mini-jeu-bouton.html`) : bouton « trait » du site (fond blanc) avec une petite raquette rouge dessinée en CSS devant le texte ; survol or (menthe sur la carte, déjà or). Sur la carte : toute la largeur, en petit (14 px, environ 32 px de haut). Le bouton plein et l'étiquette scotchée sont écartés. Photo de la carte moins haute : 2/1 en téléphone (au lieu de 3/2), 110 px au plus bas en ordinateur (au lieu de 150).
- **Balle du chat cachée pendant le jeu** (choix de l'utilisatrice, 2026-12-18) : tant que la fenêtre du jeu est ouverte, la balle du chat n'est pas affichée.
- **Match** : ma raquette court à vitesse limitée vers l'endroit où je crois que la balle arrive, avec une erreur qui grandit avec la vitesse et quand on frappe du bord de la raquette : je peux donc rater. Service alterné tous les 2 points ; c'est à vous de servir (toucher, clic ou Espace, ou service tout seul après 2,5 s).

## Textes FR et EN

Validés par l'utilisatrice (2026-12-18). À ranger dans `fr.js` / `en.js` (clé `miniJeu`), jamais en dur dans un composant.

| Où                                                    | Français                                                                                                          | Anglais                                                                                              |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Bouton d'ouverture et titre de la fenêtre             | Prenez la raquette                                                                                                | Grab a paddle                                                                                        |
| Bouton Son                                            | Son                                                                                                               | Sound                                                                                                |
| Croix (nom accessible)                                | Fermer le jeu                                                                                                     | Close the game                                                                                       |
| Rangée d'onglets (nom accessible)                     | Choisir le jeu                                                                                                    | Choose a game                                                                                        |
| Onglets                                               | Échange · Match                                                                                                   | Rally · Match                                                                                        |
| Score de l'échange                                    | Échanges · Record                                                                                                 | Hits · Best                                                                                          |
| Score du match                                        | Vous · Moi · premier à 5                                                                                          | You · Me · first to 5                                                                                |
| Début de l'échange, titre                             | Tenez l’échange                                                                                                   | Keep the rally going                                                                                 |
| Début, texte en téléphone                             | Glissez le doigt pour renvoyer la balle. Je renvoie toujours ; ça accélère doucement.                             | Slide your finger to return the ball. I always send it back, and it slowly speeds up.                |
| Début, texte en ordinateur                            | Bougez la souris pour renvoyer la balle. Je renvoie toujours ; ça accélère doucement.                             | Move your mouse to return the ball. I always send it back, and it slowly speeds up.                  |
| Bouton de l'échange                                   | Servir                                                                                                            | Serve                                                                                                |
| Début du match, titre                                 | Premier à 5 points                                                                                                | First to 5 points                                                                                    |
| Début du match, texte                                 | Je peux rater : visez avec le bord de la raquette pour me faire courir.                                           | I can miss: hit with the edge of your paddle to make me run.                                         |
| Bouton du match                                       | Commencer le match                                                                                                | Start the match                                                                                      |
| Sur la table, au service (téléphone / ordinateur)     | À vous de servir : touchez / À vous de servir : cliquez                                                           | Your serve: tap / Your serve: click                                                                  |
| Sur la table, après un point                          | Point pour vous · Point pour moi                                                                                  | Your point · My point                                                                                |
| Fin du match, vous gagnez                             | titre « Vous m’avez battue ! », texte « {vous} à {moi}. Victoires contre moi : {n}. », bouton « Rejouer »         | « You beat me! », « {you}–{me}. Wins against me: {n}. », « Play again »                              |
| Fin du match, je gagne                                | titre « Je gagne {moi} à {vous} », texte « Visez les coins, avec le bord de la raquette. », bouton « Revanche »   | « I win {me}–{you} », « Aim for the corners, with the edge of your paddle. », « Rematch »            |
| Fin de l'échange, titre                               | moins de 5 : « Échauffement terminé » ; 5 à 14 : « Joli bras ! » ; 15 et plus : « Vous avez votre place au club » | « Warm-up over » ; « Nice touch! » ; « You’ve earned a spot at the club »                            |
| Fin de l'échange, texte                               | « {n} échange. » (0 ou 1) / « {n} échanges. » ; avec un nouveau record : « …, nouveau record. »                   | « {n} hit. » (1) / « {n} hits. » (0 et plus de 1) ; « …, new best. »                                 |
| Table (nom accessible)                                | Table de ping vue de dessus. Flèches gauche et droite pour bouger la raquette, Espace ou Entrée pour servir.      | Table tennis table seen from above. Left and right arrows move your paddle; Space or Enter to serve. |
| Annonce pour lecteur d'écran, après un point du match | Point pour vous. Vous 3, moi 2. / Point pour moi. Vous 2, moi 3.                                                  | Your point. You 3, me 2. / My point. You 2, me 3.                                                    |

- **« Paddle »** plutôt que « bat » (compris partout, pas de confusion avec la chauve-souris) ; **« Hits »** pour le compteur (il avance à chaque renvoi), l'onglet reste « Rally ».
- **Annonces pour lecteur d'écran** (choix de l'utilisatrice, 2026-12-18) : seulement les points du match (phrase ci-dessus) et les messages de fin. La ligne du score n'est pas lue à chaque changement : à l'échange, elle parlerait à chaque frappe.

## Code (`client/src/`)

- **Moteur** (JavaScript pur, hors de React) : `utils/ping/moteur.js` (classe `Moteur` : boucle `requestAnimationFrame`, physique, IA, service, records), `dessin.js` (rendu canvas), `ia.js` (cibles de renvoi, prédiction, erreur), `reglages.js` (`VITESSE`, 5 points, 2,5 s, clés `localStorage`), `records.js`, `son.js` (Web Audio, `/balle.mp3`), `couleurs.js` (lit les variables CSS), `textes.js` (`remplir`, accord « échange / hit »), `appareil.js` (doigt ou souris). Tests à côté (`moteur.test.js`, `utilitaires.test.js`).
- **Hooks** (`hooks/game/`) : `JeuContext.js` + `useJeu.js` (ouverture partagée), `useJeuOuverture.js` (ouvert, bouton d'origine, focus rendu dans un effet), `useJeuPage.js` (Échap, `html.jeu-ouvert`, `inert`, `--haut-entete`, fermeture par un lien de l'en-tête en téléphone), `usePartie.js` (crée et détruit le moteur, rend l'état affiché, remplace les mots du canvas au changement de langue), `useSon.js`. Test : `hooksJeu.test.jsx`.
- **Composants** (`components/game/`) : `JeuProvider.jsx` et `JeuModal.jsx` (dans `Layout.jsx`, hors de `<main>`), `JeuFenetre.jsx` (assemble en-tête, onglets, score, table ; calcule messages et annonce), `JeuOnglets.jsx`, `JeuScore.jsx`, `JeuTable.jsx` (canvas + message), `BoutonRaquette.jsx` (variantes `carte` et `panneau`). Tests : `JeuModal.test.jsx` (vrai moteur, boucle coupée), `JeuFenetre.test.jsx` (faux moteur qui émet des états).
- `styles/jeu.css` (bouton, fenêtre, voile, bascule à 860 px) ; variables `--jeu-rouge`, `--jeu-noir`, `--jeu-ligne`, `--jeu-ombre`, `--jeu-voile` dans `index.css` ; textes : bloc `miniJeu` de `fr.js` / `en.js` ; son : `client/public/balle.mp3`.
- Places du bouton : `components/home/PlayerCard.jsx`, `components/beyond/BeyondSection.jsx`. Balle du chat cachée : `components/chat/ChatWidget.jsx`. Test de bout en bout : `e2e/mini-jeu.spec.js`.

## Fonctionnement

- **Moteur hors de React** : positions de la balle et des raquettes ne passent jamais par `useState`. Le moteur appelle `onEtat` seulement quand l'état affiché change (comparaison JSON : score, état, point, fin), et pose `data-etat` sur le canvas (`attente`, `jeu`, `service`, `pause`, `fin`) : sans effet visible, lu par les tests e2e. Le moteur n'émet aucun texte : React compose les phrases dans la langue courante.
- **Une seule fenêtre** pour les deux boutons (contexte `JeuContext`). Elle n'est montée que si le jeu est ouvert : le moteur naît et meurt avec elle ; fermer perd la partie en cours (records gardés).
- **Fenêtre modale** : `dialog` + `aria-modal`, `inert` sur le contenu et le lien d'évitement ; l'en-tête est aussi `inert` en ordinateur, mais pas en téléphone (≤ 860 px), où un onglet du menu ferme le jeu. Focus : bouton du message à l'ouverture et à chaque fin de partie, canvas au lancement, bouton d'origine après Échap ou la croix (pas après un onglet du menu).
- **Annonces pour lecteur d'écran** : une zone `aria-live` masquée (`sr-only`) reçoit seulement « Point pour… » et les messages de fin ; la ligne du score n'est pas une zone live.
- **Langue** : au changement pendant la partie, `moteur.definirTextes` remplace les quatre mots dessinés sur la table (relus à chaque image) ; la partie continue.
- **Doigt ou souris** : texte d'aide et mot « touchez / cliquez » selon `(pointer: coarse)`, pas selon la largeur.
- **Onglet du navigateur caché** : `dt` = 0, la partie est figée et reprend où elle était.
- **Thème** : un `MutationObserver` sur `data-theme` fait relire les couleurs au moteur.
- `localStorage` indisponible : ni record, ni message, le jeu continue.

## Prototype et références

- `design/variantes/mini-jeu-onglets.html` : la fenêtre à onglets en 3 habillages jouables (canvas), chacun en téléphone (320 px) et en ordinateur, avec bouton de thème. Records dans le navigateur (`localStorage`, clés `mini-jeu-echange` et `mini-jeu-victoires`).
- `design/variantes/mini-jeu-bouton.html` : le bouton « Prenez la raquette » à ses deux places (carte de joueuse avec photo moins haute, panneau « Hors du code »), en 3 formes (bouton plein, bouton à la raquette, étiquette scotchée), téléphone et ordinateur, clair et sombre.
- `design/variantes/sons/balle.mp3` : le bruit de la balle retenu, aussi intégré dans la page d'essai (sinon une page ouverte en `file://` ne peut pas le charger).
- `design/variantes/mini-jeu.html` : les 3 formes de départ (A, B, C), gardées pour mémoire.
- `design/inspirations/jeu/sources.md` : recherche d'inspiration.

## Les 3 habillages proposés

1. **La table** : le A rangé ; onglets en intercalaires (comme le menu en téléphone), score sur une ligne, balle orange devant celui qui sert.
2. **Le marqueur de club** : sol bleu nuit de salle autour de la table, onglets en panneaux de séparation, score sur un marqueur à plaques qui basculent.
3. **L'impact** : fenêtre en case de manga comme le chat ; traits d'impact et « TAC ! » à chaque frappe, traits de vitesse quand la balle va vite (effets coupés avec `prefers-reduced-motion`).

## Pièges

- Tailwind `max-[Npx]` : la photo de la carte utilise `max-[761px]` (≤ 760 px) comme le reste du projet ; la fenêtre du jeu bascule en CSS pur à `max-width: 860px`.
- Le prototype mettait `overflow: hidden` sur `html` et `body` : en téléphone, l'en-tête collé quittait l'écran si la page était défilée. Seul `html` est bloqué (`jeu.css`, et `chat.css` corrigé de même).
- Dans les tests jsdom, le canvas est simulé (`src/test/canvas.js`) et la boucle `requestAnimationFrame` coupée : le temps réel est vu par `e2e/mini-jeu.spec.js` (raquette tout à gauche : l'échange se termine).
- Textes : pas de fonctions dans `fr.js` / `en.js` (le test de clés les refuse) : `{n}`, `{vous}`, `{moi}` remplacés par `remplir`, et l'accord au pluriel dans `utils/ping/textes.js`.
- Score : la rangée est celle du prototype (`row-reverse` : « Échanges 0 … Record 12 »), alors que DESIGN.md écrit « 0 Échanges … Record 12 » ; à confirmer à l'œil par l'utilisatrice.

- Dans les textes JavaScript entre apostrophes droites, écrire l'apostrophe typographique `’` (« m’avez »), sinon le script plante.
- Cadre du téléphone dans un conteneur flex : c'est le bloc qui porte la largeur (`min(320px, 100%)`), sinon il se rétrécit à son contenu.
