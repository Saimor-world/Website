import { publicMetadata } from '@/lib/publicMetadata';
import TrustContent from '@/components/TrustContent';
export const metadata = publicMetadata(
  'en', { de: '/de/trust', en: '/en/trust' },
  'Trust and privacy | SAIMÔR',
  'How SAIMÔR handles sample data, connected sources and access permissions.',
);

export default function TrustPageEN() { return <TrustContent locale="en"/>; }
