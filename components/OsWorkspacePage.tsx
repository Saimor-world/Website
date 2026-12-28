'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FILM_EVENT } from '@/lib/filmEvent';
import s from './OsWorkspacePage.module.css';

/**
 * Die OS-Seite ist ein einziger Flug: Man steht im Dunkeln vor einem Planeten, tritt ein und sitzt am Ende im Schiff.
 * Der Film trägt die Seite, die Worte liegen als echter Text darüber. Nichts blättert, nichts springt.
 */
type Phase = 'still' | 'flug' | 'schiff';

/** Der Film beginnt 1,5 s nach dem Nullpunkt der Partitur, alle Zeiten unten sind Filmzeiten in Sekunden. */
const CUES = { newsIn: 5.4, newsOut: 11.4, firstIn: 13.4, firstOut: 19.2, secondIn: 21, secondOut: 27.4, brand: 34.2, line: 37, mora: 40 };

const content = {
  de: {
    open: 'Deine Firma ist schon wach.', enter: 'Eintreten', hint: '45 Sekunden, am besten mit Ton', time: '6:40 Uhr', news: 'Lea ist krank.',
    first: 'Wer muss das jetzt wissen?', second: 'Alle, die es betrifft, wissen es schon.',
    brand: 'SAIMÔR', line: 'Sieh deine Firma.', mora: 'Guten Morgen. Zwei Dinge brauchen dich.',
    toMora: 'Zu MÔRA', talk: 'Gespräch', again: 'Noch einmal', skip: 'Überspringen', soundOff: 'Ton aus', soundOn: 'Ton an',
    film: 'Flug durch einen dunklen Himmel: Die Sonne geht hinter einem Planeten auf, sechs Planeten verbinden sich durch Lichtfäden, am Ende erwacht MÔRA im Schiff.',
  },
  en: {
    open: 'Your company is already awake.', enter: 'Enter', hint: '45 seconds, best with sound', time: '6:40 am', news: 'Lea is ill.',
    first: 'Who needs to know?', second: 'Everyone it affects already does.',
    brand: 'SAIMÔR', line: 'See your company.', mora: 'Good morning. Two things need you.',
    toMora: 'Go to MÔRA', talk: 'Talk', again: 'Once more', skip: 'Skip', soundOff: 'Sound off', soundOn: 'Sound on',
    film: 'A flight through a dark sky: the sun rises behind a planet, six planets are joined by threads of light, and MÔRA awakens in the ship.',
  },
} as const;

const quiet = (on: boolean) => { window.dispatchEvent(new CustomEvent(FILM_EVENT, { detail: on })); };

