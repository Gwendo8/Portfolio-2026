import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Header from '../../components/layout/Header.jsx';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import HomePage from './HomePage.jsx';

function Site() {
  return (
    <>
      <Header />
      <main>
        <HomePage />
      </main>
    </>
  );
}

describe('HomePage', () => {
  it('affiche l’accueil puis les cinq sections, avec les ancres du menu', () => {
    renderWithSite(<Site />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Gwendoline Dardari' }),
    ).toBeInTheDocument();
    for (const [id, titre] of [
      ['projets', 'Mes projets'],
      ['ia', 'Ma spécialité IA'],
      ['parcours', 'Parcours'],
      ['hors', 'Hors du code'],
      ['contact', 'Contact'],
    ]) {
      expect(screen.getByRole('region', { name: titre })).toHaveAttribute('id', id);
    }
  });

  it('change tous les textes quand on passe en anglais', async () => {
    renderWithSite(<Site />);

    await userEvent.click(screen.getByRole('button', { name: /passer en anglais/i }));

    expect(screen.getByRole('region', { name: 'My projects' })).toBeInTheDocument();
    expect(screen.getByText(/coding with my AI agents, and table tennis/)).toBeInTheDocument();
    expect(screen.queryByText('Mes projets')).not.toBeInTheDocument();
  });

  it('est accessible, en français et en anglais', async () => {
    const { container } = renderWithSite(<Site />);
    await expectNoA11yViolations(container);

    await userEvent.click(screen.getByRole('button', { name: /passer en anglais/i }));
    await expectNoA11yViolations(container);
  });
});
