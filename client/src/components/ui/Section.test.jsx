import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Section from './Section.jsx';

describe('Section', () => {
  it('affiche son titre, son chapeau et son contenu, avec une ancre', () => {
    render(
      <Section id="projets" titre="Mes projets" chapeau="Un chapeau">
        <p>Contenu</p>
      </Section>,
    );

    const section = screen.getByRole('region', { name: 'Mes projets' });
    expect(section).toHaveAttribute('id', 'projets');
    expect(screen.getByText('Un chapeau')).toBeInTheDocument();
    expect(screen.getByText('Contenu')).toBeInTheDocument();
  });

  it('s’affiche sans chapeau', () => {
    render(<Section id="x" titre="Titre" />);

    expect(screen.getByRole('heading', { level: 2, name: 'Titre' })).toBeInTheDocument();
  });
});
