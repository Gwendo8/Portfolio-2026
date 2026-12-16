import { expect, test } from '@playwright/test';

// Premier parcours, livré avec le squelette : le site s'ouvre.
// À remplacer quand la page d'accueil change.
test("la page d'accueil s'ouvre", async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Gwendoline Dardari' })).toBeVisible();
});
