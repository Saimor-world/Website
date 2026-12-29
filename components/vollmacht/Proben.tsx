'use client';

import { useState } from 'react';
import { euro, pruefe, satz, type Bitte, type Regel } from '@/lib/vollmacht';
import Beleg from './Beleg';
import Blatt from './Blatt';
import Frage from './Frage';
import { Schrift } from './Unterschrift';

const REGELN: Regel[] = [{ tat: 'Termine bestätigen', art: 'allein' }, { tat: 'Einkaufen', art: 'allein', bis: 50 }, { tat: 'Mails an neue Kunden', art: 'fragen' }, { tat: 'Verträge abschließen', art: 'nie' }];
const VORHABEN: (Bitte & { was: string })[] = [
  { tat: 'Termine bestätigen', was: 'Dienstag, 10 Uhr: Café Linde' },
  { tat: 'Einkaufen', was: 'Druckerpapier', betrag: 32, bei: 'Bürohaus Weber' },
  { tat: 'Einkaufen', was: 'Probedruck', betrag: 84, bei: 'Druckerei Nord' },
  { tat: 'Verträge abschließen', was: 'Neuer Handyvertrag' },
];
const WORT = { ja: 'macht sie', fragen: 'fragt sie dich', nein: 'lässt sie' };
const ZEICHEN = { ja: 'M12 23l7 7 13-15', fragen: 'M16 17c0-8 12-8 12 0 0 5-6 5-6 9M22 32v.5', nein: 'M14 14l16 16M30 14l-16 16' };

