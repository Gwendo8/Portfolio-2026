import { defineConfig, devices } from '@playwright/test';

// Tests de bout en bout : un robot utilise le site comme une vraie personne, dans Chrome.
// Le portfolio n'a ni API ni base de données : seul le front est lancé.
// Lancer : npm run test:e2e.
const FRONT_PORT = 5181;

export default defineConfig({
  testDir: './e2e',
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${FRONT_PORT}`,
    // Le Chrome installé sur l'ordinateur : rien à télécharger.
    // Sans Chrome : retirer cette ligne et lancer une fois « npx playwright install chromium ».
    channel: 'chrome',
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  // Chaque parcours tourne en ordinateur et en téléphone
  projects: [
    { name: 'pc', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    {
      name: 'telephone',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: `npx vite --port ${FRONT_PORT} --strictPort`,
    cwd: './client',
    url: `http://localhost:${FRONT_PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
