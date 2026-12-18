// Couleurs du jeu, lues dans les variables CSS (elles suivent le thème clair ou sombre).
const NOMS = ['encre', 'menthe', 'balle', 'jeu-rouge', 'jeu-noir', 'jeu-ligne', 'jeu-ombre'];

export function lireCouleurs() {
  const style = getComputedStyle(document.documentElement);
  const couleurs = {};
  for (const nom of NOMS) couleurs[nom] = style.getPropertyValue(`--${nom}`).trim();
  return couleurs;
}
