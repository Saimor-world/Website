'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarClock, Mail, Receipt, RotateCcw } from 'lucide-react';
import styles from './MyzelSpores.module.css';

/*
 * „Lichtung“: Im Hero hängen drei lose Lichter im Myzel. Wer eins antippt, schickt es den Faden entlang zu MÔRA,
 * sie nimmt es auf, und eine Zeile sagt ehrlich, was im OS daraus wird (Beispiel-Café). Sind alle drei da, glühen
 * Glühwürmchen auf: Make work fun again, beim Erkunden statt im Text.
 */
type Spore = { id: string; icon: typeof Mail; x: number; y: number; de: [string, string]; en: [string, string] };
const SPORES: Spore[] = [
  { id: 'post', icon: Mail, x: 23, y: 18, de: ['Post', 'Anfrage von Lena K.'], en: ['Mail', 'Request from Lena K.'] },
  { id: 'termin', icon: CalendarClock, x: 77, y: 33, de: ['Termin', 'Probeessen Sa 10:00'], en: ['Meeting', 'Tasting Sat 10:00'] },
  { id: 'rechnung', icon: Receipt, x: 74, y: 82, de: ['Rechnung', 'Anzahlung offen'], en: ['Invoice', 'Deposit open'] },
];
const SAY = {
  de: { hint: 'Tipp ein Licht an.', post: 'MÔRA legt die Anfrage zum Vorgang „Hochzeit, 40 Gäste“.', termin: 'Der Termin hängt jetzt am selben Vorgang.', rechnung: 'Die Anzahlung steht als Aufgabe bereit. Du gibst sie frei.', done: 'Ein Vorgang statt drei Baustellen.', os: 'So sieht das im OS aus', again: 'Noch einmal' },
  en: { hint: 'Tap a light.', post: 'MÔRA files the request under “Wedding, 40 guests”.', termin: 'The meeting now hangs on the same matter.', rechnung: 'The deposit waits as a task. You approve it.', done: 'One matter instead of three loose ends.', os: 'See it in the OS', again: 'Again' },
} as const;

export default function MyzelSpores({ locale }: { locale: 'de' | 'en' }) {
  const t = SAY[locale];
  const [taken, setTaken] = useState<string[]>([]);
  const [last, setLast] = useState<string | null>(null);
  const [feed, setFeed] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const done = taken.length === SPORES.length;

  useEffect(() => {
    if (!feed || !root.current) return;
    const stage = root.current.parentElement;
    stage?.setAttribute('data-fed', String(feed % 2));
  }, [feed]);

  const take = (id: string, el: HTMLElement) => {
    if (taken.includes(id) || !root.current) return;
    const f = root.current.getBoundingClientRect(), r = el.getBoundingClientRect();
    el.style.setProperty('--tx', `${f.left + f.width / 2 - (r.left + r.width / 2)}px`);
    el.style.setProperty('--ty', `${f.top + f.height / 2 - (r.top + r.height / 2)}px`);
    setTaken(v => [...v, id]); setLast(id); setFeed(f => f + 1);
  };
  const reset = () => { setTaken([]); setLast(null); };

  return <div ref={root} className={styles.field} data-done={done || undefined} data-myzel>
    <svg className={styles.threads} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {SPORES.map(s => {
        const d = `M${s.x} ${s.y} C ${(s.x + 50) / 2} ${s.y + (s.y < 50 ? 18 : -14)}, ${50 + (s.x < 50 ? -12 : 12)} ${50 + (s.y < 50 ? -10 : 10)}, 50 50`;
        return <g key={s.id} data-taken={taken.includes(s.id) || undefined}>
          <path className={styles.thread} d={d} pathLength={1} />
          <path className={styles.pulse} d={d} pathLength={1} />
        </g>;
      })}
      <path className={styles.root} d="M50 56 C 46 70, 38 82, 30 100" pathLength={1} />
      <path className={styles.root} d="M50 56 C 54 72, 66 84, 74 100" pathLength={1} />
      <path className={styles.root} d="M50 58 C 50 76, 52 88, 50 100" pathLength={1} />
    </svg>
    {SPORES.map(s => {
      const Icon = s.icon; const [label, detail] = s[locale]; const isTaken = taken.includes(s.id);
      return <button key={s.id} type="button" className={styles.spore} data-spore={s.id} data-taken={isTaken || undefined} disabled={isTaken}
        style={{ left: `${s.x}%`, top: `${s.y}%` }} onClick={e => take(s.id, e.currentTarget)}
        aria-label={`${label}: ${detail}`}>
        <span className={styles.glow} aria-hidden="true" />
        <span className={styles.chip}><Icon size={14} aria-hidden="true" /><b>{label}</b><small>{detail}</small></span>
      </button>;
    })}
    <span className={styles.flies} aria-hidden="true">{Array.from({ length: 12 }, (_, k) => <i key={k} style={{ ['--k' as string]: k }} />)}</span>
    <p className={styles.say} role="status" aria-live="polite">
      {done ? <><span>{t.done}</span> <Link href="#os" className={styles.osLink}>{t.os}<ArrowRight size={14} aria-hidden="true" /></Link>
        <button type="button" className={styles.again} onClick={reset}><RotateCcw size={13} aria-hidden="true" />{t.again}</button></>
        : last ? t[last as 'post' | 'termin' | 'rechnung'] : t.hint}
    </p>
  </div>;
}
