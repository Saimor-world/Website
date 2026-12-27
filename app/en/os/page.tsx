import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('en', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – The thread remains', 'A living workspace where unrest settles into one clear thread.');
export default function Page(){return <OsWorkspacePage locale="en"/>}
