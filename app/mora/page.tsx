import { publicMetadata } from '@/lib/publicMetadata';
import MoraLandingPage from '@/components/MoraLandingPage';
import MoraProductPage from '@/components/MoraProductPage';

export const metadata = publicMetadata(
  'de', { de: '/mora', en: '/en/mora' },
  'MÔRA – Änderungen im Blick | SAIMÔR',
  'MÔRA zeigt dir, wo sich die Einladung und die neue Teamnotiz widersprechen. Schau dir beide Quellen an und entscheide, wen du informierst.',
);

export default function MoraPage() {
  return (
    <MoraLandingPage locale="de">
      <MoraProductPage locale="de" />
    </MoraLandingPage>
  );
}
