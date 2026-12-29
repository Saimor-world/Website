import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { euro, marktOffen, type Stand } from '@/lib/domain-markt';
import { HINWEISE, alleAngebote, aufraeumen } from '@/lib/domain-markt-server';
import { GEPRUEFT, GRUPPEN, ablauf } from './adressen';
import { abbrechenAction, ablehnenAction, weiterAction, zusagenAction } from './actions';
import Knopf from './Knopf';
import './xyz.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: { absolute: 'Meine .xyz' }, robots: { index: false, follow: false, noarchive: true } };

type Angebot = Awaited<ReturnType<typeof alleAngebote>>[number];
const KNOPF: Partial<Record<Stand, string>> = { zugesagt: 'Geld liegt dort', bezahlt: 'Ist übergeben', uebergeben: 'Geld ist bei mir' };
const WORT: Partial<Record<Stand, string>> = {
  bezahlt: 'Jetzt die Adresse bei Porkbun übergeben.',
  uebergeben: 'Übergeben. Der Käufer schaut nach, dann zahlt Escrow.com dich aus.',
  fertig: 'Verkauft, Geld ist da.', abgelehnt: 'Abgelehnt.', abgebrochen: 'Abgebrochen.',
};
const tag = (s: string) => s.split('-').reverse().join('.');

function zusageMail(a: Angebot) {
  const text = `Hallo,\n\ndein Angebot über ${euro(a.price)} für ${a.domain}.xyz nehmen wir an.\n\nBezahlt wird über den Treuhänder Escrow.com. Du bekommst von dort eine Mail. Hier siehst du, wie weit es ist:\nhttps://www.saimor.world/markt/angebot/${a.id}\n\nViele Grüße\nSAIMÔR`;
  return `mailto:${encodeURIComponent(a.email).replace('%40', '@')}?subject=${encodeURIComponent(`${a.domain}.xyz`)}&body=${encodeURIComponent(text)}`;
}

function Zeile({ a }: { a: Angebot }) {
  const stand = a.status as Stand;
  return (
    <li>
      <strong>{euro(a.price)}</strong>
      <div>
        <h3>{a.domain}.xyz</h3>
        {a.idea && <p>„{a.idea}“</p>}
        <p className="leise">Von {a.email}</p>
        {stand === 'zugesagt' && <>
          <p>1. Sag dem Käufer Bescheid: <a href={zusageMail(a)}>Mail vorbereiten</a>.</p>
          <p>2. Leg den Verkauf bei <a href="https://www.escrow.com" target="_blank" rel="noopener noreferrer">Escrow.com</a> an: {euro(a.price)}, die Gebühr von etwa {euro(a.fee)} zahlt der Käufer.</p>
          <p>3. Übergib erst, wenn du das Geld dort in deinem Konto siehst. Mails können gefälscht sein.</p>
        </>}
        {WORT[stand] && <p>{WORT[stand]}</p>}
      </div>
      <div className="tun">
        {stand === 'offen' && <>
          <form action={zusagenAction}><input type="hidden" name="id" value={a.id} /><Knopf>Zusagen</Knopf></form>
          <form action={ablehnenAction}><input type="hidden" name="id" value={a.id} /><Knopf hell>Ablehnen</Knopf></form>
        </>}
        {KNOPF[stand] && <>
          <form action={weiterAction}><input type="hidden" name="id" value={a.id} /><input type="hidden" name="von" value={stand} /><Knopf>{KNOPF[stand]}</Knopf></form>
          <details><summary>Abbrechen</summary><form action={abbrechenAction}><input type="hidden" name="id" value={a.id} /><Knopf hell>Wirklich abbrechen</Knopf></form></details>
        </>}
      </div>
    </li>
  );
}

export default async function MeineXyz({ searchParams }: { searchParams: Promise<{ hinweis?: string }> }) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== 'owner') redirect('/login?callbackUrl=/owner/xyz');
  await aufraeumen();
  const [{ hinweis }, angebote, enden] = await Promise.all([
    searchParams, alleAngebote(), Promise.all(GRUPPEN.flatMap((g) => g.adressen).map((x) => ablauf(x.name))),
  ]);
  const offen = angebote.filter((a) => a.status === 'offen');
  const bekannt = enden.filter((e): e is string => Boolean(e)).sort();
  const gleich = bekannt.length === enden.length && bekannt[0] === bekannt[bekannt.length - 1];
  return (
    <div className="mxyz">
      <header>
        <p className="oben"><Link href="/owner">Owner</Link></p>
        <h1>{offen.length === 1 ? `Jemand will ${offen[0].domain}.xyz.` : offen.length ? `${offen.length} Angebote warten auf dich.` : 'Zwei deiner Adressen sind gerade dran.'}</h1>
        <p>{gleich ? `Alle zwölf laufen bis ${tag(bekannt[0])}.` : bekannt.length ? `Die nächste läuft am ${tag(bekannt[0])} ab.` : 'Das Domain-Register antwortet gerade nicht.'} {marktOffen() ? 'Der Markt ist offen.' : 'Der Markt ist noch zu, niemand kann bieten.'}</p>
      </header>
      {hinweis && Object.hasOwn(HINWEISE, hinweis) && <p className="hinweis" role="alert">{HINWEISE[hinweis as keyof typeof HINWEISE]}</p>}
      {angebote.length > 0 && <section className="angebote"><h2>Angebote</h2><ul>{angebote.map((a) => <Zeile key={a.id} a={a} />)}</ul></section>}
      {GRUPPEN.map((g) => (
        <section key={g.titel} className={g.gross ? 'jetzt' : ''}><h2>{g.titel}</h2><ul>
          {g.adressen.map((x) => (
            <li key={x.name}>
              <i style={{ background: x.farbe }} />
              <h3><a href={`https://${x.name}.xyz/`}>{x.name}.xyz</a></h3>
              <p>{x.warum}{x.quelle && <> <a href={x.quelle[1]} target="_blank" rel="noopener noreferrer">{x.quelle[0]}</a></>}</p>
            </li>
          ))}
        </ul></section>
      ))}
      <footer><p>Die Einteilung ist ein Vorschlag von Claude, Stand {GEPRUEFT}.</p><p><a href="/xyz">Zum Schaufenster</a>{marktOffen() && <> · <Link href="/markt">Zum Markt</Link></>}</p></footer>
    </div>
  );
}
