'use client';

import { useState } from 'react';
import { euro, pruefe, satz, type Bitte, type Regel } from '@/lib/vollmacht';
import Beleg from './Beleg';
import Blatt from './Blatt';
import Unterschrift, { Schrift } from './Unterschrift';

const REGELN: Regel[] = [{ tat: 'Termine bestätigen', art: 'allein' }, { tat: 'Einkaufen', art: 'allein', bis: 50, monat: 200 }, { tat: 'Mail an neue Kunden', art: 'fragen' }, { tat: 'Verträge abschließen', art: 'nie' }];
const VORHABEN: (Bitte & { was: string })[] = [
  { tat: 'Termine bestätigen', was: 'Dienstag 10 Uhr mit Café Linde' },
  { tat: 'Einkaufen', was: 'Druckerpapier', betrag: 32, bei: 'Bürohaus Weber' },
  { tat: 'Einkaufen', was: 'Probedruck', betrag: 84, bei: 'Druckerei Nord' },
  { tat: 'Verträge abschließen', was: 'Neuer Handyvertrag, zwei Jahre' },
];
const WORT = { ja: 'macht sie', fragen: 'fragt sie dich', nein: 'lässt sie' };

/** vollmacht.xyz: Wer das Blatt ändert, sieht sofort, was MÔRA daraufhin tut. */
export function ProbeBlatt({ gueltig }: { gueltig: string }) {
  const [regeln, setRegeln] = useState(REGELN);
  return <>
    <Blatt start={{ helfer: 'MÔRA', gueltig, regeln: REGELN }} onRegeln={setRegeln} />
    <section className="vorhaben"><h2>Das hat MÔRA heute vor</h2><p>Ändere etwas auf dem Blatt und sieh zu.</p>
      <ul aria-live="polite">{VORHABEN.map((v) => { const u = pruefe(regeln, v); return <li key={v.was} className={u.antwort}><b>{v.was}{v.betrag !== undefined && `, ${euro(v.betrag * 100)}`}</b><strong>{WORT[u.antwort]}</strong><span>{u.antwort === 'ja' ? `Erlaubt: ${u.grund}` : u.grund}</span></li>; })}</ul>
    </section>
  </>;
}

/** agentpolicy.xyz: Betrag schieben, Schranke geht auf oder zu. */
export function ProbeSchranke() {
  const [grenze, setGrenze] = useState(50);
  const [preis, setPreis] = useState(84);
  const u = pruefe([{ tat: 'Einkaufen', art: 'allein', bis: grenze }], { tat: 'Einkaufen', betrag: preis });
  const auf = u.antwort === 'ja';
  return (
    <section className="schranke">
      <svg viewBox="0 0 900 380" role="img" aria-label={auf ? 'Die Schranke ist offen' : 'Die Schranke ist zu'}>
        <path d="M0 350h900" className="strich" />
        <g className="wagen" style={{ transform: `translateX(${auf ? 610 : 60}px)` }}><rect y="222" width="250" height="100" rx="26" /><circle cx="60" cy="330" r="22" /><circle cx="190" cy="330" r="22" /><text x="125" y="288">{euro(preis * 100)}</text></g>
        <g className="baum" style={{ transform: `rotate(${auf ? 72 : 0}deg)` }}><rect x="340" y="160" width="230" height="32" rx="16" /><path d="M372 160h42v32h-42zM452 160h42v32h-42zM526 160h30v32h-30z" /></g>
        <rect x="548" y="150" width="44" height="200" rx="10" /><circle cx="570" cy="176" r="18" className="hell" />
        <g className="schild"><rect x="480" y="30" width="180" height="74" rx="14" /><path d="M570 104v46" /><text x="570" y="78">bis {euro(grenze * 100)}</text></g>
      </svg>
      <p className="ansage" aria-live="polite">{auf ? 'Das macht MÔRA allein.' : 'Hier fragt sie dich erst.'}</p>
      <div className="regler">
        <label>Der Einkauf kostet <output>{euro(preis * 100)}</output><input type="range" min={5} max={200} value={preis} onChange={(e) => setPreis(Number(e.target.value))} /></label>
        <label>Allein darf sie bis <output>{euro(grenze * 100)}</output><input type="range" min={0} max={200} step={5} value={grenze} onChange={(e) => setGrenze(Number(e.target.value))} /></label>
      </div>
    </section>
  );
}

