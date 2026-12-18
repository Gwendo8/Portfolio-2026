import { expect, test } from '@playwright/test';

// Parcours du mini-jeu « Prenez la raquette » : ouvrir depuis chacun des deux boutons, lancer l'échange,
// le perdre (raquette dans le coin), changer d'onglet, fermer avec Échap (le focus revient sur le bouton).
// Tourne en ordinateur et en téléphone.
const OUVRIR = { name: 'Prenez la raquette' };

for (const [place, rang] of [
  ['la carte de joueuse', 0],
  ['« Hors du code »', 1],
]) {
  test(`je joue une balle depuis ${place}, puis je ferme avec Échap`, async ({ page }) => {
    await page.goto('/');
    const bouton = page.getByRole('button', OUVRIR).nth(rang);
    await bouton.scrollIntoViewIfNeeded();
    await bouton.click();

    const fenetre = page.getByRole('dialog', { name: 'Prenez la raquette' });
    await expect(fenetre).toBeVisible();
    // la balle du chat est cachée tant que le jeu est ouvert
    await expect(page.getByRole('button', { name: 'Posez-moi une question' })).toHaveCount(0);
    await expect(fenetre.getByRole('button', { name: 'Servir' })).toBeFocused();

    await fenetre.getByRole('button', { name: 'Servir' }).click();
    const table = fenetre.locator('canvas');
    await expect(table).toHaveAttribute('data-etat', 'jeu');

    // raquette tout à gauche : la balle passe, l'échange se termine
    const zone = await table.boundingBox();
    await page.mouse.move(zone.x + 2, zone.y + zone.height - 20);
    await expect(table).toHaveAttribute('data-etat', 'fin', { timeout: 15_000 });
    await expect(fenetre.getByRole('button', { name: 'Rejouer' })).toBeFocused();

    // l'onglet Match : table remise à zéro
    await fenetre.getByRole('tab', { name: 'Match' }).click();
    await expect(fenetre.getByText('Premier à 5 points')).toBeVisible();
    await expect(table).toHaveAttribute('data-etat', 'attente');

    await page.keyboard.press('Escape');
    await expect(fenetre).toHaveCount(0);
    await expect(bouton).toBeFocused();
    await expect(page.getByRole('button', { name: 'Posez-moi une question' })).toBeVisible();
  });
}

test('à 320 px : pas de débordement, la fenêtre tient, un onglet du menu la ferme', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  const bouton = page.getByRole('button', OUVRIR).first();
  await bouton.scrollIntoViewIfNeeded();
  await bouton.click();

  const fenetre = page.getByRole('dialog', { name: 'Prenez la raquette' });
  await expect(fenetre).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  const cadre = await fenetre.boundingBox();
  expect(cadre.x).toBeGreaterThanOrEqual(0);
  expect(cadre.x + cadre.width).toBeLessThanOrEqual(320);
  expect(cadre.y + cadre.height).toBeLessThanOrEqual(640);
  for (const nom of ['Son', 'Fermer le jeu']) {
    const b = await fenetre.getByRole('button', { name: nom }).boundingBox();
    expect(b.x + b.width).toBeLessThanOrEqual(320);
  }
  const table = await fenetre.locator('canvas').boundingBox();
  expect(table.width).toBeGreaterThan(200);
  expect(table.height).toBeGreaterThan(150);

  // l'en-tête reste visible (la page était défilée) et la fenêtre commence sous lui
  const entete = await page.locator('header').boundingBox();
  expect(entete.y).toBeGreaterThanOrEqual(0);
  expect(cadre.y).toBeGreaterThanOrEqual(entete.y + entete.height - 1);

  // en téléphone, la page est figée derrière, mais le menu reste utilisable et ferme le jeu
  await page
    .getByRole('navigation', { name: 'Sections' })
    .getByRole('link', { name: 'Contact' })
    .click();
  await expect(fenetre).toHaveCount(0);
});
