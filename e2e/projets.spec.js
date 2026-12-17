import { expect, test } from '@playwright/test';

// Parcours des projets : retourner une carte à la souris puis au clavier, revenir, et vérifier
// qu'en anglais le lien du projet est bien celui du projet (sans quitter le site de test).
test('les projets : retourner une carte (souris et clavier), lien en anglais', async ({ page }) => {
  await page.goto('/#projets');

  // Souris : la carte Platine se retourne, son dos montre la description et le lien
  await page.getByRole('button', { name: /Platine.*retourner la carte/ }).click();
  await expect(page.getByRole('heading', { level: 3, name: 'Platine' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: /^Voir en ligne\s?\(nouvel onglet\)$/ }),
  ).toHaveAttribute('href', 'https://platine.gwendo.fr');
  await expect(page.getByRole('button', { name: 'Retourner', exact: true })).toBeFocused();

  // Retour à la face avant : le focus y revient
  await page.getByRole('button', { name: 'Retourner', exact: true }).click();
  await expect(page.getByRole('button', { name: /Platine.*retourner la carte/ })).toBeFocused();

  // Clavier : Entrée retourne la carte Mijote, Échap la remet
  await page.getByRole('button', { name: /Mijote.*retourner la carte/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText(/tables officielles \(Ciqual\)/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /Mijote.*retourner la carte/ })).toBeFocused();

  // Anglais : on retourne la carte ia-kit, le lien est « See the code » vers le dépôt
  await page.getByRole('button', { name: /passer en anglais/i }).click();
  await page.getByRole('button', { name: /ia-kit.*flip the card/ }).click();
  await expect(
    page.getByRole('link', { name: /^See the code\s?\(opens in a new tab\)$/ }),
  ).toHaveAttribute('href', 'https://github.com/Gwendo8/ia');

  // Autres projets : année et lien
  await expect(page.getByRole('heading', { name: 'Other projects' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: /^Online\s?\(opens in a new tab\)$/ }).first(),
  ).toHaveAttribute('href', 'https://reunigo.netlify.app/');
});

// Lien d'évitement : première touche Tab, il apparaît puis mène au contenu.
test('le lien « Aller au contenu » apparaît au clavier et mène au contenu', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Pas de clavier en téléphone');
  await page.goto('/');

  await page.keyboard.press('Tab');
  const lien = page.getByRole('link', { name: 'Aller au contenu' });
  await expect(lien).toBeFocused();
  await expect(lien).toBeInViewport();

  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenu$/);
});
