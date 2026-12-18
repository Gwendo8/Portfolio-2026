import { useEffect, useState } from 'react';

// Le mot « Une question ? » reste visible quelques secondes à l'arrivée, puis disparaît pour de bon.
// Il disparaît aussi dès que le chat s'ouvre.
export default function useMotAccueil(duree, chatOuvert) {
  const [expire, setExpire] = useState(false);
  useEffect(() => {
    const minuterie = setTimeout(() => setExpire(true), duree);
    return () => clearTimeout(minuterie);
  }, [duree]);
  const [dejaOuvert, setDejaOuvert] = useState(false);
  if (chatOuvert && !dejaOuvert) setDejaOuvert(true);
  return !expire && !dejaOuvert;
}
