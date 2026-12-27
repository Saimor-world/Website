import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('de', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Der Faden bleibt', 'Ein lebendiger Arbeitsraum, in dem aus Unruhe ein klarer Zusammenhang wird.');
export default function Page(){return <OsWorkspacePage locale="de"/>}
