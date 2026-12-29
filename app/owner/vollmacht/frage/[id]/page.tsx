import Link from 'next/link';
import { notFound } from 'next/navigation';
import Beleg from '@/components/vollmacht/Beleg';
import { Schrift } from '@/components/vollmacht/Unterschrift';
import { euro, stand } from '@/lib/vollmacht';
import { frage, gilt } from '@/lib/vollmacht-server';
import { Antworten } from '../../Antworten';
import Rahmen from '../../Rahmen';
import { alsBeleg } from '../../daten';
import { inhaber } from '../../wer';

export const dynamic = 'force-dynamic';
export default async function Frage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mail = await inhaber(/^[0-9a-f]{32}$/.test(id) ? `/owner/vollmacht/frage/${id}` : undefined);
  const f = await frage(mail, id);
  if (!f) notFound();
  if (stand(f) !== 'offen' || !gilt(f.mandate)) return (
    <Rahmen farbe="gelb"><div className="einzeln"><Beleg b={alsBeleg(f)} />{f.signature && <Schrift wert={f.signature} />}<p><Link href="/owner/vollmacht">Zur Übersicht</Link></p></div></Rahmen>
  );
  return (
    <Rahmen farbe="blau">
      <article className="frage">
        <p>{f.mandate.helper} fragt</p>
        <h1>{f.what}</h1>
        {f.cents !== null && <p className="preis">{euro(f.cents)}</p>}
        <dl>{f.partner && <><dt>Bei</dt><dd>{f.partner}</dd></>}<dt>Wofür</dt><dd>{f.action}</dd>{f.reason && <><dt>Grund laut {f.mandate.helper}</dt><dd>{f.reason}</dd></>}<dt>Warum du gefragt wirst</dt><dd>{f.rule}</dd></dl>
        <Antworten id={f.id} />
      </article>
    </Rahmen>
  );
}
