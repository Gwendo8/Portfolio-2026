import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LanguageProvider from '../../i18n/LanguageProvider.jsx';
import { CLE_LANGUE } from '../../i18n/langues.js';
import useLanguage from './useLanguage.js';

const wrapper = LanguageProvider;

describe('useLanguage', () => {
  it('démarre en français et met à jour <html lang>', () => {
    const { result } = renderHook(() => useLanguage(), { wrapper });

    expect(result.current.lang).toBe('fr');
    expect(result.current.t.hero.voirProjets).toBe('Voir mes projets');
    expect(document.documentElement.lang).toBe('fr');
  });

  it('passe en anglais, mémorise le choix et met à jour <html lang> et le titre', () => {
    const { result } = renderHook(() => useLanguage(), { wrapper });

    act(() => result.current.setLang('en'));

    expect(result.current.t.hero.voirProjets).toBe('See my projects');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('Web and DevOps');
    expect(localStorage.getItem(CLE_LANGUE)).toBe('en');
  });

  it('reprend la langue mémorisée', () => {
    localStorage.setItem(CLE_LANGUE, 'en');
    const { result } = renderHook(() => useLanguage(), { wrapper });

    expect(result.current.lang).toBe('en');
  });

  it('refuse de s’utiliser hors du fournisseur', () => {
    expect(() => renderHook(() => useLanguage())).toThrow(/LanguageProvider/);
  });
});
