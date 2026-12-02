'use client';

import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DRAWN_NAME_STROKES, DRAWN_NAME_VIEWBOX } from './signature-drawn';
import styles from './FounderSignature.module.css';

/** Der Name des Gründers, gezeichnet (nicht die echte Unterschrift, siehe signature-drawn.ts). Nur im Gründerbereich. */
export default function FounderSignature({ locale }: { locale: 'de' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') { setDrawn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(1); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const de = locale === 'de';
  return <div ref={ref} className={styles.sign} data-founder-signature data-drawn={drawn || undefined}>
    <svg key={run} viewBox={DRAWN_NAME_VIEWBOX} className={styles.svg} data-run={run > 0 || undefined} role="img" aria-label={de ? 'Gezeichneter Namenszug: Fahrländer' : 'Drawn name: Fahrländer'}>
      {DRAWN_NAME_STROKES.map((s, i) => <path key={i} d={s.d} pathLength={1} data-name-stroke data-cheap-motion style={{ animationDelay: `${s.start}ms`, animationDuration: `${s.end - s.start}ms` }} />)}
    </svg>
    <div className={styles.row}><p className={styles.caption}><span>Marius Fahrländer</span><span>{de ? 'Gründer · SAIMÔR' : 'Founder · SAIMÔR'}</span></p>
    {run > 0 ? <button type="button" className={styles.replay} onClick={() => setRun(r => r + 1)} aria-label={de ? 'Namenszug noch einmal zeichnen' : 'Draw the name again'}><RotateCcw size={14} aria-hidden="true" /></button> : null}</div>
  </div>;
}
