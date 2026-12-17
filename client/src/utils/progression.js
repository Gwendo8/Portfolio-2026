// Calcul de la position de la balle de ping le long de la piste du parcours (fonction pure, testée).
// - top, height : position du haut de la piste par rapport à la fenêtre, et sa hauteur (en px) ;
// - hauteurFenetre : hauteur visible de la fenêtre ;
// - reduit : la personne a demandé moins de mouvement (la balle descend, mais sans aller-retour).
// Renvoie p (0 en haut de la piste, 1 en bas) et x (-1 à gauche, 1 à droite, 0 au centre).
const LIGNE_DE_LECTURE = 0.55; // la balle est à 55 % de la hauteur de la fenêtre
const ALLERS_RETOURS = 5;

export function calculerProgression({ top, height, hauteurFenetre, reduit = false }) {
  if (!(height > 0)) return { p: 0, x: 0 };
  const brut = (hauteurFenetre * LIGNE_DE_LECTURE - top) / height;
  const p = Math.min(1, Math.max(0, brut));
  const x = reduit ? 0 : Math.sin(p * Math.PI * ALLERS_RETOURS);
  return { p: Number(p.toFixed(3)), x: Number(x.toFixed(3)) };
}
