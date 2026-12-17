import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CLE_THEME } from '../../utils/preferences.js';
import useTheme from './useTheme.js';

describe('useTheme', () => {
  it('démarre en clair et le pose sur <html>', () => {
    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('bascule en sombre puis revient, en mémorisant le choix', () => {
    const { result } = renderHook(() => useTheme());

    act(() => result.current.basculer());
    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(CLE_THEME)).toBe('dark');

    act(() => result.current.basculer());
    expect(result.current.theme).toBe('light');
    expect(localStorage.getItem(CLE_THEME)).toBe('light');
  });

  it('reprend le thème mémorisé', () => {
    localStorage.setItem(CLE_THEME, 'dark');
    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('dark');
  });
});
