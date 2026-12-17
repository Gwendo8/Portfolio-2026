import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Button from './Button.jsx';

describe('Button', () => {
  it('est un lien vers sa destination, de variante pleine par défaut', () => {
    render(<Button href="#projets">Voir</Button>);

    const lien = screen.getByRole('link', { name: 'Voir' });
    expect(lien).toHaveAttribute('href', '#projets');
    expect(lien).toHaveClass('btn-plein');
  });

  it('accepte la variante trait', () => {
    render(
      <Button href="#contact" variante="trait">
        Écrire
      </Button>,
    );

    expect(screen.getByRole('link', { name: 'Écrire' })).toHaveClass('btn-trait');
  });
});
