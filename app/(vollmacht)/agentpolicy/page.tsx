import { ProbeSchranke } from '@/components/vollmacht/Proben';
import Seite, { kopf } from '@/components/vollmacht/Seite';

export const metadata = kopf('agentpolicy');
export default function Page() { return <Seite name="agentpolicy"><ProbeSchranke /></Seite>; }
