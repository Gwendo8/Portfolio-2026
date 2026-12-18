import { afterEach, describe, expect, it, vi } from 'vitest';
import { borne, cibleService, cibleVous, erreurRetour, predire } from './ia.js';
import {
  ecrireRecordEchange,
  ecrireVictoires,
  lireRecordEchange,
  lireVictoires,
} from './records.js';
import { memoriserSon, reinitialiserSon, sonActif, toc } from './son.js';
import { accordN, phraseEchange, remplir, titreEchange } from './textes.js';
import fr from '../../i18n/fr.js';
import en from '../../i18n/en.js';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  reinitialiserSon();
});

describe('textes', () => {
  it('remplit les {mots}', () => {
    expect(remplir('{vous} à {moi}', { vous: 5, moi: 2 })).toBe('5 à 2');
  });
  it('accorde : 0 et 1 au singulier en français, seulement 1 en anglais', () => {
    expect([0, 1, 2].map((n) => accordN('fr', n))).toEqual([true, true, false]);
    expect([0, 1, 2].map((n) => accordN('en', n))).toEqual([false, true, false]);
  });
  it('compose la phrase de fin de l’échange, avec ou sans record', () => {
    expect(phraseEchange(fr.miniJeu.echange, 'fr', 1, false)).toBe('1 échange.');
    expect(phraseEchange(fr.miniJeu.echange, 'fr', 12, true)).toBe('12 échanges, nouveau record.');
    expect(phraseEchange(en.miniJeu.echange, 'en', 0, false)).toBe('0 hits.');
    expect(phraseEchange(en.miniJeu.echange, 'en', 1, true)).toBe('1 hit, new best.');
  });
  it('choisit le titre selon le nombre d’échanges', () => {
    const titres = [0, 4, 5, 14, 15].map((n) => titreEchange(fr.miniJeu.echange, n));
    expect(titres).toEqual([
      'Échauffement terminé',
      'Échauffement terminé',
      'Joli bras\u00A0!',
      'Joli bras\u00A0!',
      'Vous avez votre place au club',
    ]);
  });
});

describe('records', () => {
  it('lisent et écrivent dans le navigateur', () => {
    expect(lireRecordEchange()).toBe(0);
    ecrireRecordEchange(9);
    ecrireVictoires(2);
    expect([lireRecordEchange(), lireVictoires()]).toEqual([9, 2]);
  });
  it('continuent sans erreur si le stockage est indisponible', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqué');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqué');
    });
    expect(lireRecordEchange()).toBe(0);
    expect(() => ecrireRecordEchange(3)).not.toThrow();
    expect(sonActif()).toBe(false);
    expect(() => memoriserSon(true)).not.toThrow();
  });
});

describe('son', () => {
  function fauxAudio() {
    const source = {
      connect: vi.fn(() => ({ connect: vi.fn() })),
      start: vi.fn(),
      playbackRate: {},
    };
    const contexte = {
      state: 'running',
      decodeAudioData: vi.fn(async () => ({})),
      createBufferSource: vi.fn(() => source),
      createGain: vi.fn(() => ({ gain: {} })),
      destination: {},
    };
    vi.stubGlobal('AudioContext', function () {
      return contexte;
    });
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ arrayBuffer: async () => new ArrayBuffer(1) })),
    );
    return source;
  }
  it('est coupé par défaut : aucun toc', () => {
    const source = fauxAudio();
    toc(true);
    expect(fetch).not.toHaveBeenCalled();
    expect(source.start).not.toHaveBeenCalled();
  });
  it('actif : joue, votre raquette 6 % plus aiguë', async () => {
    const source = fauxAudio();
    memoriserSon(true);
    toc(true);
    await vi.waitFor(() => expect(source.start).toHaveBeenCalled());
    expect(source.playbackRate.value).toBe(1.06);
    expect(fetch).toHaveBeenCalledWith('/balle.mp3');
  });
  it('sans Web Audio, le jeu continue en silence', () => {
    memoriserSon(true);
    vi.stubGlobal('AudioContext', undefined);
    expect(() => toc(false)).not.toThrow();
  });
});

describe('ia', () => {
  it('borne', () => expect([borne(5, 0, 3), borne(-1, 0, 3)]).toEqual([3, 0]));
  it('à l’échange, vise le milieu au début, plus large ensuite', () => {
    const base = { mode: 'echange', W: 300, marge: 12, px: 150 };
    for (let i = 0; i < 20; i++) {
      expect(Math.abs(cibleVous({ ...base, ech: 0 }) - 150)).toBeLessThanOrEqual(300 * 0.08 + 1e-9);
    }
  });
  it('au match, vise loin de votre raquette (côté opposé) la plupart du temps', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    expect(cibleVous({ mode: 'match', W: 300, marge: 12, ech: 0, px: 20 })).toBeGreaterThan(165);
    expect(cibleService({ px: 250, W: 300, marge: 12 })).toBeLessThan(135);
  });
  it('prédit l’arrivée de la balle, rebonds compris', () => {
    const b = { x: 150, y: 200, vx: 0, vy: -100 };
    expect(predire({ b, marge: 12, br: 6, W: 300, yElle: 36 })).toBeCloseTo(150);
    const b2 = { x: 250, y: 200, vx: 100, vy: -100 };
    expect(predire({ b: b2, marge: 12, br: 6, W: 300, yElle: 36 })).toBeLessThan(282);
  });
  it('se trompe plus quand ça va vite ou quand vous frappez du bord', () => {
    const lent = erreurRetour({ r: 20, v: 0.8 * 400, H: 400, bord: 0 });
    const vite = erreurRetour({ r: 20, v: 1.2 * 400, H: 400, bord: 0 });
    const bord = erreurRetour({ r: 20, v: 0.8 * 400, H: 400, bord: 0.9 });
    expect(vite).toBeGreaterThan(lent);
    expect(bord).toBeGreaterThan(lent);
  });
});
