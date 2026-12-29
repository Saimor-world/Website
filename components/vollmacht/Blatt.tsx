'use client';

import { useState } from 'react';
import { euro, lesbar, type Art, type Regel } from '@/lib/vollmacht';
import Unterschrift, { Schrift, Siegel } from './Unterschrift';

export interface Inhalt { helfer: string; gueltig: string; regeln: Regel[] }
type Zeile = Regel & { id: number };
const TEILE: [Art, string, string][] = [['allein', 'Allein', 'Rechnungen verschicken'], ['fragen', 'Erst fragen', 'Rabatt geben'], ['nie', 'Nie', 'Kundendaten löschen']];
const beiEnter = (tun: () => void) => (e: React.KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); tun(); } };

/** Eine Zahl zum Überschreiben. Beim Tippen darf sie kurz leer sein. */
function Zahl({ wert, onWert, leer, ...p }: { wert?: number; onWert: (n?: number) => void; leer?: boolean } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  const [tippt, setTippt] = useState<string | null>(null);
  const s = tippt ?? String(wert ?? '');
  return <input {...p} inputMode="numeric" value={s} style={leer ? undefined : { width: `${Math.max(s.length, 1) + 0.25}ch` }} onFocus={(e) => e.target.select()} onBlur={() => setTippt(null)} onKeyDown={beiEnter(() => (document.activeElement as HTMLElement).blur())}
    onChange={(e) => { const t = e.target.value; if (!/^\d{0,6}$/.test(t)) return; setTippt(t); onWert(t === '' ? (leer ? undefined : 0) : Number(t)); }} />;
}

