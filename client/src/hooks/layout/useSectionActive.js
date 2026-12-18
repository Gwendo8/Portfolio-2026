import { useEffect, useState } from 'react';
import { trouverSectionActive } from '../../utils/sectionActive.js';

// Part de la hauteur de la fenêtre où se trouve la « ligne de lecture » : une section devient
// active quand son haut passe au-dessus de ce niveau (sous l'en-tête et ses onglets).
const LIGNE_DE_LECTURE = 0.35;

// Suit le défilement et renvoie l'identifiant de la section en cours de lecture (null dans l'accueil).
// Le calcul passe par requestAnimationFrame (une fois par image) ; React ne refait le rendu que
// quand la section change, puisque setActive reçoit alors la même valeur.
export default function useSectionActive(ids) {
  const [active, setActive] = useState(null);
  const cle = ids.join(',');

  useEffect(() => {
    let image = 0;
    const mettreAJour = () => {
      image = 0;
      const sections = cle
        .split(',')
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((el) => ({ id: el.id, haut: el.getBoundingClientRect().top }));
      const racine = document.documentElement;
      const enBas = window.innerHeight + window.scrollY >= racine.scrollHeight - 2;
      setActive(trouverSectionActive(sections, window.innerHeight * LIGNE_DE_LECTURE, enBas));
    };
    const demander = () => {
      if (!image) image = requestAnimationFrame(mettreAJour);
    };

    window.addEventListener('scroll', demander, { passive: true });
    window.addEventListener('resize', demander);
    mettreAJour();
    return () => {
      window.removeEventListener('scroll', demander);
      window.removeEventListener('resize', demander);
      if (image) cancelAnimationFrame(image);
    };
  }, [cle]);

  return active;
}
