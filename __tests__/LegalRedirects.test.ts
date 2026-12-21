import { describe, expect, it } from 'vitest';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const config = require('../next.config.js');

describe('Rechts-Adressen', () => {
  it('leitet Kurz- und Sprachadressen auf die echten Rechtsseiten', async () => {
    const redirects: Array<{ source: string; destination: string }> = await config.redirects();
    const ziel = (s: string) => redirects.find((r) => r.source === s)?.destination;
    expect(ziel('/impressum')).toBe('/de/rechtliches/impressum');
    expect(ziel('/datenschutz')).toBe('/de/rechtliches/datenschutz');
    expect(ziel('/de/impressum')).toBe('/de/rechtliches/impressum');
    expect(ziel('/de/datenschutz')).toBe('/de/rechtliches/datenschutz');
    expect(ziel('/en/imprint')).toBe('/en/legal/imprint');
    expect(ziel('/en/privacy')).toBe('/en/legal/privacy');
  });
});
