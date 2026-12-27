import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('en', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – The thread remains', 'A quiet workspace where the thread stays with the work, even if you step away.');
export default function Page(){return <OsWorkspacePage locale="en"/>}
