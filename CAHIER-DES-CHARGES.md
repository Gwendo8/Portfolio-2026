# Cahier des charges — Portfolio de Gwendoline Dardari

## 1. Contexte et besoin

Gwendoline a déjà un portfolio (dépôt GitHub `Gwendo8/Portfolio`), mais il est basique, uniquement en anglais et n'est plus à jour : il ne parle ni de son alternance actuelle, ni de son mastère, ni de sa spécialisation en intelligence artificielle.

Elle veut un nouveau portfolio, à jour et à son image, pour être prête le jour où elle cherchera un emploi. Aucune date ne presse.

## 2. Objectifs

- Faire comprendre à un recruteur, en 30 secondes, qui est Gwendoline et ce qui la distingue : sa **spécialisation en IA** (elle conçoit des agents, des skills, des routines et des commandes qui l'aident à construire des applications).
- Montrer ses projets les plus solides, avec des liens pour les voir en ligne ou lire leur code.
- Montrer qui elle est en dehors du code, en particulier le **tennis de table**, qu'elle pratique à haut niveau. On montre des faits (photo, classement) plutôt qu'un slogan, pour ne pas paraître prétentieuse.
- Être lisible par des recruteurs français et luxembourgeois : **français par défaut, anglais disponible**.
- Sortir rapidement une **première version simple**, puis l'enrichir petit à petit avec des effets plus ludiques.

Phrase d'accroche (provisoire, à retravailler plus tard) : « Je code des applis, et les agents IA qui m'aident à les coder. »

## 3. Utilisateurs et rôles

| Profil   | Description                                                                 | Droits                                          |
| -------- | --------------------------------------------------------------------------- | ----------------------------------------------- |
| Visiteur | Recruteur, en France ou au Luxembourg, ou toute personne qui reçoit le lien | Consulte tout le site, sans compte ni connexion |

Le contenu est modifié par Gwendoline directement dans le projet : il n'y a pas d'espace d'administration.

## 4. Fonctionnalités

### V1 (indispensable)

Le site tient sur une seule page qui défile, découpée en six sections, avec un menu pour aller directement à chacune.

**Changement de langue**

- Un bouton FR / EN, visible partout, change tous les textes du site.
- Le français s'affiche par défaut.

**1. Accueil**

- Nom, phrase d'accroche, portrait.
- Situation actuelle : développeuse DevOps en alternance chez M-Energies, en mastère au CESI.
- Deux boutons : « Voir mes projets » et « Me contacter ».

**2. Projets**

- Quatre projets mis en avant, présentés en **cartes qui se retournent au clic** : une face avec le visuel et le nom, l'autre avec la description, les technologies et les liens.
  - **Platine** (en ligne sur platine.gwendo.fr)
  - **Mijote** (en ligne sur mijote.gwendo.fr)
  - **ia-kit** (lien vers le dépôt GitHub)
  - **SneakAI** : application qui reconnaît la marque d'une chaussure à partir d'une photo
- Dessous, une liste plus discrète, « Autres projets », avec un nom, une ligne de description et un lien :
  - **ReuniGo** : gestion de réunions (créée pendant l'alternance chez Saint-Gobain)
  - **AnimeDeck** : application mobile de gestion de cartes d'animés
  - **Bubble Up** : petit jeu où l'on éclate des bulles
  - **Piano** : une application pour jouer du piano

**3. Ma spécialité IA**

- L'équipe d'agents de Gwendoline (chef de projet, base de données, back, front, design, auditeur…) présentée comme un vrai projet : ce que fait chaque agent, comment ils travaillent ensemble.
- Le message à faire passer : l'IA va vite, mais c'est Gwendoline qui fixe la méthode et vérifie le résultat.

**4. Parcours**

- Les étapes, de la plus récente à la plus ancienne :
  - Alternance DevOps chez **M-Energies**, depuis mars 2026
  - Mastère « Manager en architecture et applications logicielles des SI » au **CESI**, septembre 2025 → septembre 2027
  - Alternance développeuse web chez **Saint-Gobain**, 2024 (1 an)
  - Stage développeuse logiciel chez **VAD Concept**, pour France Télévisions, 2024 (2 mois)
  - Technicienne support au **Département de la Moselle**, 2022 (11 mois)
- Effet : une **balle de ping** suit le défilement le long du parcours.
- Les études d'avant le CESI n'apparaissent pas (elles sont sur le CV).

**5. Hors du code**

- Le tennis de table : photo en match, **1653 points, 280e française au classement féminin**.
- Ses autres passions : les **animés** et les **jeux vidéo**.

**6. Contact**

- Liens vers l'e-mail (l'adresse Gmail de l'ancien portfolio), le téléphone (le numéro de l'ancien portfolio, appel d'un clic sur téléphone), LinkedIn et GitHub.
- Pas de formulaire, pas de CV à télécharger.

### Plus tard

Ajoutés un par un, après la mise en ligne de la V1 (choix de Gwendoline, 2026-12-18) :

- **CV à télécharger**.
- **Chat « pose-moi une question »** : des questions préparées à l'avance (personnalité, ping, loisirs), avec les réponses de Gwendoline. Pas d'IA qui répond en direct ; le chat l'indique par la mention « Réponses écrites par moi, à l'avance. » (choix du 2026-12-18).
- **Mini-jeu de ping**.
- **Mon infrastructure en fausse 3D** (vue isométrique, légère) : le serveur maison, ses machines dev et prod, et les applis qui y tournent (Platine, Mijote). Le NAS est affiché avec la mention « bientôt ». On montre la logique, jamais les adresses IP, ports, versions ni noms réels des machines. Une vraie 3D ne sera envisagée que si la fausse 3D ne convient pas.

Abandonnés (2026-12-18) : niveau de jeu en style manga, bureau d'ordinateur à explorer, île en 3D comme décor (remplacée par l'infrastructure), formulaire de contact.

Les pages d'essai de ces idées sont dans `explorations/`.

## 5. Données

Le site n'enregistre rien : tout son contenu est écrit par Gwendoline.

- **Textes** en français et en anglais : accroche, à propos, descriptions des projets, parcours, hors du code. Un premier brouillon est proposé par Claude, puis relu par Gwendoline sur l'ébauche.
- **Photos** (dans `explorations/photos/`) :
  - `portrait.png` : portrait pour l'accueil
  - `ping-service.jpg` : photo en match, pleine qualité
  - trois captures d'écran de photos de match (qualité plus faible), utilisables en petit
  - Le club a donné son accord pour l'utilisation des photos de match.
- **Projets** : descriptions et liens repris de l'ancien portfolio, sauf Platine, Mijote et ia-kit, à décrire d'après leurs dossiers.
- **Données sensibles** : aucune. Les coordonnées affichées (e-mail, téléphone, LinkedIn, GitHub) sont rendues publiques par choix de Gwendoline, comme sur l'ancien portfolio.

## 6. Écrans envisagés

- **Une page unique** qui défile : Accueil, Projets, Ma spécialité IA, Parcours, Hors du code, Contact.
- Un menu (ou un en-tête) pour sauter à chaque section, avec le bouton FR / EN.
- Le site doit être agréable sur téléphone (dès 320 pixels de large) comme sur ordinateur.

## 7. Contraintes

- **Technique** : seulement une partie « écran » (React, Vite, Tailwind), sans base de données ni serveur.
- **Hébergement** : Cloudflare Pages (toujours en ligne, gratuit, mis à jour à chaque envoi du code). ia-kit n'a pas de commande pour ça : la mise en ligne se fera à la main.
- **Adresse** : `gwendo.fr` (domaine de Gwendoline, déjà chez Cloudflare ; ses applications sont sur des sous-domaines).
- **Délai** : aucun.
- **Rythme** : une V1 simple d'abord, les effets ludiques ensuite, pour que le site soit vraiment terminé et en ligne.

## 8. Hors périmètre

- Les études d'avant le CESI.
- Le CV à télécharger (pour l'instant).
- Un formulaire de contact (pour l'instant).
- Le site du club de tennis de table de Faulquemont (non terminé, pas en ligne) ; il pourra être ajouté plus tard avec la mention « projet non terminé ».
- QuizzMaster, le site e-commerce et le logiciel de gestion des pannes, présents sur l'ancien portfolio.
- Un espace d'administration pour modifier le contenu.

## 9. Questions ouvertes

- **Phrase d'accroche** : la formule actuelle est provisoire, Gwendoline n'en est pas convaincue. À retravailler en voyant l'ébauche.
- **Photos de match** : retrouver l'original de la photo au maillot noir (bannière Joola), pour l'utiliser en grand.
- **Visuels des projets** : captures d'écran de Platine, Mijote, ia-kit et SneakAI à rassembler.
- **Style visuel** : à définir avec l'agent design, en partant de ce qui plaît (cartes à retourner, univers manga, univers ping).
