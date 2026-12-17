import { useEffect, useRef, useState } from 'react';

// État d'une carte qui se retourne : face visible, et déplacement du focus.
// Au retournement, le focus passe sur « Retourner » (face arrière) ; au retour, sur la face avant.
// Le focus est posé après l'affichage (dans l'effet), quand la face est enfin accessible.
export default function useFlipCard() {
  const [retournee, setRetournee] = useState(false);
  const avantRef = useRef(null);
  const retourRef = useRef(null);
  const cibleFocus = useRef(null);

  useEffect(() => {
    if (cibleFocus.current) {
      cibleFocus.current.current?.focus({ preventScroll: true });
      cibleFocus.current = null;
    }
  }, [retournee]);

  const retourner = () => {
    cibleFocus.current = retourRef;
    setRetournee(true);
  };
  const revenir = () => {
    cibleFocus.current = avantRef;
    setRetournee(false);
  };

  return { retournee, retourner, revenir, avantRef, retourRef };
}
