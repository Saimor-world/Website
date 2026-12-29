import { euro, type Stand } from '@/lib/vollmacht';

export interface BelegDaten { id: string; helfer: string; was: string; bei: string | null; cent: number | null; bezahlt: number | null; ergebnis: string | null; ref: string | null; regel: string; stand: Stand; mensch: boolean; ort?: string; wann: string; entschieden: string | null }
const WORT: Record<Stand, string> = { im_os_fragen: 'gefragt', offen: 'wartet auf dich', erlaubt: 'erlaubt, noch nicht gemeldet', abgelehnt: 'abgelehnt', verboten: 'verboten', verfallen: 'Frist vorbei, nichts gemeldet', erledigt: 'erledigt' };
const istLink = (s: string) => /^https:\/\/[^\s]+$/.test(s);
const kasse = (c: number) => (c / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, useGrouping: true });

export default function Beleg({ b }: { b: BelegDaten }) {
  const betrag = b.bezahlt ?? b.cent;
  const teurer = b.bezahlt !== null && b.cent !== null && b.bezahlt > b.cent;
  const nein = b.stand === 'verboten' || b.stand === 'abgelehnt';
  return (
    <article className={`zettel${nein ? ' nichts' : ''}`}>
      <h3>{b.bei || b.helfer}</h3>
      <p>{b.wann}</p>
      <hr />
      <p>{b.was}</p>
      {b.ergebnis && <p>{b.ergebnis}</p>}
      {b.ref && <p>{istLink(b.ref) ? <a href={b.ref} target="_blank" rel="noopener noreferrer nofollow">Rechnung bei {new URL(b.ref).hostname}</a> : `Rechnung ${b.ref}`}</p>}
      {betrag !== null && <><hr /><p className="summe"><span>{b.bezahlt !== null ? 'Bezahlt' : 'Betrag'}</span><span>{kasse(betrag)}&nbsp;€</span></p>{teurer && <p className="achtung">Erlaubt waren nur {euro(b.cent!)}.</p>}</>}
      <hr />
      <dl>
        {b.stand !== 'erledigt' && <><dt>Stand</dt><dd>{WORT[b.stand]}</dd></>}
        {b.bei && <><dt>Angefragt von</dt><dd>{b.helfer}</dd></>}
        {b.entschieden && <><dt>{nein ? 'Abgelehnt von' : 'Erlaubt von'}</dt><dd>{b.mensch ? `dir${b.ort ? ` ${b.ort}` : ''}, ${b.entschieden}` : 'deiner Vollmacht'}</dd></>}
        <dt>{b.mensch || b.stand === 'offen' ? 'Warum gefragt' : 'Regel'}</dt><dd>{b.regel}</dd>
      </dl>
      {nein && <strong className="stempel" aria-hidden="true">Nein</strong>}
    </article>
  );
}
