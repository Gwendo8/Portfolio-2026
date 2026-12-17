import { useEffect, useState } from 'react';
import { calculerBalles } from '../../utils/balles.js';

// Pile de balles de la section Contact. Les balles tombent À CHAQUE retour sur la section :
// la pile se remplit quand un tiers de la zone est visible, et se vide seulement quand la zone
// a complètement quitté l'écran (jamais sous les yeux). Elle est recalculée si la fenêtre change de taille.
// `zoneRef` : la case observée ; `pileRef` : l'élément qui donne sa largeur au tas.
export default function useChuteBalles(zoneRef, pileRef) {
  const [balles, setBalles] = useState([]);

  useEffect(() => {
    const zone = zoneRef.current;
    const pile = pileRef.current;
    if (!zone || !pile) return undefined;

    const remplir = () => setBalles(calculerBalles(pile.clientWidth));
    let observateur;

    if (typeof IntersectionObserver === 'function') {
      observateur = new IntersectionObserver(
        ([entree]) => {
          if (!entree.isIntersecting) setBalles([]);
          else if (entree.intersectionRatio >= 0.3) {
            setBalles((actuelles) =>
              actuelles.length ? actuelles : calculerBalles(pile.clientWidth),
            );
          }
        },
        { threshold: [0, 0.3] },
      );
      observateur.observe(zone);
    } else {
      remplir(); // navigateur très ancien : la pile reste posée
    }

    let attente;
    const auRedimensionnement = () => {
      clearTimeout(attente);
      attente = setTimeout(() => {
        setBalles((actuelles) => (actuelles.length ? calculerBalles(pile.clientWidth) : actuelles));
      }, 200);
    };
    window.addEventListener('resize', auRedimensionnement);

    return () => {
      observateur?.disconnect();
      window.removeEventListener('resize', auRedimensionnement);
      clearTimeout(attente);
    };
  }, [zoneRef, pileRef]);

  return balles;
}
