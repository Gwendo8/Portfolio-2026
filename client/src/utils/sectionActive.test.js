import { describe, expect, it } from 'vitest';
import { trouverSectionActive } from './sectionActive.js';

const sections = [
  { id: 'projets', haut: 300 },
  { id: 'ia', haut: 1200 },
  { id: 'contact', haut: 2400 },
];

describe('trouverSectionActive', () => {
  it('ne renvoie aucune section tant que la première n’a pas atteint la ligne (accueil)', () => {
    expect(trouverSectionActive(sections, 250, false)).toBeNull();
  });

  it('renvoie la dernière section passée au-dessus de la ligne', () => {
    expect(trouverSectionActive(sections, 300, false)).toBe('projets');
    expect(trouverSectionActive(sections, 1500, false)).toBe('ia');
  });

  it('renvoie la dernière section en bas de page', () => {
    expect(trouverSectionActive(sections, 250, true)).toBe('contact');
  });

  it('renvoie null sans section (page introuvable)', () => {
    expect(trouverSectionActive([], 250, true)).toBeNull();
  });
});
