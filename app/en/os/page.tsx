import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('en', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – See your company.', '6:40 am, Lea is ill. A short flight through SAIMÔR OS: whoever needs to know, knows.');
export default function Page(){return <OsWorkspacePage locale="en"/>}
