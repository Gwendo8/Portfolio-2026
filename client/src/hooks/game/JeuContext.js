import { createContext } from 'react';

// Ouverture du jeu, partagée par toute la page : les deux boutons « Prenez la raquette » et la fenêtre
// lisent la même valeur. Valeur par défaut : jeu fermé (les composants testés seuls n'ont pas de fournisseur).
export const JeuContext = createContext({
  ouvert: false,
  ouvrir: () => {},
  fermer: () => {},
});
