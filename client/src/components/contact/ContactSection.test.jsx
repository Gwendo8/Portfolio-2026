import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import ContactSection from './ContactSection.jsx';

describe('ContactSection', () => {
  it('liste les coordonnées : mail et téléphone dans l’appareil, LinkedIn et GitHub dans un nouvel onglet', () => {
    renderWithSite(<ContactSection />);

    const mail = screen.getByRole('link', { name: 'gwendolinedardari7@gmail.com' });
    expect(mail).toHaveAttribute('href', 'mailto:gwendolinedardari7@gmail.com');
    expect(mail).not.toHaveAttribute('target');
    expect(
      screen.getByRole('link', { name: '07\u00A050\u00A024\u00A096\u00A032' }),
    ).toHaveAttribute('href', 'tel:+33750249632');

    const linkedin = screen.getByRole('link', { name: /^Gwendoline Dardari\s?\(nouvel onglet\)$/ });
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/gwendoline-d-5338601ab/');
    expect(screen.getByRole('link', { name: /^Gwendo8\s?\(nouvel onglet\)$/ })).toHaveAttribute(
      'href',
      'https://github.com/Gwendo8',
    );
  });

  it('permet de couper l’adresse e-mail après « @ »', () => {
    renderWithSite(<ContactSection />);
    const mail = screen.getByRole('link', { name: 'gwendolinedardari7@gmail.com' });
    expect(mail.querySelector('wbr')).not.toBeNull();
    expect(mail.textContent).toBe('gwendolinedardari7@gmail.com');
  });

  it('affiche le post-it, en français puis en anglais', () => {
    const { unmount } = renderWithSite(<ContactSection />);
    expect(screen.getByText(/Écrivez-moi, je réponds vite/)).toBeInTheDocument();
    unmount();

    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<ContactSection />);
    expect(screen.getByText(/Write to me, I reply fast/)).toBeInTheDocument();
    expect(screen.getByText('Phone')).toBeInTheDocument();
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<ContactSection />);
    await expectNoA11yViolations(container);
  });
});
