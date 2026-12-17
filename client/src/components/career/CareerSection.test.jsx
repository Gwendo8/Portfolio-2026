import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import CareerSection from './CareerSection.jsx';

describe('CareerSection', () => {
  it('affiche les 5 postes, du plus récent au plus ancien, avec leurs missions', () => {
    renderWithSite(<CareerSection />);

    const postes = within(screen.getAllByRole('list')[0]).getAllByRole('heading', { level: 3 });
    expect(postes.map((h) => h.textContent)).toEqual([
      'Alternante DevOps, M‑Energies',
      'Développeuse web en alternance, Saint‑Gobain PAM',
      'Stage développeuse logiciel, VAD Concept',
      'Technicienne support informatique, Econocom',
      'Stage technicienne informatique, SNCF',
    ]);
    expect(screen.getByText('En mission au Département de la Moselle')).toBeInTheDocument();
    expect(screen.getByText(/Leur mise en ligne sur Azure/)).toBeInTheDocument();
    expect(screen.getByText('depuis mars 2026')).toBeInTheDocument();
  });

  it('affiche les diplômes du plus ancien au plus récent', () => {
    renderWithSite(<CareerSection />);

    expect(screen.getByRole('heading', { level: 3, name: 'Formation' })).toBeInTheDocument();
    const diplomes = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent);
    expect(diplomes[0]).toMatch(/^Bac STI2D/);
    expect(diplomes[4]).toMatch(/^Mastère/);
    expect(diplomes).toHaveLength(5);
  });

  it('cache la balle aux lecteurs d’écran', () => {
    const { container } = renderWithSite(<CareerSection />);
    expect(container.querySelector('.balle')).toHaveAttribute('aria-hidden', 'true');
  });

  it('passe en anglais quand la langue mémorisée est l’anglais', () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<CareerSection />);

    expect(screen.getByRole('heading', { level: 2, name: 'Career' })).toBeInTheDocument();
    expect(screen.getByText('DevOps work-study student, M‑Energies')).toBeInTheDocument();
    expect(
      screen.getByText('On assignment at the Moselle Departmental Council'),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Education' })).toBeInTheDocument();
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<CareerSection />);
    await expectNoA11yViolations(container);
  });
});
