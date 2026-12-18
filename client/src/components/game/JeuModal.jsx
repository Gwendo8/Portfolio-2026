import useJeu from '../../hooks/game/useJeu.js';
import JeuFenetre from './JeuFenetre.jsx';

// La fenêtre du jeu, une seule pour toute la page (dans Layout, hors de <main>) ; rien tant qu'elle est fermée.
export default function JeuModal() {
  const { ouvert, fermer } = useJeu();
  return ouvert ? <JeuFenetre fermer={fermer} /> : null;
}
