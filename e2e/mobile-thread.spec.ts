import { test, expect } from '@playwright/test';

for (const locale of ['de', 'en']) {
  test('Goldener Faden lässt beide Aktionen frei · ' + locale, async ({page}, info) => {
    test.setTimeout(150000);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/' + locale, {timeout:110000});
    await page.evaluate(() => document.fonts.ready);
    const line = page.locator('path[stroke="url(#threadGold)"]');
    await expect(line).toHaveAttribute('d', /^M/);
    const actions = page.locator('[data-thread-start]').locator('..');
    await expect(actions.locator('a')).toHaveCount(2);
    await actions.screenshot({path: info.outputPath('actions.png')});
    await expect.poll(() => line.evaluate(el => {
      const curve = el as SVGPathElement;
      const matrix = curve.getScreenCTM()!;
      const boxes = Array.from(document.querySelector('[data-thread-start]')!.parentElement!.querySelectorAll('a'), a => a.getBoundingClientRect());
      const total = curve.getTotalLength();
      for (let at=0; at<total; at+=2) {
        const {x,y} = curve.getPointAtLength(at).matrixTransform(matrix);
        if (boxes.some(b => x>b.left-6 && x<b.right+6 && y>b.top-6 && y<b.bottom+6)) return false;
      }
      return true;
    }), {timeout:2500}).toBe(true);
  });
}
