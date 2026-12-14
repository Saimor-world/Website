import { publicMetadata } from '@/lib/publicMetadata';
import EntryHub from '@/components/EntryHub';

export const metadata = publicMetadata(
  'en', { de: '/de/einstieg', en: '/en/entry' },
  'AI and security guides | SAIMÔR',
  'Explore digital identity, security checks and practical uses of AI for small businesses.',
);

export default function EntryPageEn() {
  return <EntryHub locale="en" />;
}

