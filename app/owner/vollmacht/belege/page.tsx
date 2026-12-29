import Link from 'next/link';
import Beleg from '@/components/vollmacht/Beleg';
import { belege } from '@/lib/vollmacht-server';
import Rahmen from '../Rahmen';
import { alsBeleg } from '../daten';
import { inhaber } from '../wer';

export const dynamic = 'force-dynamic';
const SEITE = 40;
export default async function Belege({ searchParams }: { searchParams: Promise<{ vor?: string }> }) {
  const mail = await inhaber('/owner/vollmacht/belege');
  const vor = Number((await searchParams).vor);
  const alle = await belege(mail, vor > 0 && vor < 8e15 ? new Date(vor) : undefined, SEITE);
  return (
    <Rahmen farbe="gelb" hier="belege">
      <h1>{alle.length ? 'Was deine KI getan hat.' : 'Noch keine Belege.'}</h1>
      <p className="satz">{alle.length ? 'Und wer es erlaubt hat. Auch, was sie nicht durfte, steht hier.' : 'Sobald dein Helfer das erste Mal fragt, steht es hier.'}</p>
      <div className="zettelwand">{alle.map((r) => <Beleg key={r.id} b={alsBeleg(r)} />)}</div>
      {alle.length === SEITE && <p><Link href={`/owner/vollmacht/belege?vor=${alle[SEITE - 1].createdAt.getTime()}`}>Ältere Belege</Link></p>}
    </Rahmen>
  );
}
