import { publicMetadata } from '@/lib/publicMetadata';
import StudioWorld from '@/components/StudioWorld';

export const metadata = publicMetadata(
  'en', { de: '/studio', en: '/en/studio' },
  'Studio – Consulting, workshops and implementation | SAIMÔR',
  'SAIMÔR Studio helps your team explore AI, work through practical questions in workshops and build prototypes for everyday work.',
);

export default function StudioPage() { return <StudioWorld locale="en" />; }
