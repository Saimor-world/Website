import { publicMetadata } from '@/lib/publicMetadata';
import ContactEditorial from '@/components/ContactEditorial';

export const metadata = publicMetadata(
  'de', { de: '/de/kontakt', en: '/en/contact' },
  'Kontakt aufnehmen | SAIMÔR',
  'Was soll bei deiner Arbeit leichter werden? Schreib Marius über deinen Ablauf, ein Projekt oder eine Frage zu SAIMÔR, MÔRA und YORI.',
);

export default function Page() { return <ContactEditorial locale="de" />; }
