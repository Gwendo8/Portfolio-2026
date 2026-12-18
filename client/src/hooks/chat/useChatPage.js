import { useEffect } from 'react';

// Pendant que le chat est ouvert : Échap le ferme, et en téléphone la page derrière ne défile plus
// (la classe est lue par styles/chat.css, seulement sous 860 px). Un clic sur un lien de l'en-tête
// (onglets, signature) ferme aussi le chat en téléphone, pour que la page défile sous les yeux.
export default function useChatPage(ouvert, fermer) {
  useEffect(() => {
    if (!ouvert) return undefined;
    const racine = document.documentElement;
    racine.classList.add('chat-ouvert');
    // En téléphone, la case commence sous l'en-tête, dont la hauteur change (une ou deux lignes)
    const placer = () => {
      const entete = document.querySelector('header');
      if (entete)
        racine.style.setProperty('--haut-entete', `${entete.getBoundingClientRect().bottom}px`);
    };
    placer();
    window.addEventListener('resize', placer);
    const surTouche = (e) => {
      if (e.key === 'Escape') fermer({ rendreFocus: true });
    };
    const surClic = (e) => {
      const lien = e.target.closest?.('header a[href^="#"]');
      const telephone =
        typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 860px)').matches;
      if (lien && telephone) fermer();
    };
    document.addEventListener('keydown', surTouche);
    document.addEventListener('click', surClic);
    return () => {
      racine.classList.remove('chat-ouvert');
      racine.style.removeProperty('--haut-entete');
      window.removeEventListener('resize', placer);
      document.removeEventListener('keydown', surTouche);
      document.removeEventListener('click', surClic);
    };
  }, [ouvert, fermer]);
}
