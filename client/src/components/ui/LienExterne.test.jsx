import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithSite } from '../../test/render.jsx';
import LienExterne from './LienExterne.jsx';

describe('LienExterne', () => {
  it('s’ouvre dans un nouvel onglet et l’annonce au lecteur d’écran', () => {
    renderWithSite(<LienExterne href="https://exemple.fr">Voir</LienExterne>);
    const lien = screen.getByRole('link', { name: /^Voir\s?\(nouvel onglet\)$/ });
    expect(lien).toHaveAttribute('target', '_blank');
    expect(lien).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
