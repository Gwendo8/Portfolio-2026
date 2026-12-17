import { describe, expect, it } from 'vitest';
import { calculerBalles } from './balles.js';

describe('calculerBalles', () => {
  it('ne renvoie rien sans largeur', () => {
    expect(calculerBalles(0)).toEqual([]);
  });

  it('fait 3 rangs sur une petite largeur et 4 sur une grande', () => {
    const rangs = (balles) => new Set(balles.map((b) => b.id.split('-')[0])).size;
    expect(rangs(calculerBalles(300))).toBe(3);
    expect(rangs(calculerBalles(600))).toBe(4);
  });

  it('garde toutes les balles dans la largeur', () => {
    for (const largeur of [260, 400, 520, 800]) {
      for (const { l, t } of calculerBalles(largeur)) {
        expect(l).toBeGreaterThanOrEqual(-3);
        expect(l + t).toBeLessThanOrEqual(largeur + 3);
      }
    }
  });

  it('donne toujours le même tas pour la même largeur', () => {
    expect(calculerBalles(500)).toEqual(calculerBalles(500));
  });
});
