import { describe, expect, it } from 'vitest';
import { calculerProgression } from './progression.js';

describe('calculerProgression', () => {
  const fenetre = 1000;

  it('reste à 0 tant que la piste n’a pas atteint la ligne de lecture (55 % de la fenêtre)', () => {
    expect(calculerProgression({ top: 800, height: 2000, hauteurFenetre: fenetre })).toEqual({
      p: 0,
      x: 0,
    });
  });

  it('monte avec le défilement', () => {
    // ligne de lecture à 550 px ; le haut de la piste est monté à 150 px : (550 - 150) / 2000 = 0,2
    const { p } = calculerProgression({ top: 150, height: 2000, hauteurFenetre: fenetre });
    expect(p).toBe(0.2);
  });

  it('s’arrête à 1 quand la piste est passée', () => {
    const { p, x } = calculerProgression({ top: -5000, height: 2000, hauteurFenetre: fenetre });
    expect(p).toBe(1);
    // sin(5π) vaut 0 : la balle finit au centre
    expect(Math.abs(x)).toBeLessThan(0.001);
  });

  it('va d’un côté à l’autre : à droite au premier quart d’aller-retour, à gauche ensuite', () => {
    // p = 0,1 donne sin(0,5π) = 1 (à droite) ; p = 0,3 donne sin(1,5π) = -1 (à gauche)
    const droite = calculerProgression({ top: 350, height: 2000, hauteurFenetre: fenetre });
    const gauche = calculerProgression({ top: -50, height: 2000, hauteurFenetre: fenetre });
    expect(droite.p).toBe(0.1);
    expect(droite.x).toBe(1);
    expect(gauche.p).toBe(0.3);
    expect(gauche.x).toBe(-1);
  });

  it('garde la balle au centre quand la personne demande moins de mouvement', () => {
    const resultat = calculerProgression({
      top: 350,
      height: 2000,
      hauteurFenetre: fenetre,
      reduit: true,
    });
    expect(resultat).toEqual({ p: 0.1, x: 0 });
  });

  it('ne plante pas si la piste n’a pas de hauteur', () => {
    expect(calculerProgression({ top: 0, height: 0, hauteurFenetre: fenetre })).toEqual({
      p: 0,
      x: 0,
    });
  });
});
