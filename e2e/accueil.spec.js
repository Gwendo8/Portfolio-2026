import { expect, test } from '@playwright/test';

// Parcours de l'accueil : la page s'ouvre en français et en clair, on passe en anglais,
// on bascule en sombre, puis « Voir mes projets » mène à la section Projets.
test("l'accueil : français, anglais, thème sombre, bouton vers les projets", async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Gwendoline Dardari' })).toBeVisible();
  await expect(page.getByText('Alternante DevOps chez M‑Energies')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: /passer en anglais/i }).click();
  await expect(page.getByText('DevOps work-study student at M‑Energies')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.getByRole('button', { name: 'Switch theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('link', { name: 'See my projects' }).click();
  await expect(page).toHaveURL(/#projets$/);
  await expect(page.getByRole('heading', { name: 'My projects' })).toBeInViewport();
});
