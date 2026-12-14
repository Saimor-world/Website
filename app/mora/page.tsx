import { publicMetadata } from '@/lib/publicMetadata';
import MoraLandingPage from '@/components/MoraLandingPage';
import MoraProductPage from '@/components/MoraProductPage';

export const metadata = publicMetadata(
  'de', { de: '/mora', en: '/en/mora' },
  'MÔRA – Vom Hinweis zum Entwurf | SAIMÔR',
  'Eine Einladung ändert sich. Sieh am Beispiel, wie MÔRA in SAIMÔR OS die Quelle zeigt und eine Korrektur vorbereitet. Du entscheidest über den Versand.',
);

export default function MoraPage() {
  return (
    <MoraLandingPage locale="de">
      <MoraProductPage locale="de" />
    </MoraLandingPage>
  );
}
