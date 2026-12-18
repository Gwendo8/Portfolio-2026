# PROJET.md — Portfolio

Sommaire du projet : pour chaque fonctionnalité, son statut, ses fichiers principaux et le lien vers sa fiche (`fonctionnalites/`), où se trouve tout le détail. Décisions et pièges communs à tout le projet, puis journal. Règle : `regles/projet-md.md` du plugin ia-kit.
Référence fonctionnelle : `CAHIER-DES-CHARGES.md`.

## Fonctionnalités

### Socle client (squelette)

Statut : faite
Fichiers : `client/src/main.jsx`, `client/src/router.jsx`, `client/src/components/ui/`, `playwright.config.js`, `e2e/`
Fiche : [fonctionnalites/socle-client.md](fonctionnalites/socle-client.md)

### Design

Statut : faite, validée par l'utilisatrice (2026-12-16) ; `a-plus.html` tient lieu de maquette (pas de Figma)
Fichiers : `DESIGN.md`, `design/variantes/a-plus.html`
Fiche : [fonctionnalites/design.md](fonctionnalites/design.md)

### Langues FR / EN et thème

Statut : faite (bloc 1), textes EN validés par l'utilisatrice (2026-12-17)
Fichiers : `client/src/i18n/`, `client/src/hooks/theme/useTheme.js`, `client/src/utils/preferences.js`, `client/src/index.css`
Fiche : [fonctionnalites/langues-theme.md](fonctionnalites/langues-theme.md)

### Accueil

Statut : faite (bloc 1), carte de joueuse validée par l'utilisatrice (2026-12-17)
Fichiers : `client/src/components/home/`, `client/src/pages/home/HomePage.jsx`
Fiche : [fonctionnalites/accueil.md](fonctionnalites/accueil.md)

### Projets (cartes à retourner + autres projets)

Statut : faite (bloc 2), textes EN validés par l'utilisatrice (2026-12-17)
Fichiers : `client/src/components/projects/`, `client/src/data/projets.js`, `client/src/styles/cartes.css`
Fiche : [fonctionnalites/projets.md](fonctionnalites/projets.md)

### Ma spécialité IA

Statut : faite (bloc 2), textes EN validés par l'utilisatrice (2026-12-17)
Fichiers : `client/src/components/ia/`, `client/src/data/ia.js`
Fiche : [fonctionnalites/ia.md](fonctionnalites/ia.md)

### Lien d'évitement

Statut : faite (bloc 2)
Fichiers : `client/src/components/layout/SkipLink.jsx`, `client/src/components/layout/Layout.jsx`
Fiche : [fonctionnalites/lien-evitement.md](fonctionnalites/lien-evitement.md)

### Parcours (balle de ping)

Statut : faite (bloc 3), validée par l'utilisatrice, stage SNCF compris (2026-12-17)
Fichiers : `client/src/components/career/`, `client/src/hooks/career/useScrollProgress.js`, `client/src/data/parcours.js`, `client/src/styles/parcours.css`
Fiche : [fonctionnalites/parcours.md](fonctionnalites/parcours.md)

### Hors du code

Statut : faite, validée par l'utilisatrice, textes EN compris (2026-12-17)
Fichiers : `client/src/components/beyond/`, `client/src/data/horsDuCode.js`
Fiche : [fonctionnalites/hors-du-code.md](fonctionnalites/hors-du-code.md)

### Contact

Statut : faite, validée par l'utilisatrice avec les textes EN (2026-12-17)
Fichiers : `client/src/components/contact/`, `client/src/hooks/contact/`, `client/src/data/contact.js`, `client/src/styles/contact.css`
Fiche : [fonctionnalites/contact.md](fonctionnalites/contact.md)

### Menu des sections (intercalaires en téléphone)

Statut : fait (2026-12-18), validé par l'utilisatrice en téléphone et en ordinateur (surlignage en or)
Fichiers : `client/src/components/layout/MenuSections.jsx`, `client/src/hooks/layout/useSectionActive.js`, `client/src/styles/intercalaires.css`
Fiche : [fonctionnalites/menu-sections.md](fonctionnalites/menu-sections.md)

### Audit

Statut : faite (2026-12-17), tout corrigé ; suggestions réglées, menu en téléphone (S-2) fait (voir la fiche)
Fichiers : `AUDIT.md`, `e2e/robustesse.spec.js`, `client/index.html`
Fiche : [fonctionnalites/audit.md](fonctionnalites/audit.md)

