import { act, render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import useFlipCard from './useFlipCard.js';

describe('useFlipCard', () => {
  it('commence face avant, se retourne puis revient', () => {
    const { result } = renderHook(() => useFlipCard());
    expect(result.current.retournee).toBe(false);

    act(() => result.current.retourner());
    expect(result.current.retournee).toBe(true);

    act(() => result.current.revenir());
    expect(result.current.retournee).toBe(false);
  });

  it('déplace le focus sur « Retourner », puis sur la face avant, mais pas au premier affichage', () => {
    function Carte() {
      const { retourner, revenir, avantRef, retourRef } = useFlipCard();
      return (
        <>
          <button ref={avantRef} onClick={retourner}>
            avant
          </button>
          <button ref={retourRef} onClick={revenir}>
            retour
          </button>
        </>
      );
    }
    render(<Carte />);
    expect(document.body).toHaveFocus();

    act(() => screen.getByText('avant').click());
    expect(screen.getByText('retour')).toHaveFocus();

    act(() => screen.getByText('retour').click());
    expect(screen.getByText('avant')).toHaveFocus();
  });
});
