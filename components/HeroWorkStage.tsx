'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { CalendarClock, ListTodo, Mail, MessageCircle, StickyNote, Check, Pause, Play } from 'lucide-react';
import styles from './HeroWorkStage.module.css';

type Locale = 'de' | 'en';
/*
 * „MÔRA ordnet“ (zweiter Abschnitt der Startseite): ein lebender Blick ins OS. Lose Arbeit liegt verstreut um MÔRA (0), sie zieht Fäden zu dem,
 * was zusammengehört (1), die drei Teile werden ein Vorgang (2), sie bereitet vor und wartet auf deine Freigabe (3).
 * Dann von vorn. Pausiert oder mit reduzierter Bewegung steht das Ergebnis still da (3). Beispieldaten, kein Live-Konto.
 */
const ITEMS = {
  de: [
    { icon: Mail, kind: 'Mail', text: 'Bestellung: 3 Torten, Sa' },
    { icon: CalendarClock, kind: 'Termin', text: 'Abholung Sa 10:00' },
    { icon: ListTodo, kind: 'Aufgabe', text: 'Anzahlung prüfen' },
    { icon: StickyNote, kind: 'Notiz', text: 'Mehl nachbestellen' },
    { icon: MessageCircle, kind: 'Chat', text: 'Lieferant: Rückruf' },
  ],
  en: [
    { icon: Mail, kind: 'Mail', text: 'Order: 3 cakes, Sat' },
    { icon: CalendarClock, kind: 'Meeting', text: 'Pick-up Sat 10:00' },
    { icon: ListTodo, kind: 'Task', text: 'Check the deposit' },
    { icon: StickyNote, kind: 'Note', text: 'Reorder flour' },
    { icon: MessageCircle, kind: 'Chat', text: 'Supplier: call back' },
  ],
};
const COPY = {
  de: { card: 'Ein Vorgang · Familie Kaya, Samstag', prepared: 'Bestätigung vorbereitet', approve: 'Freigeben', live: 'MÔRA ordnet · Beispiel-Café', later: 'später', sr: 'Animation: Mail, Termin und Aufgabe liegen verstreut. MÔRA verbindet sie zu einem Vorgang, bereitet die Bestätigung vor und wartet auf deine Freigabe.' },
  en: { card: 'One matter · the Kaya family, Saturday', prepared: 'Confirmation prepared', approve: 'Approve', live: 'MÔRA sorts · sample café', later: 'later', sr: 'Animation: mail, meeting and task lie scattered. MÔRA links them into one matter, prepares the confirmation and waits for your approval.' },
};
const HOLD = [2400, 1300, 1500, 4200];

export default function HeroWorkStage({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPaused(true); }, []);
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [threads, setThreads] = useState<{ box: string; d: string[] }>({ box: '0 0 100 100', d: [] });
  // Fäden aus echten Positionen: von MÔRAs Mitte zu den drei zusammengehörigen Stücken, wo sie gerade liegen.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (step !== 1 || !stage) return;
    const box = stage.getBoundingClientRect();
    const mora = stage.querySelector('[data-work-stage-center]')?.getBoundingClientRect();
    if (!mora || !box.width) return;
    const mx = mora.left + mora.width / 2 - box.left, my = mora.top + mora.height / 2 - box.top;
    const d = [0, 1, 2].map(k => {
      const r = stage.querySelector(`[data-chip="${k}"]`)?.getBoundingClientRect();
      if (!r) return '';
      const x = r.left + r.width / 2 - box.left, y = r.top + r.height / 2 - box.top;
      const bend = (k % 2 ? 1 : -1) * 0.18;
      return `M${mx.toFixed(1)} ${my.toFixed(1)} Q ${((mx + x) / 2 + (y - my) * bend).toFixed(1)} ${((my + y) / 2 - (x - mx) * bend).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    setThreads({ box: `0 0 ${box.width.toFixed(0)} ${box.height.toFixed(0)}`, d });
  }, [step]);
  useEffect(() => {
    if (paused) { if (!started) setStep(3); return; }
    setStarted(true);
    const t = window.setTimeout(() => setStep(s => (s + 1) % 4), HOLD[step]);
    return () => window.clearTimeout(t);
  }, [paused, step, started]);
  const items = ITEMS[locale]; const c = COPY[locale];
  return <div className={styles.wrap}>
    <div ref={stageRef} className={styles.stage} data-step={step} data-paused={paused || undefined} data-hero-stage>
      <p className={styles.srOnly}>{c.sr}</p>
      <div className={styles.layer} aria-hidden="true">
        <span className={styles.halo} />
        <svg className={styles.threads} viewBox={threads.box}>
          {threads.d.map((d, k) => d ? <path key={`${threads.box}${k}`} d={d} pathLength={1} style={{ animationDelay: `${k * 180}ms` }} /> : null)}
        </svg>
        <div className={styles.card}><span className={styles.cardTitle}>{c.card}</span>
          <span className={styles.approve}><span><Check size={14} />{c.prepared}</span><b>{c.approve}</b></span></div>
        {items.map((it, k) => { const Icon = it.icon; return <span key={it.kind} data-chip={k} className={`${styles.chip} ${styles[`c${k}`]}`}>
          <Icon size={15} /><span className={styles.kind}>{it.kind}</span><span className={styles.text}>{it.text}</span></span>; })}
        <span className={styles.later}>{c.later}</span>
      </div>
      <div className={styles.mora} data-work-stage-center>{children}</div>
    </div>
    <div className={styles.caption}><span className={styles.live}><i />{c.live}</span><button type="button" className={styles.toggle} aria-pressed={paused} aria-label={locale === 'de' ? 'Animation pausieren' : 'Pause animation'} onClick={() => setPaused(v => !v)}>
      {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span aria-hidden="true">{paused ? (locale === 'de' ? 'Abspielen' : 'Play') : 'Pause'}</span></button></div>
  </div>;
}
