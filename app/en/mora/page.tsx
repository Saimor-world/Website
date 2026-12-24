import { publicMetadata } from '@/lib/publicMetadata';
import MoraLandingPage from '@/components/MoraLandingPage';
import MoraProductPage from '@/components/MoraProductPage';

export const metadata = publicMetadata(
  'en', { de: '/mora', en: '/en/mora' },
  'MÔRA – Spot what changed | SAIMÔR',
  'MÔRA shows you where the invitation and the latest team note disagree. Check both sources and decide who to tell.',
);

export default function MoraPage() {
  return (
    <MoraLandingPage locale="en">
      <MoraProductPage locale="en" />
    </MoraLandingPage>
  );
}
