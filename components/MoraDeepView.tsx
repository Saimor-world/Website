'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import JadePresence from './JadePresence';
import GlassPlanet, { type GlassBiome } from './GlassPlanet';
import { UNIVERSE } from '@/lib/mora-guide-copy';
import styles from './MoraDeepView.module.css';

type Props = { locale: 'de' | 'en' };
type Step = 1 | 2 | 3;
type Spot = { x: number; y: number; d: number };

/** How long the first two sentences stay before the film moves on (the third one stays). */
const STEP_MS = [6000, 6500];
const LIGHTS: Record<string, { biome: GlassBiome; phone: Spot; wide: Spot }> = {
  os: { biome: 'earth', phone: { x: 0.5, y: 0.33, d: 68 }, wide: { x: 0.5, y: 0.32, d: 124 } },
  files: { biome: 'forest', phone: { x: 0.2, y: 0.22, d: 40 }, wide: { x: 0.32, y: 0.2, d: 66 } },
  work: { biome: 'water', phone: { x: 0.79, y: 0.2, d: 46 }, wide: { x: 0.68, y: 0.19, d: 76 } },
  agents: { biome: 'light', phone: { x: 0.23, y: 0.46, d: 34 }, wide: { x: 0.35, y: 0.49, d: 56 } },
  security: { biome: 'stone', phone: { x: 0.77, y: 0.44, d: 34 }, wide: { x: 0.65, y: 0.49, d: 56 } },
};
/** A guided, accessible product map; no photography or duplicated reflections. */
export default function MoraDeepView({ locale }: Props) {
  const c = UNIVERSE[locale];
  const [step, setStep] = useState<Step>(1);
  const [focus, setFocus] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [wide, setWide] = useState(false);
  const [entry, setEntry] = useState<'portal' | 'mora' | null>(null);
  const world = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const remaining = useRef(STEP_MS[0]);
  const still = paused || reduced;
  const stop = focus === null ? undefined : c.stops[focus];

  const open = useCallback((index: number, push = true) => {
    setStep(3); setFocus(index);
    if (push) window.history.pushState(null, '', `#${c.stops[index].id}`);
  }, [c.stops]);
  const close = useCallback((push = true) => {
    setFocus(null);
    if (push && window.location.hash) window.history.pushState(null, '', window.location.pathname + window.location.search);
  }, []);
  const next = () => (focus !== null && focus < c.stops.length - 1 ? open(focus + 1) : close());
  const restart = () => { close(); setStep(1); heading.current?.focus({ preventScroll: true }); };

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const large = window.matchMedia?.('(min-width: 900px)');
    const sync = () => {
      const calm = Boolean(media?.matches);
      setReduced(calm); setWide(Boolean(large?.matches));
      // Under reduced motion there is no film: straight to the lights.
      if (calm) setStep(3);
    };
    const restore = () => {
      const origin = new URLSearchParams(window.location.search).get('from');
      setEntry(origin === 'portal' || origin === 'mora' ? origin : null);
      const found = c.stops.findIndex(s => `#${s.id}` === window.location.hash);
      if (found >= 0) { setStep(3); setFocus(found); } else setFocus(null);
    };
    sync(); restore();
    media?.addEventListener?.('change', sync); large?.addEventListener?.('change', sync);
    window.addEventListener('popstate', restore);
    return () => {
      media?.removeEventListener?.('change', sync); large?.removeEventListener?.('change', sync);
      window.removeEventListener('popstate', restore);
    };
  }, [c.stops]);

  // The film: each sentence stays its time, then the next step. Pause keeps the rest of the time.
  useEffect(() => { remaining.current = STEP_MS[step - 1] ?? 0; }, [step]);
  useEffect(() => {
    if (step >= 3 || still) return;
    const started = Date.now();
    const timer = window.setTimeout(() => setStep(current => (current < 3 ? (current + 1) as Step : current)), remaining.current);
    return () => { window.clearTimeout(timer); remaining.current = Math.max(0, remaining.current - (Date.now() - started)); };
  }, [step, still]);

  useEffect(() => {
    if (focus === null) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focus, close]);

  const home = locale === 'de' ? '/de' : '/en';
  const product = locale === 'de' ? '/mora' : '/en/mora';
  const backHref = entry === 'portal' ? `${home}#system` : entry === 'mora' ? `${product}#deep-view` : home;
  const backLabel = entry === 'portal' ? (locale === 'de' ? 'Zurück zum Portal' : 'Back to the portal') : entry === 'mora' ? (locale === 'de' ? 'Zurück zu MÔRA' : 'Back to MÔRA') : c.back;
  const languageHref = `${locale === 'de' ? '/en/mora/deep-view' : '/mora/deep-view'}${entry ? `?from=${entry}` : ''}`;
  const layout = wide ? 'wide' : 'phone';
  const focused = stop ? LIGHTS[stop.id] : undefined;
  const lightsLive = step === 3 && focus === null;

  return (
    <div ref={world} className={styles.world} data-step={step} data-focus={focus !== null} data-paused={paused} data-still={still} data-testid="deep-universe"
      style={focused ? { '--fx': `${focused[layout].x * 100}%`, '--fy': `${focused[layout].y * 100}%` } as CSSProperties : undefined}>
      <div className={styles.scene} aria-hidden="true">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={styles.field}>
          <g fill="none" stroke="#c9dfd6" strokeOpacity=".19">
            {Array.from({length:24},(_,i)=><path key={i} d={`M-120 ${100+i*26} C320 ${-100+i*22} 750 ${880-i*19} 1320 ${100+i*23}`} strokeWidth=".8"/>)}
          </g>
          <g fill="none" stroke="#bce4d0" strokeOpacity=".23">
            {Array.from({length:12},(_,i)=><ellipse key={i} cx="600" cy="320" rx={140+i*24} ry={60+i*15} transform="rotate(-18 600 320)" strokeWidth=".7"/>)}
          </g>
        </svg>
      </div>

      <header className={styles.topbar}>
        <Link href={backHref} className={styles.back}><ArrowLeft size={15} aria-hidden="true" />{backLabel}</Link>
        <h1 ref={heading} tabIndex={-1} className={styles.title}>{c.title}</h1>
        <div className={styles.controls}>
          <Link className={styles.language} href={languageHref} aria-label={locale === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}>{locale === 'de' ? 'EN' : 'DE'}</Link>
          <button type="button" className={styles.motion} onClick={() => setPaused(value => !value)} aria-label={c.pause} aria-pressed={paused}>
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>
        <div className={styles.progress} aria-hidden="true">
          {[0, 1, 2].map(i => <i key={i}><b key={`${i}-${step}`} data-state={step > i + 1 || (i === 2 && step === 3) ? 'done' : step === i + 1 ? 'active' : 'todo'}
            style={{ animationDuration: `${STEP_MS[i] ?? 1}ms` }} /></i>)}
        </div>
      </header>

      <section className={styles.stage} aria-label={c.title} data-testid="universe-map">
        {c.stops.map((s, i) => {
          const light = LIGHTS[s.id], p = light[layout];
          return <button key={s.id} type="button" className={styles.light} data-body={s.id} aria-label={`${s.title}: ${s.sub}`}
            aria-hidden={!lightsLive} tabIndex={lightsLive ? 0 : -1} onClick={() => open(i)}
            style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, '--d': `${p.d}px` } as CSSProperties}>
            <span className={styles.float} data-cheap-motion><GlassPlanet biome={light.biome} size={p.d} still={still} /></span>
            <span className={styles.label}>{s.title}<small>{s.sub}</small></span>
          </button>;
        })}

        <div className={styles.mora}>
          <JadePresence size={wide?156:100} decorative alive={!still} state={still?'rest':focus!==null?'listen':'rest'} />
        </div>

        {stop && focused ? <div key={stop.id} className={styles.focus} data-testid={`focus-${stop.id}`}>
          <div className={styles.focusPlanet}><GlassPlanet biome={focused.biome} size={wide ? 220 : 150} still={still} /></div>
          {stop.moons?.map((moon, m) => <div key={moon} className={styles.focusMoon} data-moon={m}>
            <GlassPlanet biome={focused.biome} size={wide ? 40 : 30} still />
            <span className={styles.moonLabel}>{moon}</span>
          </div>)}
          <p className={styles.focusTitle}>{stop.title}<small>{stop.sub}</small></p>
        </div> : null}

        {stop ? <div className={styles.bubble} role="status" key={`stop-${stop.id}`}>
          <p>{stop.text}</p>
          <div className={styles.actions}>
            {stop.action ? <Link className={styles.ghost} href={stop.action.href}>{stop.action.label}</Link> : null}
            <button type="button" className={styles.primary} onClick={next}>{c.next}<ArrowRight size={13} aria-hidden="true" /></button>
            <button type="button" className={styles.ghost} onClick={() => close()}>{c.overview}</button>
          </div>
        </div> : <div className={styles.message} role="status" key={`film-${step}`}>
          <p>{c.film[step - 1]}</p>
          {step === 3 ? <>
            <small>{c.hint}</small>
            <div className={styles.endActions}>
              <Link className={styles.cta} href={c.endAction.href}>{c.endAction.label}</Link>
              <button type="button" className={styles.again} onClick={restart}><RotateCcw size={13} aria-hidden="true" />{c.again}</button>
            </div>
          </> : <small>{step} / 3</small>}
        </div>}
      </section>

      {/* Skip sits bottom right, where intros keep it, and never crowds the top bar on the phone. */}
      {step < 3 && focus === null ? <button type="button" className={styles.skip} onClick={() => setStep(3)}>{c.skip}</button> : null}
      <footer className={styles.footer}><span>{c.status}</span></footer>
    </div>
  );
}
