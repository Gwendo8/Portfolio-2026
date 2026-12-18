import { vi } from 'vitest';

// jsdom ne dessine pas : un faux contexte 2D qui accepte tous les appels (le dessin n'est pas testé ici,
// seulement ce que le jeu en fait). Retire l'avertissement « getContext not implemented ».
export function simulerCanvas() {
  const contexte = new Proxy(
    {},
    { get: (_, nom) => (nom === 'canvas' ? undefined : vi.fn()), set: () => true },
  );
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(contexte);
  // jsdom ne mesure rien : on donne une taille à la table
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    width: 300,
    height: 400,
    right: 300,
    bottom: 400,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
}
