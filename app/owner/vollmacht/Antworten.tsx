'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Unterschrift from '@/components/vollmacht/Unterschrift';
import { entscheideAction, lerneAction } from './actions';

function useTun() {
  const router = useRouter();
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  async function tun(was: () => Promise<{ fehler?: string }>) {
    setLaeuft(true); setFehler('');
    try { const r = await was(); if (r.fehler) setFehler(r.fehler); else router.refresh(); } catch { setFehler('Das hat nicht geklappt. Versuch es gleich noch einmal.'); }
    setLaeuft(false);
  }
  return { fehler, laeuft, tun, setFehler };
}
export function Antworten({ id }: { id: string }) {
  const [schrift, setSchrift] = useState('');
  const { fehler, laeuft, tun, setFehler } = useTun();
  return (
    <div className="antworten">
      <Unterschrift titel="Zum Erlauben unterschreiben" onWert={(w) => { setSchrift(w); setFehler(''); }} />
      <button type="button" disabled={laeuft} onClick={() => (schrift ? tun(() => entscheideAction(id, true, schrift)) : setFehler('Unterschreib erst im Feld darüber.'))}>Erlauben</button>
      <button type="button" className="hell" disabled={laeuft} onClick={() => tun(() => entscheideAction(id, false))}>Nein, nicht machen</button>
      <p className="fehler" role="alert">{fehler}</p>
    </div>
  );
}
export function Lernen({ id, schluessel, ja }: { id: string; schluessel: string; ja: string }) {
  const { fehler, laeuft, tun } = useTun();
  return (
    <div className="wahl">
      <button type="button" disabled={laeuft} onClick={() => tun(() => lerneAction(id, schluessel, true))}>{ja}</button>
      <button type="button" className="hell" disabled={laeuft} onClick={() => tun(() => lerneAction(id, schluessel, false))}>Nein, weiter fragen</button>
      <p className="fehler" role="alert">{fehler}</p>
    </div>
  );
}
