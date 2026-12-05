import type { Metadata } from 'next';
import LivingForestWorld from '@/components/LivingForestWorld';

const PAGE_TITLE = 'SAIMÔR – Make work fun again.';
const PAGE_DESCRIPTION = 'SAIMÔR is a workspace for teams that keeps knowledge, tasks and decisions together. Explore MÔRA, YORI and Studio.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/en',
    siteName: 'SAIMÔR',
    images: ['/brand/evolution/share-saimor-en.jpg'],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/brand/evolution/share-saimor-en.jpg'],
  },
};

export default function Page() {
  return (
    <>
      <LivingForestWorld locale="en" />
    </>
  );
}
