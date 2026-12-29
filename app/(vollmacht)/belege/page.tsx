import { ProbeBeleg } from '@/components/vollmacht/Proben';
import Seite, { kopf } from '@/components/vollmacht/Seite';

export const metadata = kopf('belege');
export default function Page() { return <Seite name="belege"><ProbeBeleg /></Seite>; }
