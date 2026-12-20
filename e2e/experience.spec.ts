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
    await expect(page).toHaveURL(new RegExp('/' + locale + '/os.click();
    await expect(page).toHaveURL(new RegExp('/' + locale + '$'));
    for (const id of ['atelier','studio','contact']) {
      const section = page.locator('#' + id);
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeInViewport();
    }
  }
});

for (const locale of ['de','en']) {
  test('Deep View bookmark opens the source comparison in ' + locale, async ({page}, info) => {
    const path = locale === 'de' ? '/mora' : '/en/mora';
    const writes: string[] = [];
    page.on('request', r => { if (['POST','PATCH','DELETE','PUT'].includes(r.method())) writes.push(r.method()); });
    await visit(page, path + '/deep-view?from=mora');
    await consent(page);
    await expect(page).toHaveURL(new RegExp(path + '#zusammenhang$'));
    const de = locale === 'de';
    const mission = page.getByTestId('mora-mission');
    await expect(mission.getByRole('heading')).toHaveText(de ? 'Zwei Meldungen. Ein Termin.' : 'Two messages. One appointment.');
    const evidence = mission.getByRole('group').getByRole('button');
    await expect(evidence.last()).toBeDisabled();
    await mission.getByRole('button', {name:de ? 'MÔRA soll vergleichen' : 'Ask MÔRA to compare'}).click();
    await evidence.first().click();
    await expect(mission.locator('blockquote')).toContainText('Marktstraße');
    await mission.getByRole('button', {name:de ? 'Neue Teamnotiz öffnen' : 'Open the new team note'}).click();
    await expect(mission.locator('blockquote')).toContainText('Lindenstraße');
    await mission.getByRole('button', {name:de ? 'Antwortentwurf vorbereiten' : 'Prepare a reply draft'}).click();
    const draft = mission.getByRole('textbox');
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue(/Lindenstraße/);
    await draft.fill(de ? 'Bitte prüfen' : 'Please review');
    await expect(mission).toContainText(de ? 'Es wird nichts gesendet.' : 'Nothing will be sent.');
    await mission.getByRole('button', {name:de ? 'Neu starten' : 'Start over'}).click();
    await expect(draft).toHaveCount(0);
    const sources = page.locator('#zusammenhang details');
    const toggle = sources.locator('summary');
    await expect(sources).not.toHaveAttribute('open', '');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(sources).toHaveAttribute('open', '');
    await expect(sources.locator('blockquote')).toHaveCount(2);
    await expect(sources.locator('blockquote').first()).toContainText(locale === 'de' ? 'Hofeingang' : 'courtyard entrance');
    await expect(sources.locator('blockquote').last()).toContainText(locale === 'de' ? 'Haupteingang' : 'main entrance');
    await shot(page, info, 'sources-' + locale);
    await page.keyboard.press('Enter');
    await expect(sources.locator('blockquote').first()).toBeHidden();
    expect(writes).toEqual([]);
  });
}

test('Deep View fits a narrow screen without motion', async ({page}) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.setViewportSize({width:320,height:620});
  await visit(page, '/mora/deep-view?from=portal');
  await consent(page);
  await noOverflow(page);
  await page.locator('#zusammenhang summary').click();
  await expect(page.locator('#zusammenhang blockquote').last()).toBeVisible();
  await noOverflow(page);
});

