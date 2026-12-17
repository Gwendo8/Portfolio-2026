import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import BeyondSection from './BeyondSection.jsx';

describe('BeyondSection', () => {
  it('affiche la photo, les chiffres, le club et les pastilles', () => {
    renderWithSite(<BeyondSection />);

    expect(screen.getByRole('heading', { level: 2, name: 'Hors du code' })).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Gwendoline au service pendant un match de tennis de table',
      }),
    ).toHaveAttribute('src', '/img/ping.jpg');
    expect(
      screen.getByRole('heading', { level: 3, name: 'Tennis de table, en compétition' }),
    ).toBeInTheDocument();
    expect(screen.getByText('1653')).toBeInTheDocument();
    expect(screen.getByText(/280/)).toHaveTextContent('280e française');
    expect(screen.getByText('SAV TT Verdun')).toBeInTheDocument();
    expect(screen.getByText('Animés')).toBeInTheDocument();
    expect(screen.getByText('Jeux vidéo')).toBeInTheDocument();
  });

  it('passe en anglais quand la langue mémorisée est l’anglais', () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<BeyondSection />);

    expect(screen.getByText(/280/)).toHaveTextContent('280th in France');
    expect(screen.getByText('Ranking')).toBeInTheDocument();
    expect(screen.getByText('Video games')).toBeInTheDocument();
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<BeyondSection />);
    await expectNoA11yViolations(container);
  });
});
