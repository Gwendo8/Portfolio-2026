import { afterEach, describe, expect, it, vi } from 'vitest';
import { CLE_LANGUE } from '../i18n/langues.js';
import { CLE_THEME, langueInitiale, themeInitial } from './preferences.js';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

describe('langueInitiale', () => {
  it('est le français par défaut', () => {
    expect(langueInitiale()).toBe('fr');
  });

  it('reste en français même si le navigateur est en anglais', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-GB');
    expect(langueInitiale()).toBe('fr');
  });

  it('reprend la langue mémorisée', () => {
    localStorage.setItem(CLE_LANGUE, 'en');
    expect(langueInitiale()).toBe('en');
  });

  it('ignore une valeur mémorisée inconnue', () => {
    localStorage.setItem(CLE_LANGUE, 'de');
    expect(langueInitiale()).toBe('fr');
  });
});

describe('themeInitial', () => {
  it('est clair par défaut, même si l’appareil est en sombre', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    expect(themeInitial()).toBe('light');
  });

  it('reprend le thème mémorisé', () => {
    localStorage.setItem(CLE_THEME, 'dark');
    expect(themeInitial()).toBe('dark');
  });

  it('obéit à ?theme=dark dans l’adresse', () => {
    window.history.replaceState(null, '', '/?theme=dark');
    expect(themeInitial()).toBe('dark');
  });

  it('ne plante pas si le stockage est indisponible', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqué');
    });
    expect(themeInitial()).toBe('light');
    expect(langueInitiale()).toBe('fr');
  });
});
