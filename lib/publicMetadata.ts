import type { Metadata } from 'next';

export function publicMetadata(
  lang: 'de' | 'en', paths: { de: string; en: string }, title: string, description: string,
): Metadata {
  const de = lang === 'de';
  const image = {
    url: `/brand/evolution/share-saimor-${lang}.jpg`,
    width: 1200, height: 630,
    alt: de ? 'SAIMÔR – Erdaufgang über der Flusslandschaft' : 'SAIMÔR – Earthrise over a river valley',
  };
  return {
    title: { absolute: title }, description,
    alternates: { canonical: paths[lang], languages: { ...paths, 'x-default': paths.de } },
    openGraph: {
      title, description, url: paths[lang], siteName: 'SAIMÔR', type: 'website',
      locale: de ? 'de_DE' : 'en_US', alternateLocale: de ? 'en_US' : 'de_DE', images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
