import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('en', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Your workspace', 'See how mail, calendar, documents, MÔRA and CORE come together in one workflow.');
export default function Page(){return <OsWorkspacePage locale="en"/>}
