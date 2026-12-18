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

Statut : design validé (balle de ping, case de manga, `DESIGN.md`) ; textes puis code à faire
Fichiers : `design/variantes/chat-bulle.html`, `design/inspirations/chat/`
Fiche : [fonctionnalites/chat.md](fonctionnalites/chat.md)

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
- **Idées « Plus tard »** (2026-12-18, choix de l'utilisatrice, détail dans `CAHIER-DES-CHARGES.md`) : après la V1, une par une — CV à télécharger, chat de questions préparées (qui dit clairement qu'il n'y a pas d'IA), mini-jeu de ping, infrastructure en fausse 3D isométrique (serveur maison, dev et prod, Platine, Mijote ; NAS « bientôt » ; jamais d'IP, ports, versions ni noms réels des machines). Abandonnés : niveau manga, bureau à explorer, île en 3D (remplacée par l'infrastructure), formulaire de contact ; raison des abandons : ❓ à demander.

## Pièges

- **Tailwind `max-[Npx]` veut dire « moins de N px »** (et non « N px ou moins ») : à exactement 1020 px, `max-[1020px]` ne s'applique pas, alors que DESIGN.md dit « ≤ 1020 ». Dans le bloc 2, on écrit `max-[1021px]` pour couvrir « ≤ 1020 » (idem 861, 561, 521, 421). Le décalage d'un pixel du bloc 1 (`HeroSection`, `Header`) est corrigé (`max-[761px]`, `max-[861px]`, vérifié à 760, 761, 860 et 861 px). En CSS pur (`index.css`, `parcours.css`), `max-width: 760px` est déjà « ≤ 760 » : rien à décaler.
- Tailwind remet les `h3` et les liens sans graisse ni soulignement : les `h3` des cartes, listes et post-it ont `font-bold`, les liens des cartes et des autres projets sont soulignés (comme la maquette).
- Un serveur `vite` déjà lancé empêche `npm run test:e2e` (verrou) : arrêter ce serveur, ou lancer Playwright avec une config temporaire ajoutant `--bypass-lock`.
- À 320 px, « M-Energies » se coupe au trait d'union : utiliser un trait d'union insécable dans le texte du site.
- Les espaces et traits d'union insécables des textes sont écrits en `\u00A0` et `\u2011` dans `fr.js` / `en.js` (ESLint refuse les espaces irrégulières écrites telles quelles).
- `HTMLCanvasElement getContext not implemented` dans la sortie de `npm test` : message de jsdom lié à axe-core, sans effet.
- Tests : `src/test/setup.js` vide `localStorage` et remet `data-theme` / `lang` après chaque test ; `src/test/render.jsx` (`renderWithSite`) fournit langue et routeur.

## Journal

- 2026-12-17 — Site en ligne sur https://gwendo.fr (Cloudflare Workers, HTTPS valide). Vérifié par le chef en ligne de commande : en-têtes de `_headers` envoyés, adresse inconnue → page introuvable de React, image d'aperçu, icônes, `robots.txt` et photos servis. Vérifié par l'utilisatrice en téléphone et en ordinateur. Reste : mesure PageSpeed (suggestion de l'audit).
- 2026-12-17 — Suggestions de l'audit, demandées par l'utilisatrice : PageSpeed lancé par elle (téléphone et ordinateur : performances 99, accessibilité 100, bonnes pratiques 96, SEO 100) ; React Router gardé (S-3) et couple interdit déjà dans `DESIGN.md` (S-4), notés dans `AUDIT.md`. En attente : décision sur S-1 (WebP, gain faible vu le 99), puis menu en téléphone (S-2).
- 2026-12-17 — Menu en téléphone (S-2), demandé par l'utilisatrice, qui abandonne S-1 (WebP) : recherche sur 3 portfolios réels (`design/inspirations/menu-tel/`), puis 3 formes dans `design/variantes/menu-telephone.html` (A intercalaires, B page de sommaire avec FR/EN et Thème dedans, C balle de service en bas), mesurées sans débordement à 320 et 390 px. Forme A (intercalaires) choisie par l'utilisatrice, décrite dans `DESIGN.md` (en-tête) ; prochaine étape : codage.
- 2026-12-18 — Menu en téléphone codé par le chef (méthode de l'agent `front`, travail court) : intercalaires sous 860 px, onglet de la section en cours en or, ancres décalées sous l'en-tête. Lint, 92 tests, build et 24 parcours e2e passent (le parcours « chaque lien amène à sa section » tourne aussi en téléphone). À vérifier par l'utilisatrice.
- 2026-12-18 — Menu en téléphone validé par l'utilisatrice ; à sa demande, la section en cours est aussi surlignée en or dans la barre en ordinateur (`DESIGN.md`, `intercalaires.css`, e2e). Lint, 92 tests et 25 e2e passent. Phrase d'accroche « deux faces » (code avec les agents IA et tennis de table) en discussion.
- 2026-12-18 — Accroche de la bulle de l'accueil remplacée, choix de l'utilisatrice : « Deux faces : le code avec mes agents IA, et le tennis de table. » / « Two sides: coding with my AI agents, and table tennis. » (`fr.js`, `en.js`, deux tests). Lint et 92 tests passent. Validée par l'utilisatrice à l'affichage.
- 2026-12-18 — Cartes des projets centrées en téléphone (colonne unique sous 560 px, `mx-auto` dans `ProjectsSection.jsx`), à la demande de l'utilisatrice, qui a validé l'affichage. Photo de « Hors du code » laissée telle quelle. Lint, 92 tests et build passent.
- 2026-12-18 — Description du site (Google, aperçu des liens) alignée sur l'accroche « deux faces », validée par l'utilisatrice : `client/index.html` (`description` et `og:description`), `meta.description` de `fr.js` / `en.js`. Lint, 92 tests et build passent.
- 2026-12-18 — Idées « Plus tard » du cahier des charges revues par l'utilisatrice : CV, chat, mini-jeu de ping et infrastructure en fausse 3D gardés ; niveau manga, bureau, île 3D et formulaire de contact abandonnés.
- 2026-12-18 — Chat (1re idée « plus tard », ordre choisi par l'utilisatrice : chat, mini-jeu, infra, CV quand il sera à jour) : bulle visible partout plutôt qu'une section, à sa demande ; recherche d'inspiration et 3 formes de bulle dans `design/variantes/chat-bulle.html`, sans débordement à 320 px.

<!-- ia-kit:synchro arbre=21556c7f540edf9dd16a2a06fb3f20bd5559abf6 projet=8639dc555c1c5d9be63fa97053fca2f5e1dd4663 : point de synchro des hooks ia-kit, ne pas modifier -->
