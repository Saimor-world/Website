import { expect, test, type Page, type TestInfo } from '@playwright/test';

// The QA browser renders in software (SwiftShader), which would switch on the automatic lite mode.
// The journeys below check the full experience, so lite is opted out here (see lib/lite-mode-script.ts).
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('saimor-lite', 'off'); } catch {} });
});

const routes = ['/de', '/en', '/mora', '/en/mora', '/studio', '/en/studio', '/yori', '/en/yori', '/earth', '/de/kontakt', '/en/contact', '/de/einstieg/security-check', '/en/entry/security-check'];
/** Deep View is a short film; skip lands on the lights. Under reduced motion there is no film and no skip button. */
async function skipFilm(page: Page, german = true) {
  const world = page.getByTestId('deep-universe');
  const skip = page.getByRole('button', { name: german ? 'Überspringen' : 'Skip', exact: true });
  // Retried until hydrated: a click on the server-rendered button before hydration does nothing.
  await expect(async () => {
    if ((await world.getAttribute('data-step')) !== '3' && await skip.isVisible()) await skip.click({ timeout: 2000 });
    await expect(world).toHaveAttribute('data-step', '3', { timeout: 1500 });
  }).toPass({ timeout: 20000 });
}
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

test('homepage portal leads through MÔRA into the OS product and back in DE/EN', async ({ page }, info) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const locale of ['de', 'en'] as const) {
    const german = locale === 'de';
    const home = german ? '/de' : '/en';
    await visit(page, home); await consent(page);
    await expect(page.getByRole('button', { name: /SAIMÔR Earth/ })).toHaveCount(0);
    const hero = page.locator('section[aria-labelledby="world-title"]');
    const river = hero.locator('..').locator(':scope > img');
    await expect(river).toHaveCount(1);
    await expect(river).toHaveAttribute('src', /ink-river/);
    await expect(page.locator('#earth-horizon, img[src*="ink-earth"]')).toHaveCount(0);
    await hero.getByRole('link', {name: german ? 'Weiter' : 'Scroll'}).click();
    await expect(page).toHaveURL(/#system$/);
    await expect(page.locator('#universe-title')).toBeInViewport();
    const bounds = await river.boundingBox();
    const chapter = await page.locator('#system').boundingBox();
    expect(bounds!.y).toBeLessThan(chapter!.y);
    expect(bounds!.y + bounds!.height).toBeGreaterThanOrEqual(chapter!.y + chapter!.height - 1);
    await shot(page, info, `river-confluence-${locale}`);
    for (const id of ['example-title','yori-title','studio-title','contact-title']) {
      const heading = page.locator('#' + id);
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeInViewport();
    }
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('footer')).toBeInViewport();
    const door = page.locator('#system').getByRole('link', {name: german ? 'Universe OS erkunden' : 'Explore Universe OS'});
    await door.click();
    await expect(page).toHaveURL(/\/mora\/deep-view$/);
    const back = page.locator(`a[href="${home}"]`).filter({hasText: german ? /^Zurück$/ : /^Back$/});
    await expect(back).toHaveAttribute('href', home);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1, name: german ? 'Das SAIMÔR-Universe' : 'The SAIMÔR universe' })).toBeVisible();
    await skipFilm(page, german);
    await page.getByRole('button', { name: german ? 'SAIMÔR OS: Erde · alles im Kontext' : 'SAIMÔR OS: Earth · all in context' }).click();
    await expect(page.getByTestId('focus-os')).toBeVisible();
    for (let step = 0; step < 5; step++) await page.getByRole('button', { name: german ? /^Weiter/ : /^Next/ }).click();
    await noOverflow(page);
    await shot(page, info, `after-universe-end-${locale}`);
    const product = page.getByRole('link', { name: german ? 'MÔRA im OS entdecken' : 'Discover MÔRA in the OS', exact: true });
    await product.click();
    await expect(page).toHaveURL(new RegExp(`${german ? '/mora' : '/en/mora'}#im-os$`));
    await expect(page.getByRole('button', { name: german ? 'MÔRA im OS erleben' : 'Experience MÔRA in the OS', exact: true }).last()).toBeVisible();
    await page.goBack();
    await back.click();
    await expect(page).toHaveURL(new RegExp(`${home}$`));
    await expect(door).toBeVisible();
    await expect(page.locator('body')).not.toHaveCSS('overflow-y', 'hidden');
  }
  await visit(page, '/de#system');
  await page.locator('#products').getByRole('link', { name: 'MÔRA', exact:true }).click();
  await expect(page).toHaveURL(/\/mora$/);
  await page.goBack();
  await expect(page.locator('#world-title')).toBeVisible();
  await page.locator('#studio').getByRole('link', { name: 'Workshops', exact: true }).click();
  await expect(page).toHaveURL(/\/studio#workshops$/);
  await page.getByRole('link', { name: 'Die Möglichkeiten ansehen', exact: true }).click();
  await expect(page).toHaveURL(/#wege$/);
  await page.getByRole('link', { name: 'Workshop anfragen', exact: true }).click();
  await expect(page).toHaveURL(/\/de\/kontakt$/);
  await expect(page.getByRole('link', { name: 'E-Mail schreiben' })).toHaveAttribute('href', /^mailto:contact@saimor.world/);
  await page.goBack();
  await expect(page.locator('#studio-title')).toBeVisible();
});

