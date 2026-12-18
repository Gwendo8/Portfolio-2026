import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useChat, { DELAI_REPONSE } from './useChat.js';

describe('useChat', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('s’ouvre et se ferme', () => {
    const { result } = renderHook(() => useChat(3));
    expect(result.current.ouvert).toBe(false);
    act(() => result.current.ouvrir());
    expect(result.current.ouvert).toBe(true);
    act(() => result.current.fermer());
    expect(result.current.ouvert).toBe(false);
  });

  it('pose une question : elle écrit, puis la réponse arrive', () => {
    const { result } = renderHook(() => useChat(3));
    act(() => result.current.poser(1));

    expect(result.current.posees).toEqual([1]);
    expect(result.current.restantes).toEqual([0, 2]);
    expect(result.current.ecrit).toBe(true);
    expect(result.current.repondues).toBe(0);

    act(() => vi.advanceTimersByTime(DELAI_REPONSE));
    expect(result.current.repondues).toBe(1);
    expect(result.current.ecrit).toBe(false);
  });

  it('met les questions posées vite en file, dans l’ordre', () => {
    const { result } = renderHook(() => useChat(3));
    act(() => {
      result.current.poser(2);
      result.current.poser(0);
    });
    act(() => vi.advanceTimersByTime(DELAI_REPONSE));
    expect(result.current.repondues).toBe(1);
    expect(result.current.ecrit).toBe(true);
    act(() => vi.advanceTimersByTime(DELAI_REPONSE));
    expect(result.current.repondues).toBe(2);
    expect(result.current.posees).toEqual([2, 0]);
  });

  it('ignore une question déjà posée', () => {
    const { result } = renderHook(() => useChat(3));
    act(() => {
      result.current.poser(0);
      result.current.poser(0);
    });
    expect(result.current.posees).toEqual([0]);
  });

  it('est terminé quand toutes les réponses sont arrivées', () => {
    const { result } = renderHook(() => useChat(2));
    act(() => {
      result.current.poser(0);
      result.current.poser(1);
    });
    expect(result.current.termine).toBe(false);
    act(() => vi.advanceTimersByTime(DELAI_REPONSE));
    act(() => vi.advanceTimersByTime(DELAI_REPONSE));
    expect(result.current.termine).toBe(true);
  });

  it('garde la conversation quand on ferme', () => {
    const { result } = renderHook(() => useChat(3));
    act(() => {
      result.current.ouvrir();
      result.current.poser(1);
    });
    act(() => result.current.fermer());
    expect(result.current.posees).toEqual([1]);
  });
});
