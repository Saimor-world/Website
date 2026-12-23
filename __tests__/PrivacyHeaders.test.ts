import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { middleware } from '../middleware';
import sitemap from '../app/sitemap';

describe('öffentliche Seiten', () => {
  const { headers } = middleware(new NextRequest('https://www.saimor.world/de'));

  it('öffnen vor der Einwilligung keine Verbindung zu Dritten', () => {
    expect(headers.get('link') ?? '').not.toMatch(/preconnect|dns-prefetch/);
    expect(headers.get('content-security-policy')).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });

  it('stehen in der Sitemap genau einmal und nur, wenn sie indexiert werden dürfen', () => {
    const urls = sitemap().map(({ url }) => url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.filter((url) => /\/yori$|\/de\/mora$/.test(url))).toEqual([]);
  });
});
