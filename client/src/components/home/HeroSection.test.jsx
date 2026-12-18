import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithSite } from '../../test/render.jsx';
import HeroSection from './HeroSection.jsx';

describe('HeroSection', () => {
  it('met « Prenez la raquette » sur la carte de joueuse, sous la photo', () => {
    renderWithSite(<HeroSection />);
    const carte = screen.getByRole('button', { name: 'Prenez la raquette' }).closest('figure');
    expect(carte.querySelector('img')).toHaveAttribute('src', '/img/ping.jpg');
  });

  it('affiche le nom, la situation, l’accroche, le portrait et les deux boutons en français', () => {
    renderWithSite(<HeroSection />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Gwendoline Dardari' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Alternante DevOps chez M‑Energies')).toBeInTheDocument();
    expect(screen.getByText('En mastère au CESI')).toBeInTheDocument();
    expect(
      screen.getByText(/le code avec mes agents IA, et le tennis de table/),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Portrait de Gwendoline' })).toHaveAttribute(
      'src',
      '/img/portrait.jpg',
    );
    expect(
      screen.getByRole('img', {
        name: 'Gwendoline au service pendant un match de tennis de table',
      }),
    ).toHaveAttribute('src', '/img/ping.jpg');
    expect(screen.getByText('française').closest('p')).toHaveTextContent('280efrançaise');
    expect(screen.getByText(/Tennis de table ·/)).toHaveTextContent(
      'Tennis de table · SAV TT Verdun',
    );
    expect(screen.getByText('1653 pts')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voir mes projets' })).toHaveAttribute(
      'href',
      '#projets',
    );
    expect(screen.getByRole('link', { name: 'Me contacter' })).toHaveAttribute('href', '#contact');
  });

  it('affiche les textes anglais quand la langue mémorisée est l’anglais', () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<HeroSection />);

    expect(screen.getByText('DevOps work-study student at M‑Energies')).toBeInTheDocument();
    expect(screen.getByText('Master’s student at CESI')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See my projects' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Portrait of Gwendoline' })).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Gwendoline serving during a table tennis match' }),
    ).toBeInTheDocument();
    expect(screen.getByText('in France').closest('p')).toHaveTextContent('280thin France');
    expect(screen.getByText(/Table tennis ·/)).toBeInTheDocument();
  });
});