### Chat « posez-moi une question »

Statut : fait et validé par l'utilisatrice en téléphone et en ordinateur (2026-12-18), en ligne sur gwendo.fr
Fichiers : `client/src/components/chat/` (`ChatWidget.jsx` dans `Layout.jsx`), `hooks/chat/`, `styles/chat.css`, textes `chat` de `fr.js` / `en.js`, `e2e/chat.spec.js` ; maquette `DESIGN.md` et `design/variantes/chat-bulle.html`
Fiche : [fonctionnalites/chat.md](fonctionnalites/chat.md)

### Mini-jeu de ping

Statut : en conception ; forme A à deux onglets, habillage « La table », son et vitesse validés (2026-12-18) ; reste DESIGN.md, textes FR et EN, code
Fichiers : `design/variantes/mini-jeu-onglets.html`, `design/variantes/mini-jeu.html`, `design/inspirations/jeu/sources.md`
Fiche : [fonctionnalites/mini-jeu.md](fonctionnalites/mini-jeu.md)

### Mise en ligne (Cloudflare Workers, gwendo.fr)

Statut : faite (2026-12-17), en ligne sur https://gwendo.fr
Fichiers : `client/wrangler.jsonc`, `client/public/_headers`
Fiche : [fonctionnalites/mise-en-ligne.md](fonctionnalites/mise-en-ligne.md)

## Décisions

