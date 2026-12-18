import { useCallback, useEffect, useState } from 'react';

// Durée de « elle écrit » avant chaque réponse (DESIGN.md : environ 0,8 s). Gardée aussi avec
// prefers-reduced-motion : elle donne le rythme de la conversation, ce n'est pas une animation.
export const DELAI_REPONSE = 800;

// État du chat : ouvert ou fermé, questions posées (par numéro, dans l'ordre) et combien ont déjà
// leur réponse. On garde des numéros et non des textes : au changement de langue, la
// conversation se retraduit toute seule. L'état vit ici, pas dans la case : fermer le chat ne
// l'efface donc pas.
export default function useChat(total) {
  const [ouvert, setOuvert] = useState(false);
  const [posees, setPosees] = useState([]);
  const [repondues, setRepondues] = useState(0);

  // Une réponse à la fois : les questions posées vite se mettent en file et gardent leur ordre.
  const enAttente = repondues < posees.length;
  useEffect(() => {
    if (!enAttente) return undefined;
    const minuterie = setTimeout(() => setRepondues((n) => n + 1), DELAI_REPONSE);
    return () => clearTimeout(minuterie);
  }, [enAttente, repondues]);

  const ouvrir = useCallback(() => setOuvert(true), []);
  const fermer = useCallback(() => setOuvert(false), []);
  const poser = useCallback((numero) => {
    setPosees((liste) => (liste.includes(numero) ? liste : [...liste, numero]));
  }, []);

  return {
    ouvert,
    ouvrir,
    fermer,
    poser,
    posees,
    repondues,
    ecrit: enAttente,
    restantes: Array.from({ length: total }, (_, i) => i).filter((i) => !posees.includes(i)),
    termine: posees.length === total && repondues === total,
  };
}
