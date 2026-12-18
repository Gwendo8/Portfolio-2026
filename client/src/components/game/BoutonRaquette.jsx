import useJeu from '../../hooks/game/useJeu.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';

// Bouton « Prenez la raquette » (forme 2 de DESIGN.md) : bouton « trait » avec une petite raquette
// dessinée en CSS. `variante` : « carte » (carte de joueuse, petit, toute la largeur) ou « panneau »
// (« Hors du code »). Il ouvre la fenêtre du jeu et lui donne son propre élément, pour que le focus lui revienne.
export default function BoutonRaquette({ variante = 'panneau' }) {
  const { t } = useLanguage();
  const { ouvrir } = useJeu();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(e) => ouvrir(e.currentTarget)}
      className={`btn-raquette btn-raquette-${variante}`}
    >
      <span className="raquette" aria-hidden="true" />
      {t.miniJeu.ouvrir}
    </button>
  );
}
