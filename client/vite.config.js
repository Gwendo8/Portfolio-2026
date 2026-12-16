import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { execSync } from 'node:child_process';

// Version du site : le commit construit et l'heure de construction,
// pour vérifier sur un téléphone que la dernière mise à jour est bien arrivée.
function buildVersion() {
  // APP_COMMIT : à fournir si la construction se fait sans dossier .git
  let commit = process.env.APP_COMMIT || 'dev';
  if (!process.env.APP_COMMIT)
    try {
      commit = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
    } catch {
      // Pas de git (archive) : version « dev »
    }
  const date = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Europe/Paris',
  }).format(new Date());
  return `${commit} · ${date}`;
}

export default defineConfig({
  define: { 'import.meta.env.VITE_APP_VERSION': JSON.stringify(buildVersion()) },
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    // npm run test:coverage : quelles lignes de src/ les tests parcourent, et lesquelles jamais
    coverage: { include: ['src/**'], exclude: ['src/test/**', 'src/main.jsx'] },
  },
});
