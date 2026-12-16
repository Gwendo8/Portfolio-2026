# DESIGN.md — Portfolio de Gwendoline Dardari

Fiche de style du site, à suivre à la lettre par le front. La référence visuelle validée est `design/variantes/a-plus.html` (variante A+, palette « Menthe et or ») : en cas de doute, ouvrir cette page et reproduire ce qu'elle montre. Les images sont dans `design/variantes/img/` (hors Git). Le front copie dans `client/public/img/` celles que la page utilise, et seulement celles-là : elles sont versionnées dans Git, pour que Cloudflare Pages les publie (choix de l'utilisatrice, 2026-12-16).

## 1. Intention

**Un carnet de match** : papier quadrillé, écriture manuscrite, photos et diplômes scotchés, post-it. Énergique et pétillant, jamais enfantin : la base reste lisible et sobre, le ludique vient par touches.

- **Mots-clés** : carnet, manga, tennis de table, autocollants, objets concrets.
- **Références** : 5 variantes explorées (`design/variantes/`), mélangées dans A+ : base A (carnet), accueil en cases manga de C (bulle, trame de points, traits de vitesse), parcours de B (échange de ping), panneau « quêtes annexes » de D, liste à traits nets de E.
- **À éviter** : dégradés décoratifs, halos lumineux, coins très arrondis partout, emojis en guise d'icônes, texte centré en bloc.

## 2. Couleurs

Toutes les couleurs passent par des variables CSS (`:root` et `[data-theme="dark"]`). Le thème suit le réglage de l'appareil (`prefers-color-scheme`) ; le bouton « Thème » le bascule.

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

## 3. Typographie

Deux polices Google Fonts, sous licence libre (SIL OFL) : **Bricolage Grotesque** (400, 600, 800 ; axe `opsz` 12–96) pour tout le texte, **Caveat** (500, 700) pour l'écriture manuscrite.

