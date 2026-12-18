import { expect, test } from '@playwright/test';

// Parcours du menu des sections. En téléphone : les intercalaires (onglets sous la barre de l'en-tête).
test('en téléphone, l’onglet « Contact » mène au contact et s’allume', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'telephone', 'onglets : téléphone seulement');
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Sections' });
  await expect(menu).toBeVisible();
  // Dans l'accueil, aucun onglet n'est allumé
  await expect(menu.locator('[aria-current]')).toHaveCount(0);

  await menu.getByRole('link', { name: 'Contact' }).click();

  await expect(menu.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'true');
  // Le titre de la section arrive sous l'en-tête et ses onglets, jamais dessous
  const titre = page.locator('#contact-titre');
  await expect(titre).toBeInViewport();
  await expect
    .poll(async () => {
      const basEntete = await page
        .locator('header')
        .evaluate((e) => e.getBoundingClientRect().bottom);
      const hautTitre = await titre.evaluate((e) => e.getBoundingClientRect().top);
      return hautTitre >= basEntete;
    })
    .toBe(true);
});

test('à 320 px, l’en-tête et ses onglets ne débordent pas', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'telephone', 'téléphone seulement');
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  const debord = await page.evaluate(() => {
    const barre = document.querySelector('header > div');
    return {
      page: document.documentElement.scrollWidth - innerWidth,
      barre: barre.scrollWidth - barre.clientWidth,
    };
  });
  expect(debord).toEqual({ page: 0, barre: 0 });
});

test('en ordinateur, le menu reste dans la barre de l’en-tête', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'pc', 'ordinateur seulement');
  await page.goto('/');
  const hauteur = await page.locator('header').evaluate((e) => e.getBoundingClientRect().height);
  expect(hauteur).toBeLessThanOrEqual(64);
  await expect(
    page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name: 'Parcours' }),
  ).toBeVisible();

  // La section en cours est surlignée en or, comme en téléphone
  const lien = page
    .getByRole('navigation', { name: 'Sections' })
    .getByRole('link', { name: 'Parcours' });
  await lien.click();
  await expect(lien).toHaveAttribute('aria-current', 'true');
  await expect(lien).toHaveCSS('background-color', 'rgb(255, 194, 51)');
});
