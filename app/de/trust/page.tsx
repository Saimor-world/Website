import { publicMetadata } from '@/lib/publicMetadata';
import TrustContent from '@/components/TrustContent';
export const metadata = publicMetadata(
  'de', { de: '/de/trust', en: '/en/trust' },
  'Vertrauen und Datenschutz | SAIMÔR',
  'Wie SAIMÔR mit Beispieldaten, verbundenen Quellen und Zugriffsrechten umgeht.',
);

export default function TrustPageDE() { return <TrustContent locale="de"/>; }
