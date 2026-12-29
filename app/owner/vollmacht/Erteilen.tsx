'use client';

import { useState } from 'react';
import Blatt, { type Inhalt } from '@/components/vollmacht/Blatt';
import { schluesselAction, schreibeAction } from './actions';

const ORT = 'https://www.saimor.world/api/vollmacht/mcp';
function Kopieren({ text, children }: { text: string; children: React.ReactNode }) {
  const [da, setDa] = useState(false);
  return <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setDa(true); } catch { setDa(false); } }}>{da ? 'Kopiert' : children}</button>;
}
export function Schluessel({ wert, helfer }: { wert: string; helfer: string }) {
  const befehl = `claude mcp add --transport http vollmacht ${ORT} --header "Authorization: Bearer ${wert}"`;
  return (
    <section className="schluessel" aria-live="polite">
      <h2>Jetzt den Schlüssel übergeben</h2>
      <p>Damit fragt {helfer} bei dir an. Du siehst ihn nur dieses eine Mal. Wer ihn hat, kann in deinem Namen fragen, aber nie das Blatt ändern.</p>
      <p>Die Vollmacht hält nur Helfer auf, die auch fragen. Gib ihnen deshalb keine Bankdaten und keine Passwörter dazu.</p>
      <h3>Für Claude Code</h3>
      <code>{befehl}</code><Kopieren text={befehl}>Befehl kopieren</Kopieren>
      <h3>Für andere Helfer mit MCP-Anschluss</h3>
      <code>{ORT}</code><code>Authorization: Bearer {wert}</code><Kopieren text={wert}>Schlüssel kopieren</Kopieren>
      <p>Sag dem Helfer dazu: „Frag vor jedem Einkauf, jeder Zusage und jeder Mail nach außen erst bei der Vollmacht.“</p>
    </section>
  );
}
export default function Erteilen({ id, start, unterschrift, heute }: { id: string | null; start: Inhalt; unterschrift?: string; heute: string }) {
  const [neu, setNeu] = useState<{ id: string; schluessel: string; helfer: string } | null>(null);
  const [fassung, setFassung] = useState({ start, unterschrift, nr: 0 });
  if (neu) return <div className="fertig"><h1>Die Vollmacht gilt.</h1><Schluessel wert={neu.schluessel} helfer={neu.helfer} /><p><a href={`/owner/vollmacht/${neu.id}`}>Zum Blatt</a></p></div>;
  return (
    <Blatt key={fassung.nr} start={fassung.start} unterschrift={fassung.unterschrift} heute={heute} speichern={async (b) => {
      const r = await schreibeAction(id, b);
      if (r.fehler) return { fehler: r.fehler };
      if (r.schluessel && r.id) { setNeu({ id: r.id, schluessel: r.schluessel, helfer: b.helfer }); window.scrollTo(0, 0); }
      else setFassung({ start: b, unterschrift: b.unterschrift, nr: fassung.nr + 1 });
      return {};
    }} />
  );
}
export function NeuerSchluessel({ id, helfer }: { id: string; helfer: string }) {
  const [wert, setWert] = useState('');
  const [fehler, setFehler] = useState('');
  if (wert) return <Schluessel wert={wert} helfer={helfer} />;
  return <details><summary>Schlüssel verloren?</summary><p>Ein neuer macht den alten sofort ungültig.</p>
    <button type="button" onClick={async () => { const r = await schluesselAction(id); if (r.schluessel) setWert(r.schluessel); else setFehler(r.fehler ?? 'Das hat nicht geklappt.'); }}>Neuen Schlüssel machen</button><p className="fehler" role="alert">{fehler}</p></details>;
}