- **Front seul** (2026-12-16) : pas de base ni d'API, le contenu est écrit dans le projet. Étapes : design → front → audit (pas de `bdd` ni de `back`).
- **Qui fait quoi** (2026-12-16) : design et audit faits dans la conversation principale (même modèle Opus que leurs agents) ; front confié à l'agent `front` (Sonnet) en 3 blocs ; sous-agents plutôt qu'équipe, un seul agent travaillant à la fois.
- `explorations/` et `.impeccable/` sont ignorés par Prettier ; `.impeccable/` (cache d'un outil local) n'est pas versionné.
- **Photos personnelles hors Git** (2026-12-16) : `explorations/photos/` et `design/variantes/img/` sont ignorés par Git (`.gitignore`) ; les photos restent en local et ne sont jamais publiées.
- **Photos du site dans Git** (2026-12-16, choix de l'utilisatrice) : Cloudflare Pages publie depuis le dépôt, donc les images affichées par le site sont versionnées dans `client/public/img/` (seulement celles utilisées). `explorations/photos/` et `design/variantes/img/` restent hors Git.
- **Vouvoiement** (2026-12-17, choix de l'utilisatrice) : les textes du site s'adressent au visiteur en « vous » (« Cliquez », « Faites défiler », « Prenez », « Écrivez-moi »). Raison : public de recruteurs.
- **Liens vers d'autres sites dans un nouvel onglet** (2026-12-17, choix de l'utilisatrice) : un recruteur garde le portfolio ouvert. Composant `LienExterne` ; le lecteur d'écran annonce « (nouvel onglet) ». À réutiliser pour les liens du contact (bloc 3).
- **Idées « Plus tard »** (2026-12-18, choix de l'utilisatrice, détail dans `CAHIER-DES-CHARGES.md`) : après la V1, une par une — CV à télécharger, chat de questions préparées (qui dit clairement qu'il n'y a pas d'IA), mini-jeu de ping, infrastructure en fausse 3D isométrique (serveur maison, dev et prod, Platine, Mijote ; NAS « bientôt » ; jamais d'IP, ports, versions ni noms réels des machines). Abandonnés : niveau manga, bureau à explorer, île en 3D (remplacée par l'infrastructure), formulaire de contact ; raison : l'utilisatrice les juge inutiles (2026-12-18).

## Pièges

- **Tailwind `max-[Npx]` veut dire « moins de N px »** (et non « N px ou moins ») : à exactement 1020 px, `max-[1020px]` ne s'applique pas, alors que DESIGN.md dit « ≤ 1020 ». Dans le bloc 2, on écrit `max-[1021px]` pour couvrir « ≤ 1020 » (idem 861, 561, 521, 421). Le décalage d'un pixel du bloc 1 (`HeroSection`, `Header`) est corrigé (`max-[761px]`, `max-[861px]`, vérifié à 760, 761, 860 et 861 px). En CSS pur (`index.css`, `parcours.css`), `max-width: 760px` est déjà « ≤ 760 » : rien à décaler.
- Tailwind remet les `h3` et les liens sans graisse ni soulignement : les `h3` des cartes, listes et post-it ont `font-bold`, les liens des cartes et des autres projets sont soulignés (comme la maquette).
- Un serveur `vite` déjà lancé empêche `npm run test:e2e` (verrou) : arrêter ce serveur, ou lancer Playwright avec une config temporaire ajoutant `--bypass-lock`.
- À 320 px, « M-Energies » se coupe au trait d'union : utiliser un trait d'union insécable dans le texte du site.
- Les espaces et traits d'union insécables des textes sont écrits en `\u00A0` et `\u2011` dans `fr.js` / `en.js` (ESLint refuse les espaces irrégulières écrites telles quelles).
- `HTMLCanvasElement getContext not implemented` dans la sortie de `npm test` : message de jsdom lié à axe-core, sans effet.
- Tests : `src/test/setup.js` vide `localStorage` et remet `data-theme` / `lang` après chaque test ; `src/test/render.jsx` (`renderWithSite`) fournit langue et routeur.

## Journal

- 2026-12-18 — Chat (1re idée « plus tard », ordre choisi par l'utilisatrice : chat, mini-jeu, infra, CV quand il sera à jour) : bulle visible partout plutôt qu'une section, à sa demande ; recherche d'inspiration et 3 formes de bulle dans `design/variantes/chat-bulle.html`, sans débordement à 320 px.
- 2026-12-18 — Design du chat validé par l'utilisatrice (mélange balle de ping et case de manga) et décrit dans `DESIGN.md` : composant « Chat », animation « elle écrit », accessibilité de la fenêtre ; prochaine étape : écrire les questions et réponses.
- 2026-12-18 — Questions et réponses du chat écrites avec l'utilisatrice et validées (6 questions pour faire connaissance, FR et EN, dans `fonctionnalites/chat.md`) ; brouillon de `chat-bulle.html` remplacé. Prochaine étape : coder le chat.
- 2026-12-18 — Plan du chat de l'agent `front` validé par l'utilisatrice (mot d'accueil 5 s, « × » sur la balle ouverte, case non modale en ordinateur, onglet du menu qui ferme le chat en téléphone) et reporté dans `DESIGN.md`.
- 2026-12-18 — Chat codé par l'agent `front` : balle fixe dans `Layout`, case de manga, 6 questions, « elle écrit » 0,8 s, mot d'accueil 5 s ; réservation de place en bas de la case en téléphone pour la balle posée dessus. Lint, 111 tests, build et 31 e2e passent ; reste à regarder par l'utilisatrice.
- 2026-12-18 — Chat retouché à la demande de l'utilisatrice : case d'ordinateur agrandie (440 × 600, validée), bouton « Fermer » retiré (doublon de la balle « × »), mention devenue « Réponses écrites par moi, à l'avance. » (FR et EN).
- 2026-12-18 — Chat validé à l'affichage par l'utilisatrice et poussé par elle (mise en ligne automatique sur gwendo.fr). Idée suivante : le mini-jeu de ping.
- 2026-12-18 — `CAHIER-DES-CHARGES.md` : accroche « deux faces » notée comme choisie par l'utilisatrice, question ouverte sur l'accroche retirée ; décision ajoutée à la fiche Accueil.
- 2026-12-18 — Mini-jeu de ping (2e idée « plus tard ») : recherche d'inspiration et 3 formes jouables dans `design/variantes/mini-jeu.html` (échange sans fin, match « Prenez-moi un point », jongles), en téléphone et en ordinateur ; à choisir par l'utilisatrice.
- 2026-12-18 — Mini-jeu : forme A choisie par l'utilisatrice (B et C écartées), avec deux onglets dans la même fenêtre (son idée) : « Échange » adouci et « Match » premier à 5 points. 3 habillages jouables dans `design/variantes/mini-jeu-onglets.html` (la table, le marqueur de club, l'impact manga) ; à choisir.

<!-- ia-kit:synchro arbre=e49e021b790fe908d65965c7df3459d1f8c3fa25 projet=8de7b0cea38f06e2948941f60dfd46b83a917c52 : point de synchro des hooks ia-kit, ne pas modifier -->