**Servies par le site**, avec `@fontsource-variable/bricolage-grotesque` et `@fontsource/caveat` (validé par l'utilisatrice, 2026-12-16), et non depuis les serveurs de Google : l'adresse IP des visiteurs n'est pas envoyée à Google (sujet RGPD).

| Usage                                    | Police    | Taille                    | Graisse | Hauteur de ligne                                  |
| ---------------------------------------- | --------- | ------------------------- | ------- | ------------------------------------------------- |
| Nom (h1, accueil)                        | Bricolage | `clamp(36px, 5vw, 66px)`  | 800     | 1, espacement −0,03em                             |
| Titre de section (h2)                    | Bricolage | `clamp(34px, 5vw, 54px)`  | 800     | 1,05, espacement −0,02em                          |
| Titre de bloc (h3)                       | Bricolage | 20–26 px                  | 700     | 1,2–1,25                                          |
| Texte courant                            | Bricolage | 17 px                     | 400     | 1,6                                               |
| Petit texte (cartes, missions, diplômes) | Bricolage | 15 px                     | 400     | 1,4–1,45 (28 px sur les lignes du dos des cartes) |
| Menu, boutons d'outil                    | Bricolage | 14–15 px                  | 600     | 1                                                 |
| Boutons d'action                         | Bricolage | 17 px                     | 700     | 1                                                 |
| Grand chiffre (ping)                     | Bricolage | `clamp(30px, 4vw, 42px)`  | 800     | 1,1                                               |
| Notes manuscrites, dates, légendes       | Caveat    | 20–28 px                  | 700     | 1,2                                               |
| Signature de l'en-tête                   | Caveat    | 28 px (24 px sous 360 px) | 700     | 1                                                 |
| Post-it du contact                       | Caveat    | 28 px                     | 700     | 1,2                                               |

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
  - Contact : `1.4fr 1fr` (liste, post-it) ; 1 colonne sous 760 px.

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

Collé en haut (`sticky`), fond `--fond` à 92 % avec flou léger, trait de 2 px en bas, 60 px de haut. Signature « Gwendoline D. » à gauche, menu des sections, puis les boutons « FR / EN » et « Thème ». Sous 860 px, le menu disparaît (la page se lit en défilant) et seuls la signature et les deux boutons restent.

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

Bordure 3 px, rayon 14 px, ombre dure de 6 px en bas. Chiffres dans des blocs `--emplacement` (rayon 12 px), pastilles à bordure 2 px, tampon penché à 9° en haut à droite (« Saison 2026 »).

### Contact

Liste à traits de 2 px (libellé `--doux` à gauche, lien 19 px gras à droite ; l'adresse e-mail peut se couper après le « @ », avec `overflow-wrap: break-word`). Post-it or à droite, penché à 2,5°.

### États vides

Sans objet : tout le contenu est écrit dans le projet.

## 7. Icônes et illustrations

- **Pas de bibliothèque d'icônes en V1** : les boutons sont écrits en toutes lettres.
- **Images** : vraies captures des projets (fournies par l'utilisatrice), portrait et photo de ping personnels, autocollant de la mascotte Claude Code sur la carte ia-kit.
- **Décor en CSS seul** : carreaux, trame, traits de vitesse, scotch, balle. Aucune image décorative à télécharger.
- **Crédits** : polices sous licence OFL (aucune mention obligatoire). Mascotte Claude Code : usage autorisé (confirmé par l'utilisatrice, 2026-12-16).
- **Textes alternatifs** : chaque capture décrit ce qu'elle montre (« Mijote sur téléphone : le planning de la semaine »).

## 8. Animations

Seulement deux effets en V1, en CSS et JavaScript simples : **aucune bibliothèque d'animation à installer**.

| Ce qui bouge                | Comment                                                                                                                                              | Durée et courbe                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Carte qui se retourne       | `rotateY(180deg)` en 3D (`perspective: 1200px`)                                                                                                      | 0,6 s, `cubic-bezier(.3, 1.4, .5, 1)` (léger rebond) |
| Balle de ping               | Descend le long de la piste avec le défilement (`--p` de 0 à 1) et va d'un côté à l'autre (`--x = sin(p × 5π)`), écart de ±70 px (±8 px sous 700 px) | Suit le défilement, sans durée                       |
| Bouton plein au survol      | Monte de 2 px, ombre plus grande                                                                                                                     | 0,15 s                                               |
| Défilement vers une section | `scroll-behavior: smooth`                                                                                                                            | Navigateur                                           |

**`prefers-reduced-motion: reduce`** : défilement direct, cartes et boutons sans transition (la carte change de face d'un coup). La balle peut rester, car elle ne bouge que quand la personne fait défiler.

Le calcul de la balle se fait dans un écouteur de défilement passif. Le front peut le passer par `requestAnimationFrame` pour rester fluide.

## 9. Responsive

Vérifier chaque écran à 320, 400, 560, 760, 1020, 1120 et 1440 px, en clair et en sombre.

| Point de rupture      | Ce qui change                                                                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≤ 1120 px (et > 1020) | Cartes projets à 410 px de haut                                                                                                                                                 |
| ≤ 1020 px             | Projets sur 2 colonnes                                                                                                                                                          |
| ≤ 1000 px             | Diplômes sur 2 colonnes                                                                                                                                                         |
| ≤ 860 px              | Menu de l'en-tête masqué ; autres projets et spécialité IA sur 1 colonne                                                                                                        |
| ≤ 760 px              | Accueil sur 1 colonne, portrait en premier (format 4/5, 300 px de haut au plus, tête jamais coupée) ; hors du code et contact sur 1 colonne ; scotch de la photo de ping rentré |
| ≤ 700 px              | Piste du parcours à gauche (12 px), toutes les étapes à droite de la piste                                                                                                      |
| ≤ 560 px              | Projets sur 1 colonne, 320 px de large au plus                                                                                                                                  |
| ≤ 520 px              | Diplômes sur 1 colonne ; dans « autres projets », la description passe sous le nom                                                                                              |
| ≤ 420 px              | Tableau de l'équipe IA resserré                                                                                                                                                 |
| ≤ 360 px              | En-tête resserré (signature 24 px, boutons plus étroits)                                                                                                                        |

Aucun défilement horizontal, à aucune largeur.
