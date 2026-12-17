import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import LanguageProvider from '../i18n/LanguageProvider.jsx';

// Affiche un composant dans le contexte du site (langue + routeur), comme dans l'application.
export function renderWithSite(ui, { route = '/' } = {}) {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </LanguageProvider>,
  );
}
