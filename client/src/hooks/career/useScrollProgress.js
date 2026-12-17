import { useEffect } from 'react';
import { calculerProgression } from '../../utils/progression.js';

// Suit le défilement et écrit la position de la balle (--p, --x) sur l'élément `ref` (la piste).
// On écrit directement dans le style plutôt que dans un état React : la balle bouge à chaque image
// sans refaire le rendu de toute la section. Le calcul passe par requestAnimationFrame (une fois par image)
// et les écouteurs sont retirés au démontage.
export default function useScrollProgress(ref) {
  useEffect(() => {
    const piste = ref.current;
    if (!piste) return undefined;
    let image = 0;

    const mettreAJour = () => {
      image = 0;
      const { top, height } = piste.getBoundingClientRect();
      const reduit =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const { p, x } = calculerProgression({
        top,
        height,
        hauteurFenetre: window.innerHeight,
        reduit,
      });
      piste.style.setProperty('--p', String(p));
      piste.style.setProperty('--x', String(x));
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
  }, [ref]);
}
