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

### Audit

Statut : faite (2026-12-17), tout corrigé ; S-1, S-3 et S-4 réglées, menu en téléphone (S-2) en conception (voir la fiche)
Fichiers : `AUDIT.md`, `e2e/robustesse.spec.js`, `client/index.html`
Fiche : [fonctionnalites/audit.md](fonctionnalites/audit.md)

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

## Pièges

- **Tailwind `max-[Npx]` veut dire « moins de N px »** (et non « N px ou moins ») : à exactement 1020 px, `max-[1020px]` ne s'applique pas, alors que DESIGN.md dit « ≤ 1020 ». Dans le bloc 2, on écrit `max-[1021px]` pour couvrir « ≤ 1020 » (idem 861, 561, 521, 421). Le décalage d'un pixel du bloc 1 (`HeroSection`, `Header`) est corrigé (`max-[761px]`, `max-[861px]`, vérifié à 760, 761, 860 et 861 px). En CSS pur (`index.css`, `parcours.css`), `max-width: 760px` est déjà « ≤ 760 » : rien à décaler.
- Tailwind remet les `h3` et les liens sans graisse ni soulignement : les `h3` des cartes, listes et post-it ont `font-bold`, les liens des cartes et des autres projets sont soulignés (comme la maquette).
- Un serveur `vite` déjà lancé empêche `npm run test:e2e` (verrou) : arrêter ce serveur, ou lancer Playwright avec une config temporaire ajoutant `--bypass-lock`.
- À 320 px, « M-Energies » se coupe au trait d'union : utiliser un trait d'union insécable dans le texte du site.
- Les espaces et traits d'union insécables des textes sont écrits en `\u00A0` et `\u2011` dans `fr.js` / `en.js` (ESLint refuse les espaces irrégulières écrites telles quelles).
- `HTMLCanvasElement getContext not implemented` dans la sortie de `npm test` : message de jsdom lié à axe-core, sans effet.
- Tests : `src/test/setup.js` vide `localStorage` et remet `data-theme` / `lang` après chaque test ; `src/test/render.jsx` (`renderWithSite`) fournit langue et routeur.

## Journal

