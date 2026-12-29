import { ProbeFrage } from '@/components/vollmacht/Proben';
import Seite, { kopf } from '@/components/vollmacht/Seite';

export const metadata = kopf('cosigners');
export default function Page() { return <Seite name="cosigners"><ProbeFrage /></Seite>; }
