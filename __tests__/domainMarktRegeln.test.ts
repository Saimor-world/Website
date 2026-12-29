import { describe, expect, it } from 'vitest';
import { DOMAINS, euro, gebuehr, istDomain, marktOffen, preisGueltig } from '@/lib/domain-markt';

describe('Domain-Markt: Regeln', () => {
  it('nimmt nur die zehn Adressen', () => {
    expect(DOMAINS).toHaveLength(10);
    expect(istDomain('belege')).toBe(true);
    for (const x of ['saimor', 'constructor', '__proto__', '', null, 3]) expect(istDomain(x)).toBe(false);
  });
  it('nimmt nur ganze Beträge von 100 bis 50.000 €', () => {
    for (const x of [100, 50000]) expect(preisGueltig(x)).toBe(true);
    for (const x of [99, 50001, 100.5, NaN, Infinity, '500', null]) expect(preisGueltig(x)).toBe(false);
  });
  it('rechnet die Gebühr wie Escrow.com', () => {
    expect([100, 1000, 5000, 5001, 50000].map(gebuehr)).toEqual([50, 50, 130, 130, 1200]);
    expect(euro(50000)).toBe('50.000\u00a0€');
    expect(euro(100)).toBe('100\u00a0€');
  });
  it('ist zu, solange ihn niemand ausdrücklich öffnet', () => {
    for (const v of [undefined, '', '0', 'true']) expect(marktOffen({ MARKT_OFFEN: v })).toBe(false);
    expect(marktOffen({ MARKT_OFFEN: '1' })).toBe(true);
  });
});
