import { expect, test } from '@playwright/test';

// Parcours du contact : les balles de ping tombent à chaque retour sur la section, et la copie de l'adresse.
test('les balles tombent à chaque retour sur le contact', async ({ page }) => {
  await page.goto('/');
  const balles = page.locator('#contact .pile-balles i');
  await expect(balles).toHaveCount(0);

  // Arrivée sur la case de droite (celle des balles) : les balles tombent
  await page
    .locator('#contact .pile-balles')
    .evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await expect.poll(() => balles.count()).toBeGreaterThan(10);
  await expect(page.locator('#contact .pile-balles')).toHaveAttribute('aria-hidden', 'true');

  // La case quitte complètement l'écran : la pile se vide
  await page.evaluate(() => scrollTo(0, 0));
  await expect.poll(() => balles.count()).toBe(0);

  // Retour sur la section : elles retombent
  await page
    .locator('#contact .pile-balles')
    .evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await expect.poll(() => balles.count()).toBeGreaterThan(10);
});

test('le bouton « Copier l’adresse » confirme la copie', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'permissions du presse-papiers : Chromium');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const bouton = page.locator('#contact').getByRole('button', { name: 'Copier l’adresse' });
  await bouton.scrollIntoViewIfNeeded();
  await bouton.click();

  await expect(
    page.locator('#contact').getByRole('button', { name: 'Adresse copiée ✓' }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'gwendolinedardari7@gmail.com',
  );
  // le message disparaît au bout de 2,5 s
  await expect(bouton).toBeVisible({ timeout: 5000 });
});
