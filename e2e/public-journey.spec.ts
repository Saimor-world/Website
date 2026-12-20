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

  await page.locator('a[href="#products"]:visible').first().click();
  await page.locator('#products a[href="#system"]').click();
  await expect(page.locator('#system')).toBeInViewport();
  await page.locator('#system a[href$="#zusammenhang"]').click();
  const source = page.locator('#zusammenhang summary');
  await source.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#zusammenhang details[open]')).toContainText('Empfang am Hofeingang');
  await page.keyboard.press('Enter');
  await expect(page.locator('#zusammenhang details[open]')).toHaveCount(0);

  await page.locator('#im-os a[href="/de/kontakt"]').click();
  await expect(page.locator('[data-contact-page] a[href^="mailto:contact@"]').first()).toBeVisible();
  await page.locator('footer').getByRole('button', { name: 'Cookies' }).click();
  await expect(analytics).toHaveAttribute('aria-pressed', 'false');
});
