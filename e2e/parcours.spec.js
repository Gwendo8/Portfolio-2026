import { expect, test } from '@playwright/test';

// Parcours du bloc 3 : la balle de ping suit le défilement (ordinateur), le contact en anglais,
// et un lien vers un autre site s'ouvre dans un nouvel onglet.
test('la balle de ping suit le défilement du parcours', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'pc', 'vérifié en ordinateur');
  await page.goto('/');

  const piste = page.locator('#parcours .balle').locator('..');
  const position = () => piste.evaluate((e) => Number(e.style.getPropertyValue('--p')));
  const cote = () => piste.evaluate((e) => Number(e.style.getPropertyValue('--x')));

  // Avant la piste : la balle est tout en haut
  expect(await position()).toBe(0);

  // Au milieu de la piste puis tout en bas : la balle descend, et change de côté
  await page.locator('#parcours ol').evaluate((e) => {
    const r = e.getBoundingClientRect();
    scrollTo(0, scrollY + r.top - innerHeight * 0.4);
  });
  await expect.poll(position).toBeGreaterThan(0.05);
  const milieu = await position();
  const xMilieu = await cote();

  await page.locator('#parcours ol').evaluate((e) => {
    const r = e.getBoundingClientRect();
    scrollTo(0, scrollY + r.bottom - innerHeight * 0.6);
  });
  await expect.poll(position).toBeGreaterThan(milieu);
  expect(await cote()).not.toBe(xMilieu);

  // La balle est décorative : cachée aux lecteurs d'écran
  await expect(page.locator('#parcours .balle')).toHaveAttribute('aria-hidden', 'true');
});

test('le contact en anglais, et LinkedIn s’ouvre dans un nouvel onglet', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /passer en anglais/i }).click();

  const contact = page.locator('#contact');
  await contact.scrollIntoViewIfNeeded();
  await expect(contact.getByRole('heading', { level: 2, name: 'Contact' })).toBeVisible();
  await expect(contact.getByText('Phone')).toBeVisible();
  await expect(contact.getByText(/Write to me, I reply fast/)).toBeVisible();
  await expect(contact.getByRole('link', { name: 'gwendolinedardari7@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:gwendolinedardari7@gmail.com',
  );

  const linkedin = contact.getByRole('link', {
    name: /^Gwendoline Dardari\s?\(opens in a new tab\)$/,
  });
  await expect(linkedin).toHaveAttribute('target', '_blank');
  // le vrai site de LinkedIn n'est pas appelé : la requête reçoit une page vide
  await page
    .context()
    .route('https://www.linkedin.com/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<title>LinkedIn</title>' }),
    );
  const [nouvelOnglet] = await Promise.all([page.context().waitForEvent('page'), linkedin.click()]);
  await nouvelOnglet.waitForLoadState();
  expect(nouvelOnglet.url()).toContain('linkedin.com');
  // la page du portfolio reste ouverte
  await expect(contact).toBeVisible();
});