/** cosigners.xyz: die Frage, wie sie auf dem Handy ankommt. */
export function ProbeFrage() {
  const [schrift, setSchrift] = useState('');
  const [antwort, setAntwort] = useState<'ja' | 'nein' | ''>('');
  const [fehler, setFehler] = useState('');
  if (antwort) return (
    <article className="frage" aria-live="polite"><p>Deine Antwort</p><h2>{antwort === 'ja' ? 'Erlaubt. MÔRA würde jetzt bestellen.' : 'Abgelehnt. MÔRA bestellt nichts.'}</h2>
      {antwort === 'ja' && <><Schrift wert={schrift} /><p>Dein Ja gilt nur für diesen einen Probedruck, nur für 84 € und nur einen Tag.</p></>}
      <button type="button" className="hell" onClick={() => { setAntwort(''); setSchrift(''); }}>Noch mal ansehen</button></article>
  );
  return (
    <article className="frage"><p>MÔRA fragt</p><h2>Probedruck fürs Café Linde bestellen?</h2><p className="preis">84 €</p>
      <dl><dt>Bei</dt><dd>Druckerei Nord</dd><dt>Warum du gefragt wirst</dt><dd>Allein geht es nur bis 50 €.</dd></dl>
      <div className="antworten"><Unterschrift titel="Zum Erlauben unterschreiben" onWert={(w) => { setSchrift(w); setFehler(''); }} />
        <button type="button" onClick={() => (schrift ? setAntwort('ja') : setFehler('Unterschreib erst im Feld darüber.'))}>Erlauben</button><button type="button" className="hell" onClick={() => setAntwort('nein')}>Nein, nicht machen</button><p className="fehler" role="alert">{fehler}</p></div></article>
  );
}

/** belege.xyz: der Zettel, und was nach zehnmal Ja passiert. */
export function ProbeBeleg() {
  const [ja, setJa] = useState<boolean | null>(null);
  const regel: Regel = { tat: 'Einkaufen', art: 'allein', nur: 'Druckerei Nord', bis: 90, monat: 840 };
  return <>
    <div className="schlitz"><Beleg du="dir" b={{ id: '', helfer: 'MÔRA', was: 'Probedruck fürs Café Linde', bei: 'Druckerei Nord', cent: 8400, bezahlt: 8400, ergebnis: 'Bestellt, kommt am Donnerstag', ref: 'RE-2027-0312', regel: ja ? satz(regel) : 'Allein geht es nur bis 50 €.', grund: null, stand: 'erledigt', mensch: !ja, wann: '2. März, 10:42', entschieden: '2. März, 10:41' }} /></div>
    <section className="lernen" aria-live="polite">
      <div className="haken" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <svg key={i} viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" /><path d="M12 23l7 7 13-15" /></svg>)}</div>
      {ja === null ? <><h2>Zehnmal hast du einen Probedruck erlaubt. Soll das künftig ohne Frage gehen?</h2><div className="wahl"><button type="button" onClick={() => setJa(true)}>Ja, bis 90 € je Mal</button><button type="button" className="hell" onClick={() => setJa(false)}>Nein, weiter fragen</button></div></>
        : <><h2>{ja ? 'Das steht jetzt auf dem Blatt.' : 'Gut, sie fragt weiter.'}</h2><p>{ja ? `${satz(regel)}. Auf dem nächsten Zettel steht dann: erlaubt von deiner Vollmacht.` : 'Nach zehn weiteren Malen fragt sie noch einmal nach.'}</p><button type="button" className="hell" onClick={() => setJa(null)}>Zurück</button></>}
    </section>
  </>;
}
