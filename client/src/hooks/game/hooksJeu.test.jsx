import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import useJeuOuverture from './useJeuOuverture.js';
import useJeuPage from './useJeuPage.js';
import useSon from './useSon.js';

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
  document.documentElement.className = '';
});

describe('useJeuOuverture', () => {
  it('ouvre, ferme, et rend le focus au bouton d’origine seulement si on le demande', () => {
    const bouton = document.createElement('button');
    document.body.append(bouton);
    const { result } = renderHook(() => useJeuOuverture());
    expect(result.current.ouvert).toBe(false);

    act(() => result.current.ouvrir(bouton));
    expect(result.current.ouvert).toBe(true);
    act(() => result.current.fermer());
    expect(result.current.ouvert).toBe(false);
    expect(bouton).not.toHaveFocus();

    act(() => result.current.ouvrir(bouton));
    act(() => result.current.fermer({ rendreFocus: true }));
    expect(bouton).toHaveFocus();
  });
});

describe('useSon', () => {
  it('est coupé par défaut, bascule et garde le choix', () => {
    const { result } = renderHook(() => useSon());
    expect(result.current.actif).toBe(false);
    act(() => result.current.basculer());
    expect(result.current.actif).toBe(true);
    expect(localStorage.getItem('mini-jeu-son')).toBe('1');
    act(() => result.current.basculer());
    expect(localStorage.getItem('mini-jeu-son')).toBe('0');
  });
  it('relit le choix gardé', () => {
    localStorage.setItem('mini-jeu-son', '1');
    expect(renderHook(() => useSon()).result.current.actif).toBe(true);
  });
});

describe('useJeuPage', () => {
  function page() {
    document.body.innerHTML =
      '<a href="#contenu">Aller</a><header><a href="#projets">Projets</a></header><main id="contenu"></main>';
  }
  const telephone = (oui) =>
    vi.stubGlobal('matchMedia', (q) => ({ matches: oui && q.includes('860') }));

  it('bloque la page et la rend inerte, l’en-tête aussi en ordinateur ; tout est remis à la fermeture', () => {
    page();
    telephone(false);
    const { unmount } = renderHook(() => useJeuPage(vi.fn()));
    expect(document.documentElement).toHaveClass('jeu-ouvert');
    expect(document.getElementById('contenu')).toHaveAttribute('inert');
    expect(document.querySelector('header')).toHaveAttribute('inert');
    unmount();
    expect(document.documentElement).not.toHaveClass('jeu-ouvert');
    expect(document.querySelector('[inert]')).toBeNull();
  });

  it('en téléphone, l’en-tête reste utilisable et un lien du menu ferme le jeu', () => {
    page();
    telephone(true);
    const fermer = vi.fn();
    renderHook(() => useJeuPage(fermer));
    expect(document.querySelector('header')).not.toHaveAttribute('inert');
    document.querySelector('header a').click();
    expect(fermer).toHaveBeenCalledWith();
  });

  it('en ordinateur, un lien de l’en-tête ne ferme rien ; Échap ferme et rend le focus', () => {
    page();
    telephone(false);
    const fermer = vi.fn();
    renderHook(() => useJeuPage(fermer));
    document.querySelector('header a').click();
    expect(fermer).not.toHaveBeenCalled();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(fermer).toHaveBeenCalledWith({ rendreFocus: true });
  });
});
