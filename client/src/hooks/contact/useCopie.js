import { useEffect, useRef, useState } from 'react';

// Copie un texte dans le presse-papiers. `etat` : « repos », « copie » ou « echec » ;
// il revient à « repos » au bout de 2,5 s.
export default function useCopie(texte) {
  const [etat, setEtat] = useState('repos');
  const minuteur = useRef();

  useEffect(() => () => clearTimeout(minuteur.current), []);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(texte);
      setEtat('copie');
    } catch {
      setEtat('echec');
    }
    clearTimeout(minuteur.current);
    minuteur.current = setTimeout(() => setEtat('repos'), 2500);
  };

  return { etat, copier };
}