- 2026-12-17 — Photo de « Hors du code » : `ping-3` (t-shirt noir, en position d'attente, légende « en position d'attente »), choix de l'utilisatrice. Elle avait d'abord répondu « la 2 » au conseil du chef (`ping-2`), mais pensait à celle-ci : corrigé dans la page d'essai. Animés et jeux vidéo donnés par l'utilisatrice : Naruto, Death Note, The Eminence in Shadow (« le truc avec Shadow Garden », confirmé par l'utilisatrice), Hunter × Hunter ; osu!, Fortnite, GTA 6 (sorti sur console, confirmé par l'utilisatrice), Minecraft. 3 formes dans `design/variantes/hors-du-code.html` (A pastilles par famille, B inventaire de jeu, C post-it « Et sinon… »), avec la photo `ping-2`, vérifiées en 1280 px (clair), 800 et 320 px (sombre), sans débordement. Forme B (inventaire) choisie par l'utilisatrice ; sous 1021 px les cases passent sur 2 colonnes (sur 4, elles étaient trop serrées à 800 px), vérifié en 800 et 320 px. Petite image de fond dans chaque case (demande de l'utilisatrice) : le chef a signalé que les visuels officiels appartiennent aux studios (toléré, pas autorisé). Version « dessins au trait faits maison » ajoutée à la page (shuriken, cahier, épée et lune, canne à pêche, cercle d'osu!, ravitaillement, palmier, cube d'herbe), vérifiée en 1280 et 320 px (sombre). Wikipédia a refusé les téléchargements (erreur 429) ; l'utilisatrice a fourni les 8 visuels (originaux dans `explorations/photos/loisirs/`, copies allégées `design/variantes/img/loisir-*.jpg`, hors Git). Version « vraies images » ajoutée (visuel en fond sous un voile sombre, nom en blanc), vérifiée en 1280 et 320 px (sombre). Vraies images choisies et validées par l'utilisatrice (« franchement nickel »), avec ses 8 visuels tels quels : le chef avait signalé que celui d'Eminence est un poster de fan (« I AM ATOMIC », droits de son artiste). osu! affiché sans zoom (le zoom ne montrait que du rose, retour de l'utilisatrice). Prochaine étape : codage par l'agent `front` (carte de joueuse dans l'accueil, photo `ping-3` et inventaire en images dans « Hors du code »).
- 2026-12-17 — Carte de joueuse (accueil) et « Hors du code » (photo `ping-3`, inventaire en images) codés par l'agent `front` ; lint, tests (83) et build relancés par le chef, vérifié par lui en 1280 px (clair, FR) et 320 px (sombre, EN), sans débordement. Validés par l'utilisatrice avec les textes EN (« ready position », « Inventory », « anime » / « game », « Table tennis »). La carte dorée garde ses couleurs en sombre. Pour l'audit : favicon manquant, contraste du texte blanc des cases d'inventaire à mesurer. Prochaine étape : audit, puis mise en ligne.
- 2026-12-17 — Audit complet fait par le chef (méthode de l'agent `auditeur`, même modèle) → `AUDIT.md`. Lint, 83 tests, build, `npm audit` (0 faille) et 12 parcours e2e (sur la version construite) passent ; axe et parcours clavier en 1440 et 320 px, clair/sombre, FR/EN. 0 critique, 3 importants, 6 mineurs, 4 suggestions. En attente : choix des corrections par l'utilisatrice et des parcours e2e à ajouter.
- 2026-12-17 — `AUDIT.md` ajouté au suivi de Git ; contenu conforme à la section « Audit » (0 critique, 3 importants, 6 mineurs, 4 suggestions, tous « à corriger »). Statuts inchangés : audit en cours, corrections toujours à choisir par l'utilisatrice.
- 2026-12-17 — Corrections de l'audit, toutes demandées par l'utilisatrice : aperçu du lien, icône (balle orange), noms accessibles des cartes et du bouton FR/EN, Zod retiré, couleurs fixes en variables, `_headers` (agent `front`, Sonnet, relu par le chef) ; e2e sur la version construite et 5 parcours ajoutés, carte de `PROJET.md` complétée, `DESIGN.md` mis à jour (carte de joueuse, inventaire, contact, balles, couleurs fixes, couple interdit ; thème clair par défaut corrigé) par le chef. Lint, 83 tests, build et 21 e2e passent. Prochaine étape : mise en ligne sur Cloudflare Pages.
- 2026-12-17 — Carte de `PROJET.md` complétée pour deux fichiers des corrections de l'audit : `contact.css` (reflets des balles en variables `--reflet-balle` et `--balle-blanche`) et `ProjectsSection.test.jsx` (boutons des cartes cherchés par leur nouveau nom accessible, qui commence par le nom du projet). Statuts inchangés.
- 2026-12-17 — Mise en ligne commencée : `client/wrangler.jsonc` ajouté, réglages pour Cloudflare Workers en mode site statique (dossier `dist/`, adresses inconnues renvoyées vers `index.html`). Statut de la mise en ligne : en cours. Workers choisi par l'utilisatrice à la place de Pages.
- 2026-12-17 — Site en ligne sur https://gwendo.fr (Cloudflare Workers, HTTPS valide). Vérifié par le chef en ligne de commande : en-têtes de `_headers` envoyés, adresse inconnue → page introuvable de React, image d'aperçu, icônes, `robots.txt` et photos servis. Vérifié par l'utilisatrice en téléphone et en ordinateur. Reste : mesure PageSpeed (suggestion de l'audit).
- 2026-12-17 — Suggestions de l'audit, demandées par l'utilisatrice : PageSpeed lancé par elle (téléphone et ordinateur : performances 99, accessibilité 100, bonnes pratiques 96, SEO 100) ; React Router gardé (S-3) et couple interdit déjà dans `DESIGN.md` (S-4), notés dans `AUDIT.md`. En attente : décision sur S-1 (WebP, gain faible vu le 99), puis menu en téléphone (S-2).
- 2026-12-17 — Menu en téléphone (S-2), demandé par l'utilisatrice, qui abandonne S-1 (WebP) : recherche sur 3 portfolios réels (`design/inspirations/menu-tel/`), puis 3 formes dans `design/variantes/menu-telephone.html` (A intercalaires, B page de sommaire avec FR/EN et Thème dedans, C balle de service en bas), mesurées sans débordement à 320 et 390 px. Forme A (intercalaires) choisie par l'utilisatrice, décrite dans `DESIGN.md` (en-tête) ; prochaine étape : codage.

<!-- ia-kit:synchro arbre=52bca6ded378544c79af025e8ed2d2c49060892d projet=541813434a63aa876d92a0c948661518065f75c5 : point de synchro des hooks ia-kit, ne pas modifier -->
