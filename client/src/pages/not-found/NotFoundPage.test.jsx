import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import NotFoundPage from './NotFoundPage.jsx';

describe('NotFoundPage', () => {
  it('explique que la page n’existe pas et ramène à l’accueil', () => {
    renderWithSite(<NotFoundPage />);

    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Retour à l’accueil' })).toHaveAttribute('href', '/');
  });

  it('s’affiche en anglais selon la langue mémorisée', () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<NotFoundPage />);

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<NotFoundPage />);
    await userEvent.tab();

    await expectNoA11yViolations(container);
  });
});
