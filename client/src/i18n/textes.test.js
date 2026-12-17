import { describe, expect, it } from 'vitest';
import en from './en.js';
import fr from './fr.js';

// Liste toutes les clés d'un objet de textes, y compris dans les tableaux (ex. « hero.situation.0 »).
function cles(objet, prefixe = '') {
  return Object.entries(objet).flatMap(([cle, valeur]) =>
    valeur && typeof valeur === 'object' ? cles(valeur, `${prefixe}${cle}.`) : [`${prefixe}${cle}`],
  );
}

describe('textes FR / EN', () => {
  it('ont exactement les mêmes clés', () => {
    expect(cles(en)).toEqual(cles(fr));
  });

  it('ne contiennent aucun texte vide', () => {
    for (const texte of [fr, en]) {
      const vides = cles(texte).filter((cle) => {
        const valeur = cle.split('.').reduce((o, k) => o[k], texte);
        return typeof valeur !== 'string' || valeur.trim() === '';
      });
      expect(vides).toEqual([]);
    }
  });

  it('gardent « M‑Energies » avec un trait d’union insécable', () => {
    expect(fr.hero.situation[0]).toContain('M‑Energies');
    expect(en.hero.situation[0]).toContain('M‑Energies');
  });
});
