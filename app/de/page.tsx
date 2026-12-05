import type { Metadata } from 'next';
import LivingForestWorld from '@/components/LivingForestWorld';

const PAGE_TITLE = 'SAIMÔR – Make work fun again.';
const PAGE_DESCRIPTION = 'SAIMÔR ist ein Arbeitsraum für Teams. Wissen, Aufgaben und Entscheidungen bleiben zusammen. Entdecke MÔRA, YORI und Studio.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/de',
    siteName: 'SAIMÔR',
    images: ['/brand/evolution/share-saimor-de.jpg'],
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/brand/evolution/share-saimor-de.jpg'],
  },
};

export default function Page() {
  return (
    <>
      <LivingForestWorld locale="de" />
    </>
  );
}