/** vollmacht.xyz: Wer das Blatt ändert, sieht sofort, was MÔRA daraufhin tut. */
export function ProbeBlatt({ gueltig }: { gueltig: string }) {
  const [regeln, setRegeln] = useState(REGELN);
  return <>
    <Blatt start={{ helfer: 'MÔRA', gueltig, regeln: REGELN }} onRegeln={setRegeln} />
    <section className="vorhaben"><h2>Das hat MÔRA heute vor</h2>
      <ul aria-live="polite">{VORHABEN.map((v) => { const u = pruefe(regeln, v); return <li key={v.was} className={u.antwort}><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" /><path d={ZEICHEN[u.antwort]} /></svg><b>{v.was}{v.betrag !== undefined && `, ${euro(v.betrag * 100)}`}</b><span>{WORT[u.antwort]}</span></li>; })}</ul>
      <p>Mach aus den 50&nbsp;€ auf dem Blatt mal 100.</p>
    </section>
  </>;
}

/** agentpolicy.xyz: Betrag schieben, Schranke geht auf oder zu. */
export function ProbeSchranke() {
  const [grenze, setGrenze] = useState(50);
  const [preis, setPreis] = useState(84);
  const auf = pruefe([{ tat: 'Einkaufen', art: 'allein', bis: grenze }], { tat: 'Einkaufen', betrag: preis }).antwort === 'ja';
  const fuellung = (w: number) => ({ '--voll': `${w / 2}%` }) as React.CSSProperties;
  return (
    <section className={`schranke${auf ? ' auf' : ''}`}>
      <svg viewBox="0 -70 900 430" role="img" aria-label={auf ? 'Die Schranke ist offen' : 'Die Schranke ist zu'}>
        <path d="M-3000 350h7000" className="strich" />
        <rect x="548" y="150" width="44" height="200" rx="10" />
        <g className="baum"><rect x="300" y="160" width="286" height="32" rx="16" /><path d="M336 160h42v32h-42zM420 160h42v32h-42zM504 160h34v32h-34z" /></g>
        <circle cx="570" cy="176" r="18" className="hell" />
        <g className="schild"><path d="M580 160h40" /><rect x="614" y="116" width="196" height="80" rx="14" /><text x="712" y="168">bis {euro(grenze * 100)}</text></g>
        <g className="wagen"><rect y="218" width="250" height="100" rx="26" /><circle cx="60" cy="326" r="23" /><circle cx="190" cy="326" r="23" /><text x="125" y="285">{euro(preis * 100)}</text></g>
      </svg>
      <p className="ansage" aria-live="polite">{auf ? 'Das macht MÔRA allein.' : 'Hier fragt sie dich erst.'}</p>
      <div className="regler">
        <label><span>Der Einkauf kostet <output>{euro(preis * 100)}</output></span><input type="range" min={0} max={200} value={preis} style={fuellung(preis)} onChange={(e) => setPreis(Number(e.target.value))} /></label>
        <label><span>Allein darf sie bis <output>{euro(grenze * 100)}</output></span><input type="range" min={0} max={200} step={5} value={grenze} style={fuellung(grenze)} onChange={(e) => setGrenze(Number(e.target.value))} /></label>
      </div>
    </section>
  );
}

/** cosigners.xyz: die Frage, wie sie auf dem Handy ankommt. */
export function ProbeFrage() {
  const [antwort, setAntwort] = useState<string | null>(null); // Unterschrift, oder leer für Nein
  return <div className="handy">{antwort === null
    ? <Frage wer="MÔRA" was="Probedruck fürs Café Linde bestellen?" cent={8400} bei="Druckerei Nord" regel={'Allein geht es nur bis 50\u00a0€.'} onAntwort={async (w) => { setAntwort(w); return {}; }} />
    : <article className="frage" aria-live="polite"><p>MÔRA</p><h1 className="h2">{antwort ? 'Danke, ich bestelle.' : 'Gut, dann nicht.'}</h1>{antwort && <Schrift wert={antwort} />}<p className="warum">{antwort ? 'Dein Ja gilt nur für diesen Probedruck, nur für 84\u00a0€ und nur bis morgen.' : 'Ich bestelle nichts und frage auch nicht auf anderem Weg.'}</p><button type="button" className="still" onClick={() => setAntwort(null)}>Noch mal</button></article>}</div>;
}

/** belege.xyz: der Zettel, und was nach zehnmal Ja passiert. */
export function ProbeBeleg() {
  const [ja, setJa] = useState<boolean | null>(null);
  const regel: Regel = { tat: 'Probedrucke', art: 'allein', nur: 'Druckerei Nord', bis: 90 };
  return <>
    <div className="schlitz"><Beleg key={String(ja)} b={{ id: '', helfer: 'MÔRA', was: 'Probedruck fürs Café Linde', bei: 'Druckerei Nord', cent: 8400, bezahlt: 8400, ergebnis: 'Kommt am Donnerstag', ref: ja ? 'RE-0327' : 'RE-0312', regel: ja ? satz(regel) : 'Allein geht es nur bis 50\u00a0€.', stand: 'erledigt', mensch: !ja, wann: ja ? '9. März, 9:15' : '2. März, 10:42', entschieden: ja ? '9:15' : '10:41' }} /></div>
    <section className="lernen" aria-live="polite">
      <div className="haken" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <svg key={i} viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" /><path d="M12 23l7 7 13-15" /></svg>)}</div>
      {ja === null ? <><h2>Du hast zehn Probedrucke erlaubt, alle unter 90&nbsp;€. Soll ich sie künftig allein bestellen?</h2><div className="wahl"><button type="button" onClick={() => setJa(true)}>Ja, bis 90&nbsp;€</button><button type="button" className="hell" onClick={() => setJa(false)}>Nein, weiter fragen</button></div></>
        : <><h2>{ja ? 'Steht jetzt auf dem Blatt.' : 'Gut, ich frage weiter.'}</h2><p>{ja ? 'Auf dem nächsten Zettel siehst du: erlaubt von deiner Vollmacht.' : 'Nach zehn weiteren Malen frage ich noch einmal nach.'}</p><button type="button" className="hell" onClick={() => setJa(null)}>Zurück</button></>}
    </section>
  </>;
}
