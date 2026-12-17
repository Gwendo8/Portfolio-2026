# PROJET.md — Portfolio

Document vivant du projet : fonctionnalités et leurs fichiers, décisions, pièges, journal. Le besoin validé est dans `CAHIER-DES-CHARGES.md`.

## Fonctionnalités

Statuts : à faire / en cours / faite.

### Socle client (squelette)

Statut : faite

- `client/` : squelette ia-kit (React, Vite, Tailwind, React Router, Vitest, ESLint), adapté à un site sans API.
- `client/src/pages/home/HomePage.jsx` : page provisoire ; `client/src/components/layout/Layout.jsx` : cadre commun ; `client/src/router.jsx`.
- `client/src/main.jsx` : point d'entrée (langues, routeur) ; `client/src/pages/not-found/NotFoundPage.jsx` : page introuvable (FR et EN).
- Composants communs : `client/src/components/ui/Button.jsx` (lien en forme de bouton, plein ou trait), `client/src/components/ui/LienExterne.jsx` (nouvel onglet, annoncé aux lecteurs d'écran), `client/src/components/ui/Case.jsx`, `client/src/components/ui/Section.jsx`.
- Tests de bout en bout : `playwright.config.js` (lance seulement le front, dans sa version construite : `npm run build` puis `vite preview`), `e2e/accueil.spec.js`, `e2e/robustesse.spec.js` (parcours de l'audit).

### Design

Statut : faite — `a-plus.html` et `DESIGN.md` validés par l'utilisatrice (2026-12-16) ; `a-plus.html` tient lieu de maquette (pas de Figma).

- `DESIGN.md` : la fiche de style que le front suit (couleurs et contrastes, polices, grilles, composants, animations, points de rupture), tirée de `a-plus.html`.

- `design/variantes/a-carnet.html`, `b-table.html`, `c-manga.html`, `d-jeu.html`, `e-autocollants.html` : une page d'aperçu autonome par variante (tout le site, clair et sombre).
- `design/variantes/a-plus.html` : la variante retenue (A+, palette Menthe et or), tout le site en clair et en sombre ; vérifiée en 1440, 800 et 320 px. Parcours : la piste des postes en pleine largeur, puis les diplômes épinglés du plus ancien au plus récent. Carte ia-kit : `img/claude.png` (classe `.v-logo`). Images des cartes dans `design/variantes/img/` (hors Git) : `platine.jpg`, `mijote.jpg`, `sneakai-home.jpg`, `sneakai-analyse.jpg`, `sneakai-histo.jpg` ; la classe `.v-ecrans` aligne plusieurs captures de téléphone sur une carte. Platine et Mijote : 1 capture d'ordinateur en fond et 2 captures de téléphone devant (classe `.v-duo`, images `.ordi` et `.tel`) : `platine-ajouter.jpg` + `platine-tel-ajouter.jpg`, `platine-tel-lecteur.jpg` ; `mijote-recette.jpg` + `mijote-tel-assiette.jpg`, `mijote-tel-planning.jpg` (captures téléphone sans barre d'état, 360 × 720). `platine-catalogue.jpg`, `mijote-planning.jpg` et les carrées ne servent plus.
- `design/variantes/formation.html` : page d'essai, 3 façons d'intégrer la formation au parcours (l'échange, diplômes épinglés, montée de niveau), avec les missions M-Energies.
- `design/variantes/accueil-ping.html` : le ping dès l'accueil. En tête, le **mélange A validé** (classes `.mix`, `.case-ping.carte-joueuse`) ; dessous, les 3 versions proposées (autocollant, case de plus, carte de joueuse). Images : `img/ping.jpg` (au service) et `img/ping-1.jpg` à `ping-3.jpg` (recadrées depuis `explorations/photos/ping-capture-*.png`, hors Git).
- `design/variantes/hors-du-code.html` : 3 formes pour détailler animés et jeux vidéo dans le panneau « quêtes annexes », avec la photo `img/ping-3.jpg` ; forme B retenue, déclinée avec vraies images (`.cases-images`, `img/loisir-*.jpg`) ou dessins au trait (`.cases-dessins`).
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

Statut : faite (bloc 1) ; carte de joueuse (mélange A) ajoutée et validée par l'utilisatrice (2026-12-17).

- `client/src/components/home/HeroSection.jsx` (+ test), `PlayerCard.jsx` (carte de joueuse : 4e case, cadre or, photo `client/public/img/ping.jpg`, badge du classement en haut à gauche ; chiffres et club repris de `data/horsDuCode.js` ; textes `t.hero.carte*` et `t.hors.rang`), `client/public/img/portrait.jpg`, `client/src/pages/home/HomePage.jsx` (assemble les sections), `e2e/accueil.spec.js`.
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

Statut : faite — photo ping-3 et inventaire en images (forme B « images 1 ») codés et validés par l'utilisatrice, textes EN compris (2026-12-17).

- `client/src/components/beyond/BeyondSection.jsx` (photo scotchée avec `.scotch-photo`, panneau « quêtes annexes », inventaire) et `StatBox.jsx` (case de chiffre, `dl`), `HobbyCase.jsx` (case d'inventaire : image en fond sous voile, nom blanc, étiquette animé/jeu ; 4 colonnes dès 1021 px, 2 en dessous) ; chiffres, club et liste `LOISIRS` (nom, type, image, cadrage) : `client/src/data/horsDuCode.js` ; textes : `t.hors` ; photo : `client/public/img/ping-3.jpg` ; images : `client/public/img/loisir-*.jpg` (osu! sans zoom).

### Contact

Statut : faite — validée par l'utilisatrice avec les textes EN (2026-12-17). Refonte « mélange A » de `design/variantes/contact.html` (inspirations : `design/inspirations/contact/`).

- `client/src/components/contact/ContactSection.jsx` : case de manga (tampon, titre, disponibilité, grand e-mail, boutons « Écrivez-moi » / « Copier l'adresse », petits liens) + case de droite (bulle centrée, pile de balles). `PileBalles.jsx` (affichage, `aria-hidden`), `IconeContact.jsx` (icônes). Données : `client/src/data/contact.js` (`EMAIL`, `PETITS_LIENS`) ; textes : `t.contact`.
- Hooks : `hooks/contact/useChuteBalles.js` (IntersectionObserver sur la case de droite : balles à un tiers visible, pile vidée seulement quand la case a quitté l'écran, recalcul au redimensionnement), `useCopie.js` (copie + retour 2,5 s, annoncé par une zone `role="status"`). Calcul du tas : `utils/balles.js`. Animation : `styles/contact.css` (supprimée en mouvement réduit).
- Tests : `ContactSection.test.jsx`, `useChuteBalles.test.jsx`, `balles.test.js` ; `e2e/contact.spec.js` (balles qui tombent, se vident, retombent ; copie) et `e2e/parcours.spec.js` (contact en anglais, LinkedIn nouvel onglet).
- Piège : sous 860 px la case de droite passe sous le texte, donc sur téléphone les balles tombent seulement quand on atteint cette case.

### Audit

Statut : faite — rapport `AUDIT.md` (2026-12-17) ; les 3 importants et les 6 mineurs corrigés le jour même (choix de l'utilisatrice : tout corriger, icône = balle de ping orange).

- `AUDIT.md` : 0 critique, 3 importants (aperçu du lien vide, icône d'onglet manquante, e2e bloqués par le serveur de dev), 6 mineurs, 4 suggestions (restent ouvertes : images en WebP, menu en téléphone, React Router, mesure PageSpeed après la mise en ligne).
- Fichiers des corrections : `client/index.html` (titre, description et balises d'aperçu en dur, icônes), `client/public/og-image.png` (aperçu 1200 × 630, capture de l'accueil), `client/public/favicon.svg` et `apple-touch-icon.png` (balle de ping orange), `client/public/robots.txt`, `client/public/_headers` (en-têtes de sécurité Cloudflare) ; couleurs fixes en variables dans `client/src/index.css` (`--reflet-balle`, `--balle-blanche`, `--cadre-tel`, `--voile-inventaire-fond`, `--voile-inventaire`), utilisées par `client/src/styles/contact.css` (reflet et balles blanches de la pile), `cartes.css`, `parcours.css` et `HobbyCase.jsx` ; noms accessibles des cartes (« <nom>… retourner la carte ») : `ProjectCard.jsx`, tests `ProjectCard.test.jsx` et `ProjectsSection.test.jsx`, `e2e/projets.spec.js`.
- Tests de bout en bout : `e2e/robustesse.spec.js` ; `playwright.config.js` lance la version construite.

### Mise en ligne (Cloudflare Workers, gwendo.fr)

Statut : faite (2026-12-17) — en ligne sur https://gwendo.fr ; faite à la main, ia-kit n'a pas de commande pour Cloudflare.

- `client/wrangler.jsonc` : réglages de mise en ligne, écrits pour **Cloudflare Workers** (site statique, sans code serveur) : nom `portfolio`, publication du dossier `client/dist/` construit par `npm run build`, une adresse inconnue renvoie `index.html` (`not_found_handling: single-page-application`, la page introuvable de React s'affiche). `client/public/_headers` est aussi lu par Workers.
- Réglages côté Cloudflare (tableau de bord, pas dans le code) : projet Workers `portfolio` relié au dépôt GitHub `Gwendo8/Portfolio-2026`, branche `main`, Path `/client`, Build `npm run build`, Deploy `npx wrangler deploy`, Preview builds activés. Adresse provisoire : `portfolio.gwendolinedardari7.workers.dev`. Domaine personnalisé : `gwendo.fr` seul.
- Mise à jour du site : chaque `git push` sur `main` reconstruit et republie le site.

## Décisions

- **Front seul** (2026-12-16) : pas de base ni d'API, le contenu est écrit dans le projet. Étapes : design → front → audit (pas de `bdd` ni de `back`).
- **Squelette adapté** (2026-12-16) : retirés du modèle ia-kit les morceaux liés à une API (`services/`, `hooks/health/`, `utils/errorMessage.js`, proxy `/api` de Vite, `.env.example`, préparation de la base de test pour Playwright).
- **Cloudflare Pages plutôt que le serveur maison** (2026-12-16) : un portfolio doit rester en ligne même si le mini PC s'arrête, et n'a besoin d'aucun serveur.
- **Cloudflare Workers plutôt que Pages** (2026-12-17, choix de l'utilisatrice) : Cloudflare présente désormais Pages comme « legacy » ; Workers évite une migration future, pour le prix d'un petit fichier `client/wrangler.jsonc`.
- **`gwendo.fr` sans `www`** (2026-12-17, choix de l'utilisatrice) : `www.gwendo.fr` n'est pas branché (pas de renvoi), après rappel qu'un visiteur qui le tape tombe sur une erreur.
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

- 2026-12-17 — Contact validé par l'utilisatrice, textes EN compris (bulle gardée en « A job, a question? I reply fast. »). Prochaine étape : le ping visible dès l'accueil, puis animés et jeux vidéo dans « Hors du code », puis audit et mise en ligne.
- 2026-12-17 — Ping dès l'accueil : recherche d'exemples (peu de portfolios de dev montrent leur sport dans l'accueil ; retenu : étiquettes « développeur · athlète » de tanishved.netlify.app). 3 versions dans `design/variantes/accueil-ping.html`, puis le mélange de la 2 et de la 3 demandé par l'utilisatrice (lecture A confirmée), avec la photo au service. Vérifié en 1280 px (clair et sombre), 800 et 320 px, sans débordement ; badge déplacé à gauche, il cachait le visage. Mélange A validé. En attente : la photo de « Hors du code » parmi `ping-1` à `ping-3`, puis codage par l'agent `front`.
- 2026-12-17 — Photo de « Hors du code » : `ping-3` (t-shirt noir, en position d'attente, légende « en position d'attente »), choix de l'utilisatrice. Elle avait d'abord répondu « la 2 » au conseil du chef (`ping-2`), mais pensait à celle-ci : corrigé dans la page d'essai. Animés et jeux vidéo donnés par l'utilisatrice : Naruto, Death Note, The Eminence in Shadow (« le truc avec Shadow Garden », confirmé par l'utilisatrice), Hunter × Hunter ; osu!, Fortnite, GTA 6 (sorti sur console, confirmé par l'utilisatrice), Minecraft. 3 formes dans `design/variantes/hors-du-code.html` (A pastilles par famille, B inventaire de jeu, C post-it « Et sinon… »), avec la photo `ping-2`, vérifiées en 1280 px (clair), 800 et 320 px (sombre), sans débordement. Forme B (inventaire) choisie par l'utilisatrice ; sous 1021 px les cases passent sur 2 colonnes (sur 4, elles étaient trop serrées à 800 px), vérifié en 800 et 320 px. Petite image de fond dans chaque case (demande de l'utilisatrice) : le chef a signalé que les visuels officiels appartiennent aux studios (toléré, pas autorisé). Version « dessins au trait faits maison » ajoutée à la page (shuriken, cahier, épée et lune, canne à pêche, cercle d'osu!, ravitaillement, palmier, cube d'herbe), vérifiée en 1280 et 320 px (sombre). Wikipédia a refusé les téléchargements (erreur 429) ; l'utilisatrice a fourni les 8 visuels (originaux dans `explorations/photos/loisirs/`, copies allégées `design/variantes/img/loisir-*.jpg`, hors Git). Version « vraies images » ajoutée (visuel en fond sous un voile sombre, nom en blanc), vérifiée en 1280 et 320 px (sombre). Vraies images choisies et validées par l'utilisatrice (« franchement nickel »), avec ses 8 visuels tels quels : le chef avait signalé que celui d'Eminence est un poster de fan (« I AM ATOMIC », droits de son artiste). osu! affiché sans zoom (le zoom ne montrait que du rose, retour de l'utilisatrice). Prochaine étape : codage par l'agent `front` (carte de joueuse dans l'accueil, photo `ping-3` et inventaire en images dans « Hors du code »).
- 2026-12-17 — Carte de joueuse (accueil) et « Hors du code » (photo `ping-3`, inventaire en images) codés par l'agent `front` ; lint, tests (83) et build relancés par le chef, vérifié par lui en 1280 px (clair, FR) et 320 px (sombre, EN), sans débordement. Validés par l'utilisatrice avec les textes EN (« ready position », « Inventory », « anime » / « game », « Table tennis »). La carte dorée garde ses couleurs en sombre. Pour l'audit : favicon manquant, contraste du texte blanc des cases d'inventaire à mesurer. Prochaine étape : audit, puis mise en ligne.
- 2026-12-17 — Audit complet fait par le chef (méthode de l'agent `auditeur`, même modèle) → `AUDIT.md`. Lint, 83 tests, build, `npm audit` (0 faille) et 12 parcours e2e (sur la version construite) passent ; axe et parcours clavier en 1440 et 320 px, clair/sombre, FR/EN. 0 critique, 3 importants, 6 mineurs, 4 suggestions. En attente : choix des corrections par l'utilisatrice et des parcours e2e à ajouter.
- 2026-12-17 — `AUDIT.md` ajouté au suivi de Git ; contenu conforme à la section « Audit » (0 critique, 3 importants, 6 mineurs, 4 suggestions, tous « à corriger »). Statuts inchangés : audit en cours, corrections toujours à choisir par l'utilisatrice.
- 2026-12-17 — Corrections de l'audit, toutes demandées par l'utilisatrice : aperçu du lien, icône (balle orange), noms accessibles des cartes et du bouton FR/EN, Zod retiré, couleurs fixes en variables, `_headers` (agent `front`, Sonnet, relu par le chef) ; e2e sur la version construite et 5 parcours ajoutés, carte de `PROJET.md` complétée, `DESIGN.md` mis à jour (carte de joueuse, inventaire, contact, balles, couleurs fixes, couple interdit ; thème clair par défaut corrigé) par le chef. Lint, 83 tests, build et 21 e2e passent. Prochaine étape : mise en ligne sur Cloudflare Pages.
- 2026-12-17 — Carte de `PROJET.md` complétée pour deux fichiers des corrections de l'audit : `contact.css` (reflets des balles en variables `--reflet-balle` et `--balle-blanche`) et `ProjectsSection.test.jsx` (boutons des cartes cherchés par leur nouveau nom accessible, qui commence par le nom du projet). Statuts inchangés.
- 2026-12-17 — Mise en ligne commencée : `client/wrangler.jsonc` ajouté, réglages pour Cloudflare Workers en mode site statique (dossier `dist/`, adresses inconnues renvoyées vers `index.html`). Statut de la mise en ligne : en cours. Workers choisi par l'utilisatrice à la place de Pages.
- 2026-12-17 — Site en ligne sur https://gwendo.fr (Cloudflare Workers, HTTPS valide). Vérifié par le chef en ligne de commande : en-têtes de `_headers` envoyés, adresse inconnue → page introuvable de React, image d'aperçu, icônes, `robots.txt` et photos servis. Vérifié par l'utilisatrice en téléphone et en ordinateur. Reste : mesure PageSpeed (suggestion de l'audit).

<!-- ia-kit:synchro arbre=106fa8b0fff2007b5787dbde77064e5453f293cc projet=8cefc11a789fbde83a3c266112f43c2ae4fbf34b : point de synchro des hooks ia-kit, ne pas modifier -->
