import { publicMetadata } from '@/lib/publicMetadata';
import MoraRoom from '@/components/MoraRoom';

export const metadata = publicMetadata(
  'de', { de: '/mora', en: '/en/mora' },
  'MÔRA – Zwei Dinge brauchen dich | SAIMÔR',
  'Lea fällt heute aus. MÔRA hat vorbereitet, wen das betrifft. Du entscheidest zweimal und siehst, wen es erreicht.',
);

export default function MoraPage() {
  return <MoraRoom locale="de" />;
}
