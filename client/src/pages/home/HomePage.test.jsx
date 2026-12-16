import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import HomePage from './HomePage.jsx';

describe('HomePage', () => {
  it('affiche le nom', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { name: 'Gwendoline Dardari' })).toBeInTheDocument();
  });

  it('est accessible', async () => {
    const { container } = render(<HomePage />);

    await expectNoA11yViolations(container);
  });
});
