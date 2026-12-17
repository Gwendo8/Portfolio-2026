import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import ProjectsSection from './ProjectsSection.jsx';

describe('ProjectsSection', () => {
  it('affiche les 4 cartes, avec leur année, puis les autres projets', () => {
    renderWithSite(<ProjectsSection />);

    expect(screen.getByRole('heading', { level: 2, name: 'Mes projets' })).toBeInTheDocument();
    for (const nom of ['Platine', 'Mijote', 'ia-kit', 'SneakAI']) {
      expect(
        screen.getByRole('button', { name: new RegExp(`${nom}.*retourner la carte`) }),
      ).toBeInTheDocument();
    }
    expect(screen.getByText('musique · 2026')).toBeInTheDocument();
    expect(screen.getByText('vision · 2025')).toBeInTheDocument();

    const autres = screen.getByRole('heading', { level: 3, name: 'Autres projets' }).parentElement;
    const lignes = within(autres).getAllByRole('listitem');
    expect(lignes).toHaveLength(4);
    expect(lignes[0]).toHaveTextContent('2025ReuniGo');
    expect(
      within(lignes[1]).getByRole('link', { name: /^Code\s?\(nouvel onglet\)$/ }),
    ).toHaveAttribute('href', 'https://github.com/Gwendo8/projet-carte-ionic');
    expect(
      within(lignes[2]).getByRole('link', { name: /^En ligne\s?\(nouvel onglet\)$/ }),
    ).toBeInTheDocument();
  });

  it('retourne chaque carte indépendamment', async () => {
    const { container } = renderWithSite(<ProjectsSection />);

    await userEvent.click(screen.getByRole('button', { name: /Mijote.*retourner la carte/ }));

    expect(container.querySelectorAll('.retournee')).toHaveLength(1);
    expect(screen.getByText(/tables officielles \(Ciqual\)/)).toBeInTheDocument();
  });

  it('est accessible, avant et après le retournement d’une carte', async () => {
    const { container } = renderWithSite(<ProjectsSection />);
    await expectNoA11yViolations(container);

    await userEvent.click(screen.getByRole('button', { name: /Platine.*retourner la carte/ }));
    await expectNoA11yViolations(container);
  });
});
