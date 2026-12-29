'use client';

import { useState } from 'react';
import type { Art, Regel } from '@/lib/vollmacht';
import Unterschrift, { Schrift } from './Unterschrift';

export interface Inhalt { helfer: string; gueltig: string; regeln: Regel[] }
const TEILE: [Art, string, string][] = [['allein', 'Allein', 'Termine bestätigen'], ['fragen', 'Erst fragen', 'Mail an neue Kunden'], ['nie', 'Nie', 'Verträge abschließen']];
const Feld = ({ breite, ...p }: { breite: number } & React.InputHTMLAttributes<HTMLInputElement>) => <input {...p} style={{ width: `${breite + 1}ch` }} />;

/** Das Blatt ist zugleich das Formular: Was unterstrichen ist, lässt sich ändern. Ohne `speichern` ist es eine Probe. */
export default function Blatt({ start, unterschrift, heute, speichern, onRegeln }: {
  start: Inhalt; unterschrift?: string; heute?: string;
  speichern?: (b: Inhalt & { unterschrift: string }) => Promise<{ fehler?: string }>; onRegeln?: (r: Regel[]) => void;
}) {
  const [b, setB] = useState(() => ({ ...start, regeln: start.regeln.map((r, id) => ({ ...r, id })) }));
  const [offen, setOffen] = useState<number[]>([]); // Zeilen, bei denen die leeren Grenzen gezeigt werden
  const [neu, setNeu] = useState(!unterschrift);
  const [schrift, setSchrift] = useState('');
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const setz = (x: Partial<typeof b>) => { const n = { ...b, ...x }; setB(n); setNeu(true); onRegeln?.(n.regeln); };
  const regel = (id: number, x: Partial<Regel>) => setz({ regeln: b.regeln.map((r) => (r.id === id ? { ...r, ...x } : r)) });
  const zahl = (s: string) => (/^\d{1,7}$/.test(s) ? Number(s) : undefined);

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
  return (
    <form className="blatt" onSubmit={ab} noValidate>
      <h2>Vollmacht für <Feld breite={Math.max(b.helfer.length, 5)} aria-label="Name des Helfers" maxLength={40} value={b.helfer} onChange={(e) => setz({ helfer: e.target.value })} /></h2>
      <p>von dir</p>
      {TEILE.map(([art, titel, beispiel]) => (
        <fieldset key={art}>
          <legend>{titel}</legend>
          <div>
            {b.regeln.filter((r) => r.art === art).map((r) => (
              <div className="regel" key={r.id}>
                <Feld breite={Math.max(r.tat.length, beispiel.length)} aria-label={`${titel}: was`} placeholder={beispiel} maxLength={60} value={r.tat} onChange={(e) => regel(r.id, { tat: e.target.value })} />
                <button type="button" className="weg" aria-label={`${r.tat || 'Zeile'} streichen`} onClick={() => setz({ regeln: b.regeln.filter((x) => x.id !== r.id) })}>×</button>
                {art === 'allein' && !offen.includes(r.id) && r.bis === undefined && r.monat === undefined && !r.nur
                  ? <button type="button" className="still" onClick={() => setOffen([...offen, r.id])}>Grenze setzen</button>
                  : (art === 'allein' || r.nur) && <p>
                  {art === 'allein' && <><label>je Mal bis <Feld breite={5} inputMode="numeric" placeholder="egal" value={r.bis ?? ''} onFocus={() => setOffen((o) => [...new Set([...o, r.id])])} onChange={(e) => regel(r.id, { bis: zahl(e.target.value) })} /> €</label>
                    <label>im Monat bis <Feld breite={5} inputMode="numeric" placeholder="egal" value={r.monat ?? ''} onFocus={() => setOffen((o) => [...new Set([...o, r.id])])} onChange={(e) => regel(r.id, { monat: zahl(e.target.value) })} /> €</label></>}
                  <label>nur bei <Feld breite={Math.max(r.nur?.length ?? 0, 5)} placeholder="allen" maxLength={80} value={r.nur ?? ''} onFocus={() => setOffen((o) => [...new Set([...o, r.id])])} onChange={(e) => regel(r.id, { nur: e.target.value || undefined })} /></label>
                </p>}
              </div>
            ))}
            {art === 'fragen' && <p className="fest">Alles über einer Grenze und alles, was hier nicht steht</p>}
            <button type="button" className="still" onClick={() => setz({ regeln: [...b.regeln, { id: Math.max(-1, ...b.regeln.map((r) => r.id)) + 1, tat: '', art }] })}>Zeile dazu</button>
          </div>
        </fieldset>
      ))}
      <p className="gilt"><label>Gilt bis <input type="date" min={heute} value={b.gueltig} onChange={(e) => setz({ gueltig: e.target.value })} /></label></p>
      {speichern && (neu ? <>
        <Unterschrift titel={unterschrift ? 'Änderung unterschreiben' : 'Hier unterschreiben'} onWert={(w) => { setSchrift(w); setFehler(''); }} />
        <button type="submit" disabled={laeuft}>{laeuft ? 'Speichere …' : unterschrift ? 'Neue Fassung gelten lassen' : 'Vollmacht erteilen'}</button>
      </> : unterschrift && <Schrift wert={unterschrift} />)}
      <p className="fehler" role="alert">{fehler}</p>
    </form>
  );
}
