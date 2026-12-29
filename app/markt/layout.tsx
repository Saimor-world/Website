import type { Metadata } from 'next';
import './markt.css';

export const metadata: Metadata = {
  title: { absolute: 'Eine .xyz-Adresse übernehmen – SAIMÔR' },
  description: 'Zehn .xyz-Adressen von SAIMÔR. Such dir eine aus und nenn deinen Preis.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer', // der Link zu einem Angebot ist zugleich der Zugang dazu
  alternates: { canonical: '/markt' },
};
export default function MarktLayout({ children }: { children: React.ReactNode }) { return children; }
