import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithSite } from '../../test/render.jsx';
import HeroSection from './HeroSection.jsx';

describe('HeroSection', () => {
  it('affiche le nom, la situation, l’accroche, le portrait et les deux boutons en français', () => {
    renderWithSite(<HeroSection />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Gwendoline Dardari' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Alternante DevOps chez M‑Energies')).toBeInTheDocument();
    expect(screen.getByText('En mastère au CESI')).toBeInTheDocument();
    expect(screen.getByText(/Je crée des applis web/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Portrait de Gwendoline' })).toHaveAttribute(
      'src',
      '/img/portrait.jpg',
    );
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
  });
});
