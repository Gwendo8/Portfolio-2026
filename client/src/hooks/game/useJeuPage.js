import { useEffect } from 'react';

const TELEPHONE = '(max-width: 860px)';
const estTelephone = () =>
  typeof window.matchMedia === 'function' && window.matchMedia(TELEPHONE).matches;

// Pendant que le jeu est ouvert : Échap le ferme ; la page derrière ne défile plus (classe lue par
// styles/jeu.css) et n'est plus atteignable (`inert`) : le contenu et le lien d'évitement toujours,
// l'en-tête seulement en ordinateur, car en téléphone un onglet du menu doit rester utilisable et ferme
// le jeu. La fenêtre commence sous l'en-tête, dont la hauteur est posée dans `--haut-entete`.
export default function useJeuPage(fermer) {
  useEffect(() => {
    const racine = document.documentElement;
    racine.classList.add('jeu-ouvert');
    const entete = document.querySelector('header');
    const evitement = document.querySelector('a[href="#contenu"]');
    const contenu = document.getElementById('contenu');

    const placer = () => {
      if (entete)
        racine.style.setProperty('--haut-entete', `${entete.getBoundingClientRect().bottom}px`);
      contenu?.setAttribute('inert', '');
      evitement?.setAttribute('inert', '');
      if (estTelephone()) entete?.removeAttribute('inert');
      else entete?.setAttribute('inert', '');
    };
    placer();
    window.addEventListener('resize', placer);

    const surTouche = (e) => {
      if (e.key === 'Escape') fermer({ rendreFocus: true });
    };
    const surClic = (e) => {
      const lien = e.target.closest?.('header a[href^="#"]');
      if (lien && estTelephone()) fermer();
    };
    document.addEventListener('keydown', surTouche);
    document.addEventListener('click', surClic);
    return () => {
      racine.classList.remove('jeu-ouvert');
      racine.style.removeProperty('--haut-entete');
      for (const el of [contenu, evitement, entete]) el?.removeAttribute('inert');
      window.removeEventListener('resize', placer);
      document.removeEventListener('keydown', surTouche);
      document.removeEventListener('click', surClic);
    };
  }, [fermer]);
}
