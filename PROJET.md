# PROJET.md — Portfolio

Document vivant du projet : fonctionnalités et leurs fichiers, décisions, pièges, journal. Le besoin validé est dans `CAHIER-DES-CHARGES.md`.

## Fonctionnalités

Statuts : à faire / en cours / faite.

### Socle client (squelette)

Statut : faite

- `client/` : squelette ia-kit (React, Vite, Tailwind, React Router, Vitest, ESLint), adapté à un site sans API.
- `client/src/pages/home/HomePage.jsx` : page provisoire ; `client/src/components/layout/Layout.jsx` : cadre commun ; `client/src/router.jsx`.
- Tests de bout en bout : `playwright.config.js` (lance seulement le front), `e2e/accueil.spec.js`.

### Design

Statut : faite — `a-plus.html` et `DESIGN.md` validés par l'utilisatrice (2026-12-16) ; `a-plus.html` tient lieu de maquette (pas de Figma).

- `DESIGN.md` : la fiche de style que le front suit (couleurs et contrastes, polices, grilles, composants, animations, points de rupture), tirée de `a-plus.html`.

- `design/variantes/a-carnet.html`, `b-table.html`, `c-manga.html`, `d-jeu.html`, `e-autocollants.html` : une page d'aperçu autonome par variante (tout le site, clair et sombre).
- `design/variantes/a-plus.html` : la variante retenue (A+, palette Menthe et or), tout le site en clair et en sombre ; vérifiée en 1440, 800 et 320 px. Parcours : la piste des postes en pleine largeur, puis les diplômes épinglés du plus ancien au plus récent. Carte ia-kit : `img/claude.png` (classe `.v-logo`). Images des cartes dans `design/variantes/img/` (hors Git) : `platine.jpg`, `mijote.jpg`, `sneakai-home.jpg`, `sneakai-analyse.jpg`, `sneakai-histo.jpg` ; la classe `.v-ecrans` aligne plusieurs captures de téléphone sur une carte. Platine et Mijote : 1 capture d'ordinateur en fond et 2 captures de téléphone devant (classe `.v-duo`, images `.ordi` et `.tel`) : `platine-ajouter.jpg` + `platine-tel-ajouter.jpg`, `platine-tel-lecteur.jpg` ; `mijote-recette.jpg` + `mijote-tel-assiette.jpg`, `mijote-tel-planning.jpg` (captures téléphone sans barre d'état, 360 × 720). `platine-catalogue.jpg`, `mijote-planning.jpg` et les carrées ne servent plus.
- `design/variantes/formation.html` : page d'essai, 3 façons d'intégrer la formation au parcours (l'échange, diplômes épinglés, montée de niveau), avec les missions M-Energies.
- `design/variantes/accueil-ping.html` : le ping dès l'accueil. En tête, le **mélange A validé** (classes `.mix`, `.case-ping.carte-joueuse`) ; dessous, les 3 versions proposées (autocollant, case de plus, carte de joueuse). Images : `img/ping.jpg` (au service) et `img/ping-1.jpg` à `ping-3.jpg` (recadrées depuis `explorations/photos/ping-capture-*.png`, hors Git).
- `design/variantes/apercu.html` : affiche une variante en téléphone (375 / 320 px) et en ordinateur, côte à côte.
- `design/variantes/palettes.html` : les 3 palettes proposées autour de `#e6f2ff`, en situation, en clair et en sombre. Dans l'accueil, le nom est un paragraphe `.titre` (plus un titre `h3`).
- `design/variantes/img/` : copies allégées des photos, ignorées par Git.

### Langues FR / EN et thème

Statut : faite (bloc 1) — textes EN validés par l'utilisatrice (2026-12-17).

- `client/src/i18n/fr.js`, `en.js` : tous les textes, même forme (un test compare les clés) ; `langues.js` (liste des langues), `LanguageProvider.jsx` + `LanguageContext.js` (fournisseur), `hooks/i18n/useLanguage.js` → `{ lang, setLang, t }`.
- `client/src/hooks/theme/useTheme.js` ; `client/src/utils/preferences.js` (langue et thème initiaux, lecture protégée du `localStorage`).
- `client/src/components/layout/` : `Header.jsx`, `LanguageToggle.jsx`, `ThemeToggle.jsx`, `outil.js` (apparence des boutons d'outil), `Layout.jsx`.
- Fondations : `client/src/index.css` (variables de DESIGN.md, `@theme inline`, polices `@fontsource`, carreaux, classes `.btn`, `.trame`, `.vitesse`, `.bulle`, `.scotch-photo`) ; `client/src/components/ui/` : `Button` (option `externe`), `Section`, `Case`, `LienExterne` (nouvel onglet, `rel="noopener noreferrer"`, mention masquée `t.commun.nouvelOnglet` pour les lecteurs d'écran).
- Anti-flash : script en tête de `client/index.html` (applique le thème mémorisé).
- Comment ajouter les textes d'une section : une entrée par section dans `fr.js` et `en.js` (même clés), lue par `t.<section>`.

### Accueil

Statut : faite (bloc 1)

- `client/src/components/home/HeroSection.jsx` (+ test), `client/public/img/portrait.jpg`, `client/src/pages/home/HomePage.jsx` (assemble les sections), `e2e/accueil.spec.js`.
- Blocs 2 et 3 : `HomePage.jsx` affiche pour l'instant les 5 autres sections vides (`Section` : ancre, h2, chapeau, textes dans `t.sections`). Pour une section, remplacer son entrée de `SECTIONS_A_VENIR` par son composant. Le menu pointe déjà sur les ancres `#projets`, `#ia`, `#parcours`, `#hors`, `#contact`.

### Projets (cartes à retourner + autres projets)

Statut : faite (bloc 2) — textes EN validés par l'utilisatrice (2026-12-17).

- `client/src/components/projects/` : `ProjectsSection.jsx` (grille), `ProjectCard.jsx` (face avant = bouton, dos = description et lien ; face cachée `inert` ; Échap ramène à l'avant), `ProjectVisual.jsx` (`duo`, `ecrans`, `logo`), `OtherProjects.jsx` ; hook `client/src/hooks/projects/useFlipCard.js` (état et déplacement du focus) ; CSS de la 3D et des visuels : `client/src/styles/cartes.css` (importé par `index.css`).
- Données (années, liens, images) : `client/src/data/projets.js` ; textes : `t.projets` dans `fr.js` / `en.js`.
- Images : `client/public/img/` (9 captures + `claude.png`). Test e2e : `e2e/projets.spec.js` (retourner à la souris et au clavier, lien en anglais, lien d'évitement).

### Ma spécialité IA

Statut : faite (bloc 2) — textes EN validés par l'utilisatrice (2026-12-17).

- `client/src/components/ia/` : `AiSection.jsx`, `TeamSheet.jsx` (tableau), `FamilyNote.jsx` (post-it) ; nombres et lien de la carte dans `client/src/data/ia.js` ; textes : `t.ia`. Classe `.surligne` dans `index.css`.

### Lien d'évitement

Statut : faite (bloc 2) — `client/src/components/layout/SkipLink.jsx` (+ test), placé dans `Layout.jsx` ; `<main id="contenu" tabIndex={-1}>`. Texte : `t.header.evitement`.

### Parcours (balle de ping)

Statut : faite (bloc 3) — validée par l'utilisatrice (2026-12-17). Stage SNCF ajouté (5e poste) : missions rédigées par le chef à sa demande, validées par elle (2026-12-17).

- `client/src/components/career/` : `CareerSection.jsx` (piste + diplômes), `JobStep.jsx` (un poste), `DegreeCard.jsx` (diplôme épinglé) ; hook `client/src/hooks/career/useScrollProgress.js` (écouteurs `scroll`/`resize` passifs, `requestAnimationFrame`, écrit `--p` et `--x` sur la piste, nettoyé au démontage) ; calcul pur et testé : `client/src/utils/progression.js` ; CSS de la balle : `client/src/styles/parcours.css`.
- Données (ordre des postes et des diplômes) : `client/src/data/parcours.js` ; textes : `t.parcours` (dates, postes, missions, diplômes).
- La balle est décorative (`aria-hidden`). Avec `prefers-reduced-motion`, elle descend encore avec le défilement mais sans aller-retour (reste au centre de la piste) : décision de l'agent, conforme à DESIGN.md (« la balle peut rester »).

### Hors du code

Statut : faite (bloc 3) — validée par l'utilisatrice (2026-12-17), sauf l'anglais du DUT.

- `client/src/components/beyond/BeyondSection.jsx` (photo scotchée avec `.scotch-photo`, panneau « quêtes annexes », pastilles) et `StatBox.jsx` (case de chiffre, `dl`) ; chiffres et club : `client/src/data/horsDuCode.js` ; textes : `t.hors` ; photo : `client/public/img/ping.jpg`.

### Contact

Statut : faite — validée par l'utilisatrice avec les textes EN (2026-12-17). Refonte « mélange A » de `design/variantes/contact.html` (inspirations : `design/inspirations/contact/`).

- `client/src/components/contact/ContactSection.jsx` : case de manga (tampon, titre, disponibilité, grand e-mail, boutons « Écrivez-moi » / « Copier l'adresse », petits liens) + case de droite (bulle centrée, pile de balles). `PileBalles.jsx` (affichage, `aria-hidden`), `IconeContact.jsx` (icônes). Données : `client/src/data/contact.js` (`EMAIL`, `PETITS_LIENS`) ; textes : `t.contact`.
- Hooks : `hooks/contact/useChuteBalles.js` (IntersectionObserver sur la case de droite : balles à un tiers visible, pile vidée seulement quand la case a quitté l'écran, recalcul au redimensionnement), `useCopie.js` (copie + retour 2,5 s, annoncé par une zone `role="status"`). Calcul du tas : `utils/balles.js`. Animation : `styles/contact.css` (supprimée en mouvement réduit).
- Tests : `ContactSection.test.jsx`, `useChuteBalles.test.jsx`, `balles.test.js` ; `e2e/contact.spec.js` (balles qui tombent, se vident, retombent ; copie) et `e2e/parcours.spec.js` (contact en anglais, LinkedIn nouvel onglet).
- Piège : sous 860 px la case de droite passe sous le texte, donc sur téléphone les balles tombent seulement quand on atteint cette case.

### Mise en ligne (Cloudflare Pages, gwendo.fr)

Statut : à faire — à la main, ia-kit n'a pas de commande pour Cloudflare Pages.

## Décisions

- **Front seul** (2026-12-16) : pas de base ni d'API, le contenu est écrit dans le projet. Étapes : design → front → audit (pas de `bdd` ni de `back`).
- **Squelette adapté** (2026-12-16) : retirés du modèle ia-kit les morceaux liés à une API (`services/`, `hooks/health/`, `utils/errorMessage.js`, proxy `/api` de Vite, `.env.example`, préparation de la base de test pour Playwright).
- **Cloudflare Pages plutôt que le serveur maison** (2026-12-16) : un portfolio doit rester en ligne même si le mini PC s'arrête, et n'a besoin d'aucun serveur.
- **FR + EN dès la V1** (2026-12-16) : candidatures possibles au Luxembourg.
- **Qui fait quoi** (2026-12-16) : design et audit faits dans la conversation principale (même modèle Opus que leurs agents) ; front confié à l'agent `front` (Sonnet) en 3 blocs ; sous-agents plutôt qu'équipe, un seul agent travaillant à la fois.
- `explorations/` et `.impeccable/` sont ignorés par Prettier ; `.impeccable/` (cache d'un outil local) n'est pas versionné.
- **Photos personnelles hors Git** (2026-12-16) : `explorations/photos/` et `design/variantes/img/` sont ignorés par Git (`.gitignore`) ; les photos restent en local et ne sont jamais publiées.
- **Photos du site dans Git** (2026-12-16, choix de l'utilisatrice) : Cloudflare Pages publie depuis le dépôt, donc les images affichées par le site sont versionnées dans `client/public/img/` (seulement celles utilisées). `explorations/photos/` et `design/variantes/img/` restent hors Git.
- **Polices servies par le site** (2026-12-16, validé par l'utilisatrice) : `@fontsource` plutôt que Google Fonts, pour ne pas envoyer l'adresse IP des visiteurs à Google.
- **Mascotte Claude Code** (2026-12-16) : usage autorisé, confirmé par l'utilisatrice.
- **Design fait dans la conversation principale** (2026-12-16) : l'utilisatrice préférait l'agent `design` ; vérifié qu'il n'a ni outils ni skills en plus (même modèle Opus), elle a accepté.
- **Goûts de design** (2026-12-16, réponses de l'utilisatrice sur 10 portfolios) : ambiance énergique et pétillante, clair et sombre, couleurs libres ; base lisible avec du ludique en touches (autocollants, post-it, photos scotchées), objets concrets, pas trop criard ni enfantin. Les 5 concepts (carnet de match, table de ping, manga, écran de jeu, autocollants) sont tous demandés.
- **Variante A+** (2026-12-16, validée par l'utilisatrice) : base A (carnet, carreaux, écriture manuscrite, photos scotchées), tout redessiné dans ce style. Accueil en cases avec l'effet manga de C (bulle, trame de points, traits de vitesse) ; 4 cartes projets sur une ligne en ordinateur ; « autres projets » de E (traits pleins et nets) ; IA : tableau et phrase côte à côte ; parcours de B (étapes en alternance gauche/droite, balle qui va d'un côté à l'autre) ; hors du code de D (photo + panneau « quêtes annexes », chiffres en cases, pastilles), sans police pixel ; contact : liste + note manuscrite ; contenu ~1200 px qui occupe toute la largeur.
- **Palette « Menthe et or »** (2026-12-16, choisie par l'utilisatrice parmi 3 ; « Rose manga » rejetée) : fond `#e6f2ff`, panneaux `#ffffff`, encre `#14213d`, texte doux `#4a5878`, menthe `#00a88f` (boutons, texte foncé dessus) et `#007a68` (texte et liens), or `#ffc233`, balle `#ff8a1f`. Sombre : fond `#0f1a2e`, panneaux `#17243d`, texte `#e8f0ff`, doux `#a8b9d6`, menthe `#2fd3b4` / `#5fe3c9`. Contrastes vérifiés (≥ 4,5).
- **Pas de maquettes Figma** (2026-12-17, choix de l'utilisatrice) : `a-plus.html` sert de maquette pour le front. Elle montre déjà tout le site en téléphone et en ordinateur, en clair et en sombre, avec les vrais contenus et les animations ; des maquettes Figma la recopieraient en version figée, avec deux sources à garder d'accord. Le connecteur Figma n'était pas non plus disponible ce jour-là.
- **Portrait en entier** (2026-12-16, demande de l'utilisatrice) : la photo est verticale ; dans l'accueil elle occupe une case haute sur toute la hauteur (ordinateur) ou au format 4/5 (téléphone), pour ne jamais couper la tête.

- **Langue et thème** (2026-12-17, réponses de l'utilisatrice) : français par défaut même si le navigateur est en anglais ; clair par défaut sans suivre l'appareil ; choix mémorisé (`localStorage`) seulement quand la personne clique ; `?theme=dark` dans l'adresse pour les captures et les tests (non mémorisé). Pas de bibliothèque d'i18n : un contexte React et deux fichiers de textes. Alternance en anglais : « work-study student » (pas « apprentice »).
- **Page 404 gardée** (2026-12-17) : aux couleurs du site, FR et EN, bouton vers l'accueil.
- **Vouvoiement** (2026-12-17, choix de l'utilisatrice) : les textes du site s'adressent au visiteur en « vous » (« Cliquez », « Faites défiler », « Prenez », « Écrivez-moi »). Raison : public de recruteurs.
- **Stage SNCF en poste à part** (2026-12-17, choix de l'utilisatrice) : dernier poste de la piste (`sncf` dans `data/parcours.js`), « 2021, 7 semaines », stage de technicienne informatique en fin de 1re année de BTS (« 1 mois et 3 semaines, je crois », selon l'utilisatrice ; année 2021 déduite des dates du BTS 2020 à 2022). Missions inventées à sa demande à partir de ses mots (remasterisation de PC, interventions sur site) ; missions et année 2021 validées par l'utilisatrice (2026-12-17). La mention du stage est retirée de la carte du BTS.
- **Refonte du contact** (2026-12-17, demande de l'utilisatrice : « trop basique », le look et le contenu) : ajouter la disponibilité (« CDI dès septembre 2027 ») et la zone (Grand Est et Luxembourg) ; pas de CV pour le moment ; pas de formulaire (pas de serveur, risque de spam) : un gros bouton « Écrivez-moi » et un bouton « Copier l'adresse ». 3 versions de la section à proposer, dans le style actuel.
- **Ping dès l'accueil : mélange A** (2026-12-17, choix de l'utilisatrice) : une 4e case de manga à côté de la bulle, en carte de joueuse (cadre or, photo au service, badge « 280e française » en haut à gauche pour ne pas cacher le visage, « Tennis de table · SAV TT Verdun · 1653 pts »). Le portrait reste sans cadre. Sur téléphone, la carte vient après la bulle (validé). Droits des photos du club : confirmés par l'utilisatrice. La photo au service passe dans l'accueil ; « Hors du code » prendra une autre photo, pour éviter le doublon.
- **Liens vers d'autres sites dans un nouvel onglet** (2026-12-17, choix de l'utilisatrice) : un recruteur garde le portfolio ouvert. Composant `LienExterne` ; le lecteur d'écran annonce « (nouvel onglet) ». À réutiliser pour les liens du contact (bloc 3).

## Pièges

- **Tailwind `max-[Npx]` veut dire « moins de N px »** (et non « N px ou moins ») : à exactement 1020 px, `max-[1020px]` ne s'applique pas, alors que DESIGN.md dit « ≤ 1020 ». Dans le bloc 2, on écrit `max-[1021px]` pour couvrir « ≤ 1020 » (idem 861, 561, 521, 421). Le décalage d'un pixel du bloc 1 (`HeroSection`, `Header`) est corrigé (`max-[761px]`, `max-[861px]`, vérifié à 760, 761, 860 et 861 px). En CSS pur (`index.css`, `parcours.css`), `max-width: 760px` est déjà « ≤ 760 » : rien à décaler.
- **Retournement des cartes** : la face qui apparaît doit être visible tout de suite (`transition: visibility 0s`), sinon le focus donné à « Retourner » échoue ; seule la face qui se cache attend la fin du demi-tour (0,3 s). En plus, `inert` sur la face cachée.
- Tailwind remet les `h3` et les liens sans graisse ni soulignement : les `h3` des cartes, listes et post-it ont `font-bold`, les liens des cartes et des autres projets sont soulignés (comme la maquette).
- **Balle du parcours** : sa position s'écrit directement dans le style de la piste (variables `--p` et `--x`), pas dans un état React, pour ne pas refaire le rendu de toute la section à chaque image. Dans la maquette la première étape est à droite (la balle compte comme un enfant dans `nth-of-type`) : reproduit avec `i % 2 === 0` → droite. La piste est un `div` (trait, balle, `ol` des étapes) : une balle posée directement dans l'`ol` serait un HTML invalide.
- Un serveur `vite` déjà lancé empêche `npm run test:e2e` (verrou) : arrêter ce serveur, ou lancer Playwright avec une config temporaire ajoutant `--bypass-lock`.
- À 320 px, « M-Energies » se coupe au trait d'union : utiliser un trait d'union insécable dans le texte du site.

- Les espaces et traits d'union insécables des textes sont écrits en `\u00A0` et `\u2011` dans `fr.js` / `en.js` (ESLint refuse les espaces irrégulières écrites telles quelles).
- `HTMLCanvasElement getContext not implemented` dans la sortie de `npm test` : message de jsdom lié à axe-core, sans effet.
- Tests : `src/test/setup.js` vide `localStorage` et remet `data-theme` / `lang` après chaque test ; `src/test/render.jsx` (`renderWithSite`) fournit langue et routeur.
- Le modèle ia-kit `templates/client/README.md` a un titre `# **NOM_PROJET** — client` (Prettier a transformé `__NOM_PROJET__`) : le remplacement automatique du nom ne s'y fait pas. Corrigé à la main ici.

## Journal

- 2026-12-16 — Cadrage terminé, `CAHIER-DES-CHARGES.md` validé par l'utilisatrice ; plan validé (design, front en 3 blocs, audit, mise en ligne).
- 2026-12-16 — Squelette client posé (`/ia-kit:squelette-client portfolio mono`) et adapté à un site sans API ; lint, tests, build, Prettier et liste Playwright vérifiés.
- 2026-12-16 — `.gitignore` : `explorations/photos/` exclu du dépôt (photos personnelles gardées en local).
- 2026-12-16 — Design : goûts recueillis sur 10 portfolios ciblés (One Page Love, Awwwards), 5 variantes écrites dans `design/variantes/` ; vérification à l'écran en attente (serveur local refusé, à autoriser).
- 2026-12-16 — Retours de l'utilisatrice sur les 5 variantes (ses mots) : A préférée et la plus propre, mais « un peu vide, surtout sur les côtés » ; aime le parcours de B (balle qui va de gauche à droite), le hors du code de D (écran de jeu), le découpage du début façon manga (C), la liste « autres projets » de E ; n'aime pas vraiment les couleurs des variantes, sauf le bleu clair de D (`#e6f2ff`). Prochaine étape : faire valider la reformulation (mélange sur la base de A), puis proposer 2 ou 3 palettes autour du bleu clair.
- 2026-12-16 — Variante A+ validée ; 3 palettes proposées (`palettes.html`, vérifiées en 1440 et 320 px), « Menthe et or » choisie ; portrait remis en case haute pour garder la tête entière. Dossier `.playwright-mcp/` supprimé ; agent design d'ia-kit modifié (étape 1 : exemples du même type que le projet, « j'aime / j'aime pas »).
- 2026-12-16 — `palettes.html` : le nom de l'accueil passe d'un titre `h3` à un paragraphe `<p class="titre">`, même apparence. Raison : la page sautait du `h1` au `h3` (ordre des titres signalé par le contrôle de design, utile aux lecteurs d’écran).
- 2026-12-16 — Disposition de l'accueil validée (photo en pleine hauteur) ; page `a-plus.html` écrite et vérifiée (1440, 800, 320 px, clair et sombre, carte retournée). Corrigé à 320 px : en-tête sur une ligne, scotch qui débordait, noms à trait d'union insécables. Textes ajoutés à valider : post-it du contact et « — la règle du jeu ».
- 2026-12-16 — Retours de l'utilisatrice sur A+ : bonne base. Corrigé : chiffres du ping alignés, club « SAV TT Verdun » (plus Faulquemont), « 280e française ». En attente : (1) phrase d'accroche « Je code des applis, et les agents IA… » jugée incompréhensible, à remplacer ; (2) vraies images pour les cartes projets ; (3) autres projets : tous visibles en ligne sauf SneakAI (GitHub seul) — liens dans l'ancien portfolio (`Gwendo8/Portfolio`, `index.html`) ; (4) spécialité IA : la phrase ne la convainc pas, et ia-kit n'est pas qu'une équipe d'agents (commandes, outils, gardiens…) : ajouter un lien vers la carte du plugin (https://gwendo8.github.io/ia/carte.html) ; (5) contact : simple pour la V1.
- 2026-12-16 — `a-plus.html`, suite des retours : nouvelle phrase d'accroche (« Je crée des applis web de A à Z, avec une équipe d'agents IA que j'ai construite moi-même. », bulle élargie à 30ch) ; vrais liens des autres projets (ReuniGo, Bubble Up et Piano « En ligne », AnimeDeck et SneakAI vers GitHub) ; vraies coordonnées dans le contact (e-mail avec coupure possible après « @ », `overflow-wrap: break-word` au lieu de `anywhere`). Phrase d'accroche validée par l'utilisatrice. Coupure du contact : pour ne pas couper l'adresse au milieu d'un mot à 320 px (confirmé par l'utilisatrice le 2026-12-16).
- 2026-12-16 — A+ complétée avec l'utilisatrice : accroche n°1 (« Je crée des applis web de A à Z… ») ; section IA refaite en « équipe + post-it » (tableau des 6 agents et du chef, post-it commandes 8 / outils 2 / gardiens 9, phrase « Les agents codent vite. Moi, je fixe les règles, je relis et je décide. », bouton vers la carte d'ia-kit) ; vrais liens (ReuniGo, Bubble Up, Piano en ligne ; AnimeDeck = `Gwendo8/projet-carte-ionic` et SneakAI = `Gwendo8/ia-chaussure`, GitHub seul ; esc-table-tennis écarté) ; contact rempli depuis l'ancien portfolio. Images : SneakAI = capture « Analyser » de l'ancien portfolio, ia-kit = capture de la carte en ligne (`design/variantes/img/`, hors Git). En attente : captures de l'intérieur de Platine et Mijote, fournies par l'utilisatrice (les sites en ligne ne montrent que la connexion).
- 2026-12-16 — `a-plus.html` : captures de Platine et Mijote ajoutées sur leurs cartes ; carte SneakAI passée à 3 écrans de téléphone côte à côte (accueil, analyse, historique, nouvelle classe `.v-ecrans`) au lieu d'une seule capture — raison : demande de l'utilisatrice (les 3 écrans mobiles de l'ancien portfolio). Accueil et sections resserrés (espaces entre sections 72 → 44 px, nom plus petit, colonne du nom élargie 1.55fr → 1.9fr, hauteurs minimales retirées, portrait limité à 300 px en téléphone) — raison : demande de l'utilisatrice (« accueil réduit »). Vérification à l'écran de ces changements : refaite avec les suivants.
- 2026-12-16 — Retours sur A+ (2) : accueil réduit, sections resserrées (44 px), captures Platine/Mijote fournies par l'utilisatrice, SneakAI = les 3 écrans mobiles de l'ancien portfolio. Intitulé « Alternante DevOps chez M-Energies » (validé). Parcours en forme A (validée) : la piste ne suit que les postes, avec leurs missions (tirées du CV `cv-alternance.pdf` et de l'ancien portfolio) ; bloc « Formation » à côté (≥ 1100 px) ou dessous. En attente : missions chez M-Energies (l'utilisatrice les donnera) ; poste de technicienne support : Econocom, en mission au Département de la Moselle (confirmé par l'utilisatrice) ; image d'ia-kit : la mascotte de Claude Code en autocollant (fournie par l'utilisatrice le 2026-12-16). Ensuite : DESIGN.md, maquettes Figma, suppression de `.playwright-mcp/`.
- 2026-12-16 — Carte ia-kit : autocollant de la mascotte Claude Code (`img/claude.png`, hors Git, classe `.v-logo`), vérifié en 1440 et 320 px, clair et sombre. Formation : le panneau à droite de la piste ne plaît pas à l'utilisatrice ; 3 propositions dans `design/variantes/formation.html` (l'échange travail / école, diplômes épinglés, montée de niveau), avec les missions M-Energies rédigées d'après ses mots, à valider. Platine et Mijote : elle propose plusieurs captures pour faire comme SneakAI.
- 2026-12-16 — Missions M-Energies corrigées dans `formation.html` à la demande de l'utilisatrice : « agents » ajouté à la configuration Claude Code de travail, « en équipe » retiré après les présentations de projets. Choix de la formation en attente (proposition 1 conseillée).
- 2026-12-16 — Formation : l'utilisatrice choisit la proposition 2 (diplômes épinglés), avec les diplômes du plus ancien (à gauche) au plus récent (à droite) ; ordre inversé dans `formation.html`, vérifié en 1440 et 800 px. Ordre validé par l'utilisatrice.
- 2026-12-16 — `a-plus.html` : formation intégrée en diplômes épinglés sous la piste (classes `.diplomes`, `.diplome`, `.niveau` ; titres en `h4` sous « Formation ») à la place du panneau à droite ; missions M-Energies ajoutées dans la piste. Vérifié en 1440, 800 et 320 px, clair et sombre.
- 2026-12-16 — `a-plus.html` : cartes Platine et Mijote en 3 captures empilées (captures d'ordinateur fournies par l'utilisatrice, trop larges pour être alignées comme SneakAI) ; diplôme renommé « BUT Informatique, parcours Réalisation d'applications » (demande de l'utilisatrice). Vérifié en 1440, 800 et 320 px, clair et sombre.
- 2026-12-16 — `a-plus.html` : cartes Platine et Mijote refaites en « ordinateur en fond + 2 téléphones devant » (classe `.v-duo` à la place de `.v-pile`), à la demande de l'utilisatrice, avec ses captures téléphone. Fond de Platine : l'écran « Ajouter », pour éviter le catalogue et sa photo d'Adèle Castillon (demande de l'utilisatrice) ; fond de Mijote : la recette, pour ne pas montrer deux fois le planning. Vérifié en 1440 et 320 px, clair et sombre ; validé par l'utilisatrice (« vrm nickel »). Repéré : à 320 px, la page dépasse de 3 px à cause du scotch de la photo de ping (défaut antérieur, correction proposée).
- 2026-12-16 — `a-plus.html`, projets : année affichée sur chaque carte (« musique · 2026 ») et en tête de chaque ligne des autres projets (`.annee`), pour qu'un ancien projet ne passe pas pour récent (demande de l'utilisatrice). Années tirées de la création des dépôts GitHub, confirmées par l'utilisatrice : Platine, Mijote, ia-kit 2026 ; SneakAI, ReuniGo 2025 ; AnimeDeck 2024 ; Bubble Up, Piano 2022. Descriptions de Platine et Mijote précisées d'après leurs README (demande de l'utilisatrice ; Platine n'est pas présentée comme « mon Spotify », à sa demande). 4 cartes gardées (avis partagé). Cartes passées à 410 px de haut entre 1021 et 1120 px, où le texte plus long débordait. Vérifié de 320 à 1440 px.
- 2026-12-16 — `a-plus.html` modifié hors de cette conversation (22 h 23) : fichier reformaté par Prettier, et ReuniGo décrit par « Gestion de réunions » au lieu de « Gestion de réunions, créée chez Saint-Gobain ». Changements faits par l'utilisatrice (confirmé le 2026-12-16).
- 2026-12-16 — `a-plus.html` : scotch de la photo de ping rentré en téléphone (`.ping::before`, `.ping::after` à −10 px sous 760 px), il faisait dépasser la page de 3 px à 320 px (correction acceptée par l'utilisatrice). Vérifié à 320, 400 et 760 px.
- 2026-12-16 — `a-plus.html` validée par l'utilisatrice (« c'est bon pour moi pour le moment »). `DESIGN.md` écrit d'après cette page, contrastes recalculés (tous ≥ 4,5 en clair et en sombre). Points ouverts : publication des photos hors Git sur Cloudflare Pages, conditions d'usage de la mascotte Claude Code, polices servies par le site (`@fontsource`) plutôt que par Google.
- 2026-12-16 — `DESIGN.md` validé par l'utilisatrice, avec ses choix : photos du site dans Git, mascotte autorisée, polices `@fontsource`.
- 2026-12-17 — Étape design terminée : maquettes Figma remplacées par `a-plus.html` (choix de l'utilisatrice) ; dossier `.playwright-mcp/` supprimé. Prochaine étape : front.
- 2026-12-17 — Front, bloc 1 : thème, polices, langues FR/EN, en-tête, accueil, page 404 ; tests, e2e et vérification visuelle (320 à 1440 px, clair/sombre, FR/EN) faits. Validé par l'utilisatrice avec les textes EN ; « guards that watch on their own » devient « guards that run automatically ». Lien d'évitement ajouté au bloc 2, accepté par l'utilisatrice. Reste : blocs 2 et 3.
- 2026-12-17 — Front, bloc 2 : cartes projets à retourner (clavier, focus, `inert`, mouvement réduit), autres projets, spécialité IA (équipe, post-it, phrase, bouton), lien d'évitement ; textes FR/EN, tests, e2e ; vérifié de 320 à 1440 px, clair et sombre, FR et EN, avant et après retournement. Validé par l'utilisatrice avec les textes EN. Liens externes passés en nouvel onglet (`LienExterne`, choix de l'utilisatrice) ; tests et e2e adaptés. Reste : bloc 3 (Parcours, Hors du code, Contact), et le décalage d'un pixel à 760 et 860 px du bloc 1.
- 2026-12-17 — Front, bloc 3 : Parcours (piste, balle de ping suivant le défilement, diplômes épinglés), Hors du code (photo scotchée, quêtes annexes), Contact (coordonnées + post-it) ; textes FR/EN, tests, e2e ; correction du décalage d'un pixel du bloc 1 ; vérifié de 320 à 1440 px, clair et sombre, FR et EN, balle en haut et en bas de la piste. En attente : validation par l'utilisatrice, avec les textes EN.
- 2026-12-17 — Bloc 3 validé par l'utilisatrice. Choix : balle actuelle gardée en mouvement réduit (descend sans aller-retour) ; téléphone gardé sur le site, après rappel du risque de démarchage. Retouches : « Une alternance » retiré du post-it du contact (FR et EN, demande de l'utilisatrice), « Saint‑Avold » en trait d'union insécable. En attente : (1) tutoiement ou vouvoiement des textes du site (« Clique », « Fais défiler », « Écris-moi »), conseil du chef : vouvoyer ; (2) stage SNCF : absent du CV `cv-alternance.pdf`, cité seulement sur la carte du BTS ; l'utilisatrice veut peut-être un poste à part dans le parcours (dates et missions à lui demander) ; (3) anglais du DUT : « 1-year fast track » proposé à la place de « 1-year bridge year », sans réponse. Ensuite : audit, puis mise en ligne.
- 2026-12-17 — Points en attente réglés : vouvoiement dans tout le site ; stage SNCF ajouté comme 5e poste du parcours (FR et EN, missions à relire par l'utilisatrice) ; DUT en anglais « 1-year fast track ». Test du parcours passé à 5 postes ; lint, tests (72) et build passent ; vérifié en 1440 px (FR) et 320 px (EN), sans débordement. Repéré pour l'audit : `favicon.ico` manquant (erreur 404 dans la console). Prochaine étape : audit.
- 2026-12-17 — Stage SNCF (année 2021 et missions) validé par l'utilisatrice, avec le DUT « 1-year fast track ». Prochaine étape : audit, fait dans la conversation principale (agent `auditeur` sur Opus, même modèle).
- 2026-12-17 — Avant l'audit, l'utilisatrice veut finir la V1 : (1) contact trop basique (look et contenu), (2) ping trop tard dans la page (idée du chef : une touche dès l'accueil), (3) animés et jeux vidéo à préciser. Commencé par le contact : recherche d'inspiration sur Footer.design, 4 exemples gardés dans `design/inspirations/contact/`, recadrés sur l'exemple seul car les captures de la galerie entière étaient incompréhensibles pour l'utilisatrice. En attente : son choix parmi les exemples.
- 2026-12-17 — L'utilisatrice ne savait pas choisir sur les captures et a demandé de voir tous les styles : `design/variantes/contact.html` montre les 4 versions du contact (note manuscrite + tuiles, autocollants, affiche, « À vous de servir » + pile de balles) avec ses vraies coordonnées, sa disponibilité et sa zone ; boutons « Écrivez-moi » et « Copier l'adresse ». Ajoutée à `apercu.html`. Vérifiée en 1280 et 320 px, clair et sombre, sans débordement. En attente : son choix.
- 2026-12-17 — L'utilisatrice hésite entre la version 3 (affiche) et la 4 (« À vous de servir » + balles) : 2 mélanges ajoutés à `contact.html` — A : case de l'affiche avec le titre « À vous de servir. », les balles tombent dans la case de droite sous la bulle ; B : même case, le tas de balles en bas de page. Vérifiés en 1280 et 320 px, sans débordement (case de droite agrandie sur téléphone, le tas touchait la bulle). En attente : son choix entre A et B. Ensuite : ping dès l'accueil, puis animés et jeux vidéo, puis audit.
- 2026-12-17 — L'utilisatrice choisit le mélange A, avec la bulle au milieu de la case de droite (« ça fait un trop gros espace » quand elle était en haut). Bulle centrée en hauteur en ordinateur ; sur téléphone (≤ 860 px) elle reste en haut, sinon elle toucherait le tas de balles. Vérifié en 1280, 900 et 320 px, sans débordement. En attente : son accord sur la bulle centrée, puis codage du contact dans le site.
- 2026-12-17 — Mélange A validé par l'utilisatrice avec la bulle centrée. Sa demande : les balles retombent à chaque retour sur la section, pas seulement la première fois. Page d'essai corrigée : la pile se vide quand la case a complètement quitté l'écran et se remplit quand un tiers de la case est visible. Testé en aller-retour à 1280 px. Prochaine étape : coder ce contact dans le site (agent `front`).
- 2026-12-17 — Inspirations et pages d'essai du contact enregistrées (`design/inspirations/contact/`, dont `sources.md` : les 4 exemples de Footer.design et ce qu'on y retient ; `design/variantes/contact.html`).
- 2026-12-17 — Contact codé dans le site par l'agent `front` (mélange A : bulle centrée, balles qui retombent à chaque retour, copie de l'adresse, textes FR et EN). Lint, tests (83) et build passent (relancés par le chef) ; e2e passés chez l'agent (12, 2 ignorés en téléphone) avec un verrou contourné, car un serveur `vite` de l'utilisatrice occupait le terrain. Vérifié par le chef en 320, 768 (sombre, EN) et 1280 px. En attente : validation par l'utilisatrice, avec les textes EN.
- 2026-12-17 — Contact validé par l'utilisatrice, textes EN compris (bulle gardée en « A job, a question? I reply fast. »). Prochaine étape : le ping visible dès l'accueil, puis animés et jeux vidéo dans « Hors du code », puis audit et mise en ligne.
- 2026-12-17 — Ping dès l'accueil : recherche d'exemples (peu de portfolios de dev montrent leur sport dans l'accueil ; retenu : étiquettes « développeur · athlète » de tanishved.netlify.app). 3 versions dans `design/variantes/accueil-ping.html`, puis le mélange de la 2 et de la 3 demandé par l'utilisatrice (lecture A confirmée), avec la photo au service. Vérifié en 1280 px (clair et sombre), 800 et 320 px, sans débordement ; badge déplacé à gauche, il cachait le visage. Mélange A validé. En attente : la photo de « Hors du code » parmi `ping-1` à `ping-3`, puis codage par l'agent `front`.

<!-- ia-kit:synchro arbre=8801000cd34216bb8fd703626f0456ff817a98d6 projet=eef2862978a78b120e97e71b248a7eb467e56ee9 : point de synchro des hooks ia-kit, ne pas modifier -->
