import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useMotAccueil from './useMotAccueil.js';

describe('useMotAccueil', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('est visible à l’arrivée, puis disparaît après la durée', () => {
    const { result } = renderHook(() => useMotAccueil(5000, false));
    expect(result.current).toBe(true);
    act(() => vi.advanceTimersByTime(4999));
    expect(result.current).toBe(true);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(false);
  });

  it('disparaît à l’ouverture du chat et ne revient pas', () => {
    const { result, rerender } = renderHook(({ ouvert }) => useMotAccueil(5000, ouvert), {
      initialProps: { ouvert: false },
    });
    rerender({ ouvert: true });
    expect(result.current).toBe(false);
    rerender({ ouvert: false });
    expect(result.current).toBe(false);
  });
});
