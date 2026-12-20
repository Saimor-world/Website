import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('de', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Dein Arbeitsplatz', 'Sieh, wie Post, Kalender, Dokumente, MÔRA und CORE im selben Arbeitsvorgang zusammenlaufen.');
export default function Page(){return <OsWorkspacePage locale="de"/>}
