import { useRef } from 'react';

// Les deux onglets « Échange » et « Match » : `tablist`, flèches gauche et droite pour passer de l'un à
// l'autre (le focus suit). Affichage seulement : le mode actif vient de la partie, par props.
export default function JeuOnglets({ label, onglets, actif, onChoisir }) {
  const refs = useRef({});
  const modes = Object.keys(onglets);

  const surTouche = (e, i) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const suivant = modes[(i + (e.key === 'ArrowRight' ? 1 : modes.length - 1)) % modes.length];
    refs.current[suivant]?.focus();
    onChoisir(suivant);
    e.preventDefault();
  };

  return (
    <div role="tablist" aria-label={label} className="jeu-onglets">
      {modes.map((mode, i) => (
        <button
          key={mode}
          ref={(el) => {
            refs.current[mode] = el;
          }}
          type="button"
          role="tab"
          id={`jeu-onglet-${mode}`}
          aria-controls="jeu-panneau"
          aria-selected={mode === actif}
          tabIndex={mode === actif ? 0 : -1}
          onClick={() => onChoisir(mode)}
          onKeyDown={(e) => surTouche(e, i)}
        >
          {onglets[mode]}
        </button>
      ))}
    </div>
  );
}
