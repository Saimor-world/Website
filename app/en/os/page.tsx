import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('en', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – One room instead of ten tabs', 'Your work in one quiet place. The Universe, MÔRA in the background, you decide.');
export default function Page(){return <OsWorkspacePage locale="en"/>}
