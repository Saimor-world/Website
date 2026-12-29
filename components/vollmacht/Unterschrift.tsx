'use client';

import { useRef, useState } from 'react';

const B = 340, H = 130;
/** Zeigt eine gespeicherte Unterschrift: gezeichnet oder getippt. */
export function Schrift({ wert }: { wert: string }) {
  if (wert.startsWith('name:')) return <span className="schrift getippt">{wert.slice(5)}</span>;
  return <svg className="schrift" viewBox={`0 0 ${B} ${H}`} role="img" aria-label="Unterschrift"><path d={wert.slice(5)} /></svg>;
}

/** Mit dem Finger oder der Maus unterschreiben, oder den Namen tippen. */
export default function Unterschrift({ titel = 'Hier unterschreiben', onWert }: { titel?: string; onWert: (wert: string) => void }) {
  const [tippen, setTippen] = useState(false);
  const [pfad, setPfad] = useState('');
  const aktuell = useRef('');
  const malt = useRef(false);
  const punkt = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return `${((e.clientX - r.left) / r.width * B).toFixed(1)} ${((e.clientY - r.top) / r.height * H).toFixed(1)}`.replace(/-/g, '');
  };
  const setz = (p: string) => { aktuell.current = p; setPfad(p); };
  function start(e: React.PointerEvent<SVGSVGElement>) { e.currentTarget.setPointerCapture(e.pointerId); malt.current = true; setz(`${aktuell.current}M${punkt(e)}`); }
  function zieh(e: React.PointerEvent<SVGSVGElement>) { if (malt.current && aktuell.current.length < 7900) setz(`${aktuell.current}L${punkt(e)}`); }
  function ende() { if (!malt.current) return; malt.current = false; onWert(aktuell.current.length > 60 ? `pfad:${aktuell.current}` : ''); }
  function wechsel() { setTippen(!tippen); setz(''); onWert(''); }
  return (
    <div className="unterschrift">
      {tippen ? (
        <label>Dein Name<input autoFocus autoComplete="name" maxLength={80} onChange={(e) => onWert(e.target.value.trim().length > 1 ? `name:${e.target.value.trim()}` : '')} /></label>
      ) : (
        <div className="malen"><span>{titel}</span>
          <svg viewBox={`0 0 ${B} ${H}`} aria-hidden="true" onPointerDown={start} onPointerMove={zieh} onPointerUp={ende} onPointerCancel={ende}><path className="linie" d={`M0 ${H - 14}H${B}`} /><path d={pfad} /></svg>
        </div>
      )}
      <p><button type="button" className="still" onClick={wechsel}>{tippen ? 'Lieber zeichnen' : 'Lieber den Namen tippen'}</button>{pfad && <button type="button" className="still" onClick={() => { setz(''); onWert(''); }}>Noch mal</button>}</p>
    </div>
  );
}
