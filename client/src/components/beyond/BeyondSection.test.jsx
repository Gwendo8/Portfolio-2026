import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import BeyondSection from './BeyondSection.jsx';

describe('BeyondSection', () => {
  it('propose « Prenez la raquette » sous les chiffres, avant l’inventaire', () => {
    renderWithSite(<BeyondSection />);
    const bouton = screen.getByRole('button', { name: 'Prenez la raquette' });
    const inventaire = screen.getByRole('heading', { level: 4 });
    expect(
      bouton.compareDocumentPosition(inventaire) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('affiche la photo, la légende, les chiffres, le club et les 8 loisirs', () => {
    renderWithSite(<BeyondSection />);

    expect(screen.getByRole('heading', { level: 2, name: 'Hors du code' })).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Gwendoline en position d’attente pendant un match de tennis de table',
      }),
    ).toHaveAttribute('src', '/img/ping-3.jpg');
    expect(screen.getByText('en position d’attente')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Tennis de table, en compétition' }),
    ).toBeInTheDocument();
    expect(screen.getByText('1653')).toBeInTheDocument();
    expect(screen.getByText(/280/)).toHaveTextContent('280e française');
    expect(screen.getByText('SAV TT Verdun')).toBeInTheDocument();

    const loisirs = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(loisirs).toHaveLength(8);
    for (const nom of [
      'Naruto',
      'Death Note',
      /The Eminence in\s+Shadow/,
      /Hunter\s+× Hunter/,
      'osu!',
      'Fortnite',
      /GTA\s+6/,
      'Minecraft',
    ]) {
      expect(screen.getByText(nom)).toBeInTheDocument();
    }
    expect(loisirs[0]).toHaveTextContent('animé');
    expect(loisirs[4]).toHaveTextContent('jeu');
    expect(loisirs[4].style.getPropertyValue('--img')).toBe('url(/img/loisir-osu.jpg)');
  });

  it('passe en anglais quand la langue mémorisée est l’anglais', () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<BeyondSection />);

    expect(screen.getByText(/280/)).toHaveTextContent('280th in France');
    expect(screen.getByText('Ranking')).toBeInTheDocument();
    expect(screen.getByText('Inventory')).toBeInTheDocument();
    expect(screen.getByText('ready position')).toBeInTheDocument();
    expect(screen.getAllByText('game')).toHaveLength(4);
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<BeyondSection />);
    await expectNoA11yViolations(container);
  });
});
