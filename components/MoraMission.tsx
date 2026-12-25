'use client';
import { useId, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight, CalendarDays, Check, FileText, Mail, RotateCcw } from 'lucide-react';
import { MoraLight } from './MoraLight';
import s from './MoraMission.module.css';

const copy = {
  de: {
    startTitle: 'Zwei Meldungen. Ein Termin.', title: 'Der Eingang hat sich geändert.', unread: 'Noch nicht verglichen',
    port: 'Arbeitsvorgang · Empfang', sample: 'Beispieldaten · lokal',
    stage: ['Vergleichen','Quelle prüfen','Antwort vorbereiten'],
    key: ['01 · ORIGINAL','02 · NEUER STAND'],
    subject: ['Einladung · gestern, 15:20','Teamnotiz · heute, 08:42'],
    place: ['Haupteingang','Hofeingang'],
    quote: ['Bitte benutzt den Haupteingang in der Marktstraße.','Änderung für heute: Der Empfang ist im Hof. Bitte den Eingang über die Lindenstraße nutzen. Die Uhrzeit bleibt 14:00 Uhr.'],
    initial: 'In der Einladung steht noch der alte Eingang. Was hat sich geändert?',
    compared: 'Die neuere Teamnotiz nennt den Hofeingang. Die Uhrzeit bleibt 14:00 Uhr.',
    old: 'Das ist die ursprüngliche Einladung. Öffne die neuere Teamnotiz, bevor du den Entwurf vorbereitest.',
    ready: 'Die Teamnotiz belegt den neuen Eingang. Der Kalendertermin bleibt unverändert.',
    drafted: 'Der Entwurf ist offen. Du kannst ihn bearbeiten. Es wird nichts gesendet.',
    compare: 'MÔRA soll vergleichen', source: 'Neue Teamnotiz öffnen', draft: 'Antwortentwurf vorbereiten', reset: 'Neu starten',
    time: 'Heute · 14:00 Uhr', unchanged: 'Uhrzeit unverändert', sources: 'Beide Quellen', draftLabel: 'Antwortentwurf · nicht gesendet',
    draftText: 'Hallo zusammen,\nkleines Update zum Empfang um 14:00 Uhr: Bitte kommt über den Hofeingang in der Lindenstraße statt über den Haupteingang. Bis gleich!',
  },
  en: {
    startTitle: 'Two messages. One appointment.', title: 'The entrance has changed.', unread: 'Not compared yet',
    port: 'Work in progress · Reception', sample: 'Sample data · local',
    stage: ['Compare','Check the source','Prepare a reply'],
    key: ['01 · ORIGINAL','02 · UPDATED'],
    subject: ['Invitation · yesterday, 15:20','Team note · today, 08:42'],
    place: ['Main entrance','Courtyard entrance'],
    quote: ['Please use the main entrance on Marktstraße.','Change for today: reception is in the courtyard. Please enter from Lindenstraße. The time is still 2 pm.'],
    initial: 'The invitation still shows the old entrance. What changed?',
    compared: 'The newer team note says courtyard entrance. The time is still 2 pm.',
    old: 'This is the original invitation. Open the newer team note before preparing a reply.',
    ready: 'The team note confirms the change. The calendar time stays the same.',
    drafted: 'The draft is open for you to edit. Nothing will be sent.',
    compare: 'Ask MÔRA to compare', source: 'Open the new team note', draft: 'Prepare a reply draft', reset: 'Start over',
    time: 'Today · 2 pm', unchanged: 'Time unchanged', sources: 'Both sources', draftLabel: 'Draft reply · not sent',
    draftText: 'Hi everyone,\na quick update for the 2 pm reception: please use the courtyard entrance from Lindenstraße, not the main entrance. See you soon!',
  },
} as const;

export default function MoraMission({ locale }: { locale: keyof typeof copy }) {
  const c = copy[locale];
  const id = useId();
  const draftEl = useRef<HTMLTextAreaElement>(null);
  const [compared, setCompared] = useState(false);
  const [active, setActive] = useState<0 | 1 | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const stage = draft !== null ? 3 : active === 1 ? 2 : compared ? 1 : 0;
  const message = draft !== null ? c.drafted : active === 1 ? c.ready : active === 0 ? c.old : compared ? c.compared : c.initial;
  const openNew = () => setActive(1);
  const prepare = () => {
    setDraft(c.draftText);
    requestAnimationFrame(() => draftEl.current?.focus({ preventScroll: true }));
  };
  return <section className={s.console} aria-labelledby={id} data-stage={stage} data-testid="mora-mission">
    <div className={s.sky} aria-hidden="true" />
    <header className={s.header}>
      <span className={s.kicker}><i aria-hidden="true" /> {c.port}</span>
      <span className={s.sample}>{c.sample}</span>
      <h3 id={id}>{compared ? c.title : c.startTitle}</h3>
      <ol className={s.steps}>{c.stage.map((label, index) => <li key={label} aria-current={index === Math.min(stage, 2) ? 'step' : undefined}><span>{index < stage ? <Check size={12} /> : index + 1}</span> {label}</li>)}</ol>
    </header>
    <div className={s.deck}>
      <div className={s.sources} role="group" aria-label={c.sources}>
        {([0,1] as const).map(index => <button key={index} type="button" className={s.source} aria-expanded={active === index} aria-controls={id+'-open'} data-current={compared && index === 1} disabled={!compared} onClick={() => setActive(index)}>
          <span className={s.kicker}>{index === 0 ? <Mail size={15}/> : <FileText size={15}/>} {c.key[index]}</span>
          <strong>{index === 1 && !compared ? c.unread : c.place[index]}</strong><small>{c.subject[index]}</small>
          {compared && <ArrowDownRight className={s.open} size={16}/>}
        </button>)}
      </div>
      <div id={id+'-open'} className={s.paper} hidden={active === null}>
        {active !== null && <><p className={s.kicker}>{c.subject[active]}</p><blockquote>{c.quote[active]}</blockquote></>}
      </div>
      <div className={s.calendar}><CalendarDays size={16} aria-hidden="true" />{c.time}{compared && <span>{c.unchanged}</span>}</div>
    </div>
    <div className={s.signal}>
      <span className={s.orb} aria-hidden="true"><MoraLight tone="soft" /></span>
      <div><p className={s.kicker}>MÔRA</p><p aria-live="polite">{message}</p></div>
      <div className={s.actions}>
        {!compared ? <button type="button" onClick={()=>setCompared(true)}>{c.compare}<ArrowRight size={17}/></button>
        : active !== 1 && draft === null ? <button type="button" onClick={openNew}>{c.source}<ArrowRight size={17}/></button>
        : draft === null ? <button type="button" onClick={prepare}>{c.draft}<ArrowRight size={17}/></button> : null}
        {compared && <button type="button" className={s.reset} onClick={()=>{setCompared(false);setActive(null);setDraft(null)}}><RotateCcw size={15} />{c.reset}</button>}
      </div>
    </div>
    {draft !== null && <div className={s.draft}><label htmlFor={id+'-draft'}>{c.draftLabel}</label><textarea id={id+'-draft'} ref={draftEl} rows={4} value={draft} onChange={event=>setDraft(event.currentTarget.value)} /></div>}
  </section>;
}
