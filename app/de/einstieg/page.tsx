import { publicMetadata } from '@/lib/publicMetadata';
import EntryHub from '@/components/EntryHub';

export const metadata = publicMetadata(
  'de', { de: '/de/einstieg', en: '/en/entry' },
  'Wissenswertes über KI und Sicherheit | SAIMÔR',
  'Einstieg in digitale Identität, Sicherheitschecks und praktische KI-Anwendungen für kleine Unternehmen.',
);

export default function EntryPageDe() {
  return <EntryHub locale="de" />;
}

