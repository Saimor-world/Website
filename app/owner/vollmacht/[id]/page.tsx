import { notFound } from 'next/navigation';
import Knopf from '@/app/owner/xyz/Knopf';
import { Schrift } from '@/components/vollmacht/Unterschrift';
import { lesbar, satz, tag } from '@/lib/vollmacht';
import { regelnVon, vollmacht } from '@/lib/vollmacht-server';
import Erteilen, { NeuerSchluessel } from '../Erteilen';
import Rahmen from '../Rahmen';
import { beendeAction } from '../actions';
import { uhr } from '../daten';
import { inhaber } from '../wer';

export const dynamic = 'force-dynamic';
export default async function EineVollmacht({ params }: { params: Promise<{ id: string }> }) {
  const mail = await inhaber();
  const m = await vollmacht(mail, (await params).id);
  if (!m) notFound();
  if (m.revokedAt) return (
    <Rahmen farbe="lila"><div className="blatt"><h2>Vollmacht für {m.helper}</h2><p>Beendet am {uhr(m.revokedAt)}. {m.helper} {m.kind === 'mora' ? 'fragt dich seitdem wieder bei allem.' : 'bekommt seitdem auf alles ein Nein.'}</p>
      <ul>{regelnVon(m).map((r, i) => <li key={i}>{{ allein: 'Allein', fragen: 'Erst fragen', nie: 'Nie' }[r.art]}: {satz(r)}</li>)}</ul><Schrift wert={m.signature} /></div></Rahmen>
  );
  return (
    <Rahmen farbe="lila">
      {m.validUntil < tag() && <p className="satz">Abgelaufen am {lesbar(m.validUntil)}. Wähl ein neues Datum und unterschreib, dann gilt sie wieder.</p>}
      <Erteilen fuer={m.kind === 'mora' ? 'mora' : 'helfer'} key={m.updatedAt.getTime()} id={m.id} heute={tag()} unterschrift={m.signature} start={{ helfer: m.helper, gueltig: m.validUntil, regeln: regelnVon(m) }} />
      <div className="mehr">
        <NeuerSchluessel mora={m.kind === 'mora'} id={m.id} helfer={m.helper} />
        <details><summary>Vollmacht beenden</summary><p>{m.kind === 'mora' ? `${m.helper} fragt dich dann sofort wieder bei allem.` : `${m.helper} bekommt dann sofort auf alles ein Nein, auch auf schon Erlaubtes.`} Das lässt sich nicht zurücknehmen.</p><form action={beendeAction}><input type="hidden" name="id" value={m.id} /><Knopf>Jetzt beenden</Knopf></form></details>
      </div>
    </Rahmen>
  );
}