/** Das Blatt liest sich wie ein Brief. Was unterstrichen ist, lässt sich ändern. Ohne `speichern` ist es eine Probe. */
export default function Blatt({ start, unterschrift, heute, speichern, onRegeln, fest }: {
  /** Die Zeilen selbst stehen fest, nur ihr Platz lässt sich ändern: MÔRAs Blatt. */
  fest?: boolean;
  start: Inhalt; unterschrift?: string; heute?: string;
  speichern?: (b: Inhalt & { unterschrift: string }) => Promise<{ fehler?: string }>; onRegeln?: (r: Regel[]) => void;
}) {
  const [b, setB] = useState(() => ({ ...start, regeln: start.regeln.map((r, id): Zeile => ({ ...r, id })) }));
  const [auf, setAuf] = useState<number | 'name' | null>(null);
  const [neu, setNeu] = useState(!unterschrift);
  const [schrift, setSchrift] = useState('');
  const [feld, setFeld] = useState(0); // neue Nummer, leeres Unterschriftsfeld
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const setz = (x: Partial<typeof b>) => { const n = { ...b, ...x }; setB(n); setNeu(true); if (schrift) { setSchrift(''); setFeld(feld + 1); } // eine Unterschrift gilt nur für das, was beim Unterschreiben dastand
    onRegeln?.(n.regeln); };
  const regel = (id: number, x: Partial<Regel>) => setz({ regeln: b.regeln.map((r) => (r.id === id ? { ...r, ...x } : r)) });
  const raus = (id: number) => { setz({ regeln: b.regeln.filter((r) => r.id !== id) }); setAuf(null); };
  const zu = (r: Zeile) => (r.tat.trim() ? setAuf(null) : raus(r.id));
  const dazu = (art: Art) => { const id = Math.max(-1, ...b.regeln.map((r) => r.id)) + 1; setB({ ...b, regeln: [...b.regeln.filter((r) => r.tat.trim()), { id, tat: '', art }] }); setAuf(id); };

  async function ab(e: React.FormEvent) {
    e.preventDefault();
    if (!speichern) return;
    if (!schrift) { setFehler('Unterschreib noch, dann gilt das Blatt.'); return; }
    setLaeuft(true); setFehler('');
    try {
      const regeln = b.regeln.map(({ tat, art, bis, monat, nur }) => ({ tat, art, bis, monat, nur }));
      const r = await speichern({ helfer: b.helfer, gueltig: b.gueltig, regeln, unterschrift: schrift });
      if (r.fehler) setFehler(r.fehler);
    } catch { setFehler('Das hat nicht geklappt. Versuch es gleich noch einmal.'); }
    setLaeuft(false);
  }

  const wohin = (r: Zeile) => <div className="wohin" role="group" aria-label={`Wohin gehört „${r.tat}“?`}>{TEILE.map(([art, titel]) => <button type="button" key={art} aria-pressed={r.art === art} onClick={() => { regel(r.id, { art }); if (fest) setAuf(null); }}>{titel}</button>)}</div>;
  const zeile = (r: Zeile, titel: string, beispiel: string) => (auf === r.id ? (fest ? <div className="offen" key={r.id}><b>{r.tat}</b>{wohin(r)}</div> :
    <div className="offen" key={r.id}>
      <label>Was?<input autoFocus={!r.tat} placeholder={beispiel} maxLength={60} value={r.tat} onKeyDown={beiEnter(() => zu(r))} onChange={(e) => regel(r.id, { tat: e.target.value })} /></label>
      {r.art === 'allein' && <div className="paar"><label>Je Mal bis<span><Zahl leer placeholder="egal" wert={r.bis} onWert={(bis) => regel(r.id, { bis })} /> €</span></label><label>Im Monat bis<span><Zahl leer placeholder="egal" wert={r.monat} onWert={(monat) => regel(r.id, { monat })} /> €</span></label></div>}
      {wohin(r)}
      <label>Nur bei<input placeholder="egal wem" maxLength={80} value={r.nur ?? ''} onKeyDown={beiEnter(() => zu(r))} onChange={(e) => regel(r.id, { nur: e.target.value || undefined })} /></label>
      <p><button type="button" className="klein" onClick={() => zu(r)}>Fertig</button><button type="button" className="still" onClick={() => raus(r.id)}>Streichen</button></p>
    </div>
  ) : (
    <p className="zeile" key={r.id}>
      <button type="button" className="wort" aria-label={`${titel}: ${r.tat} ändern`} onClick={() => setAuf(r.id)}>{r.tat || '…'}</button>{r.nur && ` bei ${r.nur}`}
      {r.bis !== undefined && <> bis <span className="zahl"><Zahl aria-label={`${r.tat}: je Mal bis Euro`} wert={r.bis} onWert={(bis) => regel(r.id, { bis })} />&nbsp;€</span></>}
      {r.monat !== undefined && <small>höchstens {euro(r.monat * 100)} im Monat</small>}
    </p>
  ));
  const grenzen = b.regeln.filter((r) => r.art === 'allein' && r.bis !== undefined && r.tat.trim());
  const gilt = neu ? schrift : unterschrift;
  return (
    <form className="blatt" onSubmit={ab} noValidate>
      <h2>Vollmacht für {fest ? b.helfer : auf === 'name'
        ? <input autoFocus aria-label="Name des Helfers" maxLength={40} size={Math.max(b.helfer.length, 4)} value={b.helfer} onChange={(e) => setz({ helfer: e.target.value })} onBlur={() => b.helfer.trim() && setAuf(null)} onKeyDown={beiEnter(() => b.helfer.trim() && setAuf(null))} />
        : <button type="button" className="wort" aria-label={`Name ${b.helfer} ändern`} onClick={() => setAuf('name')}>{b.helfer}</button>}</h2>
      {TEILE.map(([art, titel, beispiel]) => (
        <section className="teil" key={art} aria-label={titel}>
          <h3>{titel}</h3>
          <div>
            {b.regeln.filter((r) => r.art === art).map((r) => zeile(r, titel, beispiel))}
            {art === 'fragen' && grenzen.map((r) => <p className="zeile fest" key={r.id}>{r.tat}{r.nur && ` bei ${r.nur}`} über {euro(r.bis! * 100)}</p>)}
            {art === 'fragen' && <p className="zeile fest">Alles, was hier nicht steht</p>}
            {art === 'nie' && <p className="zeile fest">Diese Vollmacht ändern</p>}
          </div>
          {!fest && !b.regeln.some((r) => r.art === art && r.id === auf) && <button type="button" className="plus" aria-label={`${titel}: Zeile dazu`} title="Zeile dazu" onClick={() => dazu(art)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg></button>}
        </section>
      ))}
      <div className="unten">
        <div>
          {neu ? <Unterschrift key={feld} titel={unterschrift ? 'Änderung unterschreiben' : 'Hier unterschreiben'} onWert={(w) => { setSchrift(w); setFehler(''); }} /> : unterschrift && <Schrift wert={unterschrift} />}
          <p className="gilt">Gilt bis <label><span aria-hidden="true">{b.gueltig ? lesbar(b.gueltig) : 'Datum wählen'}</span><input type="date" aria-label="Gilt bis" min={heute} value={b.gueltig} onClick={(e) => { try { e.currentTarget.showPicker(); } catch { /* ältere Browser öffnen den Kalender selbst */ } }} onChange={(e) => e.target.value && setz({ gueltig: e.target.value })} /></label></p>
        </div>
        {gilt && <Siegel />}
      </div>
      {speichern && neu && <button type="submit" disabled={laeuft}>{laeuft ? 'Speichere …' : unterschrift ? 'Neue Fassung gelten lassen' : 'Vollmacht erteilen'}</button>}
      <p className="fehler" role="alert">{fehler}</p>
    </form>
  );
}
