import { useEffect, useRef } from 'react';

// La table : le canvas (dessiné par le moteur, hors de React) et, par-dessus, le message de début ou de
// fin avec son bouton. À l'ouverture et à chaque fin de partie, le focus va sur ce bouton.
// `message` : { titre, texte, bouton } ou null pendant la partie.
export default function JeuTable({ canvasRef, nom, message, finDePartie, onBouton }) {
  const bouton = useRef(null);
  const apparu = useRef(false);

  useEffect(() => {
    // Pas de vol de focus quand on change d'onglet au clavier : seulement au premier message et aux fins
    if (!message) return;
    if (!apparu.current || finDePartie) bouton.current?.focus();
    apparu.current = true;
  }, [message, finDePartie]);

  return (
    <div className="jeu-zone">
      <canvas ref={canvasRef} tabIndex={0} aria-label={nom} />
      {message && (
        <div className="jeu-message">
          <p>
            <strong>{message.titre}</strong>
            {message.texte}
          </p>
          <button ref={bouton} type="button" onClick={onBouton}>
            {message.bouton}
          </button>
        </div>
      )}
    </div>
  );
}
