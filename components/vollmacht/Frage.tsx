'use client';

import { useState } from 'react';
import { euro } from '@/lib/vollmacht';
import Unterschrift from './Unterschrift';

/** Eine Frage des Helfers. Unterschreiben heißt Ja, sonst passiert nichts. */
export default function Frage({ wer, was, cent, bei, tat, grund, regel, onAntwort }: {
  wer: string; was: string; cent: number | null; bei?: string | null; tat?: string; grund?: string | null; regel: string;
  onAntwort: (unterschrift: string) => Promise<{ fehler?: string }>;
}) {
  const [schrift, setSchrift] = useState('');
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  async function sag(w: string) {
    setLaeuft(true); setFehler('');
    try { const r = await onAntwort(w); if (r.fehler) setFehler(r.fehler); } catch { setFehler('Das hat nicht geklappt. Versuch es gleich noch einmal.'); }
    setLaeuft(false);
  }
  return (
    <article className="frage">
      <p>{wer} fragt</p>
      <h1 className="h2">{was}</h1>
      {cent !== null && <p className="preis">{euro(cent)}</p>}
      <p className="warum">{bei && <>{tat ? `${tat} bei` : 'Bei'} {bei}. </>}{regel}</p>
      {grund && <p className="warum zitat">„{grund}“</p>}
      <Unterschrift titel="Zum Erlauben unterschreiben" onWert={(w) => { setSchrift(w); setFehler(''); }} />
      {schrift && <button type="button" disabled={laeuft} onClick={() => sag(schrift)}>Erlauben</button>}
      <button type="button" className="nein" disabled={laeuft} onClick={() => sag('')}>Nein, nicht machen</button>
      <p className="fehler" role="alert">{fehler}</p>
    </article>
  );
}
