import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CLE_LANGUE } from '../../i18n/langues.js';
import { PROJETS } from '../../data/projets.js';
import { renderWithSite } from '../../test/render.jsx';
import ProjectCard from './ProjectCard.jsx';

const platine = PROJETS.find((p) => p.id === 'platine');
const iakit = PROJETS.find((p) => p.id === 'iakit');
const sneakai = PROJETS.find((p) => p.id === 'sneakai');

describe('ProjectCard', () => {
  it('montre la face avant : nom, domaine, année et images décrites', () => {
    renderWithSite(<ProjectCard projet={platine} />);

    const bouton = screen.getByRole('button', { name: /Platine.*retourner la carte/ });
    expect(bouton).toHaveTextContent('Platine');
    expect(bouton).toHaveTextContent('musique · 2026');
    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(screen.getByAltText(/Platine sur ordinateur/)).toBeInTheDocument();
  });

  it('rend la face arrière inaccessible tant que la carte n’est pas retournée', () => {
    const { container } = renderWithSite(<ProjectCard projet={platine} />);

    expect(container.querySelector('.face-arriere')).toHaveAttribute('inert');
    expect(container.querySelector('.face-avant')).not.toHaveAttribute('inert');
  });

  it('se retourne au clic : face avant inaccessible, focus sur « Retourner »', async () => {
    const { container } = renderWithSite(<ProjectCard projet={platine} />);

    await userEvent.click(screen.getByRole('button', { name: /Platine.*retourner la carte/ }));

    expect(container.querySelector('article')).toHaveClass('retournee');
    expect(container.querySelector('.face-avant')).toHaveAttribute('inert');
    expect(container.querySelector('.face-arriere')).not.toHaveAttribute('inert');
    expect(screen.getByRole('button', { name: 'Retourner' })).toHaveFocus();
    expect(screen.getByRole('heading', { level: 3, name: 'Platine' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /^Voir en ligne\s?\(nouvel onglet\)$/ }),
    ).toHaveAttribute('href', 'https://platine.gwendo.fr');
  });

  it('se retourne au clavier (Entrée) puis revient avec « Retourner », focus sur la face avant', async () => {
    renderWithSite(<ProjectCard projet={platine} />);
    const avant = screen.getByRole('button', { name: /Platine.*retourner la carte/ });

    avant.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Retourner' })).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    expect(avant).toHaveFocus();
  });

  it('revient à la face avant avec Échap', async () => {
    renderWithSite(<ProjectCard projet={platine} />);
    const avant = screen.getByRole('button', { name: /Platine.*retourner la carte/ });

    await userEvent.click(avant);
    await userEvent.keyboard('{Escape}');

    expect(avant).toHaveFocus();
  });

  it('propose « Voir le code » pour un projet sans site en ligne', async () => {
    renderWithSite(<ProjectCard projet={iakit} />);
    await userEvent.click(screen.getByRole('button', { name: /ia-kit/ }));

    expect(
      screen.getByRole('link', { name: /^Voir le code\s?\(nouvel onglet\)$/ }),
    ).toHaveAttribute('href', 'https://github.com/Gwendo8/ia');
  });

  it('s’affiche en anglais quand la langue mémorisée est l’anglais', async () => {
    localStorage.setItem(CLE_LANGUE, 'en');
    renderWithSite(<ProjectCard projet={sneakai} />);

    await userEvent.click(screen.getByRole('button', { name: /SneakAI.*flip the card/ }));

    expect(screen.getByText(/the app recognises its brand/)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /^See the code\s?\(opens in a new tab\)$/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Flip back' })).toHaveFocus();
  });
});
