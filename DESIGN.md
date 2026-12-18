# DESIGN.md — Portfolio de Gwendoline Dardari

Fiche de style du site, à suivre à la lettre par le front. La référence visuelle validée est `design/variantes/a-plus.html` (variante A+, palette « Menthe et or ») : en cas de doute, ouvrir cette page et reproduire ce qu'elle montre. Les images sont dans `design/variantes/img/` (hors Git). Le front copie dans `client/public/img/` celles que la page utilise, et seulement celles-là : elles sont versionnées dans Git, pour que Cloudflare Pages les publie (choix de l'utilisatrice, 2026-12-16).

## 1. Intention

**Un carnet de match** : papier quadrillé, écriture manuscrite, photos et diplômes scotchés, post-it. Énergique et pétillant, jamais enfantin : la base reste lisible et sobre, le ludique vient par touches.

- **Mots-clés** : carnet, manga, tennis de table, autocollants, objets concrets.
- **Références** : 5 variantes explorées (`design/variantes/`), mélangées dans A+ : base A (carnet), accueil en cases manga de C (bulle, trame de points, traits de vitesse), parcours de B (échange de ping), panneau « quêtes annexes » de D, liste à traits nets de E.
- **À éviter** : dégradés décoratifs, halos lumineux, coins très arrondis partout, emojis en guise d'icônes, texte centré en bloc.

## 2. Couleurs

