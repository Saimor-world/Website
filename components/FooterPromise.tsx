'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import JadePresence from './JadePresence';
import styles from './FooterPromise.module.css';

/**
 * „Lichtschnitt“ – die Verwandlung im Footer. Kinoreif statt niedlich:
 * 1 Auftritt: „Make work fun again.“ steigt in großer Schrift aus der Tiefe (Perspektive, Unschärfe → scharf), noch als Schatten.
 * 2 Lichtschnitt: MÔRAs Licht fährt einmal quer durch die Schrift und färbt sie in Iris, Rosé und Gold.
 * 3 Landung: der Satz tritt als Glas-Textur zurück, davor setzt sich MWFA als leuchtende Wortmarke; ein Goldglanz läuft einmal darüber.
 * 4 Ruhe: das Versprechen in Worten, Wiederholen möglich.
 * Ohne Bewegungswunsch steht direkt Phase 4 da.
 */
const WORDS = [{ t: 'Make' }, { t: 'work' }, { t: 'fun', fun: true }, { t: 'again.' }];
const SCHEDULE = [200, 1750, 3750, 5700];

export default function FooterPromise({ locale }: { locale: 'de' | 'en' }) {
  const de = locale === 'de';
  const ref = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);

  const play = useCallback(() => {
    timers.current.forEach(t => window.clearTimeout(t));
    setPhase(0); setRun(r => r + 1);
    timers.current = SCHEDULE.map((ms, k) => window.setTimeout(() => setPhase(k + 1), ms));
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') { setPhase(4); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(node);
    return () => { io.disconnect(); timers.current.forEach(t => window.clearTimeout(t)); };
  }, [play]);

  const word = () => WORDS.map((w, k) => <span key={w.t} className={`${styles.word} ${w.fun ? styles.fun : ''}`} style={{ ['--k' as string]: k }}>{w.t}</span>);

  return <section ref={ref} className={styles.promise} data-phase={phase} data-footer-promise aria-labelledby="promise-title">
    <h2 id="promise-title" className={styles.srOnly}>Make work fun again.</h2>
    <div className={styles.stage} aria-hidden="true" key={run}>
      <span className={styles.bloom} />
      <div className={styles.words}>
        <p className={styles.dim}>{word()}</p>
        <p className={styles.lit}>{word()}</p>
        <span className={styles.light}><span className={styles.cone} /><JadePresence size={56} decorative state="speak" /></span>
      </div>
      <p className={styles.mark} data-wordmark><span>MWFA</span><span className={styles.shine}>MWFA</span></p>
    </div>
    <div className={styles.after}>
      <p className={styles.eyebrow}>{de ? 'Unser Versprechen' : 'Our promise'}</p>
      <p className={styles.text}>{de ? 'Arbeit, die sich wieder nach dir anfühlt.' : 'Work that feels like yours again.'}</p>
      <button type="button" className={styles.replay} onClick={play}><RotateCcw size={15} aria-hidden="true" />{de ? 'Noch einmal ansehen' : 'Watch again'}</button>
    </div>
  </section>;
}
