'use client';

import { useRef, useState } from 'react';

const B = 340, H = 130;
/** Zeigt eine gespeicherte Unterschrift: gezeichnet oder getippt. */
export function Schrift({ wert }: { wert: string }) {
  if (wert.startsWith('name:')) return <span className="schrift getippt">{wert.slice(5)}</span>;
  // Nur der Ausschnitt mit Tinte, damit auch eine kleine Unterschrift gut sitzt.
  const z = (wert.match(/\d+(?:\.\d+)?/g) ?? ['0', '0']).map(Number), x = z.filter((_, i) => i % 2 === 0), y = z.filter((_, i) => i % 2 === 1);
  const [l, o] = [Math.min(...x) - 5, Math.min(...y) - 5];
  return <svg className="schrift" viewBox={`${l} ${o} ${Math.max(...x) + 5 - l} ${Math.max(...y) + 5 - o}`} preserveAspectRatio="xMinYMax meet" role="img" aria-label="Unterschrift"><path d={wert.slice(5)} /></svg>;
}
export function Siegel() {
  return <svg className="siegel" viewBox="0 0 150 176" aria-hidden="true"><path d="M46 104l-26 68 34-14 18 18 14-66zM104 104l26 68-34-14-18 18-14-66z" fill="#8d1f3a" /><circle cx="75" cy="70" r="64" fill="#c92b52" /><circle cx="75" cy="70" r="46" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="5" /><path d="M54 71l15 15 28-31" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** Mit dem Finger oder der Maus unterschreiben, oder den Namen tippen. */
export default function Unterschrift({ titel = 'Hier unterschreiben', onWert }: { titel?: string; onWert: (wert: string) => void }) {
  const [tippen, setTippen] = useState(false);
  const [pfad, setPfad] = useState('');
  const aktuell = useRef('');
  const malt = useRef(false);
  const punkt = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const in01 = (z: number) => Math.min(1, Math.max(0, z));
    return `${(in01((e.clientX - r.left) / r.width) * B).toFixed(1)} ${(in01((e.clientY - r.top) / r.height) * H).toFixed(1)}`;
  };
  const setz = (p: string) => { aktuell.current = p; setPfad(p); };
  function start(e: React.PointerEvent<SVGSVGElement>) { e.currentTarget.setPointerCapture(e.pointerId); malt.current = true; setz(`${aktuell.current}M${punkt(e)}`); }
  function zieh(e: React.PointerEvent<SVGSVGElement>) { if (malt.current && aktuell.current.length < 7900) setz(`${aktuell.current}L${punkt(e)}`); }
  function ende() { if (!malt.current) return; malt.current = false; onWert(aktuell.current.length > 60 ? `pfad:${aktuell.current}` : ''); }
  function wechsel() { setTippen(!tippen); setz(''); onWert(''); }
  return (
    <div className="unterschrift">
      <div className="feld">
        {tippen ? <label>Dein Name<input autoFocus autoComplete="name" maxLength={80} onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} onChange={(e) => onWert(e.target.value.trim().length > 1 ? `name:${e.target.value.trim()}` : '')} /></label>
          : <><span>{titel}</span><svg viewBox={`0 0 ${B} ${H}`} aria-hidden="true" onPointerDown={start} onPointerMove={zieh} onPointerUp={ende} onPointerCancel={ende}><path className="linie" d={`M0 ${H - 12}H${B}`} />{!pfad && <path className="linie" d={`M4 ${H - 38}l16 16m0-16l-16 16`} />}<path d={pfad} /></svg></>}
      </div>
      <p><button type="button" className="still" onClick={wechsel}>{tippen ? 'Lieber zeichnen' : 'Lieber tippen'}</button>{pfad && <button type="button" className="still" onClick={() => { setz(''); onWert(''); }}>Noch mal</button>}</p>
    </div>
  );
}
