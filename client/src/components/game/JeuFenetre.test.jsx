import { act, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import en from '../../i18n/en.js';
import fr from '../../i18n/fr.js';
import { simulerCanvas } from '../../test/canvas.js';
import { renderWithSite } from '../../test/render.jsx';
import JeuFenetre from './JeuFenetre.jsx';

// Faux moteur : on lui fait « émettre » les états, pour tester ce que la fenêtre affiche et annonce
// sans jouer vraiment une partie.
const fait = vi.hoisted(() => ({ moteurs: [] }));
vi.mock('../../utils/ping/moteur.js', () => ({
  default: class {
    constructor(options) {
      Object.assign(this, options);
      this.changerMode = vi.fn();
      this.demarrer = vi.fn();
      this.definirTextes = vi.fn();
      this.relireCouleurs = vi.fn();
      this.detruire = vi.fn();
      fait.moteurs.push(this);
    }
  },
}));

const base = {
  etat: 'attente',
  mode: 'match',
  ech: 0,
  record: 0,
  pts: { vous: 0, moi: 0 },
  sert: null,
  numeroPoint: 0,
  dernier: null,
  fin: null,
};
const emettre = (moteur, etat) => act(() => moteur.onEtat({ ...base, ...etat }));
const annonce = () =>
  document.querySelector('[aria-live="polite"]').textContent.replace(/\u00A0/g, ' ');

beforeEach(() => {
  fait.moteurs.length = 0;
  simulerCanvas();
});
afterEach(() => vi.unstubAllGlobals());

describe('JeuFenetre avec un moteur simulé', () => {
  it('crée le moteur à l’ouverture et le détruit à la fermeture', () => {
    const { unmount } = renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    expect(fait.moteurs).toHaveLength(1);
    unmount();
    expect(fait.moteurs[0].detruire).toHaveBeenCalled();
  });

  it('annonce seulement les points du match, pas les frappes de l’échange', () => {
    renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    const moteur = fait.moteurs[0];
    expect(annonce()).toBe('');
    emettre(moteur, { mode: 'echange', etat: 'jeu', ech: 6 });
    expect(annonce()).toBe('');
    emettre(moteur, { etat: 'pause', pts: { vous: 3, moi: 2 }, dernier: 'vous', numeroPoint: 5 });
    expect(annonce()).toBe('Point pour vous. Vous 3, moi 2.');
    emettre(moteur, { etat: 'pause', pts: { vous: 3, moi: 3 }, dernier: 'moi', numeroPoint: 6 });
    expect(annonce()).toBe('Point pour moi. Vous 3, moi 3.');
  });

  it('au match : score, « premier à 5 », balle devant celui qui sert, mot de la table traduit', () => {
    renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    const moteur = fait.moteurs[0];
    emettre(moteur, { etat: 'jeu', pts: { vous: 2, moi: 4 }, sert: 'moi' });
    expect(screen.getByText('premier à 5')).toBeInTheDocument();
    expect(screen.getByText('2', { selector: 'b' })).toBeInTheDocument();
    expect(screen.getByText('4', { selector: 'b' })).toBeInTheDocument();
    expect(screen.getByText('Moi').closest('p')).toHaveAttribute('data-sert', 'true');
    expect(screen.getByText('Vous').closest('p')).toHaveAttribute('data-sert', 'false');
  });

  it('message de fin du match gagné, avec les victoires, puis focus sur le bouton', () => {
    renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    emettre(fait.moteurs[0], {
      etat: 'fin',
      pts: { vous: 5, moi: 2 },
      dernier: 'vous',
      fin: { type: 'gagne', vous: 5, moi: 2, victoires: 3 },
    });
    expect(screen.getAllByText(/Vous m’avez battue/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/5 à 2\. Victoires contre moi\s+: 3\./).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'Rejouer' })).toHaveFocus();
    expect(annonce()).toContain('Point pour vous. Vous 5, moi 2.');
    expect(annonce()).toContain('Vous m’avez battue');
  });

  it('message de fin du match perdu', () => {
    renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    emettre(fait.moteurs[0], {
      etat: 'fin',
      pts: { vous: 1, moi: 5 },
      dernier: 'moi',
      fin: { type: 'perdu', vous: 1, moi: 5 },
    });
    expect(screen.getByText('Je gagne 5 à 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Revanche' })).toHaveFocus();
  });

  it('fin de l’échange : titre selon le nombre, phrase avec record', () => {
    renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    emettre(fait.moteurs[0], {
      mode: 'echange',
      etat: 'fin',
      ech: 16,
      record: 16,
      fin: { type: 'echange', n: 16, record: true },
    });
    expect(screen.getByText('Vous avez votre place au club')).toBeInTheDocument();
    expect(screen.getByText('16 échanges, nouveau record.')).toBeInTheDocument();
    expect(annonce()).toContain('16 échanges, nouveau record.');
  });

  it('le bouton du message lance la partie ; un onglet change le mode du moteur', () => {
    renderWithSite(<JeuFenetre fermer={vi.fn()} />);
    const moteur = fait.moteurs[0];
    act(() => screen.getByRole('button', { name: fr.miniJeu.echange.bouton }).click());
    expect(moteur.demarrer).toHaveBeenCalled();
    act(() => screen.getByRole('tab', { name: 'Match' }).click());
    expect(moteur.changerMode).toHaveBeenCalledWith('match');
  });

  it('au changement de langue, les mots dessinés sur la table sont remplacés sans recréer le moteur', () => {
    function Bascule() {
      const { setLang } = useLanguage();
      return (
        <button type="button" onClick={() => setLang('en')}>
          en
        </button>
      );
    }
    renderWithSite(
      <>
        <Bascule />
        <JeuFenetre fermer={vi.fn()} />
      </>,
    );
    expect(fait.moteurs[0].definirTextes).toHaveBeenLastCalledWith(
      expect.objectContaining({ pointVous: fr.miniJeu.match.pointVous }),
    );
    act(() => screen.getByRole('button', { name: 'en' }).click());
    expect(fait.moteurs).toHaveLength(1);
    expect(fait.moteurs[0].definirTextes).toHaveBeenLastCalledWith({
      servirTel: en.miniJeu.match.servirTel,
      servirOrdi: en.miniJeu.match.servirOrdi,
      pointVous: 'Your point',
      pointMoi: 'My point',
    });
    expect(screen.getByRole('tab', { name: 'Rally' })).toBeInTheDocument();
  });
});
