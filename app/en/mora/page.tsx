import { publicMetadata } from '@/lib/publicMetadata';
import MoraLandingPage from '@/components/MoraLandingPage';
import MoraProductPage from '@/components/MoraProductPage';

export const metadata = publicMetadata(
  'en', { de: '/mora', en: '/en/mora' },
  'MÔRA – From a note to a draft | SAIMÔR',
  'See how MÔRA uses a team note to prepare a change to an invitation in SAIMÔR OS. Check the original source and decide what to send.',
);

export default function MoraPage() {
  return (
    <MoraLandingPage locale="en">
      <MoraProductPage locale="en" />
    </MoraLandingPage>
  );
}
