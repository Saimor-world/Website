'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import JadePresence from './JadePresence';
import { SIGNATURE_STROKES, SIGNATURE_VIEWBOX } from './signature-real';
import styles from './FooterPromise.module.css';

/**
 * „Der Faden“ – die Verwandlung im Footer. Choreografie:
 * 0 Chaos: die Worte des Versprechens liegen verstreut zwischen Arbeitsfetzen.
 * 1 MÔRA zieht einen Goldfaden durch die Bühne; wo er vorbeikommt, verschwinden die Fetzen und die Worte legen sich auf den Faden.
 * 2 Die Worte geben ihre Reste ab: M · W · F · A sitzen wie Perlen auf dem Faden.
 * 3 Die Perlen gehen ins Licht, der Faden wird zur Feder: das echte MF-Monogramm schreibt sich (echte Strich-Zeiten), MÔRA setzt den Punkt.
 * 4 Ruhe: das Versprechen in Worten, Wiederholen möglich.
 * Ohne Bewegungswunsch direkt Phase 4. Kein Name hier – der steht nur im Gründerbereich.
 */
const WORDS = [
  { i: 'M', r: 'ake', cx: '-2.7em', cy: '-1.35em', cr: '-14deg' },
  { i: 'w', r: 'ork', cx: '1.5em', cy: '1.25em', cr: '9deg' },
  { i: 'f', r: 'un', cx: '-0.9em', cy: '1.7em', cr: '17deg', fun: true },
  { i: 'a', r: 'gain.', cx: '1.9em', cy: '-1.5em', cr: '-8deg' },
];
const SCHEDULE = [300, 2700, 3900, 6300];

export default function FooterPromise({ locale }: { locale: 'de' | 'en' }) {
  const de = locale === 'de';
  const ref = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);
  const [still, setStill] = useState(false);

  const play = useCallback(() => {
    timers.current.forEach(t => window.clearTimeout(t));
    setPhase(0); setRun(r => r + 1);
    timers.current = SCHEDULE.map((ms, k) => window.setTimeout(() => setPhase(k + 1), ms));
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') { setStill(true); setPhase(4); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(node);
    return () => { io.disconnect(); timers.current.forEach(t => window.clearTimeout(t)); };
  }, [play]);

  const noise = de
    ? ['3 ungelesen', 'Do 15:00?', 'Angebot!!', 'Rückruf', 'final_v3.pdf', 'To-do', 'Erinnerung', '17 Tabs']
    : ['3 unread', 'Thu 3 pm?', 'Quote!!', 'Call back', 'final_v3.pdf', 'To-do', 'Reminder', '17 tabs'];

  return <section ref={ref} className={styles.promise} data-phase={phase} data-still={still || undefined} data-footer-promise aria-labelledby="promise-title">
    <h2 id="promise-title" className={styles.srOnly}>Make work fun again.</h2>
    <div className={styles.stage} aria-hidden="true" key={run}>
      <div className={styles.noise}>{noise.map((n, k) => <span key={n} style={{ ['--k' as string]: k }}>{n}</span>)}</div>
      <svg className={styles.thread} viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M-20 150 C 140 70, 300 190, 500 118 S 840 70, 1020 112" pathLength={1} /></svg>
      <p className={styles.line}>{WORDS.map((w, k) => <span key={w.r} className={`${styles.word} ${w.fun ? styles.fun : ''}`} style={{ ['--cx' as string]: w.cx, ['--cy' as string]: w.cy, ['--cr' as string]: w.cr, ['--k' as string]: k }}>
        <span className={styles.initial}>{w.i}</span><span className={styles.rest}>{w.r}</span></span>)}</p>
      <svg className={styles.mono} viewBox={SIGNATURE_VIEWBOX} fill="none">
        {SIGNATURE_STROKES.map((s, k) => <path key={k} d={s.d} pathLength={1} data-promise-stroke data-cheap-motion style={{ animationDelay: `${400 + s.start}ms`, animationDuration: `${s.end - s.start}ms` }} />)}
      </svg>
      <span className={styles.mora}><JadePresence size={64} decorative state={phase === 1 ? 'speak' : 'rest'} /></span>
    </div>
    <div className={styles.after}>
      <p className={styles.eyebrow}>{de ? 'Unser Versprechen' : 'Our promise'}</p>
      <p className={styles.motto}>Make work <em>fun</em> again.</p>
      <p className={styles.text}>{de ? 'Aus vielen losen Enden wird ein Faden. MÔRA hält ihn, du entscheidest, und wir bleiben ansprechbar.' : 'Many loose ends become one thread. MÔRA holds it, you decide, and we stay within reach.'}</p>
      <button type="button" className={styles.replay} onClick={() => { setStill(false); play(); }}><RotateCcw size={15} aria-hidden="true" />{de ? 'Verwandlung noch einmal' : 'Watch it again'}</button>
    </div>
  </section>;
}
