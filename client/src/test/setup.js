import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Démonte les composants après chaque test
afterEach(() => {
  cleanup();
});

// Chaque test repart d'un navigateur « neuf » : ni choix mémorisé, ni langue ou thème posés par le test précédent.
afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.lang = 'fr';
});
