import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('de', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Ein Raum statt zehn Tabs', 'Deine Arbeit an einem ruhigen Ort. Das Universe, MÔRA im Hintergrund, du entscheidest.');
export default function Page(){return <OsWorkspacePage locale="de"/>}
