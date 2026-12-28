import { expect, test, type Page, type TestInfo } from '@playwright/test';

// The QA browser renders in software (SwiftShader), which would switch on the automatic lite mode.
// The journeys below check the full experience, so lite is opted out here (see lib/lite-mode-script.ts).
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('saimor-lite', 'off'); } catch {} });
});

const routes = ['/de', '/en', '/de/os', '/en/os', '/mora', '/en/mora', '/studio', '/en/studio', '/yori', '/en/yori', '/earth', '/de/kontakt', '/en/contact', '/de/einstieg/security-check', '/en/entry/security-check'];
async function visit(page: Page, route: string) {
  const response = await page.goto(route);
  await expect(page.locator('html')).toHaveAttribute('data-public-ready', 'true');
  return response;
}
async function consent(page: Page) {
  if (await page.evaluate(() => Boolean(localStorage.getItem('cookie_consent')))) return;
  const essential = page.getByRole('button', { name: /Nur Essenziell|Essential only|Only essential/i });
  await essential.waitFor({ state: 'visible', timeout: 5000 }).catch(() => undefined);
  if (await essential.isVisible()) {
    await essential.click();
    await expect(page.getByRole('dialog', { name: /Datenschutz|Privacy/, exact: true })).not.toBeVisible();
  }
}
async function shot(page: Page, info: TestInfo, name: string, fullPage = false) {
  if (fullPage) {
    // Wait at each real image before returning to the top. WebKit may defer a
    // footer lazy image when a scrolling sweep immediately jumps away again.
    for (const image of await page.locator('img').all()) {
      if (!await image.isVisible()) continue;
      if (!await image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty('complete', true, { timeout: 15000 });
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth), {
          timeout: 15000, message: `${name}: ${await image.getAttribute('src')}`,
        }).toBeGreaterThan(0);
      }
    }
    await page.evaluate(() => {
      const scrollport = document.body.scrollHeight > document.documentElement.scrollHeight ? document.body : document.scrollingElement!;
      scrollport.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
  }
  await page.screenshot({ path: info.outputPath(`${name}.png`), fullPage, animations: 'disabled' });
}
async function noOverflow(page: Page) {
  const overflow = await page.evaluate(() => ({ width: innerWidth, body: document.body.scrollWidth, root: document.documentElement.scrollWidth, elements: Array.from(document.querySelectorAll('body *')).filter(e => { const r=e.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1); }).slice(0, 8).map(e => ({ tag: e.tagName, class: e.className, right: e.getBoundingClientRect().right })) }));
  expect(Math.max(overflow.body, overflow.root), `${page.url()} ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(overflow.width + 1);
}

test('immutable v21 baseline: home, forest, encounter and clarity', async ({ page }, info) => {
  test.setTimeout(90000);
  const baseline = process.env.QA_BASELINE_URL || (info.project.name.startsWith('webkit') ? 'https://127.0.0.1:3444' : 'http://127.0.0.1:3002');
  await page.goto(`${baseline}/de`);
  await consent(page);
  await page.locator('#world-title').waitFor();
  await shot(page, info, 'before-home', true);
  await page.locator('#system').scrollIntoViewIfNeeded();
  await shot(page, info, 'before-forest');
  await page.goto(`${baseline}/mora/deep-view`);
  await page.getByTestId('deep-mora').waitFor();
  await page.waitForTimeout(3200); // capture the OS rest face, after the 2.6 s greeting
  await shot(page, info, 'before-encounter');
  await page.getByRole('button', { name: 'Durch ihre Augen sehen' }).click();
  await shot(page, info, 'before-clarity');
});

test('public routes render, contain one headline, load images and fit the viewport', async ({ page }, info) => {
  test.setTimeout(180000);
  const exceptions: string[] = [];
  page.on('pageerror', error => exceptions.push(error.message));
  // Earth regions come from earth.saimor.world, which only allows the production origin; keep CI hermetic.
  await page.route('https://earth.saimor.world/**', route => route.fulfill({ status: 200, json: { regions: [] } }));
  for (const route of routes) {
    const response = await visit(page, route);
    expect(response?.status(), route).toBe(200);
    await consent(page);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await noOverflow(page);
    await expect(page.locator('html')).toHaveAttribute('lang', route.startsWith('/en') ? 'en' : 'de');
    await expect.poll(() => page.locator('img').evaluateAll(images => images.filter(element => { const i = element as HTMLImageElement; return i.getBoundingClientRect().top < innerHeight && (!i.complete || i.naturalWidth === 0); }).length)).toBe(0);
    await shot(page, info, `after-${route.replaceAll('/', '-')}`, true);
  }
  expect(exceptions).toEqual([]);
});

test('Earthrise leads to the OS workspace and its source comparison in DE and EN', async ({page}, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const locale of ['de','en']) {
    await visit(page, '/' + locale);
    await consent(page);
    const hero = page.locator('[data-hero-section]');
    await expect(hero.locator('img[data-world-art]')).toBeVisible();
    await hero.locator('[data-thread-start][href="#system"]').click();
    await expect(page.locator('#saimor-os-title')).toBeInViewport();
    await noOverflow(page);
    await shot(page, info, 'system-' + locale);
    await page.locator('#system a[href="/' + locale + '/os"]').click();
    await expect(page).toHaveURL(new RegExp('/' + locale + '/os$'));
    await expect(page.getByRole('heading', { level: 1 })).toContainText(locale === 'de' ? 'Deine Firma ist schon wach.' : 'Your company is already awake.');
    await page.getByRole('button', {name: locale === 'de' ? 'Eintreten' : 'Enter', exact:true}).click();
    await expect(page.locator('[data-os-room]')).toHaveAttribute('data-os-phase', 'flug');
    await page.getByRole('button', {name: locale === 'de' ? 'Überspringen' : 'Skip', exact:true}).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('SAIMÔR');
    await page.locator('main nav a[href="' + (locale === 'de' ? '/mora' : '/en/mora') + '"]').click();
    await expect(page).toHaveURL(new RegExp((locale === 'de' ? '/mora' : '/en/mora') + '$'));
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(locale === 'de' ? 'Deine Firma ist schon wach.' : 'Your company is already awake.');
    await page.locator('[data-header-brand]').click();
    await expect(page).toHaveURL(new RegExp('/' + locale + '$'));
    for (const id of ['atelier','studio','contact']) {
      const section = page.locator('#' + id);
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeInViewport();
    }
  }
});

for (const locale of ['de','en']) {
  test('Deep View bookmark leads to MÔRA, who asks twice and shows who it reaches, in ' + locale, async ({page}, info) => {
    const path = locale === 'de' ? '/mora' : '/en/mora';
    const de = locale === 'de';
    const writes: string[] = [];
    page.on('request', r => { if (['POST','PATCH','DELETE','PUT'].includes(r.method())) writes.push(r.method()); });
    await visit(page, path + '/deep-view?from=mora');
    await consent(page);
    await expect(page).toHaveURL(new RegExp(path + '#zusammenhang$'));
    const mora = page.getByTestId('mora-room');
    await mora.getByRole('button', {name: de ? 'Zeig mir das erste' : 'Show me the first'}).click();
    await expect(mora.getByRole('heading', {level: 1})).toBeFocused();
    const sources = mora.locator('details');
    await sources.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(sources).toHaveAttribute('open', '');
    await expect(sources.locator('dt')).toHaveCount(3);
    await shot(page, info, 'mora-question-' + locale);
    await mora.getByRole('button', {name: de ? 'Jonas fährt' : 'Jonas goes'}).click();
    await expect(mora.getByRole('listitem')).toHaveCount(2);
    await expect(page.locator('[data-mora-room] svg path')).toHaveCount(4);
    await shot(page, info, 'mora-reached-' + locale);
    await mora.getByRole('button', {name: de ? 'Und das zweite?' : 'And the second?'}).click();
    await mora.getByRole('button', {name: de ? 'Um einen Tag bitten' : 'Ask for one more day'}).click();
    await expect(mora.getByRole('listitem')).toHaveCount(1);
    await mora.getByRole('button', {name: de ? 'War das alles?' : 'Is that all?'}).click();
    await expect(mora.getByRole('heading', {level: 1})).toHaveText(de ? 'Ja. Lea kann schlafen.' : 'Yes. Lea can sleep.');
    await expect(mora.getByRole('listitem')).toHaveCount(4);
    await noOverflow(page);
    await shot(page, info, 'mora-end-' + locale);
    expect(writes).toEqual([]);
  });
}

test('Deep View fits a narrow screen without motion', async ({page}) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.setViewportSize({width:320,height:620});
  await visit(page, '/mora/deep-view?from=portal');
  await consent(page);
  await noOverflow(page);
  await page.getByRole('button', {name: 'Zeig mir das erste'}).click();
  await page.locator('#zusammenhang summary').click();
  await expect(page.locator('#zusammenhang dd').last()).toBeVisible();
  await noOverflow(page);
});

test('MÔRA path leads to the product, the evidence and contact', async ({page}, info) => {
  for (const locale of ['de','en']) {
    await visit(page, '/' + locale);
    await consent(page);
    const light = page.locator('#system [data-product-path="mora"]');
    await expect(light).toHaveCount(1);
    await light.click();
    await expect(page).toHaveURL(new RegExp('/' + (locale === 'de' ? '' : 'en/') + 'mora$'));
    const mora = page.getByTestId('mora-room');
    await expect(mora.getByRole('heading', {level: 1})).toBeVisible({ timeout: 9000 });
    await shot(page, info, 'mora-' + locale);
    await mora.getByRole('button').click();
    for (let matter = 0; matter < 2; matter += 1) {
      await mora.getByRole('button').first().click();
      await mora.getByRole('button').click();
    }
    await mora.locator('nav a').first().click();
    await expect(page).toHaveURL(locale === 'de' ? /de[/]kontakt$/ : /en[/]contact$/);
    await expect(page.locator('[data-contact-page] a[href^="mailto:contact@"]').first()).toBeVisible();
  }
});

test('mobile navigation: escape, keyboard focus and readable entry', async ({ page }, info) => {
  test.skip((info.project.use.viewport?.width || 390) >= 768, 'Mobile navigation only');
  await visit(page, '/de');
  await consent(page);
  const menu = page.locator('button[aria-controls="saimor-mobile-menu"]');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await shot(page, info, 'after-menu');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
});

test('mobile priorities: first scroll, permission and direct contact stay usable', async ({ page }, info) => {
  test.skip((info.project.use.viewport?.width || 390) >= 768, 'Phone priorities');
  for (const locale of ['de', 'en']) {
    const de = locale === 'de';
    await visit(page, `/${locale}`); await consent(page);
    await page.locator('[data-thread-start]').click();
    await expect(page.locator('#system')).toBeInViewport();
    await expect(page.locator('#system [data-product-path="mora"]')).toHaveAttribute('href', de ? '/mora' : '/en/mora');
    await shot(page, info, `after-first-scroll-${locale}`);
    await visit(page, de ? '/de/kontakt' : '/en/contact');
    await expect(page.getByRole('link', { name: de ? 'E-Mail schreiben' : 'Send an email', exact: true })).toBeInViewport();
    await visit(page, de ? '/de/einstieg/security-check' : '/en/entry/security-check');
    await page.locator('a[href="#domain-check"]').first().click();
    const form = page.locator('#domain-check form');
    await expect(form.locator('#review-domain')).toBeInViewport();
    await expect(form.locator('#review-email')).toHaveAttribute('type','email');
    const permission = form.getByRole('checkbox');
    await expect(permission).not.toBeChecked();
    await expect(permission).toHaveAttribute('required', '');
    await expect(form.getByRole('button', { name: de ? 'Prüfung starten' : 'Run check' })).toBeVisible();
    await noOverflow(page);
  }
});

test('product states, workshop details and YORI example rooms respond', async ({ page }, info) => {
  await visit(page, '/mora'); await consent(page);
  await page.locator('#im-os summary').click();
  await expect(page.locator('#im-os details')).toHaveAttribute('open', '');
  await visit(page, '/studio');
  await page.locator('#workshops summary').click();
  await expect(page.locator('#workshops details')).toHaveAttribute('open', '');
  await visit(page, '/yori');
  await page.getByRole('button', { name: 'Werkstatt', exact: true }).click();
  await expect(page.locator('#yori-work-note h3').filter({hasText:'Storyboard'})).toBeVisible();
  await shot(page, info, 'after-yori-workshop');
  await page.getByRole('button', { name: 'Cash', exact: true }).click();
  await expect(page.locator('#yori-work-note h3').filter({hasText:'Abrechnung'})).toBeVisible();
});

test('demo failures and scanner failures are visible in both languages (controlled API fixtures)', async ({ page }) => {
  for (const locale of ['de', 'en']) {
    await page.route('**/api/demo-launch', route => route.fulfill({ status: 503, json: { error: 'QA failure fixture' } }));
    await visit(page, locale === 'de' ? '/demo' : '/demo?lang=en'); await consent(page);
    await page.getByRole('button', { name: locale === 'de' ? 'Isolierten Beispielraum öffnen' : 'Open isolated sample space', exact: true }).first().click();
    await expect(page.getByRole('alert').filter({ hasText: locale === 'de' ? 'gerade nicht erreichbar' : 'currently unavailable' })).toBeVisible();
    await page.route('**/api/security-scan', route => route.fulfill({ status: 503, json: { success: false, error: 'QA controlled scanner failure' } }));
    await visit(page, locale === 'de' ? '/de/einstieg/security-check' : '/en/entry/security-check');
    const form = page.locator('#domain-check form');
    await form.locator('#review-domain').fill('example.com');
    await form.locator('#review-email').fill('qa@example.com');
    await form.getByRole('checkbox').check();
    const submit = form.getByRole('button', { name: locale === 'de' ? 'Prüfung starten' : 'Run check' });
    await submit.click();
    await expect(form.getByRole('alert')).toContainText(locale === 'de' ? 'Die Prüfung konnte nicht abgeschlossen werden' : 'The check could not be completed');
    await expect(form.locator('#review-domain')).toHaveValue('example.com');
    await expect(submit).toBeEnabled();
  }
});
