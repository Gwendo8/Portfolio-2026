import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useSectionActive from './useSectionActive.js';

function Sonde() {
  const active = useSectionActive(['projets', 'contact']);
  return (
    <>
      <section id="projets" />
      <section id="contact" />
      <p data-testid="active">{active ?? 'aucune'}</p>
    </>
  );
}

describe('useSectionActive', () => {
  let hauts;

  beforeEach(() => {
    hauts = { projets: 900, contact: 2000 };
    vi.stubGlobal('innerHeight', 1000);
    vi.stubGlobal('requestAnimationFrame', (rappel) => {
      rappel();
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => {});
    // jsdom ne calcule pas la mise en page : on donne la hauteur de la page et la position de chaque section
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      function position() {
        return { top: hauts[this.id] ?? 0 };
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('ne marque aucune section dans l’accueil, puis suit le défilement', () => {
    render(<Sonde />);
    expect(screen.getByTestId('active')).toHaveTextContent('aucune');

    hauts = { projets: 100, contact: 1200 };
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(screen.getByTestId('active')).toHaveTextContent('projets');
  });

  it('marque la dernière section en bas de page', () => {
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(1000);
    render(<Sonde />);
    expect(screen.getByTestId('active')).toHaveTextContent('contact');
  });

  it('retire ses écouteurs au démontage', () => {
    const retrait = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Sonde />);
    unmount();
    expect(retrait).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(retrait).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
