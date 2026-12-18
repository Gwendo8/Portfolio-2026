# Audit du portfolio

**Date** : 2026-12-17
**Périmètre** : audit complet (sécurité, cohérence, qualité, tests, performance, accessibilité) du site `client/`, avant la mise en ligne.
**Fait par** : le chef de projet, en appliquant la méthode de l'agent `auditeur` (même modèle : pas d'agent à part).

## Résumé

Le site est sain : lint, 83 tests unitaires (couverture 98 %), build et `npm audit` (0 faille) passent ; les 12 parcours de bout en bout passent sur la version construite ; aucune erreur d'accessibilité bloquante, navigation au clavier complète avec contour visible, aucun débordement à 320 px, en clair, en sombre, en français et en anglais.

Aucun problème critique. Trois points importants, tous à régler avant la mise en ligne : l'aperçu vide quand on partage le lien (LinkedIn, e-mail), l'icône d'onglet manquante, et les tests de bout en bout qui refusent de se lancer quand le serveur de dev tourne.

| Gravité       | Nombre |
| ------------- | ------ |
| 🔴 Critique   | 0      |
| 🟠 Important  | 3      |
| 🟡 Mineur     | 6      |
| 💡 Suggestion | 4      |

## État des lieux (commandes lancées)

- `npm run lint` (client) : 0 erreur.
- `npm run test:coverage` (client) : 23 fichiers, 83 tests, tous verts. Couverture : 98,5 % des instructions, 94 % des branches. Seuls trous : `router.jsx` (déclaration des routes, testée par les e2e) et deux branches de secours (`PileBalles.jsx:10`, `useChuteBalles.js:25-40`, navigateur sans `IntersectionObserver`).
- `npm audit` (client et racine) : 0 faille.
- `npm run build` : réussi. JavaScript 362 Ko (115 Ko compressé), CSS 37 Ko (9 Ko compressé).
- Tests de bout en bout : voir I-3 et la section « Tests de bout en bout ».
- Navigateur (Chrome, version construite, `vite preview`) : axe-core en 1440 et 320 px × clair/sombre × FR/EN ; parcours au clavier en 1440 et 320 px ; contrastes recalculés à la main là où axe ne peut pas conclure (texte posé sur une image ou un motif).

## 🟠 Important

### I-1 — Le lien partagé n'a ni description ni image d'aperçu

