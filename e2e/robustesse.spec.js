import { expect, test } from '@playwright/test';

// Parcours ajoutés par l'audit (AUDIT.md, 2026-12-17) : page introuvable, préférences gardées,
// mouvement réduit, aucun débordement à 320 px, liens du menu.

test('une adresse inconnue mène à la page introuvable, en français et en anglais', async ({
  page,
}) => {
  await page.goto('/page-qui-n-existe-pas');
  await expect(page.getByRole('heading', { level: 1, name: 'Page introuvable' })).toBeVisible();

  await page.getByRole('button', { name: /passer en anglais/i }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Gwendoline Dardari' })).toBeVisible();
});

test('la langue et le thème choisis sont gardés après un rechargement', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /passer en anglais/i }).click();
  await page.getByRole('button', { name: 'Switch theme' }).click();

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('heading', { name: 'My projects' })).toBeAttached();
});

test('avec le mouvement réduit, rien ne bondit ni ne tourne', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  // Les cartes se retournent sans animation
  const carte = page.locator('.carte-interieur').first();
  await expect(carte).toHaveCSS('transition-duration', '0s');

  // La balle du parcours descend sans aller-retour (--x reste à 0)
  const piste = page.locator('#parcours .balle').locator('..');
  for (const bloc of ['start', 'center', 'end']) {
    await page.locator('#parcours ol').evaluate((e, b) => e.scrollIntoView({ block: b }), bloc);
    await expect.poll(() => piste.evaluate((e) => e.style.getPropertyValue('--x'))).toBe('0');
  }

  // Les balles du contact sont posées, sans chute
  await page
    .locator('#contact .pile-balles')
    .evaluate((e) => e.scrollIntoView({ block: 'center' }));
  const balle = page.locator('#contact .pile-balles i').first();
  await expect(balle).toBeAttached();
  await expect(balle).toHaveCSS('animation-name', 'none');
});

test('aucun débordement sur les côtés à 320 px, en clair, en sombre, en français et en anglais', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const langue of ['fr', 'en']) {
    for (const theme of ['light', 'dark']) {
      await page.goto(`/?theme=${theme}`);
      await page.evaluate((l) => localStorage.setItem('portfolio-langue', l), langue);
      await page.reload();
      // Défiler toute la page : images, balles et cartes s'affichent
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
      });
      const debord = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(debord, `${langue}, ${theme}`).toBe(0);
    }
  }
});

// En ordinateur, les liens de la barre ; en téléphone, les onglets sous la barre (en-tête plus haut).
test('chaque lien du menu amène à sa section, titre visible sous l’en-tête', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: /./ });
  const enTete = page.locator('header');

  for (const [lien, titre] of [
    ['Projets', 'Mes projets'],
    ['Spécialité IA', 'Ma spécialité IA'],
    ['Parcours', 'Parcours'],
    ['Hors du code', 'Hors du code'],
    ['Contact', 'Contact'],
  ]) {
    await menu.getByRole('link', { name: lien, exact: true }).click();
    const h2 = page.getByRole('heading', { level: 2, name: titre, exact: true });
    await expect(h2).toBeInViewport();
    // Le titre n'est pas caché sous l'en-tête collé
    await expect
      .poll(async () => {
        const bas = (await enTete.boundingBox()).y + (await enTete.boundingBox()).height;
        return (await h2.boundingBox()).y >= bas;
      })
      .toBe(true);
  }
});
