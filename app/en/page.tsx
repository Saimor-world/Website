import type { Metadata } from 'next';
import LivingForestWorld from '@/components/LivingForestWorld';

const PAGE_TITLE = 'SAIMÔR – Make work fun again.';
const PAGE_DESCRIPTION = 'SAIMÔR is building the living twin of your company. Discover CORE, MÔRA, SAIMÔR OS and YORI – connected worlds of work for people.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/en',
    siteName: 'Saimôr',
    images: ['/og'],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og'],
  },
};

export default function Page() {
  return (
    <>
      <LivingForestWorld locale="en" />
    </>
  );
}