- **Ce qui ne va pas** : dans `index.html`, la description est vide (`<meta name="description" content="" />`) et il n'y a aucune balise d'aperçu (`og:title`, `og:description`, `og:image`). La vraie description n'est posée qu'ensuite, par le JavaScript (`LanguageProvider.jsx`).
- **Où** : `client/index.html:6-7`.
- **Pourquoi c'est un problème** : LinkedIn, Slack, les messageries et Google lisent la page **sans lancer le JavaScript**. Exemple : une recruteuse colle `gwendo.fr` dans un message LinkedIn, et l'aperçu affiche « Gwendoline Dardari » sans phrase ni image. Pour un portfolio, cet aperçu est souvent le premier contact.
- **Correction proposée** : écrire en dur dans `index.html` la description française (celle de `fr.js`, `meta.description`), le titre complet (`meta.titre`), et les balises `og:title`, `og:description`, `og:image` (une image 1200 × 630, par exemple l'accueil ou la carte de joueuse), `og:url` (`https://gwendo.fr`), `og:locale` (`fr_FR`) et `twitter:card` (`summary_large_image`). Facultatif : un `robots.txt` simple.
- **Agent responsable** : `front` (image d'aperçu à choisir avec l'utilisatrice).
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### I-2 — L'icône d'onglet manque

- **Ce qui ne va pas** : aucune icône n'existe (`client/public/` ne contient que `img/`) et `index.html` n'en déclare aucune. Le navigateur cherche `/favicon.ico` et reçoit une erreur 404, visible dans la console (reproduit en 1440 px).
- **Où** : `client/index.html` (pas de `<link rel="icon">`), `client/public/`.
- **Pourquoi c'est un problème** : l'onglet affiche une icône grise générique, et une recruteuse qui ouvre la console voit une erreur dès le chargement. Sur iPhone, « Ajouter à l'écran d'accueil » donne une capture floue.
- **Correction proposée** : une icône SVG (par exemple la balle de ping orange du site, ou les initiales « GD » en menthe), plus une version PNG 180 × 180 pour iPhone (`apple-touch-icon`), déclarées dans `index.html`.
- **Agent responsable** : `front` (dessin de l'icône à valider par l'utilisatrice).
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### I-3 — Les tests de bout en bout ne se lancent pas quand le serveur de dev tourne

- **Ce qui ne va pas** : `npm run test:e2e` démarre un second serveur `vite` en mode dev. Vite 8 refuse deux serveurs de dev sur le même projet : avec `npm run dev` ouvert (port 5173), les tests s'arrêtent avant de commencer (« Found another Vite dev process for this project »). Reproduit le 2026-12-17.
- **Où** : `playwright.config.js:34-40` (`webServer.command`).
- **Pourquoi c'est un problème** : on lance justement les tests pendant qu'on développe. Exemple : on modifie une carte, on lance les tests pour vérifier, et ils échouent sans rien tester. L'agent `front` avait déjà dû contourner ce verrou.
- **Correction proposée** : tester la **version construite**, celle que Cloudflare servira : `webServer.command` = `npm run build && npx vite preview --port 5181 --strictPort`. `vite preview` n'est pas bloqué par le serveur de dev. Vérifié avec une copie temporaire de la configuration : les 12 parcours passent. C'est aussi plus fidèle à ce que verront les visiteurs.
- **Agent responsable** : `auditeur` (configuration des e2e, partagée avec `front`).
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

## 🟡 Mineur

### M-1 — 5 boutons ont un nom lu différent du texte affiché

- **Ce qui ne va pas** : les 4 cartes projets affichent « Platine musique · 2026 » mais s'appellent « Retourner la carte Platine » pour les lecteurs d'écran ; le bouton de langue affiche « FR / EN » mais s'appelle « Langue : français. Passer en anglais ». axe le classe « sérieux » (règle WCAG 2.5.3, « le nom contient le texte visible »).
- **Où** : `client/src/components/projects/ProjectCard.jsx:27`, `client/src/components/layout/LanguageToggle.jsx:14`.
- **Pourquoi c'est un problème** : une personne qui pilote son ordinateur à la voix dit ce qu'elle voit : « clique sur FR EN ». Le bouton ne s'appelle pas comme ça, la commande ne marche pas.
- **Correction proposée** : garder le texte visible au début du nom. Cartes : retirer `aria-label` et ajouter après le nom un texte masqué (`sr-only`) « , retourner la carte ». Langue : `aria-label` qui commence par « FR / EN », par exemple « FR / EN : passer en anglais ».
- **Agent responsable** : `front`.
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### M-2 — Zod est chargé sans servir

- **Ce qui ne va pas** : `main.jsx` importe Zod et règle ses messages en français, mais le site n'a aucun formulaire : c'est un reste du squelette.
- **Où** : `client/src/main.jsx:4,9-10`, `client/package.json` (`zod`).
- **Pourquoi c'est un problème** : du code inutile à lire et à maintenir. Le poids est faible (mesuré : 1,4 Ko compressé).
- **Correction proposée** : retirer l'import, les deux lignes de réglage et la dépendance.
- **Agent responsable** : `front`.
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### M-3 — Quelques couleurs écrites en dur hors du thème

- **Ce qui ne va pas** : les couleurs passent par les variables de `index.css`, sauf : le voile des cases de l'inventaire (`#14213d`, `rgba(15,26,46,…)`), le cadre des téléphones des cartes (`#14213d`) et le reflet des balles (`#fff`, `#e9eef6`).
- **Où** : `client/src/components/beyond/HobbyCase.jsx:10`, `client/src/styles/cartes.css:107`, `client/src/styles/contact.css:9,15`, `client/src/styles/parcours.css:11`.
- **Pourquoi c'est un problème** : ces couleurs sont voulues identiques en clair et en sombre, donc rien ne casse aujourd'hui. Mais si la palette change, elles seront oubliées.
- **Correction proposée** : des variables nommées dans `index.css` (`--voile-inventaire`, `--cadre-tel`, `--reflet-balle`), citées dans `DESIGN.md`.
- **Agent responsable** : `front`.
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### M-4 — DESIGN.md ne décrit pas les trois derniers ajouts

- **Ce qui ne va pas** : `DESIGN.md` ne parle ni de la carte de joueuse de l'accueil, ni de l'inventaire en images (voile, étiquettes « animé » / « jeu »), ni du nouveau contact (« À vous de servir », bulle, pile de balles).
- **Où** : `DESIGN.md` (aucune mention de « joueuse », « inventaire en images », « balles »).
- **Pourquoi c'est un problème** : `DESIGN.md` est la fiche que suit le front. Exemple : une retouche future du contact repartirait de l'ancien modèle.
- **Correction proposée** : ajouter ces trois composants (couleurs, tailles, comportement, mouvement réduit), d'après le code actuel et les pages d'essai (`accueil-ping.html`, `hors-du-code.html`, `contact.html`).
- **Agent responsable** : `design`.
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### M-5 — Quatre fichiers absents de la carte de PROJET.md

- **Ce qui ne va pas** : `Button.jsx`, `LienExterne.jsx`, `NotFoundPage.jsx` et `main.jsx` ne sont cités dans aucune section de `PROJET.md`.
- **Où** : `PROJET.md`, section « Fonctionnalités ».
- **Pourquoi c'est un problème** : la carte sert à trouver directement les fichiers d'une fonctionnalité. Exemple : pour changer l'ouverture des liens externes, on ne trouverait pas `LienExterne.jsx`.
- **Correction proposée** : les ajouter, par exemple dans « Socle client » (`main.jsx`, `NotFoundPage.jsx`) et dans une ligne « Composants communs » (`Button.jsx`, `LienExterne.jsx`).
- **Agent responsable** : chef de projet.
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

### M-6 — Pas d'en-têtes de sécurité prévus pour Cloudflare

- **Ce qui ne va pas** : pas de fichier `client/public/_headers`, le fichier que Cloudflare Pages lit pour ajouter des en-têtes de sécurité.
- **Où** : `client/public/`.
- **Pourquoi c'est un problème** : le site n'a ni données ni formulaire, donc le risque est faible. Mais sans `frame-ancestors`, un autre site peut afficher le portfolio dans un cadre à l'intérieur de sa propre page. Ces en-têtes sont aussi un bon signal pour une recruteuse technique qui passe le site dans un outil comme securityheaders.com.
- **Correction proposée** : à la mise en ligne, un `_headers` avec `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy: frame-ancestors 'none'` et `Permissions-Policy` vide. Une CSP complète demanderait l'empreinte (hash) du petit script de thème de `index.html` : à faire seulement si elle reste simple.
- **Agent responsable** : `front` (au moment de la mise en ligne).
- **Statut** : corrigé (2026-12-17), vérifié par le chef (lint, tests, e2e).

## 💡 Suggestions

### S-1 — Images plus légères

La page charge 1,7 Mo (avant compression), surtout des JPEG. Exemple : `ping.jpg` pèse 158 Ko et s'affiche dans une petite carte. Convertir en WebP, à la bonne taille, et ajouter `width` / `height` aux `<img>` (évite que la page saute au chargement). Lighthouse n'est pas installé sur l'ordinateur : mesurer avec PageSpeed Insights une fois le site en ligne. Agent : `front`.

### S-2 — Pas de menu en téléphone

Sous 860 px, le menu disparaît (choix de `DESIGN.md`) : sur téléphone, on ne peut que faire défiler la page. C'est acceptable pour une page unique. Un menu repliable reste possible plus tard. Agent : `design` puis `front`, si l'utilisatrice le souhaite.

- **Statut** : fait (2026-12-18), intercalaires sous 860 px (`fonctionnalites/menu-sections.md`) ; S-1 abandonnée par l'utilisatrice (PageSpeed : 99 en performances).

### S-3 — React Router pour une seule page

React Router ne sert qu'à afficher la page 404. Le garder simplifie l'ajout de pages plus tard (choix du squelette) : à laisser tel quel, sauf si on veut alléger le site.

- **Statut** : gardé, choix de l'utilisatrice (2026-12-17).

### S-4 — Un contraste limite à noter dans DESIGN.md

`--menthe-texte` posé sur `--emplacement` en clair donne 4,14:1, sous le minimum de 4,5. Ce couple n'est utilisé nulle part aujourd'hui (vérifié). Il vaut la peine de le signaler comme interdit dans `DESIGN.md`. Agent : `design`.

- **Statut** : fait, règle « Couple interdit » dans `DESIGN.md` (2026-12-17).

## Tests de bout en bout

Parcours existants (écrits par le `front`), lancés sur la version construite, ordinateur (1440 px) et téléphone (390 px) :

| Parcours                                                           | Ordinateur | Téléphone                      |
| ------------------------------------------------------------------ | ---------- | ------------------------------ |
| Accueil : français, anglais, thème sombre, bouton vers les projets | ✅         | ✅                             |
| Projets : retourner une carte (souris et clavier), lien en anglais | ✅         | ✅                             |
| Lien « Aller au contenu » au clavier                               | ✅         | ignoré (pas de clavier)        |
| La balle de ping suit le défilement                                | ✅         | ignoré (vérifié en ordinateur) |
| Contact en anglais, LinkedIn en nouvel onglet                      | ✅         | ✅                             |
| Les balles tombent à chaque retour sur le contact                  | ✅         | ✅                             |
| « Copier l'adresse » confirme la copie                             | ✅         | ✅                             |

Résultat : 12 réussis, 2 ignorés exprès, 0 échec. Lancés avec une copie temporaire de la configuration (voir I-3), sans toucher au projet.

Parcours ajoutés après l'audit (`e2e/robustesse.spec.js`, choisis par l'utilisatrice) : page introuvable en français et en anglais ; langue et thème gardés après rechargement ; mouvement réduit (cartes sans transition, balle sans aller-retour, balles posées) ; aucun débordement à 320 px (clair, sombre, FR, EN) ; liens du menu (ordinateur seulement, menu masqué sous 860 px).

