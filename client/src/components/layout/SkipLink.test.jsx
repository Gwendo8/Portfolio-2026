import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CLE_LANGUE } from '../../i18n/langues.js';
import { renderWithSite } from '../../test/render.jsx';
import Layout from './Layout.jsx';

describe('lien d’évitement', () => {
  it('est le premier élément atteint au clavier et mène au contenu', async () => {
    renderWithSite(<Layout />);

    await userEvent.tab();

    const lien = screen.getByRole('link', { name: 'Aller au contenu' });
    expect(lien).toHaveFocus();
    expect(lien).toHaveAttribute('href', '#contenu');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'contenu');
  });

  it('est traduit en anglais', () => {
    localStorage.setItem(CLE_LANGUE, 'en');
    renderWithSite(<Layout />);

    expect(screen.getByRole('link', { name: 'Skip to content' })).toBeInTheDocument();
  });
});