Toutes les couleurs passent par des variables CSS (`:root` et `[data-theme="dark"]`). Le site s'ouvre en clair, quel que soit le réglage de l'appareil (choix de l'utilisatrice) ; le bouton « Thème » bascule en sombre, et le choix est mémorisé.

| Rôle                                      | Variable              | Clair                  | Sombre                  |
| ----------------------------------------- | --------------------- | ---------------------- | ----------------------- |
| Fond de page (avec carreaux)              | `--fond`              | `#e6f2ff`              | `#0f1a2e`               |
| Surface (cartes, panneaux, photos)        | `--panneau`           | `#ffffff`              | `#17243d`               |
| Texte principal, traits, bordures         | `--encre` / `--texte` | `#14213d`              | `#e8f0ff`               |
| Texte secondaire                          | `--doux`              | `#4a5878`              | `#a8b9d6`               |
| Emplacement d'image, fond de chiffre      | `--emplacement`       | `#d4e6fb`              | `#22345a`               |
| Primaire (boutons pleins, post-it menthe) | `--menthe`            | `#00a88f`              | `#2fd3b4`               |
| Texte posé sur le primaire                | `--sur-menthe`        | `#14213d`              | `#0f1a2e`               |
| Liens, notes manuscrites, accents texte   | `--menthe-texte`      | `#007a68`              | `#5fe3c9`               |
| Accent (surligneur, post-it, survol)      | `--or`                | `#ffc233`              | `#ffc233`               |
| Texte posé sur l'accent                   | `--sur-or`            | `#14213d`              | `#14213d`               |
| Balle de ping (décor seul)                | `--balle`             | `#ff8a1f`              | `#ff8a1f`               |
| Scotch                                    | `--scotch`            | `rgba(255,194,51,.55)` | `rgba(255,194,51,.35)`  |
| Carreaux du fond                          | `--carreau`           | `rgba(20,33,61,.08)`   | `rgba(232,240,255,.06)` |
| Trame de points (manga)                   | `--trame`             | `rgba(20,33,61,.16)`   | `rgba(232,240,255,.16)` |
| Traits de vitesse (manga)                 | `--vitesse`           | `rgba(20,33,61,.07)`   | `rgba(232,240,255,.06)` |

Couleurs fixes, identiques dans les deux thèmes (variables de `index.css`) : le voile sombre des cases de l'inventaire (`#14213d` en fond, dégradé `rgba(15,26,46,…)` de 0,9 en bas à 0,25 en haut), le cadre des téléphones des cartes projets (`#14213d`), le reflet des balles (`#fff`), les balles blanches du contact (`#e9eef6`), et le décor du mini-jeu : raquette du visiteur `#e63946`, la mienne `#1b1b1b`, lignes de la table `#fff`, ombre de la balle `rgba(0,0,0,.22)`. La carte de joueuse garde ses couleurs or en sombre.

Le site n'a ni formulaire ni état d'erreur : pas de couleurs succès, alerte ou erreur en V1.

**Contrastes vérifiés** (minimum demandé : 4,5) :

| Paire                                             | Clair           | Sombre          |
| ------------------------------------------------- | --------------- | --------------- |
| Texte sur fond                                    | 14,1            | 15,2            |
| Texte secondaire sur fond / surface / emplacement | 6,3 / 7,1 / 5,6 | 8,8 / 7,8 / 6,2 |
| Liens (`--menthe-texte`) sur fond / surface       | 4,7 / 5,3       | 11,0 / 9,8      |
| Texte sur primaire                                | 5,3             | 9,2             |
| Texte sur or                                      | 9,9             | 9,9             |

Règle : un texte en menthe utilise toujours `--menthe-texte`, jamais `--menthe` (trop clair sur fond clair).

Couple interdit : `--menthe-texte` sur `--emplacement` en clair (4,1, sous le minimum). Sur un fond `--emplacement`, le texte est en `--encre` ou `--doux`.

Texte blanc des cases de l'inventaire : au moins 9,8 sur le voile, même sur l'image la plus claire.

## 3. Typographie

Deux polices Google Fonts, sous licence libre (SIL OFL) : **Bricolage Grotesque** (400, 600, 800 ; axe `opsz` 12–96) pour tout le texte, **Caveat** (500, 700) pour l'écriture manuscrite.

**Servies par le site**, avec `@fontsource-variable/bricolage-grotesque` et `@fontsource/caveat` (validé par l'utilisatrice, 2026-12-16), et non depuis les serveurs de Google : l'adresse IP des visiteurs n'est pas envoyée à Google (sujet RGPD).

| Usage                                    | Police    | Taille                     | Graisse | Hauteur de ligne                                  |
| ---------------------------------------- | --------- | -------------------------- | ------- | ------------------------------------------------- |
| Nom (h1, accueil)                        | Bricolage | `clamp(36px, 5vw, 66px)`   | 800     | 1, espacement −0,03em                             |
| Titre de section (h2)                    | Bricolage | `clamp(34px, 5vw, 54px)`   | 800     | 1,05, espacement −0,02em                          |
| Titre de bloc (h3)                       | Bricolage | 20–26 px                   | 700     | 1,2–1,25                                          |
| Texte courant                            | Bricolage | 17 px                      | 400     | 1,6                                               |
| Petit texte (cartes, missions, diplômes) | Bricolage | 15 px                      | 400     | 1,4–1,45 (28 px sur les lignes du dos des cartes) |
| Menu, boutons d'outil                    | Bricolage | 14–15 px                   | 600     | 1                                                 |
| Boutons d'action                         | Bricolage | 17 px                      | 700     | 1                                                 |
| Grand chiffre (ping)                     | Bricolage | `clamp(30px, 4vw, 42px)`   | 800     | 1,1                                               |
| Notes manuscrites, dates, légendes       | Caveat    | 20–28 px                   | 700     | 1,2                                               |
| Signature de l'en-tête                   | Caveat    | 28 px (24 px sous 360 px)  | 700     | 1                                                 |
| Titre du contact (« À vous de servir. ») | Bricolage | `clamp(42px, 7vw, 88px)`   | 800     | 0,95                                              |
| Grande adresse e-mail du contact         | Bricolage | `clamp(22px, 3.1vw, 38px)` | 800     | 1,25                                              |

Caveat ne sert jamais pour un paragraphe : seulement des mots ou une phrase courte. Les noms à trait d'union (« M‑Energies », « Saint‑Gobain ») utilisent un trait d'union insécable ou la classe `.insecable`, pour ne pas se couper à 320 px.

## 4. Espacements et grille

- **Largeur** : contenu sur 1240 px maximum (`.main`), marges latérales de 20 px.
- **Échelle d'espacement** : 4, 8, 14, 18, 26, 34, 44, 56 px.
- **Entre les sections** : 44 px en haut et en bas.
- **Fond** : carreaux de 22 px (deux dégradés linéaires de 1 px en `--carreau`).
- **Grilles par section** :
  - Accueil : 2 colonnes `1.9fr 1fr` (case du nom et case de la bulle à gauche, portrait sur toute la hauteur à droite), espace de 14 px.
  - Projets : 4 cartes sur une ligne ; 2 sous 1020 px ; 1 sous 560 px (320 px de large maximum).
  - Autres projets : 2 colonnes de liste ; 1 sous 860 px.
  - Spécialité IA : `1.5fr 1fr` (feuille d'équipe, post-it) ; 1 colonne sous 860 px.
  - Parcours : piste centrale, étapes en alternance gauche / droite ; diplômes sur 5 colonnes, 2 sous 1000 px, 1 sous 520 px.
  - Hors du code : 2 colonnes ; 1 sous 760 px.
  - Contact : une case `1.6fr 1fr` (coordonnées, case des balles) ; 1 colonne sous 860 px.

## 5. Formes

- **Arrondis** : 0 pour les cartes, photos, feuilles et post-it (du papier) ; 6 à 12 px pour les captures d'écran, boutons et chiffres ; 999 px pour les pastilles et boutons d'outil ; 50 % / 46 % pour la bulle de manga.
- **Bordures** : 3 px `--encre` pour les cases manga et le panneau de jeu ; 2 px `--encre` pour les boutons, l'en-tête et les traits de liste.
- **Ombres** :
  - Papier posé : `--ombre` (clair : `0 1px 2px rgba(20,33,61,.18), 0 8px 18px -10px rgba(20,33,61,.35)` ; sombre : noir à 0,5 et 0,8).
  - Ombre dure, style jeu ou BD : `4px 4px 0 var(--encre)` (bouton plein), `0 6px 0 var(--encre)` (panneau « quêtes annexes »).
  - Jamais de halo coloré ni d'ombre floue colorée.
- **Inclinaisons** : les objets de papier sont légèrement penchés, entre −2° et +2,5°, en alternant le sens (cartes, diplômes, post-it, photos). Les textes longs ne sont jamais penchés.
- **Scotch** : rectangle `--scotch` de 70 à 90 × 20 à 26 px, penché à environ ±30° sur les coins des photos, ou à −3° au milieu du haut des diplômes. En téléphone (sous 760 px), le scotch de la photo de ping est rentré à −10 px pour ne pas dépasser de l'écran.

## 6. Composants

### En-tête

Collé en haut (`sticky`), fond `--fond` à 92 % avec flou léger, trait de 2 px en bas, 60 px de haut. Signature « Gwendoline D. » à gauche, menu des sections, puis les boutons « FR / EN » et « Thème ». Dans la barre (au-dessus de 860 px), le lien de la section en cours est surligné : fond `--or`, texte `--sur-or`, marge intérieure 4 × 6 px, coins arrondis à 4 px.

Sous 860 px, le menu de la barre laisse place aux **intercalaires**, comme les onglets sur la tranche d'un carnet :

- Une rangée d'onglets sous la barre, dans l'en-tête collé (environ 40 px de plus) : marge haute 8 px, côtés 12 px, trait de 2 px `--encre` en bas.
- Onglet : texte Bricolage 600, 14 px, fond `--panneau`, bordure 2 px `--encre` sans bordure basse, coins hauts arrondis à 8 px, espacement 9 × 11 px, 4 px entre deux onglets.
- **Onglet actif** (la section en cours de lecture) : fond `--or`, texte `--sur-or`, monte de 3 px. Dans l'accueil, aucun onglet n'est actif.
- La rangée glisse au doigt, sans barre de défilement, avec un fondu sur les bords pour montrer qu'il y a d'autres onglets. Quand l'onglet actif change, la rangée glisse pour le montrer.
- Focus visible comme les autres éléments cliquables ; `prefers-reduced-motion` : la rangée saute à l'onglet actif sans glisser.
- Le décalage des ancres (`scroll-padding-top`) tient compte de la hauteur de l'en-tête avec ses onglets, pour qu'un titre de section ne passe jamais dessous.

### Boutons

- **Plein** (`.btn-plein`) : fond `--menthe`, texte `--sur-menthe`, bordure 2 px `--encre`, rayon 10 px, ombre dure 4 px. Survol : monte de 2 px et ombre de 6 px.
- **Trait** (`.btn-trait`) : fond `--panneau`, texte `--encre`. Survol : fond `--or`.
- **Outil** (FR/EN, Thème) : pilule à bordure 2 px, fond transparent ; la langue active est en `--menthe-texte`.
- **Focus visible** (tous les éléments cliquables) : contour 3 px `--menthe-texte`, décalé de 3 px.
- Pas d'état désactivé ni de chargement : le site n'en a pas besoin.

### Liens

Couleur `--menthe-texte`, soulignés. Liens du menu et du contact : sans soulignement, souligné ondulé (`wavy`) au survol.

### Cases manga (accueil)

Fond `--panneau`, bordure 3 px. Effets : `.trame` (points de 1,5 px tous les 8 px) et `.vitesse` (traits en éventail depuis le coin bas gauche). Bulle : ovale, bordure 3 px, pointe en bas à gauche.

**Carte de joueuse** (4e case, sous la bulle) : cadre `--or` avec texte `--sur-or`, penchée à −1,2°, mêmes couleurs en sombre. Photo au service (`ping.jpg`) dans un cadre 3 px ; badge rond du classement (64 px, fond `--balle`, bordure 3 px) en haut à gauche, pour ne pas cacher le visage. Sous la photo, le bouton « Prenez la raquette » en petit (voir « Mini-jeu de ping »). Légende : sport et club en Caveat 20 px, points en gras 18 px. Photo moins haute pour laisser la place au bouton : en téléphone, format 2/1 ; en ordinateur, hauteur souple qui descend jusqu'à 110 px (au lieu de 150), pour que la rangée de l'accueil ne grandisse pas.

### Cartes projets (polaroïds qui se retournent)

- 350 px de haut (410 px entre 1021 et 1120 px de large, où les cartes sont étroites et le texte du dos plus haut).
- **Face avant** : un bouton qui occupe toute la carte. Visuel sur fond `--emplacement`, puis le nom en Caveat 28 px, et à droite le domaine et l'année en `--doux` (« musique · 2026 »).
- **Visuels** : `.v-duo` (1 capture d'ordinateur en fond, 2 téléphones devant, penchés à −4° et +3°, cadre 3 px `#14213d`, rayon 12 px), `.v-ecrans` (3 téléphones alignés), `.v-logo` (autocollant penché à −6°).
- **Dos** : papier ligné tous les 28 px, titre, description (15 px), technos en Caveat menthe, lien « Voir en ligne » ou « Voir le code » et bouton « Retourner ».
- **Accessibilité** : la face cachée est en `visibility: hidden` (hors du parcours clavier) ; au retournement, le focus passe sur « Retourner », et revient sur la face avant au retour.

### Liste « Autres projets »

Traits pleins de 2 px entre les lignes. Chaque ligne : année (14 px, gras, `--doux`, chiffres à largeur fixe), nom en gras, description en `--doux`, lien à droite. Projets du plus récent au plus ancien.

### Feuille d'équipe et post-it (spécialité IA)

Tableau sur une feuille (`--panneau`, `--ombre`) : en-têtes 14 px `--doux` soulignés de 2 px, lignes séparées par 1 px `--emplacement`. Post-it en colonne : or, blanc, menthe, penchés en alternance, avec un nombre en Caveat.

### Parcours

Piste centrale en pointillés `--menthe-texte` (3 px, tirets de 10 px), une pastille ronde par étape, date en Caveat 26 px, poste en h3, missions en liste 15 px `--doux`. Diplômes : fiches scotchées, étiquette de niveau (« Bac+2 ») en pastille menthe.

### Panneau « quêtes annexes » (hors du code)

Bordure 3 px, rayon 14 px, ombre dure de 6 px en bas. Blocs espacés de 12 px. Chiffres dans des blocs `--emplacement` (rayon 12 px, marges 8 × 18 px, 10 px entre deux), pastilles à bordure 2 px, tampon penché à 9° en haut à droite (« Saison 2026 »).

**Inventaire en images** : 8 cases (4 animés, 4 jeux), 4 colonnes dès 1021 px, 2 en dessous. Chaque case (84 px de haut au moins) : bordure 2 px `--encre`, rayon 10 px, visuel en fond (décoratif, en CSS) sous le voile sombre, nom en blanc gras 14–15 px avec ombre portée, étiquette en haut à gauche (« animé » sur `--menthe`, « jeu » sur `--or`, 11 px majuscules). Compteur « 8 / 8 » à droite du titre.

### Contact

Une grande case manga (bordure 3 px, ombre dure 8 px). À gauche, sur les traits de vitesse : tampon penché, titre « À vous de servir. », sous-titre en Caveat 30 px `--menthe-texte`, disponibilité (date surlignée) et zone, grande adresse e-mail (coupure possible après le « @ », `overflow-wrap: break-word`), boutons « Écrivez-moi » (plein) et « Copier l'adresse » (trait, confirme « Copiée ✓ »), puis petits liens avec icône (téléphone, LinkedIn, GitHub). À droite, sur la trame `--emplacement` : une bulle centrée en hauteur (en haut sous 860 px) et une pile de balles de ping posée en bas, plus haute au centre (balles orange, quelques blanches).

### Chat « posez-moi une question »

Référence : mélange retenu en haut de `design/variantes/chat-bulle.html` (choix de l'utilisatrice, 2026-12-18). Questions préparées, réponses écrites par Gwendoline, aucune IA.

- **Balle (fermé)** : fixée en bas à droite à 14 px des bords (22 px en ordinateur), sur toutes les sections. Rond de 58 px, fond `--balle` avec reflet blanc en haut à gauche, bordure 3 px `--encre`, ombre dure `0 4px 0 var(--encre)`, « ? » en Caveat 700 30 px couleur `#14213d` dans les deux thèmes. Chat ouvert, le « ? » devient « × » (choix de l'utilisatrice, 2026-12-18). Nom accessible : « Posez-moi une question » (« Fermer le chat » quand il est ouvert).
- **Mot d'accueil** : « Une question ? » en Caveat 700 21 px `--menthe-texte`, penché à −4°, à gauche de la balle, avec une flèche ; visible à l'arrivée, puis il disparaît en fondu après 5 s (ou à l'ouverture) et ne revient pas pendant la visite.
- **Case ouverte** : case de manga (fond `--panneau` avec trame de points `--trame` tous les 8 px, bordure 3 px `--encre`). En téléphone (sous 860 px), elle occupe tout l'écran sous l'en-tête, bordure seulement en haut. En ordinateur : 440 × 600 px (moins haute si l'écran est petit), au-dessus de la balle (90 px du bas, 22 px de la droite), ombre dure `8px 8px 0 var(--encre)` ; la balle reste visible et referme le chat. En ordinateur, la case n'est pas modale : la page reste utilisable derrière. En téléphone, la page derrière ne défile plus, et un onglet du menu ferme le chat.
- **En-tête de la case** : titre Bricolage 800 18 px « Posez-moi une question », sous-titre Caveat 18 px `--menthe-texte`, sans bouton « Fermer » : la balle « × » et Échap ferment (choix de l'utilisatrice, 2026-12-18). Trait de 2 px en dessous.
- **Messages** : 15 px, hauteur de ligne 1,45, bordure 2 px `--encre`, largeur 88 % au plus. Réponse de Gwendoline à gauche, fond `--panneau`, coins 16/16/16/4 px. Question du visiteur à droite, fond `--or`, texte `--sur-or` en 600, coins 16/16/4/16 px.
- **« Elle écrit »** : trois balles `--balle` de 9 px qui rebondissent de 5 px (0,9 s, décalées de 0,15 s), environ 0,8 s avant la réponse.
- **Questions à cliquer** : pilules sous un trait de 2 px (Bricolage 600 14 px, fond `--panneau`, bordure 2 px ; survol `--or`). Une question posée disparaît de la liste.
- **Mention fixe** sous les questions : « Réponses écrites par moi, à l'avance. » en Caveat 17 px `--doux`.
- **Accessibilité** : la case ouverte est une fenêtre (`dialog`) ; à l'ouverture, le focus va dans la case, Échap la ferme et le focus revient sur la balle ; les nouveaux messages sont annoncés (zone `aria-live="polite"`).

### Mini-jeu de ping « Prenez la raquette »

Références (choix de l'utilisatrice, 2026-12-18) : la fenêtre est l'habillage « 1. La table » de `design/variantes/mini-jeu-onglets.html`, le bouton est la forme 2 de `design/variantes/mini-jeu-bouton.html`. Les règles du jeu (vitesses, renvois, match) sont dans `fonctionnalites/mini-jeu.md` et dans le script de la page d'essai, à reprendre tel quel.

- **Bouton d'ouverture, à deux places** : bouton « trait » (fond `--panneau`, texte `--encre`, bordure 2 px, rayon 10 px), avec devant le texte une petite raquette dessinée en CSS : rond `#e63946` de 22 px, bordure 2 px, manche `--encre` de 6 × 11 px, le tout penché à −35°, 12 px avant le texte. Survol : fond `--or`.
  - **Panneau « Hors du code »** : sous les chiffres du ping (après le club), avant l'inventaire, calé à gauche ; 15 px, 700, marges intérieures 9 × 18 px (14 px à gauche). Espaces du panneau resserrés pour qu'il garde sa hauteur d'avant le bouton (choix de l'utilisatrice, 2026-12-18).
  - **Carte de joueuse** : sur toute la largeur de la carte, mais moins haut, 7 px sous la photo : 14 px, 700, marges intérieures 6 × 12 px (9 px à gauche), rayon 8 px, raquette de 15 px (manche 4 × 8 px), 8 px avant le texte. Couleurs fixes, comme la carte : fond `#fff`, texte et traits `--sur-or` ; survol : fond `#00a88f`.
- **Fenêtre** : fond `--panneau`, bordure 3 px `--encre`, en colonne (en-tête, onglets, score, table qui prend le reste).
  - Téléphone (sous 860 px) : tout l'écran sous l'en-tête du site, bordure seulement en haut.
  - Ordinateur : case de 420 × 560 px centrée dans l'écran (moins haute si l'écran est petit : 40 px de marge au moins), ombre dure `0 6px 0 var(--encre)`, et derrière un voile sur tout le site (clair `rgba(20,33,61,.35)`, sombre `rgba(0,0,0,.55)`) ; un clic sur le voile ne fait rien.
- **En-tête** (marges 8 × 12 px) : titre « Prenez la raquette » Bricolage 800 18 px, puis le bouton **Son** et la croix.
  - Son : pilule de 32 px de haut, bordure 2 px, 14 px 600. Coupé par défaut : fond `--panneau`, mot barré (trait de 2 px). Activé : fond `--or`, texte `--sur-or`. Choix gardé dans le navigateur (`localStorage`, clé `mini-jeu-son`).
  - Croix « × » : rond de 36 px, bordure 2 px, 800. Nom accessible « Fermer le jeu ».
- **Onglets « Échange » et « Match »** : les intercalaires du menu en téléphone. Rangée avec marge 4 px en haut et 12 px sur les côtés, trait de 2 px `--encre` en bas ; onglet 15 px 600, 7 × 14 px, fond `--panneau`, bordure 2 px sans bordure basse, coins hauts de 8 px, 4 px entre deux. Actif : fond `--or`, texte `--sur-or`, monte de 3 px. Changer d'onglet remet la table à zéro.
- **Score**, sur une ligne sous les onglets (6 × 12 px, trait de 2 px en bas) : libellés 14 px `--doux`, chiffres 20 px gras `--encre`, chiffre côté intérieur (« 0 Échanges … Record 12 »). Au match : « Vous » à gauche, « Moi » à droite, « premier à 5 » au milieu en 13 px `--doux` ; une balle `--balle` de 9 px (bordure 1,5 px `--encre`) devant celui qui sert.
- **Table** (canvas, toute la place restante) : marge de 12 px, plateau `--menthe`, bords blancs de 3 px, ligne du milieu blanche de 1,5 px, filet `--encre` de 6 px qui dépasse de 6 px de chaque côté. Raquettes vues de dessus (rayon : 7,5 % de la largeur, entre 16 et 28 px ; bordure 2 px `--encre` ; manche `--encre`) : la vôtre en bas, rouge, la mienne en haut, noire, à 24 px du bord de table. Balle `--balle` (rayon : 2 % de la largeur, entre 5 et 8 px) avec reflet blanc, et son ombre décalée ; elle grossit jusqu'à 1,5 fois en « l'air ». Pas de pointeur de souris sur la table.
- **Mots sur la table** (« Point pour vous », « À vous de servir : touchez ») : Caveat 700, 24 à 30 px, `#14213d` avec contour blanc de 5 px (lisible sur la menthe), légèrement penchés.
- **Message de début et de fin**, par-dessus la table : fond `--panneau` à 84 %, centré ; titre en Caveat 700 28 px `--menthe-texte`, texte 15 px (hauteur de ligne 1,45, 30 caractères de large au plus), bouton plein (« Servir », « Commencer le match », « Rejouer », « Revanche »).
- **Son de la balle** : `balle.mp3` (0,45 s) joué par Web Audio à chaque départ de raquette ; votre raquette 6 % plus aiguë.
- **Ouverture et fermeture** : à l'ouverture, le focus va sur le bouton du message de début ; la balle du chat est cachée tant que le jeu est ouvert ; la page derrière ne défile plus. Échap ou la croix ferment le jeu, la partie s'arrête (records gardés : `mini-jeu-echange`, `mini-jeu-victoires`) et le focus revient sur le bouton qui l'a ouvert. En téléphone, toucher un onglet du menu ferme le jeu.
- **Accessibilité** : fenêtre modale (`dialog`, `aria-modal`) ; onglets en `tablist` (flèches gauche et droite) ; table au clavier (flèches pour la raquette, Espace ou Entrée pour servir), avec un nom qui explique ces touches ; annonces pour lecteur d'écran seulement aux points du match (« Point pour vous. Vous 3, moi 2. ») et aux messages de fin, pas à chaque frappe de l'échange (textes dans `fonctionnalites/mini-jeu.md`) ; Son en `aria-pressed`.

### États vides

Sans objet : tout le contenu est écrit dans le projet.

## 7. Icônes et illustrations

- **Pas de bibliothèque d'icônes** : les boutons sont écrits en toutes lettres. Seules exceptions : 3 petites icônes SVG pleines dans le contact (téléphone, LinkedIn, GitHub, décoratives) et l'icône d'onglet (la balle de ping orange).
- **Images** : vraies captures des projets (fournies par l'utilisatrice), portrait et photo de ping personnels, autocollant de la mascotte Claude Code sur la carte ia-kit.
- **Décor en CSS seul** : carreaux, trame, traits de vitesse, scotch, balles. Seules images décoratives : les visuels des loisirs de l'inventaire, fournis par l'utilisatrice.
- **Crédits** : polices sous licence OFL (aucune mention obligatoire). Mascotte Claude Code : usage autorisé (confirmé par l'utilisatrice, 2026-12-16).
- **Textes alternatifs** : chaque capture décrit ce qu'elle montre (« Mijote sur téléphone : le planning de la semaine »).

## 8. Animations

Deux effets principaux (cartes qui se retournent, balle de ping), plus la chute des balles du contact, en CSS et JavaScript simples : **aucune bibliothèque d'animation à installer**.

| Ce qui bouge                  | Comment                                                                                                                                              | Durée et courbe                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Carte qui se retourne         | `rotateY(180deg)` en 3D (`perspective: 1200px`)                                                                                                      | 0,6 s, `cubic-bezier(.3, 1.4, .5, 1)` (léger rebond) |
| Balle de ping                 | Descend le long de la piste avec le défilement (`--p` de 0 à 1) et va d'un côté à l'autre (`--x = sin(p × 5π)`), écart de ±70 px (±8 px sous 700 px) | Suit le défilement, sans durée                       |
| Bouton plein au survol        | Monte de 2 px, ombre plus grande                                                                                                                     | 0,15 s                                               |
| Balles du contact             | Tombent, rebondissent deux fois puis restent posées, à chaque retour sur la section (la pile se vide quand la case a quitté l'écran)                 | 0,9 s par balle, départs décalés                     |
| Chat : balles « elle écrit »  | Rebond vertical de 5 px, trois balles décalées de 0,15 s                                                                                             | 0,9 s en boucle, environ 0,8 s avant la réponse      |
| Mini-jeu : balle et raquettes | Dessinées à chaque image (`requestAnimationFrame`, pas de temps plafonné à 33 ms) ; la vôtre suit le doigt ou la souris                              | Temps réel                                           |
| Défilement vers une section   | `scroll-behavior: smooth`                                                                                                                            | Navigateur                                           |

**`prefers-reduced-motion: reduce`** : défilement direct, cartes et boutons sans transition (la carte change de face d'un coup). La balle du parcours descend toujours avec le défilement, mais sans aller-retour sur les côtés. Les balles du contact sont posées d'emblée, sans chute. Les balles « elle écrit » du chat restent immobiles. Le mini-jeu reste jouable (il ne bouge que si l'on joue) ; seul l'onglet actif ne glisse pas.

Le calcul de la balle se fait dans un écouteur de défilement passif. Le front peut le passer par `requestAnimationFrame` pour rester fluide.

## 9. Responsive

Vérifier chaque écran à 320, 400, 560, 760, 1020, 1120 et 1440 px, en clair et en sombre.

| Point de rupture      | Ce qui change                                                                                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≤ 1120 px (et > 1020) | Cartes projets à 410 px de haut                                                                                                                                                                            |
| ≤ 1020 px             | Projets sur 2 colonnes                                                                                                                                                                                     |
| ≤ 1000 px             | Diplômes sur 2 colonnes                                                                                                                                                                                    |
| ≤ 860 px              | Mini-jeu en plein écran sous l'en-tête ; menu de la barre remplacé par les intercalaires (en-tête) ; autres projets, spécialité IA et contact sur 1 colonne (bulle en haut de la case des balles)          |
| ≤ 760 px              | Accueil sur 1 colonne, portrait en premier (format 4/5, 300 px de haut au plus, tête jamais coupée) ; hors du code sur 1 colonne ; scotch de la photo de ping rentré ; photo de la carte de joueuse en 2/1 |
| ≤ 700 px              | Piste du parcours à gauche (12 px), toutes les étapes à droite de la piste                                                                                                                                 |
| ≤ 560 px              | Projets sur 1 colonne, 320 px de large au plus                                                                                                                                                             |
| ≤ 520 px              | Diplômes sur 1 colonne ; dans « autres projets », la description passe sous le nom                                                                                                                         |
| ≤ 420 px              | Tableau de l'équipe IA resserré                                                                                                                                                                            |
| ≤ 360 px              | En-tête resserré (signature 24 px, boutons plus étroits)                                                                                                                                                   |

Aucun défilement horizontal, à aucune largeur.
