import type { Metadata } from 'next';
import LivingForestWorld from '@/components/LivingForestWorld';

const PAGE_TITLE = 'SAIMÔR – Make work fun again.';
const PAGE_DESCRIPTION = 'Arbeit braucht Raum. SAIMÔR OS bringt Mail, Termine und Aufgaben für Gründer:innen, Cafés und Freelancer an einen ruhigen Ort. MÔRA hält den Faden, du entscheidest.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/de',
    siteName: 'Saimôr',
    images: ['/og'],
    locale: 'de_DE',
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
      <LivingForestWorld locale="de" />
    </>
  );
}
