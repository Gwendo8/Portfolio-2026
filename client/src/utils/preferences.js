import { CLE_LANGUE, LANGUE_PAR_DEFAUT, TEXTES } from '../i18n/langues.js';

export const CLE_THEME = 'portfolio-theme';
export const THEME_PAR_DEFAUT = 'light';

// Lecture protégée : le stockage peut être indisponible (navigation privée, réglage du navigateur).
function lire(cle) {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
}

export function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, valeur);
  } catch {
    // Pas de mémorisation possible : le choix vaut pour cette visite seulement.
  }
}

// Français par défaut, même si le navigateur est en anglais (choix de l'utilisatrice).
export function langueInitiale() {
  const memorisee = lire(CLE_LANGUE);
  return memorisee && memorisee in TEXTES ? memorisee : LANGUE_PAR_DEFAUT;
}

// Clair par défaut, sans suivre le réglage de l'appareil (choix de l'utilisatrice).
// ?theme=dark dans l'adresse : pour les captures et les tests.
export function themeInitial() {
  const demande = new URLSearchParams(window.location.search).get('theme');
  if (demande === 'dark' || demande === 'light') return demande;
  const memorise = lire(CLE_THEME);
  return memorise === 'dark' || memorise === 'light' ? memorise : THEME_PAR_DEFAUT;
}
