import { publicMetadata } from '@/lib/publicMetadata';
import StudioWorld from '@/components/StudioWorld';

export const metadata = publicMetadata(
  'de', { de: '/studio', en: '/en/studio' },
  'Studio – Beratung, Workshops und Umsetzung | SAIMÔR',
  'SAIMÔR Studio begleitet dein Team von der ersten KI-Frage über gemeinsame Workshops bis zum Prototyp für euren Arbeitsalltag.',
);

export default function StudioPage() { return <StudioWorld locale="de" />; }
