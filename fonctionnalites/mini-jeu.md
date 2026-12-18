# Mini-jeu de ping

Statut : en conception — 3 formes jouables à comparer par l'utilisatrice (2026-12-18).

Idée « plus tard » du cahier des charges, deuxième dans l'ordre choisi par l'utilisatrice (chat, mini-jeu, infra, CV).

## Fichiers

- `design/variantes/mini-jeu.html` : page d'aperçu autonome, 3 formes jouables (canvas), chacune en téléphone (320 px) et en ordinateur, dans la section « Hors du code », avec bouton de thème clair / sombre. Record de chaque jeu gardé dans le navigateur (`localStorage`, clés `mini-jeu-a|b|c`).
- `design/inspirations/jeu/sources.md` : recherche d'inspiration (écrite, sans capture utile).

## Les 3 formes proposées

- **A. L'échange sans fin** : table vue de dessus, raquette qui suit le doigt ou la souris (flèches au clavier), je renvoie toujours ; on compte les échanges. Ouvert par-dessus le site depuis un bouton « Prenez la raquette ».
- **B. Prenez-moi un point** : vue de côté, match en 5 points contre Gwendoline ; frapper (toucher, clic, Espace) quand la balle passe dans la zone or ; pile au milieu, un smash qu'elle peut rater. Case de jeu dans « Hors du code ». Recommandée par Claude.
- **C. Les jongles** : garder la balle en l'air sur la raquette. Case de plus dans l'inventaire des loisirs.

## Pièges

- Dans les textes JavaScript entre apostrophes droites, écrire l'apostrophe typographique `’` (« m’avez »), sinon le script plante.
- Cadre du téléphone dans un conteneur flex : c'est le bloc qui porte la largeur (`min(320px, 100%)`), sinon il se rétrécit à son contenu (jeux de 178 px au lieu de 300).
