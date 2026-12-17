import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CLE_LANGUE } from '../../i18n/langues.js';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import AiSection from './AiSection.jsx';

describe('AiSection', () => {
  it('affiche l’équipe (6 agents et le chef), les 3 post-it, la phrase et le lien vers la carte', () => {
    renderWithSite(<AiSection />);

    expect(screen.getByRole('heading', { level: 2, name: 'Ma spécialité IA' })).toBeInTheDocument();
    expect(screen.getByText('6 agents + le chef')).toBeInTheDocument();
    const lignes = within(screen.getByRole('table')).getAllByRole('row');
    expect(lignes).toHaveLength(8); // en-tête + 7 lignes
    expect(lignes[1]).toHaveTextContent('Chef de projetcapitaine');

    for (const [nombre, nom] of [
      ['8', 'commandes'],
      ['2', 'outils'],
      ['9', 'gardiens'],
    ]) {
      expect(
        screen.getByRole('heading', { level: 3, name: `${nombre} ${nom}` }),
      ).toBeInTheDocument();
    }
    expect(screen.getByText(/Les agents codent vite\./)).toBeInTheDocument();
    expect(screen.getByText('Moi, je fixe les règles, je relis et je décide.')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /^Voir la carte d’ia-kit\s?\(nouvel onglet\)$/ }),
    ).toHaveAttribute('href', 'https://gwendo8.github.io/ia/carte.html');
  });

  it('s’affiche en anglais quand la langue mémorisée est l’anglais', () => {
    localStorage.setItem(CLE_LANGUE, 'en');
    renderWithSite(<AiSection />);

    expect(screen.getByRole('heading', { level: 2, name: 'My AI specialty' })).toBeInTheDocument();
    expect(screen.getByText('6 agents + the lead')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /^See the ia-kit map\s?\(opens in a new tab\)$/ }),
    ).toBeInTheDocument();
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<AiSection />);
    await expectNoA11yViolations(container);
  });
});
