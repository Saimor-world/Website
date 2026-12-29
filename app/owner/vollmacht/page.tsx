import Link from 'next/link';
import { euro, lesbar, satz } from '@/lib/vollmacht';
import { belege, gilt, offene, regelnVon, vollmachten, vorschlagFuer } from '@/lib/vollmacht-server';
import Beleg from '@/components/vollmacht/Beleg';
import { Schrift, Siegel } from '@/components/vollmacht/Unterschrift';
import { Lernen } from './Antworten';
import Rahmen from './Rahmen';
import { alsBeleg, uhr } from './daten';
import { inhaber } from './wer';

export const dynamic = 'force-dynamic';

export default async function Uebersicht() {
  const mail = await inhaber();
  const [alle, fragen, letzte] = await Promise.all([vollmachten(mail), offene(mail), belege(mail, undefined, 3, true)]);
  const laufend = alle.filter(gilt), vorbei = alle.filter((m) => !gilt(m));
  const vorschlaege = (await Promise.all(laufend.map(async (m) => ({ m, v: await vorschlagFuer(m) })))).filter((x) => x.v);
  return (
    <Rahmen hier="uebersicht">
      <h1>{fragen.length === 1 ? `${fragen[0].mandate.helper} fragt dich etwas.` : fragen.length ? `${fragen.length} Fragen warten auf dich.` : alle.length ? 'Gerade wartet nichts auf dich.' : 'Was darf deine KI allein?'}</h1>
      {!alle.length && <p className="satz">Schreib es auf ein Blatt. Alles andere muss sie dich fragen, und zu allem gibt es einen Beleg.</p>}
      {fragen.length > 0 && <ul className="wartend">{fragen.map((f) => (
        <li key={f.id}><Link href={`/owner/vollmacht/frage/${f.id}`}><span><b>{f.what}</b>{f.partner ? `${f.partner}, ` : ''}{uhr(f.createdAt)}</span>{f.cents !== null && <strong>{euro(f.cents)}</strong>}</Link></li>
      ))}</ul>}
      {vorschlaege.map(({ m, v }) => (
        <section className="lernen" key={m.id + v!.schluessel}>
          <h2>„{v!.regel.tat}“{v!.regel.nur && ` bei ${v!.regel.nur}`}: {v!.mal}-mal erlaubt. Darf {m.helper} das künftig allein?</h2>
          {v!.regel.monat !== undefined && <p>Höchstens {euro(v!.regel.monat * 100)} im Monat, so viel war es bisher auch.</p>}
          <Lernen id={m.id} schluessel={v!.schluessel} ja={v!.regel.bis === undefined ? 'Ja, ohne Frage' : `Ja, bis ${euro(v!.regel.bis * 100)} je Mal`} />
        </section>
      ))}
      <section>
        <ul className="blaetter">
          {laufend.map((m) => (
            <li key={m.id}><Link href={`/owner/vollmacht/${m.id}`}><div className="papier"><h2>{m.helper}</h2>
              {regelnVon(m).filter((r) => r.art === 'allein').slice(0, 3).map((r, i) => <p key={i}>{satz(r)}</p>)}
              <div><Schrift wert={m.signature} /><Siegel /></div></div><small>Gilt bis {lesbar(m.validUntil)}</small></Link></li>
          ))}
          <li className="dazu"><Link href="/owner/vollmacht/neu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg>Neue Vollmacht</Link></li>
        </ul>
      </section>
      {letzte.length > 0 && <section className="gelb"><h2>Zuletzt</h2><div className="zettelwand">{letzte.map((r) => <Beleg key={r.id} b={alsBeleg(r)} />)}</div><p><Link href="/owner/vollmacht/belege">Alle Belege</Link></p></section>}
      {vorbei.length > 0 && <section><h2>Beendet</h2><ul className="vorbei">{vorbei.map((m) => <li key={m.id}><Link href={`/owner/vollmacht/${m.id}`}>{m.helper}</Link>, {m.revokedAt ? `beendet am ${uhr(m.revokedAt)}` : `abgelaufen am ${lesbar(m.validUntil)}`}</li>)}</ul></section>}
    </Rahmen>
  );
}
