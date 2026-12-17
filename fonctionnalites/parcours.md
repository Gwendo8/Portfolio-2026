# Parcours (balle de ping)

Statut : faite (bloc 3) — validée par l'utilisatrice (2026-12-17). Stage SNCF ajouté (5e poste) : missions rédigées par le chef à sa demande, validées par elle (2026-12-17).

- `client/src/components/career/` : `CareerSection.jsx` (piste + diplômes), `JobStep.jsx` (un poste), `DegreeCard.jsx` (diplôme épinglé) ; hook `client/src/hooks/career/useScrollProgress.js` (écouteurs `scroll`/`resize` passifs, `requestAnimationFrame`, écrit `--p` et `--x` sur la piste, nettoyé au démontage) ; calcul pur et testé : `client/src/utils/progression.js` ; CSS de la balle : `client/src/styles/parcours.css`.
- Données (ordre des postes et des diplômes) : `client/src/data/parcours.js` ; textes : `t.parcours` (dates, postes, missions, diplômes).
- La balle est décorative (`aria-hidden`). Avec `prefers-reduced-motion`, elle descend encore avec le défilement mais sans aller-retour (reste au centre de la piste) : décision de l'agent, conforme à DESIGN.md (« la balle peut rester »).

## Décisions

- **Stage SNCF en poste à part** (2026-12-17, choix de l'utilisatrice) : dernier poste de la piste (`sncf` dans `data/parcours.js`), « 2021, 7 semaines », stage de technicienne informatique en fin de 1re année de BTS (« 1 mois et 3 semaines, je crois », selon l'utilisatrice ; année 2021 déduite des dates du BTS 2020 à 2022). Missions inventées à sa demande à partir de ses mots (remasterisation de PC, interventions sur site) ; missions et année 2021 validées par l'utilisatrice (2026-12-17). La mention du stage est retirée de la carte du BTS.

## Pièges

- **Balle du parcours** : sa position s'écrit directement dans le style de la piste (variables `--p` et `--x`), pas dans un état React, pour ne pas refaire le rendu de toute la section à chaque image. Dans la maquette la première étape est à droite (la balle compte comme un enfant dans `nth-of-type`) : reproduit avec `i % 2 === 0` → droite. La piste est un `div` (trait, balle, `ol` des étapes) : une balle posée directement dans l'`ol` serait un HTML invalide.
