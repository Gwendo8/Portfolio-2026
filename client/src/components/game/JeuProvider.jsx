import { JeuContext } from '../../hooks/game/JeuContext.js';
import useJeuOuverture from '../../hooks/game/useJeuOuverture.js';

// Fournit l'ouverture du jeu à toute la page (placé dans Layout) : les deux boutons et la fenêtre
// partagent la même valeur, donc une seule fenêtre.
export default function JeuProvider({ children }) {
  const valeur = useJeuOuverture();
  return <JeuContext.Provider value={valeur}>{children}</JeuContext.Provider>;
}
