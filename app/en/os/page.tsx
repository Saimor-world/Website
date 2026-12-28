import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('en', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Everything at once. Never fully here.', 'A guided experience from the pressure of work into the quiet of SAIMÔR OS.');
export default function Page(){return <OsWorkspacePage locale="en"/>}
