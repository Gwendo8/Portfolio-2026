import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { simulerCanvas } from '../../test/canvas.js';
import Moteur from './moteur.js';
import { VITESSE } from './reglages.js';

const textes = { servirTel: 'a', servirOrdi: 'b', pointVous: 'c', pointMoi: 'd' };

function creer(options = {}) {
  const canvas = document.createElement('canvas');
  document.body.append(canvas);
  const etats = [];
  const jouerSon = vi.fn();
  const moteur = new Moteur({ canvas, textes, onEtat: (e) => etats.push(e), jouerSon, ...options });
  return { moteur, canvas, etats, jouerSon, dernier: () => etats.at(-1) };
}
// Fait avancer le jeu image par image, jusqu'à ce que la condition soit vraie
function jusqua(moteur, condition, max = 4000) {
  for (let i = 0; i < max && !condition(); i++) moteur.avancer(0.016);
  expect(condition()).toBe(true);
}

beforeEach(() => {
  simulerCanvas();
  vi.stubGlobal(
    'requestAnimationFrame',
    vi.fn(() => 1),
  );
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('Moteur', () => {
  it('démarre en attente, à l’échange, score à zéro, et le dit sur le canvas', () => {
    const { dernier, canvas } = creer();
    expect(dernier()).toMatchObject({ etat: 'attente', mode: 'echange', ech: 0, fin: null });
    expect(canvas.dataset.etat).toBe('attente');
  });

  it('à l’échange, ma raquette renvoie toujours : la partie ne finit que quand vous ratez', () => {
    const { moteur, dernier, jouerSon } = creer();
    moteur.demarrer();
    expect(dernier().etat).toBe('jeu');
    expect(jouerSon).toHaveBeenCalledWith(false); // mon service
    // votre raquette suit la balle : tous les renvois sont réussis
    for (let i = 0; i < 600 && moteur.ech < 3; i++) {
      moteur.px = moteur.b.x;
      moteur.avancer(0.016);
    }
    expect(moteur.ech).toBeGreaterThanOrEqual(3);
    // puis vous ratez : la raquette reste dans un coin
    moteur.px = 0;
    jusqua(moteur, () => moteur.etat === 'fin');
    expect(dernier().fin).toMatchObject({ type: 'echange' });
  });

  it('garde le record de l’échange, et dit « nouveau record » seulement s’il est battu', () => {
    const { moteur, dernier } = creer();
    moteur.demarrer();
    moteur.ech = 7;
    moteur.finirEchange();
    expect(dernier().fin).toEqual({ type: 'echange', n: 7, record: true });
    expect(localStorage.getItem('mini-jeu-echange')).toBe('7');
    moteur.demarrer();
    moteur.ech = 3;
    moteur.finirEchange();
    expect(dernier().fin).toEqual({ type: 'echange', n: 3, record: false });
    expect(dernier().record).toBe(7);
  });

  it('plafonne la vitesse de la balle', () => {
    const { moteur } = creer();
    moteur.demarrer();
    moteur.v = moteur.H * VITESSE.max;
    moteur.px = moteur.b.x;
    for (let i = 0; i < 300; i++) {
      moteur.px = moteur.b.x;
      moteur.avancer(0.016);
    }
    expect(moteur.v).toBeLessThanOrEqual(moteur.H * VITESSE.max + 1e-9);
  });

  it('au match, change de mode à zéro, premier à 5, service alterné tous les 2 points', () => {
    const { moteur, dernier } = creer();
    moteur.changerMode('match');
    expect(dernier()).toMatchObject({ mode: 'match', etat: 'attente', pts: { vous: 0, moi: 0 } });
    moteur.demarrer();
    const serveurs = [];
    for (let i = 0; i < 4; i++) {
      serveurs.push(moteur.serveur);
      moteur.point('vous');
    }
    expect(serveurs).toEqual(['moi', 'moi', 'vous', 'vous']);
    expect(dernier()).toMatchObject({ etat: 'pause', dernier: 'vous', numeroPoint: 4 });
    moteur.point('vous');
    expect(dernier().fin).toEqual({ type: 'gagne', vous: 5, moi: 0, victoires: 1 });
    expect(localStorage.getItem('mini-jeu-victoires')).toBe('1');
  });

  it('au match, si je gagne, aucune victoire n’est comptée', () => {
    const { moteur, dernier } = creer();
    moteur.changerMode('match');
    moteur.demarrer();
    for (let i = 0; i < 5; i++) moteur.point('moi');
    expect(dernier().fin).toEqual({ type: 'perdu', vous: 0, moi: 5 });
    expect(localStorage.getItem('mini-jeu-victoires')).toBeNull();
  });

  it('service : la balle attend, puis part toute seule après 2,5 s', () => {
    const { moteur, dernier } = creer();
    moteur.changerMode('match');
    moteur.demarrer();
    moteur.serveur = 'vous';
    moteur.nouveauPoint();
    expect(dernier().etat).toBe('service');
    moteur.avancer(2.4);
    expect(moteur.etat).toBe('service');
    moteur.avancer(0.2);
    expect(dernier().etat).toBe('jeu');
  });

  it('un toucher (ou Espace) sert quand c’est à vous', () => {
    const { moteur, canvas } = creer();
    moteur.changerMode('match');
    moteur.demarrer();
    moteur.serveur = 'vous';
    moteur.nouveauPoint();
    canvas.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect(moteur.etat).toBe('jeu');
  });

  it('au clavier : les flèches bougent la raquette, Espace lance la partie', () => {
    const { moteur, canvas } = creer();
    const x = moteur.px;
    canvas.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    moteur.etat = 'jeu';
    moteur.b.vy = 0;
    moteur.avancer(0.1);
    expect(moteur.px).toBeLessThan(x);
    canvas.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowLeft' }));
    expect(moteur.dir).toBe(0);
    moteur.etat = 'attente';
    canvas.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(moteur.etat).toBe('jeu');
  });

  it('la raquette suit le pointeur', () => {
    const { moteur, canvas } = creer();
    canvas.dispatchEvent(new MouseEvent('pointermove', { clientX: 120 }));
    expect(moteur.px).toBe(120);
  });

  it('changer d’onglet remet la table à zéro', () => {
    const { moteur, dernier } = creer();
    moteur.demarrer();
    moteur.ech = 4;
    moteur.changerMode('match');
    moteur.changerMode('echange');
    expect(dernier()).toMatchObject({ etat: 'attente', ech: 0, fin: null });
  });

  it('détruit : plus d’écouteurs, la boucle s’arrête', () => {
    const { moteur, canvas } = creer();
    moteur.detruire();
    canvas.dispatchEvent(new MouseEvent('pointermove', { clientX: 5 }));
    expect(moteur.px).not.toBe(5);
    expect(cancelAnimationFrame).toHaveBeenCalled();
  });

  it('ne prévient React que quand quelque chose change', () => {
    const { moteur, etats } = creer();
    const avant = etats.length;
    moteur.emettre();
    moteur.emettre();
    expect(etats.length).toBe(avant);
  });
});
