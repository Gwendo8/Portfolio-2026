import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// État d'ouverture du jeu : ouvert ou fermé, et le bouton qui l'a ouvert (pour lui rendre le focus à la
// fermeture par Échap ou la croix). Le focus est rendu dans un effet, après la fermeture : tant que la
// fenêtre est là, le reste de la page est `inert` et ne peut pas le recevoir.
export default function useJeuOuverture() {
  const [ouvert, setOuvert] = useState(false);
  const origine = useRef(null);
  const rendre = useRef(false);

  const ouvrir = useCallback((bouton) => {
    origine.current = bouton ?? null;
    setOuvert(true);
  }, []);
  const fermer = useCallback(({ rendreFocus = false } = {}) => {
    rendre.current = rendreFocus;
    setOuvert(false);
  }, []);

  useEffect(() => {
    if (ouvert || !rendre.current) return;
    rendre.current = false;
    origine.current?.focus();
  }, [ouvert]);

  return useMemo(() => ({ ouvert, ouvrir, fermer }), [ouvert, ouvrir, fermer]);
}