test('MÔRA light leads to the product, the evidence and contact', async ({page}, info) => {
  for (const locale of ['de','en']) {
    await visit(page, '/' + locale);
    await consent(page);
    const light = page.locator('#system [data-river-light]');
    await expect(light).toHaveCount(1);
    await light.click();
    await expect(page).toHaveURL(new RegExp('/' + (locale === 'de' ? '' : 'en/') + 'mora$'));
    await page.locator('a[href="#zusammenhang"]').first().click();
    await expect(page.locator('#zusammenhang')).toBeInViewport();
    await shot(page, info, 'mora-' + locale);
    await page.locator('#im-os a').first().click();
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

test('mobile priorities: first scroll, optional fields and direct contact stay usable', async ({ page }, info) => {
  test.skip((info.project.use.viewport?.width || 390) >= 768, 'Phone priorities');
  for (const locale of ['de', 'en']) {
    const de = locale === 'de';
    await visit(page, `/${locale}`); await consent(page);
    await page.locator('[data-thread-start]').click();
    await expect(page.locator('#system')).toBeInViewport();
    await expect(page.locator('#system [data-river-light]')).toHaveAttribute('href', de ? '/mora' : '/en/mora');
    await shot(page, info, `after-first-scroll-${locale}`);
    await visit(page, de ? '/de/kontakt' : '/en/contact');
    await expect(page.getByRole('link', { name: de ? 'E-Mail schreiben' : 'Send an email', exact: true })).toBeInViewport();
    await visit(page, de ? '/de/einstieg/security-check' : '/en/entry/security-check');
    await page.locator('a[href="#domain-check"]').first().click();
    const optional = page.locator('[data-scan-optional] details');
    await expect(optional).not.toHaveAttribute('open', '');
    const company = page.getByPlaceholder(de ? 'Firmenname' : 'Company name', { exact: true });
    await expect(company).not.toBeVisible();
    await expect(page.getByRole('button', { name: de ? 'Scan starten' : 'Start scan', exact: true })).toBeInViewport();
    await optional.locator('summary').click();
    await company.fill('QA example');
    await optional.locator('summary').click();
    await optional.locator('summary').click();
    await expect(company).toHaveValue('QA example');
  }
});

test('product states, workshop details and YORI example rooms respond', async ({ page }, info) => {
  await visit(page, '/mora'); await consent(page);
  await page.getByTestId('mora-product').locator('summary').click();
  await expect(page.locator('#zusammenhang details')).toHaveAttribute('open', '');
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
    await page.getByPlaceholder(locale === 'de' ? 'deine-domain.de' : 'your-domain.com').fill('example.com');
    await page.getByPlaceholder(locale === 'de' ? 'dein@email.de' : 'you@example.com').fill('qa@example.com');
    await page.getByRole('button', { name: locale === 'de' ? 'Scan starten' : 'Start scan', exact: true }).click();
    await expect(page.getByText('QA controlled scanner failure', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: locale === 'de' ? 'Erneut versuchen' : 'Try again', exact: true }).click();
    await expect(page.getByRole('button', { name: locale === 'de' ? 'Scan starten' : 'Start scan', exact: true })).toBeVisible();
  }
});
));
    await page.getByRole('button', {name: locale === 'de' ? 'Post und Kalender' : 'Mail and Calendar', exact:true}).click();
    await expect(page.locator('a[href$="lichtung-post-kalender.jpg"]')).toBeVisible();
    await page.locator('a[href="#os-workflow"]').click();
    await expect(page.getByTestId('mora-mission')).toBeInViewport();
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
  test('Deep View bookmark opens the source comparison in ' + locale, async ({page}, info) => {
    const path = locale === 'de' ? '/mora' : '/en/mora';
    const writes: string[] = [];
    page.on('request', r => { if (['POST','PATCH','DELETE','PUT'].includes(r.method())) writes.push(r.method()); });
    await visit(page, path + '/deep-view?from=mora');
    await consent(page);
    await expect(page).toHaveURL(new RegExp(path + '#zusammenhang$'));
    const sources = page.locator('#zusammenhang details');
    const toggle = sources.locator('summary');
    await expect(sources).not.toHaveAttribute('open', '');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(sources).toHaveAttribute('open', '');
    await expect(sources.locator('blockquote')).toHaveCount(2);
    await expect(sources.locator('blockquote').first()).toContainText(locale === 'de' ? 'Hofeingang' : 'courtyard entrance');
    await expect(sources.locator('blockquote').last()).toContainText(locale === 'de' ? 'Haupteingang' : 'main entrance');
    await shot(page, info, 'sources-' + locale);
    await page.keyboard.press('Enter');
    await expect(sources.locator('blockquote').first()).toBeHidden();
    expect(writes).toEqual([]);
  });
}