test('Deep View lets people see the source conflict, interpret and make a local choice', async ({ page }, info) => {
  const writeRequests: string[] = [];
  page.on('request', request => {
    if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(request.method())) writeRequests.push(request.method());
  });
  await visit(page, '/mora/deep-view');
  await consent(page);
  await expect(page.getByRole('heading', { name: 'Freigegeben?', level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Beleg' })).toHaveAttribute('aria-current', 'step');
  await expect(page.getByText('„Das Angebot ist freigegeben.“')).toBeVisible();
  await shot(page, info, 'deep-view-beleg');
  await page.getByRole('button', { name: 'Angebot · Version 3' }).click();
  await expect(page.getByText('Zur Prüfung. Freigabe steht aus.')).toBeVisible();
  await page.getByRole('button', { name: 'Einordnen' }).click();
  await expect(page.getByRole('heading', { name: 'MÔRAs Einordnung' })).toBeFocused();
  await expect(page.getByText('Eine Freigabe ist nicht belegt.')).toBeVisible();
  await page.getByRole('button', { name: 'Entscheiden' }).click();
  await page.getByRole('button', { name: 'Klärung vormerken' }).click();
  await expect(page.getByRole('status')).toContainText('Nichts wurde gesendet.');
  await noOverflow(page);
  await shot(page, info, 'deep-view-entscheidung');
  await page.getByRole('button', { name: 'Von vorn' }).click();
  await expect(page.getByText('„Das Angebot ist freigegeben.“')).toBeVisible();
  expect(writeRequests).toEqual([]);
});

test('English Deep View switches language, closes its menu and returns to MÔRA', async ({ page }) => {
  await visit(page, '/en/mora/deep-view?from=mora');
  await consent(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Approved?' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to MÔRA' })).toHaveAttribute('href', '/en/mora#deep-view');
  const menu = page.locator('summary[aria-label="Menu"]');
  await menu.click();
  const nav = page.getByRole('navigation', { name: 'Navigation' });
  await expect(nav.getByRole('link', { name: 'Earlier experiment' })).toHaveAttribute('href', '/en/mora/deep-view/lab');
  await page.keyboard.press('Escape');
  await expect(nav.getByRole('link', { name: 'Earlier experiment' })).not.toBeVisible();
  await expect(menu).toBeFocused();
  await page.getByRole('link', { name: 'Auf Deutsch wechseln' }).click();
  await expect(page).toHaveURL(/\/mora\/deep-view\?from=mora$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Freigegeben?' })).toBeVisible();
  await page.getByRole('link', { name: 'Zurück zu MÔRA' }).click();
  await expect(page).toHaveURL(/\/mora#deep-view$/);
});

test('Deep View remains usable at narrow width and without motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 620 });
  await visit(page, '/mora/deep-view?from=portal');
  await consent(page);
  await expect(page.getByRole('link', { name: 'Zurück zum Einstieg' })).toHaveAttribute('href', '/de#system');
  await expect(page.getByRole('button', { name: 'Einordnen' })).toBeVisible();
  await noOverflow(page);
  await page.getByRole('button', { name: 'Entscheidung', exact:true }).click();
  await page.getByRole('button', { name: 'Offen lassen' }).click();
  await expect(page.getByRole('status')).toContainText('Die Entscheidung bleibt offen.');
  await noOverflow(page);
});

test('homepage: MÔRA greets, guides the tour on request and stays quiet otherwise', async ({ page }, info) => {
  test.setTimeout(90000);
  // MÔRA sleeps between 22:00 and 06:00 (own unit test); this journey checks her daytime greeting.
  await page.clock.setFixedTime(new Date('2026-10-29T14:00:00'));
  for (const locale of ['de', 'en'] as const) {
    const de = locale === 'de';
    await visit(page, `/${locale}`); await consent(page);
    await page.evaluate(() => localStorage.removeItem('saimor-mora-guide'));
    await visit(page, `/${locale}`);
    // The hero stays as it is: orbits, no parked MÔRA (she may only fly past).
    const hero = page.locator('section[aria-labelledby="world-title"]');
    await expect(page.getByTestId('hero-orbits')).toBeVisible();
    await expect(hero.getByTestId('mora-guide')).toHaveCount(0);
    await expect(hero.locator('[data-testid="mora-flyby"] button, [data-testid="mora-flyby"] a')).toHaveCount(0);
    const greeting = page.locator('#system').getByTestId('mora-guide');
    await greeting.scrollIntoViewIfNeeded();
    await expect(greeting.locator('[data-pixel-mora]')).toBeVisible();
    await expect(greeting.getByRole('status')).toContainText(de ? 'Hallo, ich bin MÔRA.' : 'Hi, I’m MÔRA.');
    await expect(page.getByTestId('mora-guide-dock')).toHaveCount(0);
    await noOverflow(page);
    await shot(page, info, `after-mora-greeting-${locale}`);
    await greeting.getByRole('button', { name: de ? 'Ja, zeig mal' : 'Yes, show me' }).click();
    const dock = page.getByTestId('mora-guide-dock');
    await expect(dock).toBeVisible();
    await page.evaluate(() => document.getElementById('products')?.scrollIntoView({ block: 'start' }));
    await expect(dock).toContainText(de ? 'ZU: PRODUKTE' : 'ON: PRODUCTS');
    await expect(page.locator('#products')).toHaveAttribute('data-mora-focus', 'true');
    await noOverflow(page);
    await shot(page, info, `after-mora-tour-${locale}`);
    await dock.getByRole('button', { name: de ? 'Weiter' : 'Next' }).click();
    await expect(dock).toContainText('Studio');
    await dock.getByRole('button', { name: de ? 'Hinweise schließen' : 'Close hints' }).click();
    await expect(dock.getByRole('button', { name: de ? 'MÔRA antippen' : 'Tap MÔRA' })).toHaveAttribute('aria-expanded', 'false');
    await visit(page, `/${locale}`);
    await expect(page.locator('#system').getByTestId('mora-guide').getByRole('status')).toHaveCount(0);
  }
  // "Look myself": she flies to the bottom-left corner at once and stays there, clear of the discoveries.
  await page.evaluate(() => localStorage.removeItem('saimor-mora-guide'));
  await visit(page, '/de');
  const greeting = page.locator('#system').getByTestId('mora-guide');
  await greeting.scrollIntoViewIfNeeded();
  await greeting.getByRole('button', { name: 'Ich schau selbst' }).click();
  const dock = page.getByTestId('mora-guide-dock');
  await expect(dock).toBeVisible();
  await page.waitForTimeout(1300); // landed
  const viewport = page.viewportSize()!;
  const box = (await dock.boundingBox())!;
  expect(box.x).toBeLessThan(40);
  expect(viewport.height - (box.y + box.height)).toBeLessThan(48);
  const discoveries = page.locator('button[aria-label*="entdeckt"]').filter({ visible: true });
  for (const other of await discoveries.all()) {
    const b = (await other.boundingBox())!;
    expect(box.x + box.width <= b.x || b.x + b.width <= box.x || box.y + box.height <= b.y || b.y + b.height <= box.y).toBe(true);
  }
  await page.evaluate(() => document.getElementById('products')?.scrollIntoView({ block: 'start' }));
  await expect(dock).toBeVisible();
  await shot(page, info, 'after-mora-quiet-dock');
  // Over the hero the corner stays empty: there she only flies through.
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(dock).toHaveCount(0);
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
    const ways = page.locator('section[aria-labelledby="world-title"] details');
    await expect(ways).not.toHaveAttribute('open', '');
    await ways.locator('summary').click();
    await expect(ways.locator('p')).toBeVisible();
    await expect(ways.locator('p')).toContainText(de ? 'Nachrichten, Projekte und Entscheidungen' : 'messages, projects and decisions');
    await ways.locator('summary').click();
    await page.evaluate(() => {
      const scrollport = document.body.scrollHeight > document.documentElement.scrollHeight ? document.body : document.scrollingElement!;
      scrollport.scrollBy({ top: 480, left: 0, behavior: 'instant' });
    });
    await expect(page.locator('#example-title')).toBeInViewport();
    await expect(page.locator('#system').getByRole('link', {name: 'MÔRA',exact:true})).toHaveAttribute('href', `${de ? '' : '/en'}/mora`);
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
  // MÔRA appears exactly once on /mora: the hero stone. No companion, no further figures.
  await expect(page.locator('[data-mora-presence]')).toHaveCount(1);
  await expect(page.locator('[data-mora-character]')).toHaveCount(0);
  await expect(page.getByTestId('mora-companion')).toHaveCount(0);
  await page.getByRole('button', { name: 'Termine', exact: true }).click();
  await expect(page.getByTestId('mora-context-preview')).toContainText('Mit Kontext in den Termin.');
  await page.getByRole('button', { name: 'Bewegung pausieren', exact: true }).click();
  await expect(page.getByTestId('mora-product')).toHaveAttribute('data-paused', 'true');
  await visit(page, '/studio');
  await page.locator('#workshops summary').click();
  await expect(page.locator('#workshops details')).toHaveAttribute('open', '');
  await visit(page, '/yori');
  await page.getByRole('button', { name: 'Werkstatt', exact: true }).click();
  await expect(page.getByText('02 / WERKSTATT', { exact: true }).first()).toBeVisible();
  await shot(page, info, 'after-yori-workshop');
  await page.getByRole('button', { name: 'Cash', exact: true }).click();
  await expect(page.getByText('03 / CASH', { exact: true }).first()).toBeVisible();
});

test('demo failures and scanner failures are visible in both languages (controlled API fixtures)', async ({ page }) => {
  for (const locale of ['de', 'en']) {
    await page.route('**/api/demo-launch', route => route.fulfill({ status: 503, json: { error: 'QA failure fixture' } }));
    await visit(page, locale === 'de' ? '/mora' : '/en/mora'); await consent(page);
    await page.getByRole('button', { name: locale === 'de' ? 'MÔRA im OS erleben' : 'Experience MÔRA in the OS', exact: true }).first().click();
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
