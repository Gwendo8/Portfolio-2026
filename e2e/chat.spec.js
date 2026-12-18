import { expect, test } from '@playwright/test';

// Parcours du chat « posez-moi une question » : ouvrir la balle, poser une question, lire la réponse,
// fermer avec Échap (le focus revient sur la balle). Tourne en ordinateur et en téléphone.
test('je pose une question au chat et je lis la réponse', async ({ page }) => {
  await page.goto('/');
  const balle = page.getByRole('button', { name: 'Posez-moi une question' });
  await balle.click();

  const fenetre = page.getByRole('dialog', { name: 'Posez-moi une question' });
  await expect(fenetre).toBeVisible();
  await expect(fenetre.getByText('Bonjour', { exact: false })).toBeVisible();

  await fenetre.getByRole('button', { name: /Café ou thé/ }).click();
  // la question devient une bulle, la pilule disparaît, puis la réponse arrive
  await expect(fenetre.getByRole('button', { name: /Café ou thé/ })).toHaveCount(0);
  await expect(fenetre.getByText(/chocolat chaud/)).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(fenetre).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Posez-moi une question' })).toBeFocused();
});

test('la case ne déborde pas et la balle ne masque ni la dernière pilule ni la mention', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Posez-moi une question' }).click();
  const fenetre = page.getByRole('dialog');
  await expect(fenetre).toBeVisible();

  const largeurPage = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(largeurPage).toBeLessThanOrEqual(320);

  const balle = await page.getByRole('button', { name: 'Fermer le chat' }).boundingBox();
  const recouvre = (b) =>
    b.x < balle.x + balle.width &&
    b.x + b.width > balle.x &&
    b.y < balle.y + balle.height &&
    b.y + b.height > balle.y;
  const pilules = await fenetre.getByRole('list').getByRole('button').all();
  for (const pilule of pilules) expect(recouvre(await pilule.boundingBox())).toBe(false);
  // la mention : son texte (et non le bloc, qui garde la place de la balle) ne passe pas sous la balle
  const texteMention = await page.evaluate(() => {
    const p = document.querySelector('.chat-mention');
    const r = document.createRange();
    r.selectNodeContents(p);
    const { x, y, width, height } = r.getBoundingClientRect();
    return { x, y, width, height };
  });
  expect(recouvre(texteMention)).toBe(false);
});

test('en bas de page, la balle ne cache aucun lien ni bouton', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(800);
  const cache = await page.evaluate(() => {
    const b = document.querySelector('.chat-balle').getBoundingClientRect();
    return [...document.querySelectorAll('main a, main button')]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.x < b.right && r.right > b.x && r.y < b.bottom && r.bottom > b.y;
      })
      .map((e) => e.textContent.trim().slice(0, 30));
  });
  expect(cache).toEqual([]);
});

test('en téléphone, page défilée : l’en-tête reste visible et la case commence sous lui', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 700 });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.getByRole('button', { name: 'Posez-moi une question' }).click();
  const entete = await page.locator('header').boundingBox();
  const fenetre = await page.getByRole('dialog').boundingBox();
  expect(entete.y).toBeGreaterThanOrEqual(0);
  expect(fenetre.y).toBeGreaterThanOrEqual(entete.y + entete.height - 1);
  expect(fenetre.y + fenetre.height).toBeLessThanOrEqual(700);
});
