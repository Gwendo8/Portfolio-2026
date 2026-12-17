import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useRef } from 'react';
import useScrollProgress from './useScrollProgress.js';

function Piste() {
  const ref = useRef(null);
  useScrollProgress(ref);
  return <div ref={ref} data-testid="piste" />;
}

describe('useScrollProgress', () => {
  let top;

  beforeEach(() => {
    top = 800;
    vi.stubGlobal('innerHeight', 1000);
    vi.stubGlobal('requestAnimationFrame', (rappel) => {
      rappel();
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => {});
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => ({
      top,
      height: 2000,
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('pose la position de la balle au départ puis à chaque défilement', () => {
    const { getByTestId } = render(<Piste />);
    const piste = getByTestId('piste');
    expect(piste.style.getPropertyValue('--p')).toBe('0');

    top = 150;
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(piste.style.getPropertyValue('--p')).toBe('0.2');
  });

  it('retire ses écouteurs au démontage', () => {
    const retrait = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Piste />);
    unmount();

    const evenements = retrait.mock.calls.map(([nom]) => nom);
    expect(evenements).toContain('scroll');
    expect(evenements).toContain('resize');
  });

  it('garde la balle au centre avec « moins de mouvement »', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    top = 350;
    const { getByTestId } = render(<Piste />);
    expect(getByTestId('piste').style.getPropertyValue('--x')).toBe('0');
  });
});
