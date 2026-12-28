import { publicMetadata } from '@/lib/publicMetadata';
import MoraRoom from '@/components/MoraRoom';

export const metadata = publicMetadata(
  'en', { de: '/mora', en: '/en/mora' },
  'MÔRA – Two things need you | SAIMÔR',
  'Lea is out today. MÔRA has prepared who that affects. You decide twice and see who it reaches.',
);

export default function MoraPage() {
  return <MoraRoom locale="en" />;
}
