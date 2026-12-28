import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('de', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Alles gleichzeitig. Nie ganz da.', 'Eine geführte Erfahrung: vom Druck der Arbeit in die Stille von SAIMÔR OS.');
export default function Page(){return <OsWorkspacePage locale="de"/>}
