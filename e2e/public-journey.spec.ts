import { expect, test } from '@playwright/test';

test('Vom Erdaufgang über den Beleg zum Kontakt und zurück zu den Cookie-Einstellungen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/de');
  await expect(page.locator('html')).toHaveAttribute('data-public-ready', 'true');
  const consent = page.locator('[data-cookie-consent]');
  await consent.locator('button[aria-expanded]').click();
  const analytics = consent.locator('[aria-pressed]').first();
  await analytics.click();
  await expect(analytics).toHaveAttribute('aria-pressed', 'true');
  await analytics.click();
  await consent.getByRole('button', { name: /Speichern/ }).click();
  await expect(consent).toBeHidden();
  await expect(page.locator('[data-public-header]')).not.toContainText('Zugang');

  await page.locator('[data-thread-start]').click();
  await expect(page.locator('#system')).toBeInViewport();
  await page.locator('#system a[href="/de/os"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Deine Firma ist schon wach.');
  await page.getByRole('button', { name: 'Eintreten', exact: true }).click();
  await page.getByRole('button', { name: 'Überspringen', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SAIMÔR');
  await page.locator('main nav a[href="/mora"]').click();
  const mora = page.getByTestId('mora-room');
  await mora.getByRole('button', { name: 'Zeig mir das erste' }).click();
  const source = mora.locator('summary');
  await source.focus();
  await page.keyboard.press('Enter');
  await expect(mora.locator('details[open]')).toContainText('Jonas, bis 12 Uhr frei');
  await page.keyboard.press('Enter');
  await expect(mora.locator('details[open]')).toHaveCount(0);
  await mora.getByRole('button', { name: 'Auf morgen legen' }).click();
  await expect(mora).toContainText('Passt es Ihnen morgen um 9 Uhr?');
  await mora.getByRole('button', { name: 'Und das zweite?' }).click();
  await mora.getByRole('button', { name: 'Ich mache es fertig' }).click();
  await mora.getByRole('button', { name: 'War das alles?' }).click();

  await mora.locator('a[href="/de/kontakt"]').click();
  await expect(page.locator('[data-contact-page] a[href^="mailto:contact@"]').first()).toBeVisible();
  await page.locator('footer').getByRole('button', { name: 'Cookies' }).click();
  await expect(analytics).toHaveAttribute('aria-pressed', 'false');
});