export default function OsWorkspacePage({ locale }: { locale: 'de' | 'en' }) {
  const c = content[locale];
  const de = locale === 'de';
  const [phase, setPhase] = useState<Phase>('still');
  const [cue, setCue] = useState({ news: false, first: false, second: false, brand: false, line: false, mora: false });
  const [format, setFormat] = useState<'quer' | 'hoch' | null>(null);
  const [alive, setAlive] = useState(false);
  const [muted, setMuted] = useState(false);
  const picture = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLVideoElement>(null);
  const ship = useRef<HTMLVideoElement>(null);
  const phaseRef = useRef<Phase>('still');
  const contact = de ? '/de/kontakt' : '/en/contact';
  const mora = de ? '/mora' : '/en/mora';

  const go = useCallback((next: Phase) => { phaseRef.current = next; setPhase(next); }, []);

  // Hoch- oder Querformat wird einmal gewählt und wechselt nur, solange der Flug nicht läuft.
  useEffect(() => {
    const query = window.matchMedia?.('(max-aspect-ratio: 9/10)');
    const pick = () => { if (phaseRef.current !== 'flug') setFormat(query?.matches ? 'hoch' : 'quer'); };
    pick();
    query?.addEventListener?.('change', pick);
    return () => query?.removeEventListener?.('change', pick);
  }, []);

  const arrive = useCallback(() => {
    if (phaseRef.current === 'schiff') return;
    flight.current?.pause();
    go('schiff');
    quiet(false);
    setCue({ news: false, first: false, second: false, brand: true, line: true, mora: true });
    const loop = ship.current;
    if (loop) void loop.play()?.then(() => setAlive(true)).catch(() => setAlive(true));
  }, [go]);

  const enter = useCallback(() => {
    const film = flight.current;
    if (!film || phaseRef.current === 'flug') return;
    ship.current?.pause();
    setAlive(false);
    setCue({ news: false, first: false, second: false, brand: false, line: false, mora: false });
    film.currentTime = 0;
    film.muted = false;
    setMuted(false);
    go('flug');
    quiet(true);
    // Mit Mausrad oder Wischen erlaubt der Browser keinen Ton. Dann fliegen wir stumm, der Tonknopf bleibt.
    void film.play()?.catch(() => { film.muted = true; setMuted(true); return film.play(); }).catch(arrive);
  }, [arrive, go]);

  const sound = () => {
    const film = flight.current;
    if (!film) return;
    film.muted = !film.muted;
    setMuted(film.muted);
    quiet(!film.muted);
  };

  // Ein einziger Takt: Er führt die Worte zum Bild und lässt den Blick sanft der Maus folgen.
  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      tx = (0.5 - event.clientX / window.innerWidth) * 26;
      ty = (0.5 - event.clientY / window.innerHeight) * 16;
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!still && picture.current) {
        x += (tx - x) * 0.03; y += (ty - y) * 0.03;
        const breath = phaseRef.current === 'still' ? 0.008 * Math.sin(now / 5200) : 0;
        picture.current.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(1.036 + breath).toFixed(4)})`;
      }
      if (phaseRef.current !== 'flug' || !flight.current) return;
      const t = flight.current.currentTime;
      if (t > 22 && ship.current?.preload === 'none') { ship.current.preload = 'auto'; ship.current.load(); }
      const next = {
        news: t > CUES.newsIn && t < CUES.newsOut,
        first: t > CUES.firstIn && t < CUES.firstOut, second: t > CUES.secondIn && t < CUES.secondOut,
        brand: t > CUES.brand, line: t > CUES.line, mora: t > CUES.mora,
      };
      setCue((old) => (Object.keys(next) as (keyof typeof next)[]).some((key) => old[key] !== next[key]) ? next : old);
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointer);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', onPointer); };
  }, []);

  // Eintreten geht auch mit einer Bewegung nach vorn. Während des Flugs lenkt nichts ab, nur Escape springt ans Ziel.
  useEffect(() => {
    let touch: number | null = null;
    const forward = () => { if (phaseRef.current === 'still') enter(); };
    const onWheel = (event: WheelEvent) => { if (event.deltaY > 18) forward(); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === 'PageDown') forward();
      if (event.key === 'Escape' && phaseRef.current === 'flug') arrive();
    };
    const onStart = (event: TouchEvent) => { touch = event.touches[0]?.clientY ?? null; };
    const onEnd = (event: TouchEvent) => {
      const end = event.changedTouches[0]?.clientY;
      if (touch !== null && end !== undefined && touch - end > 46) forward();
      touch = null;
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [arrive, enter]);

  // Die Kopfzeile tritt während des Flugs zurück und kommt mit MÔRA wieder.
  const away = phase === 'flug' && !cue.mora;
  useEffect(() => {
    const root = document.documentElement;
    if (away) root.dataset.osFlug = '1'; else delete root.dataset.osFlug;
    return () => { delete root.dataset.osFlug; };
  }, [away]);
  useEffect(() => () => quiet(false), []);

  const on = (value: boolean) => (value ? 'true' : 'false');

  return (
    <div className={s.page} data-os-room="" data-os-phase={phase} data-format={format ?? undefined}>
      <div className={s.frame}>
        <div ref={picture} className={s.picture}>
          {format ? (
            <>
              <video
                key={`flug-${format}`} ref={flight} className={s.film} playsInline preload="auto" aria-label={c.film}
                poster={`/film/start-${format}.webp`} src={`/film/flug-${format}.mp4`} onEnded={arrive}
                onError={() => { if (phaseRef.current === 'flug') arrive(); }}
              />
              <video
                key={`schiff-${format}`} ref={ship} className={s.film} data-on={on(phase === 'schiff' && alive)} muted loop playsInline
                preload="none" aria-hidden="true" tabIndex={-1} poster={`/film/schluss-${format}.webp`} src={`/film/schiff-${format}.mp4`}
              />
            </>
          ) : null}
          <div className={s.words}>
            <p className={s.news} data-on={on(cue.news)} aria-hidden={!cue.news}><small>{c.time}</small>{c.news}</p>
            <p className={s.first} data-on={on(cue.first)} aria-hidden={!cue.first}>{c.first}</p>
            <p className={s.second} data-on={on(cue.second)} aria-hidden={!cue.second}>{c.second}</p>
          </div>
          <div className={s.name} data-on={on(cue.brand)} aria-hidden={!cue.brand}>
            {cue.brand ? <h1>{c.brand}</h1> : <span className={s.ghost}>{c.brand}</span>}
            <p data-on={on(cue.line)}>{c.line}</p>
          </div>
          <Link className={s.mora} href={mora} data-on={on(cue.mora)} aria-label={c.toMora} tabIndex={cue.mora ? 0 : -1} aria-hidden={!cue.mora} />
        </div>
      </div>

      <div className={s.arrival} data-on={on(phase === 'still')}>
        {phase === 'still' ? <h1><small>SAIMÔR OS</small>{c.open}</h1> : null}
      </div>
      {phase === 'still' ? (
        <div className={s.door}>
          <button type="button" className={s.enter} onClick={enter}><span>{c.enter}</span></button>
          <p>{c.hint}</p>
        </div>
      ) : null}

      {phase === 'flug' ? (
        <div className={s.controls} data-on={on(!cue.mora)}>
          <button type="button" onClick={sound}>{muted ? c.soundOn : c.soundOff}</button>
          <button type="button" onClick={arrive}>{c.skip}</button>
        </div>
      ) : null}

      {cue.mora ? (
        <div className={s.helm}>
          <p>{c.mora}</p>
          <nav aria-label="SAIMÔR OS">
            <Link className={s.talk} href={contact}>{c.talk}</Link>
            <Link href={mora}>MÔRA</Link>
            <button type="button" onClick={enter}>{c.again}</button>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
