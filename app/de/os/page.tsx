import OsWorkspacePage from '@/components/OsWorkspacePage';
import { publicMetadata } from '@/lib/publicMetadata';
export const metadata = publicMetadata('de', { de:'/de/os', en:'/en/os' }, 'SAIMÔR OS – Der Faden bleibt', 'Ein ruhiger Arbeitsraum, in dem der Zusammenhang bleibt, auch wenn du kurz weg bist.');
export default function Page(){return <OsWorkspacePage locale="de"/>}
