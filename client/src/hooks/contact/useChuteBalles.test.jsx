import { act, render } from '@testing-library/react';
import { useEffect, useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useChuteBalles from './useChuteBalles.js';

let observateurs;
class FauxObservateur {
  constructor(rappel) {
    this.rappel = rappel;
    observateurs.push(this);
  }
  observe() {}
  disconnect() {}
}
const voir = (isIntersecting, intersectionRatio) =>
  act(() => observateurs[0].rappel([{ isIntersecting, intersectionRatio }]));

const resultat = { nombre: 0 };
function Essai() {
  const zone = useRef(null);
  const pile = useRef(null);
  const balles = useChuteBalles(zone, pile);
  useEffect(() => {
    resultat.nombre = balles.length;
  });
  return (
    <div ref={zone}>
      <div ref={pile} />
    </div>
  );
}

describe('useChuteBalles', () => {
  beforeEach(() => {
    observateurs = [];
    vi.stubGlobal('IntersectionObserver', FauxObservateur);
    // jsdom ne mesure rien : la pile fait 400 px de large
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(400);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('ne pose aucune balle tant que la zone est hors écran', () => {
    render(<Essai />);
    expect(resultat.nombre).toBe(0);
  });

  it('fait tomber les balles à un tiers visible, les retire hors écran, et les refait tomber au retour', () => {
    render(<Essai />);

    voir(true, 0.1); // à peine entrée : pas encore
    expect(resultat.nombre).toBe(0);
    voir(true, 0.4);
    expect(resultat.nombre).toBeGreaterThan(0);

    voir(true, 0.2); // en train de sortir mais encore visible : la pile reste
    expect(resultat.nombre).toBeGreaterThan(0);

    voir(false, 0); // sortie complète : vidée
    expect(resultat.nombre).toBe(0);

    voir(true, 0.5); // retour : elles retombent
    expect(resultat.nombre).toBeGreaterThan(0);
  });

  it('recalcule la pile quand la fenêtre change de taille', () => {
    vi.useFakeTimers();
    render(<Essai />);
    voir(true, 0.5);
    const avant = resultat.nombre;

    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(800);
    act(() => {
      window.dispatchEvent(new Event('resize'));
      vi.advanceTimersByTime(250);
    });
    expect(resultat.nombre).toBeGreaterThan(avant);
    vi.useRealTimers();
  });
});
