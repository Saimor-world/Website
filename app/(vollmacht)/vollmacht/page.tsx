import { ProbeBlatt } from '@/components/vollmacht/Proben';
import Seite, { kopf } from '@/components/vollmacht/Seite';
import { tag } from '@/lib/vollmacht';

export const dynamic = 'force-dynamic'; // das Datum auf dem Blatt soll nie in der Vergangenheit liegen
export const metadata = kopf('vollmacht');
export default function Page() { return <Seite name="vollmacht"><ProbeBlatt gueltig={tag(new Date(Date.now() + 90 * 86400e3))} /></Seite>; }
