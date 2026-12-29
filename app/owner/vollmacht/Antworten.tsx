'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Frage from '@/components/vollmacht/Frage';
import { entscheideAction, lerneAction } from './actions';

export function Antworten({ id, ...f }: { id: string } & Omit<React.ComponentProps<typeof Frage>, 'onAntwort'>) {
  const router = useRouter();
  return <Frage {...f} onAntwort={async (w) => { const r = await entscheideAction(id, w !== '', w || undefined); if (!r.fehler) router.refresh(); return r; }} />;
}
export function Lernen({ id, schluessel, ja }: { id: string; schluessel: string; ja: string }) {
  const router = useRouter();
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  async function sag(antwort: boolean) {
    setLaeuft(true); setFehler('');
    try { const r = await lerneAction(id, schluessel, antwort); if (r.fehler) setFehler(r.fehler); else router.refresh(); } catch { setFehler('Das hat nicht geklappt. Versuch es gleich noch einmal.'); }
    setLaeuft(false);
  }
  return (
    <div className="wahl">
      <button type="button" disabled={laeuft} onClick={() => sag(true)}>{ja}</button>
      <button type="button" className="hell" disabled={laeuft} onClick={() => sag(false)}>Nein, weiter fragen</button>
      <p className="fehler" role="alert">{fehler}</p>
    </div>
  );
}
