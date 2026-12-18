import { useContext } from 'react';
import { JeuContext } from './JeuContext.js';

// { ouvert, ouvrir(bouton), fermer({ rendreFocus }) } : l'ouverture du jeu, commune à toute la page.
export default function useJeu() {
  return useContext(JeuContext);
}
