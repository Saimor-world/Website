import { euro, type Stand } from '@/lib/vollmacht';

export interface BelegDaten { id: string; helfer: string; was: string; bei: string | null; cent: number | null; bezahlt: number | null; ergebnis: string | null; ref: string | null; regel: string; grund: string | null; stand: Stand; mensch: boolean; wann: string; entschieden: string | null }
const WORT: Record<Stand, string> = { offen: 'wartet auf dich', erlaubt: 'erlaubt, noch nicht erledigt', abgelehnt: 'abgelehnt', verboten: 'verboten', verfallen: 'Frist vorbei, nichts gemeldet', erledigt: 'erledigt' };
const istLink = (s: string) => /^https:\/\/[^\s]+$/.test(s);

export default function Beleg({ b, du = 'dir' }: { b: BelegDaten; du?: string }) {
  const betrag = b.bezahlt ?? b.cent;
  const teurer = b.bezahlt !== null && b.cent !== null && b.bezahlt > b.cent;
  const nichtErlaubt = b.stand === 'verboten' || b.stand === 'abgelehnt';
  return (
    <article className="zettel">
      <h3>{b.bei || b.helfer}</h3>
      <p>{b.wann}</p>
      <hr />
      <p>{b.was}</p>
      {betrag !== null && <p className="summe"><span>{b.bezahlt !== null ? 'Bezahlt' : 'Betrag'}</span><b>{euro(betrag)}</b></p>}
      {teurer && <p className="achtung">Teurer als erlaubt. Erlaubt waren {euro(b.cent!)}.</p>}
      <hr />
      <dl>
        <dt>Stand</dt><dd>{WORT[b.stand]}</dd>
        {b.ergebnis && <><dt>Ergebnis laut {b.helfer}</dt><dd>{b.ergebnis}</dd></>}
        {b.ref && <><dt>Rechnung</dt><dd>{istLink(b.ref) ? <a href={b.ref} target="_blank" rel="noopener noreferrer nofollow">{new URL(b.ref).hostname}</a> : b.ref}</dd></>}
        {b.stand !== 'offen' && (nichtErlaubt || b.entschieden) && <><dt>{nichtErlaubt ? 'Abgelehnt von' : 'Erlaubt von'}</dt><dd>{b.mensch ? `${du}, ${b.entschieden}` : 'deiner Vollmacht'}</dd></>}
        <dt>{b.mensch || b.stand === 'offen' ? 'Warum gefragt' : 'Regel'}</dt><dd>{b.regel}</dd>
      </dl>
    </article>
  );
}
