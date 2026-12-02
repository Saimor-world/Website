'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SIGNATURE_STROKES, SIGNATURE_VIEWBOX } from './signature-real';
import styles from './SignatureMoment.module.css';

/* Das Geschenk: „Make work fun again.“ zieht sich zu MWFA zusammen und wird zu Marius’ echter Unterschrift.
   Phasen: 0 Satz · 1 Initialen leuchten, Rest weicht · 2 MWFA · 3 Unterschrift zeichnet sich (echte Strich-Zeiten) · 4 fertig. */
const WORDS = [['M', 'ake'], ['w', 'ork'], ['f', 'un'], ['a', 'gain.']] as const;
const SCHEDULE = [0, 1300, 2500, 3700, 6200];

export default function SignatureMoment({ locale, compact = false }: { locale: 'de' | 'en'; compact?: boolean }) {
  const de = locale === 'de';
  const root = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(false);

  const run = useCallback(() => {
    timers.current.forEach(clearTimeout);
    setPhase(0);
    timers.current = SCHEDULE.slice(1).map((ms, i) => window.setTimeout(() => setPhase(i + 1), ms + 300));
  }, []);

  useEffect(() => {
    const rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm || compact) { setReduced(rm); setPhase(4); return; }
    if (!root.current || typeof IntersectionObserver === 'undefined') { setPhase(4); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { run(); io.disconnect(); }
    }, { threshold: 0.45 });
    io.observe(root.current);
    return () => { io.disconnect(); timers.current.forEach(clearTimeout); };
  }, [run, compact]);

  const total = SIGNATURE_STROKES[SIGNATURE_STROKES.length - 1].end;
  return (
    <section ref={root} id={compact ? undefined : 'signature'} className={`${styles.moment} ${compact ? styles.compact : ''}`} data-phase={phase} data-reduced={reduced || undefined} aria-labelledby={compact ? undefined : 'signature-title'} aria-label={compact ? (de ? 'Unterschrift von Marius Fahrländer' : 'Signature of Marius Fahrländer') : undefined}>
      {!compact && <h2 id="signature-title" className={styles.sr} lang="en">Make work fun again.</h2>}
      {!compact && <p className={styles.eyebrow}>{de ? 'Unser Versprechen' : 'Our promise'}</p>}
      <div className={styles.stage} aria-hidden="true">
        <p className={styles.slogan} lang="en">
          {WORDS.map(([first, rest], i) => (
            <span key={i} className={`${styles.word} ${i === 2 ? styles.funWord : ''}`}>
              <span className={styles.initial}>{first}</span><span className={styles.rest}>{rest}</span>
            </span>
          ))}
        </p>
        <svg className={styles.signature} viewBox={SIGNATURE_VIEWBOX} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {SIGNATURE_STROKES.map((s, i) => (
            <path key={i} data-sign-stroke d={s.d} strokeWidth={s.width * 1.15} pathLength={1}
              style={{ animationDelay: `${s.start}ms`, animationDuration: `${Math.max(s.end - s.start, 160) * 1.25}ms` }} />
          ))}
        </svg>
      </div>
      <p className={styles.name}>
        <span className={styles.motto} lang="en">Make work <em>fun</em> again.</span>
        <span className={styles.nameHand}>Marius Fahrländer</span>
        <span className={styles.nameRole}>{de ? `Gründer · SAIMÔR` : `Founder · SAIMÔR`}</span>
      </p>
      {!compact && <p className={styles.promise}>{de ? 'Mehr Raum für das, was Menschen gerne tun. Dafür bauen wir SAIMÔR.' : 'More room for the work people love. That is why we build SAIMÔR.'}</p>}
      {!compact && !reduced && <button type="button" className={styles.replay} onClick={run} data-total={total}>
        <RotateCcw size={14} aria-hidden="true" />{de ? 'Verwandlung ansehen' : 'Watch the transformation'}
      </button>}
    </section>
  );
}
