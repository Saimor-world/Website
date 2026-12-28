import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('de', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Sieh deine Firma.', '6:40 Uhr, Lea ist krank. Ein kurzer Flug durch SAIMÔR OS: Wer es wissen muss, weiß es.');
export default function Page(){return <OsWorkspacePage locale="de"/>}
