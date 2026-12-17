import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import ContactSection from './ContactSection.jsx';

const EMAIL = 'gwendolinedardari7@gmail.com';

describe('ContactSection', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('affiche la disponibilité, la zone et la bulle', () => {
    renderWithSite(<ContactSection />);
    expect(screen.getByText('DISPONIBLE')).toBeInTheDocument();
    expect(screen.getByText('À vous de servir.')).toBeInTheDocument();
    expect(screen.getByText('la balle est dans votre camp')).toBeInTheDocument();
    expect(screen.getByText('septembre 2027')).toBeInTheDocument();
    expect(screen.getByText('Grand Est et Luxembourg')).toBeInTheDocument();
    expect(screen.getByText('Un poste, une question ? Je réponds vite.')).toBeInTheDocument();
  });

  it('propose le mail (grand lien et bouton), le téléphone, LinkedIn et GitHub', () => {
    renderWithSite(<ContactSection />);

    const mails = screen.getAllByRole('link', {
      name: /gwendolinedardari7@gmail\.com|Écrivez-moi/,
    });
    expect(mails).toHaveLength(2);
    for (const mail of mails) {
      expect(mail).toHaveAttribute('href', `mailto:${EMAIL}`);
      expect(mail).not.toHaveAttribute('target');
    }
    expect(screen.getByRole('link', { name: '07 50 24 96 32' })).toHaveAttribute(
      'href',
      'tel:+33750249632',
    );

    const linkedin = screen.getByRole('link', { name: /^LinkedIn\s?\(nouvel onglet\)$/ });
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/gwendoline-d-5338601ab/');
    expect(screen.getByRole('link', { name: /^GitHub\s?\(nouvel onglet\)$/ })).toHaveAttribute(
      'href',
      'https://github.com/Gwendo8',
    );
  });

  it('permet de couper l’adresse e-mail après « @ »', () => {
    renderWithSite(<ContactSection />);
    const mail = screen.getByRole('link', { name: EMAIL });
    expect(mail.querySelector('wbr')).not.toBeNull();
    expect(mail.textContent).toBe(EMAIL);
  });

  it('affiche les textes en anglais', () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<ContactSection />);
    expect(screen.getByText('Your serve.')).toBeInTheDocument();
    expect(screen.getByText('the ball’s in your court')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Write to me' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copy address' })).toBeInTheDocument();
    expect(screen.getByText('Permanent role from', { exact: false })).toBeInTheDocument();
  });

  it('copie l’adresse, l’annonce, puis revient à l’état de départ après 2,5 s', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue();
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    renderWithSite(<ContactSection />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copier l’adresse' }));
    });
    expect(writeText).toHaveBeenCalledWith(EMAIL);
    expect(screen.getByRole('button', { name: 'Adresse copiée ✓' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Adresse copiée');

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByRole('button', { name: 'Copier l’adresse' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('prévient quand la copie est impossible', async () => {
    vi.stubGlobal('navigator', {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error('non')) },
    });
    renderWithSite(<ContactSection />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copier l’adresse' }));
    });
    expect(screen.getByRole('button', { name: 'Copie impossible' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Copie impossible');
  });

  it('cache la pile de balles aux lecteurs d’écran', () => {
    const { container } = renderWithSite(<ContactSection />);
    expect(container.querySelector('.pile-balles')).toHaveAttribute('aria-hidden', 'true');
  });

  it('est accessible', async () => {
    const { container } = renderWithSite(<ContactSection />);
    await expectNoA11yViolations(container);
  });
});
