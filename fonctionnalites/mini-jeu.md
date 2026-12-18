# Mini-jeu de ping

Statut : en conception — forme A choisie par l'utilisatrice (2026-12-18), avec deux onglets ; 3 habillages de la fenêtre à comparer.

Idée « plus tard » du cahier des charges, deuxième dans l'ordre choisi par l'utilisatrice (chat, mini-jeu, infra, CV).

## Décisions

- **Forme A** (choix de l'utilisatrice, 2026-12-18) : table vue de dessus, raquette qui suit le doigt ou la souris (flèches au clavier), dans une fenêtre ouverte par-dessus le site depuis un bouton « Prenez la raquette » ; plein écran sous l'en-tête en téléphone, case au centre en ordinateur. Les formes B (vue de côté) et C (jongles) sont écartées : leur dessin ne lui plaît pas.
- **Deux onglets dans la même fenêtre** (idée de l'utilisatrice) : « Échange » (sans fin, on compte les échanges, record gardé) et « Match » (premier à 5 points contre moi). Changer d'onglet remet la table à zéro.
- **Difficulté adoucie** (A devenait dur trop vite) : la balle accélère de 2,5 % par échange (au lieu de 4,5 %), avec une vitesse maximale ; je renvoie d'abord vers le milieu, puis de plus en plus large.
- **Match** : ma raquette court à vitesse limitée vers l'endroit où je crois que la balle arrive, avec une erreur qui grandit avec la vitesse et quand on frappe du bord de la raquette : je peux donc rater. Service alterné tous les 2 points ; c'est à vous de servir (toucher, clic ou Espace, ou service tout seul après 2,5 s).

## Fichiers

- `design/variantes/mini-jeu-onglets.html` : la fenêtre à onglets en 3 habillages jouables (canvas), chacun en téléphone (320 px) et en ordinateur, avec bouton de thème. Records dans le navigateur (`localStorage`, clés `mini-jeu-echange` et `mini-jeu-victoires`).
- `design/variantes/mini-jeu.html` : les 3 formes de départ (A, B, C), gardées pour mémoire.
- `design/inspirations/jeu/sources.md` : recherche d'inspiration.

## Les 3 habillages proposés

1. **La table** : le A rangé ; onglets en intercalaires (comme le menu en téléphone), score sur une ligne, balle orange devant celui qui sert.
2. **Le marqueur de club** : sol bleu nuit de salle autour de la table, onglets en panneaux de séparation, score sur un marqueur à plaques qui basculent.
3. **L'impact** : fenêtre en case de manga comme le chat ; traits d'impact et « TAC ! » à chaque frappe, traits de vitesse quand la balle va vite (effets coupés avec `prefers-reduced-motion`).

## Pièges

- Dans les textes JavaScript entre apostrophes droites, écrire l'apostrophe typographique `’` (« m’avez »), sinon le script plante.
- Cadre du téléphone dans un conteneur flex : c'est le bloc qui porte la largeur (`min(320px, 100%)`), sinon il se rétrécit à son contenu.
- Équilibre du match pas encore réglé avec une vraie partie : à vérifier en jouant avant de l'écrire dans `DESIGN.md`.
