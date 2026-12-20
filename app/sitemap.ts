import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.saimor.world';
  const now = new Date();

  return [
    { url: `${base}/de`, lastModified: now, priority: 1 },
    { url: `${base}/en`, lastModified: now, priority: 0.9 },
    { url: `${base}/de/einstieg`, lastModified: now, priority: 0.7 },
    { url: `${base}/en/entry`, lastModified: now, priority: 0.65 },
    { url: `${base}/de/einstieg/security-check`, lastModified: now, priority: 0.68 },
    { url: `${base}/en/entry/security-check`, lastModified: now, priority: 0.63 },
    { url: `${base}/de/einstieg/digital-self`, lastModified: now, priority: 0.58 },
    { url: `${base}/en/entry/digital-self`, lastModified: now, priority: 0.54 },
    { url: `${base}/de/einstieg/ai-local-business`, lastModified: now, priority: 0.58 },
    { url: `${base}/en/entry/ai-local-business`, lastModified: now, priority: 0.54 },
    { url: `${base}/de/einstieg/adaptive-os`, lastModified: now, priority: 0.58 },
    { url: `${base}/en/entry/adaptive-os`, lastModified: now, priority: 0.54 },
    { url: `${base}/de/ueber`, lastModified: now, priority: 0.45 },
    { url: `${base}/en/about`, lastModified: now, priority: 0.4 },
    { url: `${base}/de/kontakt`, lastModified: now, priority: 0.45 },
    { url: `${base}/en/contact`, lastModified: now, priority: 0.4 },
    { url: `${base}/de/mora`, lastModified: now, priority: 0.78 },
    { url: `${base}/mora`, lastModified: now, priority: 0.78 },
    { url: `${base}/en/mora`, lastModified: now, priority: 0.72 },
    { url: `${base}/mora/deep-view`, lastModified: now, priority: 0.66 },
    { url: `${base}/en/mora/deep-view`, lastModified: now, priority: 0.62 },
    { url: `${base}/mora/leaderboard`, lastModified: now, priority: 0.5 },
    { url: `${base}/earth`, lastModified: now, priority: 0.55 },
    { url: `${base}/en/earth`, lastModified: now, priority: 0.5 },
    { url: `${base}/studio`, lastModified: now, priority: 0.6 },
    { url: `${base}/en/studio`, lastModified: now, priority: 0.55 },
    { url: `${base}/yori`, lastModified: now, priority: 0.55 },
    { url: `${base}/de/finance`, lastModified: now, priority: 0.55 },
    { url: `${base}/en/finance`, lastModified: now, priority: 0.5 },
    { url: `${base}/de/trust`, lastModified: now, priority: 0.6 },
    { url: `${base}/en/trust`, lastModified: now, priority: 0.6 },
    { url: `${base}/de/rechtliches/impressum`, priority: 0.4 },
    { url: `${base}/de/rechtliches/datenschutz`, priority: 0.4 },
    { url: `${base}/de/rechtliches/agb`, priority: 0.35 },
    { url: `${base}/de/rechtliches/widerruf`, priority: 0.35 },
    { url: `${base}/en/legal/imprint`, priority: 0.4 },
    { url: `${base}/en/legal/privacy`, priority: 0.4 },
    { url: `${base}/en/legal/terms`, priority: 0.35 },
    { url: `${base}/en/legal/refund`, priority: 0.35 },
  ];
}
