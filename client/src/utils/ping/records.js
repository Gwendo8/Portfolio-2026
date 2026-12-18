import { CLE_ECHANGE, CLE_VICTOIRES } from './reglages.js';

// Records gardés dans le navigateur. Si localStorage est indisponible (navigation privée de Safari),
// le jeu continue sans rien garder et sans message (choix de l'utilisatrice).
function lire(cle) {
  try {
    return Number(localStorage.getItem(cle)) || 0;
  } catch {
    return 0;
  }
}
function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, String(valeur));
  } catch {
    // Pas de stockage possible : tant pis pour le record
  }
}

export const lireRecordEchange = () => lire(CLE_ECHANGE);
export const ecrireRecordEchange = (n) => ecrire(CLE_ECHANGE, n);
export const lireVictoires = () => lire(CLE_VICTOIRES);
export const ecrireVictoires = (n) => ecrire(CLE_VICTOIRES, n);
