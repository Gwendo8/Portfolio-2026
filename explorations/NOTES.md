# Exploration des idées — où on en est

Projet : refaire le portfolio de Gwendoline (l'ancien : dépôt GitHub Gwendo8/Portfolio, très basique).
Cadrage terminé le 2026-12-16 : tout est repris dans `CAHIER-DES-CHARGES.md` (à la racine), qui fait foi. Ce fichier garde l'historique des idées.

## Ce qui lui plaît (dit par elle, 2026-12-16)
- **Niveau de jeu** (`niveau.html`), peut-être habillé en style **manga** plus tard.
- **Manga** (`manga.html`) et le **clic pour retourner les cartes** (`cartes.html`).
- **Tennis de table** : elle joue à haut niveau et veut que ça se voie. Les **4 idées** de `ping.html` lui plaisent (photo en action, table comme mise en page, section « hors du code », mini-jeu).
- Elle ne veut pas encore assembler : seulement dire ce qu'elle aime ou non.

## Son avis sur les 7 dernières pages (2026-12-16)
- **N'aime pas** : magazine, succès à débloquer, terminal.
- **Chat « pose-moi une question »** (`chat.html`) : à intégrer en plus, avec des questions plus perso (personnalité, ping, hobbies).
- **Voyage d'une requête** (`requete.html`) : bien pour le **parcours**, elle aime la boule qui suit le défilement.
- **Bureau d'ordinateur** (`bureau.html`) : sympa s'il est plus rempli.
- **Île en 3D** (`ile.html`) : elle aime, à intégrer quelque part, sans savoir encore où.

## Pistes proposées par Claude (pas encore validées)
- La boule qui suit le défilement pourrait être une **balle de ping**.
- L'île pourrait servir de **carte du site** (un bâtiment par section) ou de décor au niveau de jeu. Limite : la vraie 3D est lourde sur téléphone.

## Cadrage — thème 1 : besoin et public (réponses du 2026-12-16)
- Pour qui : **recruteurs**.
- Pourquoi : envie d'un portfolio à jour, prêt pour une future recherche d'emploi. **Aucune date, rien ne presse.**
- Message en 30 s : elle refuse « full-stack qui sait designer » (pas fan) et « applis de bout en bout » (trop basique). « Rigueur du haut niveau » : pas mal, mais peur que ça fasse arrogant. **Son point fort à mettre en avant : sa spécialisation IA** (création d'agents, de skills, de routines, de commandes). Formule **provisoire** (elle n'est pas convaincue, à retravailler plus tard) : « Je code des applis, et les agents IA qui m'aident à les coder. » Ping : montrer les faits (photo, classement) plutôt qu'un slogan, pour ne pas faire arrogant.
- Langue : elle enverra parfois des candidatures au **Luxembourg** → **validé (2026-12-16) : français par défaut + anglais dès la V1, bouton FR/EN.**

## Cadrage — thème 3 : fonctionnalités (réponses du 2026-12-16)
- Utilisateurs : seulement des visiteurs, pas de compte.
- Elle veut **vraiment une base** pour la V1 ; les effets viendront après.
- V1 proposée par Claude : accueil, projets (cartes à retourner), spécialité IA, parcours (balle de ping), hors du code (ping), contact. Plus tard : niveau de jeu/manga, île 3D, mini-jeu ping, bureau, chat.
- Chat : **questions préparées** avec ses réponses (pas d'IA en direct) — plus tard.
- Contact : **un simple lien** pour l'instant (pas de formulaire).
- Projets cités : Platine, Mijote, ia-kit (lien vers le dépôt GitHub), Carder, Sécurité, Sneak AI, Anime Deck, Bubble Up, Piano. Seuls Platine et Mijote sont dans ~/Documents (vérifié) ; les autres sont ailleurs.

- **Validé (2026-12-16)** : projets mis en avant = **Platine, Mijote, ia-kit, Sneak AI** ; les autres en liste « autres projets » dessous.
- **Validé (2026-12-16)** : V1 = les 6 sections avec deux effets, **cartes à retourner** (projets) et **balle de ping** (parcours).
- Site du club de Faulquemont : elle ne va pas le continuer, pas déployé (captures seulement) → **validé (2026-12-16) : laissé de côté pour la V1**, ajout possible plus tard avec la mention « projet non terminé ».

## Cadrage — thème 4 : le contenu (en cours, réponses du 2026-12-16)
- Source principale : l'ancien portfolio (github.com/Gwendo8/Portfolio, en anglais) : projets avec descriptions, liens GitHub, expériences, compétences, liens contact. Bug : la description de Piano y est celle de SneakAI.
- Ping : **1653 points, 280e française au classement féminin**.
- Formation : **mastère CESI « Manager en architecture et applications logicielles des SI », sept. 2025 → sept. 2027**. Études d'avant : pas sur le portfolio (c'est pour le CV).
- Alternance : **DevOps chez M-Energies depuis mars 2026** (orthographe confirmée).
- Expériences (ancien site) : Saint-Gobain alternance dev web 2024 (1 an) ; VAD Concept stage 2024 (2 mois, pour France Télévisions) ; Département de la Moselle, support 2022 (11 mois).
- CV : **pas sur le portfolio** pour l'instant.
- Textes : brouillon de Claude **accepté pour la première ébauche**, à revoir sur le rendu.
- Photos rangées dans `photos/` : `ping-service.jpg` (pleine qualité, la meilleure), 3 captures d'écran (basse qualité), `portrait-ancien-portfolio.png` (trop petit : 375×666) → remplacé par **`portrait.png`** (1152×2048, fourni le 2026-12-16).
- Photos de ping : **le club a donné son accord** (dit par elle, 2026-12-16).
- « Carder Sécurité » = **ReuniGo** (confirmé). QuizzMaster, e-commerce, gestion des pannes : **laissés de côté**.
- Liste finale « autres projets » : ReuniGo, AnimeDeck, Bubble Up, Piano (Piano : une appli pour jouer du piano).

## Cadrage — thème 5 : contraintes et organisation (validé 2026-12-16)
- **Front seul** (React + Vite + Tailwind), un seul dépôt, pas de base ni d'API → étapes : design, front, audit.
- Hébergement : **Cloudflare Pages** (choisi par elle). Pas de commande ia-kit pour ça : à faire à la main.
- Adresse : **gwendo.fr** (domaine à elle, chez Cloudflare ; les applis sont sur des sous-domaines : platine.gwendo.fr, mijote.gwendo.fr — vu dans NOTES-SERVEUR.md et les PROJET.md).

## Pas encore posé (questions de cadrage)
- Son classement de ping, ses années de pratique, des photos d'elle en jeu.
- Stack conseillée : React + Vite + Tailwind + Motion/GSAP (pas encore validée).

Les pages d'essai sont dans ce dossier ; `index.html` en est le sommaire.

## Loisirs (2026-12-16)
- Hors du code : ping + **animés** + **jeux vidéo**.
