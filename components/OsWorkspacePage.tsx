'use client';

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { MoraLight } from './MoraLight';
import s from './OsWorkspacePage.module.css';

const LAST = 3;

const content = {
  de: {
    acts: [
      ['Alles gleichzeitig.', 'Nie ganz da.'],
      ['Und plötzlich', 'wird es still.'],
      ['Du musst nichts suchen.', 'Es ist schon da.'],
      ['SAIMÔR OS.'],
    ],
    close: 'Ein anderes Gefühl von Arbeit.',
    enter: 'Eintreten',
    next: 'Weiter',
    talk: 'Gespräch',
    mora: 'MÔRA',
    again: 'Nochmal',
    progress: 'Akt',
    hold: 'Halten, bis der Raum ruhig wird',
  },
  en: {
    acts: [
      ['Everything at once.', 'Never fully here.'],
      ['And suddenly,', 'it’s quiet.'],
      ['Nothing to chase.', 'Everything in place.'],
      ['SAIMÔR OS.'],
    ],
    close: 'A different feeling of work.',
    enter: 'Enter',
    next: 'Continue',
    talk: 'Talk',
    mora: 'MÔRA',
    again: 'Again',
    progress: 'Act',
    hold: 'Hold until the room settles',
  },
} as const;

function startAct() {
  if (typeof window === 'undefined') return 0;
  return window.location.hash === '#os-workflow' ? 2 : 0;
}

export default function OsWorkspacePage({ locale }: { locale: 'de' | 'en' }) {
  const c = content[locale];
  const de = locale === 'de';
  const [act, setAct] = useState(0);
  const [held, setHeld] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touchY = useRef<number | null>(null);
  const wheelLock = useRef(0);
  const contact = de ? '/de/kontakt' : '/en/contact';
  const mora = de ? '/mora' : '/en/mora';

  const go = (next: number) => {
    setHeld(false);
    setAct(Math.max(0, Math.min(LAST, next)));
  };

  useEffect(() => {
    setAct(startAct());
  }, []);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        setAct((value) => Math.min(LAST, value + 1));
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        setAct((value) => Math.max(0, value - 1));
      }
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const now = Date.now();
      if (now - wheelLock.current < (reduce ? 240 : 720)) return;
      if (Math.abs(event.deltaY) < 18) return;
      wheelLock.current = now;
      setAct((value) => Math.max(0, Math.min(LAST, value + (event.deltaY > 0 ? 1 : -1))));
    };

    const onPointer = (event: PointerEvent) => {
      if (reduce) return;
      const box = node.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width - 0.5) * 28;
      const y = ((event.clientY - box.top) / box.height - 0.5) * 22;
      node.style.setProperty('--px', `${x.toFixed(1)}px`);
      node.style.setProperty('--py', `${y.toFixed(1)}px`);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: false });
    node.addEventListener('pointermove', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      node.removeEventListener('pointermove', onPointer);
    };
  }, []);

  const onTouchStart = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') touchY.current = event.clientY;
  };
  const onTouchEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (touchY.current == null) return;
    const delta = touchY.current - event.clientY;
    touchY.current = null;
    if (Math.abs(delta) < 46) return;
    go(act + (delta > 0 ? 1 : -1));
  };

  return (
    <div
      ref={stage}
      className={s.page}
      data-os-room=""
      data-os-act={act}
      data-os-held={held ? 'true' : 'false'}
      onPointerDown={onTouchStart}
      onPointerUp={onTouchEnd}
    >
      <div className={s.pressure} aria-hidden="true" />
      <div className={s.dawn} aria-hidden="true" />
      <div className={s.horizon} aria-hidden="true" />

      {(act === 1 || act === 2) && (
        <div className={s.presence} aria-hidden="true">
          <span className={s.halo} />
          <span className={s.stone}>
            <MoraLight tone="soft" priority sizes="(max-width: 760px) 220px, 280px" />
          </span>
        </div>
      )}

      <div className={s.copy}>
        <h1 id="os-title">{c.acts[act].map((line, index) => <span key={line}>{index > 0 ? ' ' : ''}{line}</span>)}</h1>
        {act === 3 ? <p className={s.closeLine}>{c.close}</p> : null}
      </div>

      {act === 2 ? (
        <button
          type="button"
          className={s.hold}
          aria-pressed={held}
          aria-label={c.hold}
          onPointerDown={() => setHeld(true)}
          onPointerUp={() => setHeld(false)}
          onPointerLeave={() => setHeld(false)}
          onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') setHeld(true); }}
          onKeyUp={() => setHeld(false)}
        />
      ) : null}

      <div className={s.dock}>
        {act < 3 ? (
          <button type="button" className={s.invite} onClick={() => go(act + 1)}>
            {act === 0 ? c.enter : c.next}
          </button>
        ) : (
          <div className={s.exits}>
            <Link className={s.invite} href={contact}>{c.talk}</Link>
            <Link className={s.quiet} href={mora}>{c.mora}</Link>
            <button type="button" className={s.quiet} onClick={() => go(0)}>{c.again}</button>
          </div>
        )}
        <div className={s.progress} role="tablist" aria-label={c.progress}>
          {c.acts.map((label, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={act === index}
              aria-label={`${c.progress} ${index + 1}`}
              className={s.mark}
              data-on={act === index ? 'true' : 'false'}
              onClick={() => go(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
