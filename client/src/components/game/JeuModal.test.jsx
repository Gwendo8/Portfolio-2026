import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fr from '../../i18n/fr.js';
import { expectNoA11yViolations } from '../../test/axe.js';
import { simulerCanvas } from '../../test/canvas.js';
import { renderWithSite } from '../../test/render.jsx';
import ChatWidget from '../chat/ChatWidget.jsx';
import BoutonRaquette from './BoutonRaquette.jsx';
import JeuModal from './JeuModal.jsx';
import JeuProvider from './JeuProvider.jsx';

const tj = fr.miniJeu;
const texte = (s) => s.replace(/\u00A0/g, ' ');

// Une page en miniature : un en-tête, le contenu avec les deux boutons, le chat et la fenêtre du jeu
function Page() {
  return (
    <JeuProvider>
      <header>
        <a href="#projets">Projets</a>
      </header>
      <main id="contenu">
        <BoutonRaquette variante="carte" />
        <BoutonRaquette variante="panneau" />
      </main>
      <ChatWidget />
      <JeuModal />
    </JeuProvider>
  );
}
const ouvrir = async (i = 0) =>
  userEvent.click(screen.getAllByRole('button', { name: tj.ouvrir })[i]);
const canvas = () => document.querySelector('canvas');

beforeEach(() => {
  simulerCanvas();
  // Pas de boucle de jeu réelle ici (le temps réel est vu par le parcours e2e) : tests stables
  vi.stubGlobal(
    'requestAnimationFrame',
    vi.fn(() => 1),
  );
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.documentElement.className = '';
});

describe('BoutonRaquette', () => {
  it('s’affiche aux deux places, avec le texte du site', () => {
    renderWithSite(<Page />);
    expect(screen.getAllByRole('button', { name: tj.ouvrir })).toHaveLength(2);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('fenêtre du jeu', () => {
  it('s’ouvre : fenêtre modale nommée, page bloquée, focus sur « Servir », balle du chat cachée', async () => {
    renderWithSite(<Page />);
    expect(screen.getByRole('button', { name: 'Posez-moi une question' })).toBeInTheDocument();
    await ouvrir();

    const fenetre = screen.getByRole('dialog', { name: tj.titre });
    expect(fenetre).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('button', { name: tj.echange.bouton })).toHaveFocus();
    expect(screen.getByText(tj.echange.debutTitre)).toBeInTheDocument();
    expect(document.documentElement).toHaveClass('jeu-ouvert');
    expect(document.getElementById('contenu')).toHaveAttribute('inert');
    expect(
      screen.queryByRole('button', { name: 'Posez-moi une question' }),
    ).not.toBeInTheDocument();
  });

  it('Échap ferme, rend le focus au bouton qui l’a ouvert (le deuxième ici) et rend la balle du chat', async () => {
    renderWithSite(<Page />);
    await ouvrir(1);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: tj.ouvrir })[1]).toHaveFocus();
    expect(document.getElementById('contenu')).not.toHaveAttribute('inert');
    expect(screen.getByRole('button', { name: 'Posez-moi une question' })).toBeInTheDocument();
  });

  it('la croix ferme aussi', async () => {
    renderWithSite(<Page />);
    await ouvrir();
    await userEvent.click(screen.getByRole('button', { name: tj.fermer }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: tj.ouvrir })[0]).toHaveFocus();
  });

  it('en téléphone, un lien de l’en-tête ferme le jeu sans voler le focus', async () => {
    vi.stubGlobal('matchMedia', (q) => ({ matches: q.includes('860') }));
    renderWithSite(<Page />);
    await ouvrir();
    await userEvent.click(screen.getByRole('link', { name: 'Projets' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('ferme un chat resté ouvert, et le chat garde sa conversation', async () => {
    renderWithSite(<Page />);
    await userEvent.click(screen.getByRole('button', { name: 'Posez-moi une question' }));
    expect(screen.getByRole('dialog', { name: 'Posez-moi une question' })).toBeInTheDocument();
    await ouvrir();
    expect(
      screen.queryByRole('dialog', { name: 'Posez-moi une question' }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: tj.titre })).toBeInTheDocument();
  });

  it('onglets : Échange puis Match, flèches au clavier, table remise à zéro', async () => {
    renderWithSite(<Page />);
    await ouvrir();
    const onglets = screen.getAllByRole('tab');
    expect(onglets.map((o) => o.textContent)).toEqual([tj.onglets.echange, tj.onglets.match]);
    expect(onglets[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(tj.echange.gauche)).toBeInTheDocument();
    expect(screen.getAllByText('0', { selector: 'b' })).toHaveLength(2);

    onglets[0].focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: tj.onglets.match })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tab', { name: tj.onglets.match })).toHaveFocus();
    expect(screen.getByText(tj.match.debutTitre)).toBeInTheDocument();
    expect(screen.getByText(tj.match.milieu)).toBeInTheDocument();
    expect(screen.getByText(tj.match.droite)).toBeInTheDocument();

    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByText(tj.echange.debutTitre)).toBeInTheDocument();
  });

  it('« Servir » lance la partie : le message disparaît, le canvas a le focus', async () => {
    renderWithSite(<Page />);
    await ouvrir();
    expect(canvas()).toHaveAttribute('aria-label', tj.table);
    await userEvent.click(screen.getByRole('button', { name: tj.echange.bouton }));
    expect(screen.queryByRole('button', { name: tj.echange.bouton })).not.toBeInTheDocument();
    expect(canvas()).toHaveAttribute('data-etat', 'jeu');
    expect(canvas()).toHaveFocus();
  });

  it('Son : coupé par défaut, se règle et garde le choix', async () => {
    renderWithSite(<Page />);
    await ouvrir();
    const son = screen.getByRole('button', { name: tj.son });
    expect(son).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(son);
    expect(son).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem('mini-jeu-son')).toBe('1');
  });

  it('passe en anglais sans fermer la fenêtre', async () => {
    localStorage.setItem('portfolio-langue', 'en');
    renderWithSite(<Page />);
    await userEvent.click(screen.getAllByRole('button', { name: 'Grab a paddle' })[0]);
    expect(screen.getByRole('dialog', { name: 'Grab a paddle' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Rally' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close the game' })).toBeInTheDocument();
    expect(texte(screen.getByText(/Move your mouse/).textContent)).toContain('slowly speeds up');
  });

  it('n’a aucune faute d’accessibilité, boutons seuls puis fenêtre ouverte', async () => {
    const { container } = renderWithSite(<Page />);
    await expectNoA11yViolations(container);
    await ouvrir();
    await expectNoA11yViolations(document.body);
    await userEvent.click(screen.getByRole('tab', { name: tj.onglets.match }));
    await expectNoA11yViolations(document.body);
  });
});
