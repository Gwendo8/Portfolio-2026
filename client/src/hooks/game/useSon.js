import { useCallback, useState } from 'react';
import { memoriserSon, sonActif, toc } from '../../utils/ping/son.js';

// Bouton « Son » : coupé par défaut, choix gardé dans le navigateur (clé `mini-jeu-son`).
// À l'activation, un « toc » sert d'essai (et réveille le son du navigateur, permis par le clic).
export default function useSon() {
  const [actif, setActif] = useState(sonActif);
  const basculer = useCallback(() => {
    const suivant = !sonActif();
    memoriserSon(suivant);
    setActif(suivant);
    if (suivant) toc(true, true);
  }, []);
  return { actif, basculer };
}
