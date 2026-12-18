import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe.js';
import { renderWithSite } from '../../test/render.jsx';
import fr from '../../i18n/fr.js';
import Header from '../layout/Header.jsx';
import ChatWidget from './ChatWidget.jsx';

// getByText compare avec des espaces normales : les espaces insécables des textes sont remplacées
const texte = (s) => s.replace(/\u00A0/g, ' ');
const balle = () =>
  screen.getByRole('button', { name: /^(Posez-moi une question|Fermer le chat)$/ });

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('ChatWidget', () => {
  it('fermé : seulement la balle, avec son nom accessible', () => {
    renderWithSite(<ChatWidget />);
    expect(balle()).toHaveAccessibleName('Posez-moi une question');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('n’a aucune faute d’accessibilité, fermé puis ouvert', async () => {
    const { container } = renderWithSite(<ChatWidget />);
    await expectNoA11yViolations(container);
    await userEvent.click(balle());
    await expectNoA11yViolations(container);
  });

  it('ouvre la case : fenêtre nommée, focus sur le titre, message d’accueil, 6 questions', async () => {
    renderWithSite(<ChatWidget />);
    await userEvent.click(balle());

    const fenetre = screen.getByRole('dialog', { name: 'Posez-moi une question' });
    expect(fenetre).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Posez-moi une question' })).toHaveFocus();
    expect(screen.getByText(texte(fr.chat.accueil))).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /\?$/ })).toHaveLength(6);
    expect(screen.getByText(texte(fr.chat.mention))).toBeInTheDocument();
    expect(balle()).toHaveAccessibleName('Fermer le chat');
    expect(document.documentElement).toHaveClass('chat-ouvert');
  });

  it('Échap ferme et rend le focus à la balle, et retire le verrou de la page', async () => {
    renderWithSite(<ChatWidget />);
    await userEvent.click(balle());
    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(balle()).toHaveFocus();
    expect(document.documentElement).not.toHaveClass('chat-ouvert');
  });

  it('une question posée rend le focus à la question suivante, puis au titre', async () => {
    renderWithSite(<ChatWidget />);
    await userEvent.click(balle());
    const questions = screen.getAllByRole('button', { name: /\?$/ });
    await userEvent.click(questions[0]);
    expect(screen.getAllByRole('button', { name: /\?$/ })[0]).toHaveFocus();

    for (const q of screen.getAllByRole('button', { name: /\?$/ })) await userEvent.click(q);
    expect(screen.getByRole('heading', { name: 'Posez-moi une question' })).toHaveFocus();
  });

  it('la balle « × » ferme, sans bouton « Fermer » en double', async () => {
    renderWithSite(<ChatWidget />);
    await userEvent.click(balle());
    expect(screen.queryByRole('button', { name: 'Fermer' })).not.toBeInTheDocument();
    await userEvent.click(balle());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('une question posée : sa bulle, « elle écrit », puis la réponse ; la pilule disparaît', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderWithSite(<ChatWidget />);
    await userEvent.click(balle());
    await userEvent.click(screen.getByRole('button', { name: fr.chat.questions[4].q }));

    // la pilule a disparu, la question est maintenant une bulle
    expect(screen.queryByRole('button', { name: fr.chat.questions[4].q })).not.toBeInTheDocument();
    expect(screen.getByText(texte(fr.chat.questions[4].q))).toBeInTheDocument();
    expect(screen.getByText(texte(fr.chat.ecrit))).toBeInTheDocument();
    expect(screen.queryByText(texte(fr.chat.questions[4].r))).not.toBeInTheDocument();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(screen.getByText(texte(fr.chat.questions[4].r))).toBeInTheDocument();
    expect(screen.queryByText(texte(fr.chat.ecrit))).not.toBeInTheDocument();
  });

  it('garde la conversation à la fermeture et la retraduit en anglais', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderWithSite(
      <>
        <Header />
        <ChatWidget />
      </>,
    );
    await userEvent.click(balle());
    await userEvent.click(screen.getByRole('button', { name: fr.chat.questions[3].q }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    await userEvent.click(balle());
    await userEvent.click(balle());
    expect(screen.getByText(texte(fr.chat.questions[3].r))).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /passer en anglais/i }));
    expect(screen.getByText('I’m really good at knitting 🧶')).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Ask me a question' })).toBeInTheDocument();
  });

  it('après les 6 questions : la ligne de fin et le lien vers le contact, qui ferme le chat', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderWithSite(<ChatWidget />);
    await userEvent.click(balle());
    for (let i = 0; i < 6; i += 1) {
      await userEvent.click(screen.getAllByRole('button', { name: /\?$/ })[0]);
    }
    expect(screen.queryByText(texte(fr.chat.fin))).not.toBeInTheDocument();
    for (let i = 0; i < 6; i += 1) {
      await act(async () => {
        await vi.advanceTimersByTimeAsync(800);
      });
    }

    expect(screen.queryByRole('list', { name: fr.chat.listeQuestions })).not.toBeInTheDocument();
    expect(screen.getByText(texte(fr.chat.fin))).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Écrivez-moi' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('en téléphone, un onglet du menu ferme le chat', async () => {
    vi.stubGlobal('matchMedia', (q) => ({
      matches: q.includes('860px'),
      addEventListener() {},
      removeEventListener() {},
    }));
    renderWithSite(
      <>
        <Header />
        <ChatWidget />
      </>,
    );
    await userEvent.click(balle());
    await userEvent.click(screen.getByRole('link', { name: 'Parcours' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('en ordinateur, un lien du menu laisse le chat ouvert', async () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener() {},
      removeEventListener() {},
    }));
    renderWithSite(
      <>
        <Header />
        <ChatWidget />
      </>,
    );
    await userEvent.click(balle());
    await userEvent.click(screen.getByRole('link', { name: 'Parcours' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('le mot « Une question ? » disparaît après 5 secondes', async () => {
    vi.useFakeTimers();
    const { container } = renderWithSite(<ChatWidget />);
    const mot = container.querySelector('.chat-mot');
    expect(mot).toHaveAttribute('data-visible', 'true');
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(mot).toHaveAttribute('data-visible', 'false');
  });
});