test('Deep View fits a narrow screen without motion', async ({page}) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.setViewportSize({width:320,height:620});
  await visit(page, '/mora/deep-view?from=portal');
  await consent(page);
  await noOverflow(page);
  await page.locator('#zusammenhang summary').click();
  await expect(page.locator('#zusammenhang blockquote').last()).toBeVisible();
  await noOverflow(page);
});

test('MÔRA light leads to the product, the evidence and contact', async ({page}, info) => {
  for (const locale of ['de','en']) {
    await visit(page, '/' + locale);
    await consent(page);
    const light = page.locator('#system [data-river-light]');
    await expect(light).toHaveCount(1);
    await light.click();
    await expect(page).toHaveURL(new RegExp('/' + (locale === 'de' ? '' : 'en/') + 'mora$'));
    await page.locator('a[href="#zusammenhang"]').first().click();
    await expect(page.locator('#zusammenhang')).toBeInViewport();
    await shot(page, info, 'mora-' + locale);
    await page.locator('#im-os a').first().click();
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

test('mobile priorities: first scroll, optional fields and direct contact stay usable', async ({ page }, info) => {
  test.skip((info.project.use.viewport?.width || 390) >= 768, 'Phone priorities');
  for (const locale of ['de', 'en']) {
    const de = locale === 'de';
    await visit(page, `/${locale}`); await consent(page);
    await page.locator('[data-thread-start]').click();
    await expect(page.locator('#products')).toBeInViewport();
    await page.locator('#products a[href="#system"]').click();
    await expect(page.locator('#system [data-river-light]')).toHaveAttribute('href', de ? '/mora' : '/en/mora');
    await shot(page, info, `after-first-scroll-${locale}`);
    await visit(page, de ? '/de/kontakt' : '/en/contact');
    await expect(page.getByRole('link', { name: de ? 'E-Mail schreiben' : 'Send an email', exact: true })).toBeInViewport();
    await visit(page, de ? '/de/einstieg/security-check' : '/en/entry/security-check');
    const optional = page.locator('[data-scan-optional] details');
    await expect(optional).not.toHaveAttribute('open', '');
    const company = page.getByPlaceholder(de ? 'Firmenname' : 'Company name', { exact: true });
    await expect(company).not.toBeVisible();
    await expect(page.getByRole('button', { name: de ? 'Scan starten' : 'Start scan', exact: true })).toBeInViewport();
    await optional.locator('summary').click();
    await company.fill('QA example');
    await optional.locator('summary').click();
    await optional.locator('summary').click();
    await expect(company).toHaveValue('QA example');
  }
});

test('product states, workshop details and YORI example rooms respond', async ({ page }, info) => {
  await visit(page, '/mora'); await consent(page);
  await page.getByTestId('mora-product').locator('summary').click();
  await expect(page.locator('#zusammenhang details')).toHaveAttribute('open', '');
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
    await page.getByPlaceholder(locale === 'de' ? 'deine-domain.de' : 'your-domain.com').fill('example.com');
    await page.getByPlaceholder(locale === 'de' ? 'dein@email.de' : 'you@example.com').fill('qa@example.com');
    await page.getByRole('button', { name: locale === 'de' ? 'Scan starten' : 'Start scan', exact: true }).click();
    await expect(page.getByText('QA controlled scanner failure', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: locale === 'de' ? 'Erneut versuchen' : 'Try again', exact: true }).click();
    await expect(page.getByRole('button', { name: locale === 'de' ? 'Scan starten' : 'Start scan', exact: true })).toBeVisible();
  }
});