Après corrections (configuration sur la version construite, I-3) : **21 réussis, 3 ignorés exprès, 0 échec**, en lançant simplement `npm run test:e2e`.

## Ce qui va bien

- **Accessibilité solide** : lien d'évitement, titres dans l'ordre, sections nommées, cartes retournables au clavier avec `inert` sur la face cachée et Échap pour revenir, résultat de la copie annoncé aux lecteurs d'écran, liens externes annoncés « (nouvel onglet) », mouvement réduit respecté (cartes, balles, défilement). Contour de focus visible sur chacun des 26 éléments atteints au clavier, dans un ordre logique.
- **Contrastes** : tous les couples de texte utilisés font au moins 4,5:1 en clair comme en sombre. Le texte blanc de l'inventaire reste au-dessus de 9:1, même sur l'image la plus claire, grâce au voile.
- **Textes FR/EN** bien rangés dans `i18n/` (aucun texte en dur dans les composants), langue de la page (`lang`) et titre mis à jour au changement.
- **Code clair et découpé** : données dans `data/`, calculs purs testés dans `utils/` (`progression.js`, `balles.js`), effets dans des hooks qui nettoient leurs écouteurs, balle animée sans refaire le rendu React à chaque image.
- **Sécurité** : aucun secret, aucune dépendance vulnérable, liens externes en `noopener noreferrer`, stockage local protégé (navigation privée).
- **Responsive** : aucun débordement horizontal à 320 px, en clair, en sombre, en français et en anglais.
- **Tests** : 83 tests unitaires utiles (comportements réels, pas seulement l'affichage) et 7 parcours de bout en bout qui passent.
