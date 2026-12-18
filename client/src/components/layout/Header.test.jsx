import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithSite } from '../../test/render.jsx';
import Header from './Header.jsx';

describe('Header', () => {
  it('affiche la signature, le menu des sections et les deux boutons', () => {
    renderWithSite(<Header />);

    expect(screen.getByRole('link', { name: 'Gwendoline D.' })).toHaveAttribute('href', '#accueil');
    const menu = screen.getByRole('navigation', { name: 'Sections' });
    expect(menu.querySelectorAll('a')).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Spécialité IA' })).toHaveAttribute('href', '#ia');
    expect(screen.getByRole('button', { name: /passer en anglais/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Changer de thème' })).toBeInTheDocument();
  });

  it('passe le menu et les boutons en anglais au clic sur FR / EN', async () => {
    renderWithSite(<Header />);

    await userEvent.click(screen.getByRole('button', { name: /passer en anglais/i }));

    expect(screen.getByRole('link', { name: 'AI specialty' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /switch to french/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Switch theme' })).toBeInTheDocument();
  });

  it('bascule le thème au clic sur « Thème »', async () => {
    renderWithSite(<Header />);
    const bouton = screen.getByRole('button', { name: 'Changer de thème' });
    expect(bouton).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(bouton);

    expect(bouton).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  describe('onglet de la section en cours', () => {
    afterEach(() => {
      vi.restoreAllMocks();
      document.body.querySelectorAll('section').forEach((section) => section.remove());
    });

    it('marque l’onglet de la section lue, et aucun dans l’accueil', () => {
      // jsdom ne calcule pas la mise en page : « projets » est passée sous la ligne de lecture
      vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);
      for (const id of ['projets', 'ia']) {
        const section = document.createElement('section');
        section.id = id;
        document.body.append(section);
      }
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
        function position() {
          return { top: this.id === 'projets' ? 50 : 900 };
        },
      );

      renderWithSite(<Header />);

      expect(screen.getByRole('link', { name: 'Projets' })).toHaveAttribute('aria-current', 'true');
      expect(screen.getByRole('link', { name: 'Spécialité IA' })).not.toHaveAttribute(
        'aria-current',
      );
    });

    it('ne marque aucun onglet sans section dans la page', () => {
      renderWithSite(<Header />);
      const menu = screen.getByRole('navigation', { name: 'Sections' });
      expect(menu.querySelector('[aria-current]')).toBeNull();
    });
  });
});
