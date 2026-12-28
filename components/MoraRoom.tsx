'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import s from './MoraRoom.module.css';

/**
 * Die MÔRA-Seite beginnt mit dem letzten Bild der OS-Seite: MÔRA hebt vom Sockel ab, wir folgen ihr.
 * Dann legt sie zwei Dinge vor. Jede Wahl schickt Licht zu den Menschen, die es betrifft.
 * Alles ist ein Beispiel mit erfundenen Namen, nichts verlässt die Seite.
 */
type Word = readonly [name: string, says: string];
type Choice = { label: string; why: string; done: string; words: readonly Word[] };
type Matter = { ask: string; choices: readonly [Choice, Choice]; sources: readonly Word[] };
type Copy = {
  hello: string; intro: string; start: string; one: string; two: string; how: string; next: string; last: string;
  end: string; endNote: string; lea: Word; talk: string; again: string; ship: string; note: string;
  see: string; seeText: string; seeLink: string; film: string; matters: readonly [Matter, Matter];
};

const COPY: Record<'de' | 'en', Copy> = {
  de: {
    hello: 'Guten Morgen, ich bin MÔRA.',
    intro: 'Lea fällt heute aus. Ich habe geschaut, wen das trifft, und alles vorbereitet. Zwei Dinge entscheidest du.',
    start: 'Zeig mir das erste', one: 'Das erste', two: 'Das zweite', how: 'Woher weißt du das?', next: 'Und das zweite?', last: 'War das alles?',
    end: 'Ja. Lea kann schlafen.', endNote: 'Du hast zweimal entschieden. Jetzt weiß jeder, woran er ist.', lea: ['Lea', '„Ruh dich aus. Es ist alles geregelt.“'],
    talk: 'Mit uns sprechen', again: 'Anders entscheiden', ship: 'Zurück ins Schiff',
    note: 'Ein Beispiel mit erfundenen Namen. Nichts wird verschickt.',
    see: 'Was darf MÔRA sehen?', seeText: 'Nur, was in SAIMÔR OS liegt oder damit verbunden ist. Nach draußen geht nichts ohne dein Ja. Je nach Anfrage kann ein externer Modellanbieter beteiligt sein.', seeLink: 'Datenschutz und Zugriff',
    film: 'MÔRA hebt von ihrem Sockel im Schiff ab und schwebt zwischen den Planeten hindurch in den Himmel.',
    matters: [
      {
        ask: 'Um 9 Uhr wartet Familie Berger auf Lea. Wer fährt?',
        choices: [
          { label: 'Jonas fährt', why: 'Er ist bis 12 Uhr frei.', done: 'Gut. Ich sage es beiden.', words: [
            ['Jonas', '„Um 9 Uhr zu Familie Berger. Leas Notizen liegen bei dir.“'],
            ['Familie Berger', '„Heute kommt Jonas statt Lea. Es bleibt bei 9 Uhr.“'],
          ] },
          { label: 'Auf morgen legen', why: 'Morgen um 9 Uhr ist noch Platz.', done: 'Gut. Ich frage nach.', words: [
            ['Familie Berger', '„Lea ist heute nicht da. Passt es Ihnen morgen um 9 Uhr?“'],
            ['Jonas', '„Halte dir morgen 9 Uhr frei, falls Lea noch krank ist.“'],
          ] },
        ],
        sources: [['Lea, 6:38 Uhr', '„Bin krank, ich schaffe es heute nicht.“'], ['Kalender', '9 Uhr, Familie Berger, Lea'], ['Kalender', 'Jonas, bis 12 Uhr frei']],
      },
      {
        ask: 'Café Nord erwartet heute Leas Angebot. Was machen wir?',
        choices: [
          { label: 'Ich mache es fertig', why: 'Leas Entwurf steht, nur der Preis fehlt.', done: 'Gut. Der Entwurf liegt bei dir.', words: [
            ['Du', '„Angebot Café Nord, fertig bis auf den Preis.“'],
            ['Café Nord', '„Ihr Angebot kommt heute, ich kümmere mich selbst darum.“'],
          ] },
          { label: 'Um einen Tag bitten', why: 'Café Nord entscheidet erst am Freitag.', done: 'Gut. Ich bitte um einen Tag.', words: [
            ['Café Nord', '„Dürfen wir Ihnen das Angebot morgen schicken?“'],
          ] },
        ],
        sources: [['Café Nord, gestern', '„Wir freuen uns morgen auf Ihr Angebot. Am Freitag entscheiden wir.“'], ['Leas Entwurf', 'Angebot Café Nord, Preis noch offen']],
      },
    ],
  },
  en: {
    hello: 'Good morning, I am MÔRA.',
    intro: 'Lea is out today. I looked at who that affects and prepared everything. Two things are yours to decide.',
    start: 'Show me the first', one: 'The first', two: 'The second', how: 'How do you know?', next: 'And the second?', last: 'Is that all?',
    end: 'Yes. Lea can sleep.', endNote: 'You decided twice. Now everyone knows where they stand.', lea: ['Lea', '“Get some rest. Everything is taken care of.”'],
    talk: 'Talk to us', again: 'Decide differently', ship: 'Back to the ship',
    note: 'An example with invented names. Nothing is sent.',
    see: 'What can MÔRA see?', seeText: 'Only what is in SAIMÔR OS or connected to it. Nothing goes out without your yes. Depending on the request, an external model provider may be involved.', seeLink: 'Privacy and access',
    film: 'MÔRA lifts off her pedestal in the ship and floats between the planets into the sky.',
    matters: [
      {
        ask: 'The Berger family expects Lea at 9. Who goes?',
        choices: [
          { label: 'Jonas goes', why: 'He is free until noon.', done: 'Good. I will tell them both.', words: [
            ['Jonas', '“9 am at the Berger family. You have Lea’s notes.”'],
            ['Berger family', '“Jonas is coming instead of Lea today. Still at 9.”'],
          ] },
          { label: 'Move it to tomorrow', why: 'Tomorrow at 9 is still open.', done: 'Good. I will ask them.', words: [
            ['Berger family', '“Lea is not in today. Would tomorrow at 9 suit you?”'],
            ['Jonas', '“Keep 9 am free tomorrow in case Lea is still ill.”'],
          ] },
        ],
        sources: [['Lea, 6:38 am', '“I am ill, I can’t make it today.”'], ['Calendar', '9 am, Berger family, Lea'], ['Calendar', 'Jonas, free until noon']],
      },
      {
        ask: 'Café Nord expects Lea’s quote today. What do we do?',
        choices: [
          { label: 'I will finish it', why: 'Lea’s draft is ready, only the price is missing.', done: 'Good. The draft is with you.', words: [
            ['You', '“Quote for Café Nord, complete except for the price.”'],
            ['Café Nord', '“Your quote will arrive today, I am seeing to it myself.”'],
          ] },
          { label: 'Ask for one more day', why: 'Café Nord decides on Friday.', done: 'Good. I will ask for a day.', words: [
            ['Café Nord', '“May we send you the quote tomorrow?”'],
          ] },
        ],
        sources: [['Café Nord, yesterday', '“We look forward to your quote tomorrow. We decide on Friday.”'], ['Lea’s draft', 'Quote for Café Nord, price still open']],
      },
    ],
  },
};

/** 0 Begrüßung, 1 erste Frage, 2 erste Antwort, 3 zweite Frage, 4 zweite Antwort, 5 Schluss */
type Step = 0 | 1 | 2 | 3 | 4 | 5;

export default function MoraRoom({ locale }: { locale: 'de' | 'en' }) {
  const c = COPY[locale];
  const de = locale === 'de';
  const [format, setFormat] = useState<'quer' | 'hoch' | null>(null);
  const [calm, setCalm] = useState(false);
  const [here, setHere] = useState(false);
  const [alive, setAlive] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [picked, setPicked] = useState<readonly [0 | 1, 0 | 1]>([0, 0]);
  const [threads, setThreads] = useState<string[]>([]);
  const page = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLSpanElement>(null);
  const ride = useRef<HTMLVideoElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const people = useRef<HTMLUListElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const query = window.matchMedia?.('(max-aspect-ratio: 9/10)');
    const pick = () => setFormat(query?.matches ? 'hoch' : 'quer');
    pick();
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setCalm(true); setHere(true); }
    if (window.location.hash) setHere(true);
    query?.addEventListener?.('change', pick);
    return () => query?.removeEventListener?.('change', pick);
  }, []);

  const float = useCallback(() => {
    const film = loop.current;
    if (!film) return;
    film.muted = true;
    void film.play()?.then(() => setAlive(true)).catch(() => setAlive(true));
  }, []);

  // Der Film läuft ohne Ton, damit der Browser ihn von selbst starten lässt. Klappt das nicht, steht sie einfach da.
  useEffect(() => {
    const film = ride.current;
    if (!film || !format || calm) return;
    film.muted = true;
    void film.play()?.catch(float);
  }, [calm, float, format]);

  // Wer nicht warten mag, bewegt sich einfach: Klick, Taste oder Mausrad holen MÔRAs Worte sofort.
  useEffect(() => {
    if (here) return;
    const hurry = () => setHere(true);
    const kinds = ['pointerdown', 'keydown', 'wheel'] as const;
    kinds.forEach((kind) => window.addEventListener(kind, hurry, { passive: true }));
    return () => kinds.forEach((kind) => window.removeEventListener(kind, hurry));
  }, [here]);

  // Der Blick folgt der Maus ganz leicht, genau wie im Schiff.
  useEffect(() => {
    if (calm) return;
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      tx = (0.5 - event.clientX / window.innerWidth) * 26;
      ty = (0.5 - event.clientY / window.innerHeight) * 16;
    };
    const tick = () => {
      frame = requestAnimationFrame(tick);
      x += (tx - x) * 0.03; y += (ty - y) * 0.03;
      if (picture.current) picture.current.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(1.036)`;
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointer);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', onPointer); };
  }, [calm]);

  const go = (next: Step) => { setHere(true); setThreads([]); setStep(next); };
  const decide = (matter: 0 | 1, choice: 0 | 1) => {
    setPicked((old) => (matter === 0 ? [choice, old[1]] : [old[0], choice]));
    go(matter === 0 ? 2 : 4);
  };

  useEffect(() => {
    if (step === 0) return;
    title.current?.focus({ preventScroll: true });
    // Jeder Schritt beginnt oben bei ihr, auch wenn die Wahl am Handy weiter unten lag.
    page.current?.scrollIntoView?.({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  }, [calm, step]);

  // Lichtfäden von MÔRA zu jedem Menschen, der jetzt Bescheid bekommt.
  useLayoutEffect(() => {
    if (step !== 2 && step !== 4 && step !== 5) return;
    const draw = () => {
      if (!page.current || !orb.current || !people.current) return;
      const o = page.current.getBoundingClientRect(), m = orb.current.getBoundingClientRect(), r = m.width / 2;
      const cx = m.left - o.left + r, cy = m.top - o.top + r;
      // Der Ort im Aufbau, nicht im Augenblick: Die Zeilen gleiten beim Erscheinen noch.
      const place = (dot: HTMLElement) => {
        let x = dot.offsetWidth / 2, y = dot.offsetHeight / 2, node: HTMLElement | null = dot;
        while (node && node !== page.current) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent as HTMLElement | null; }
        return [x, y] as const;
      };
      setThreads(Array.from(people.current.querySelectorAll('i')).map((dot) => {
        const [x, y] = place(dot);
        if (y - cy > r * 1.05 && x - cx < r) {
          // Hochformat: am linken Rand hinunter wie ein Stamm, nie durch die Worte.
          const x0 = cx - r * 0.8, y0 = cy + r * 0.6, bend = cy + r * 1.12;
          return `M${x0.toFixed(1)} ${y0.toFixed(1)}C${((x0 + x) / 2).toFixed(1)} ${(y0 + 8).toFixed(1)} ${x.toFixed(1)} ${(y0 + 14).toFixed(1)} ${x.toFixed(1)} ${bend.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        const a = Math.max(-0.7, Math.min(0.7, (y - cy) / (r * 3.2))), x0 = cx + Math.cos(a) * r, y0 = cy + Math.sin(a) * r, w = x - x0;
        return `M${x0.toFixed(1)} ${y0.toFixed(1)}C${(x0 + w * 0.45).toFixed(1)} ${(y0 + (y0 - cy) * 0.5).toFixed(1)} ${(x - w * 0.42).toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }));
    };
    draw();
    const timer = window.setTimeout(draw, 700);
    window.addEventListener('resize', draw);
    return () => { window.clearTimeout(timer); window.removeEventListener('resize', draw); };
  }, [step, format]);

  const index = step >= 3 ? 1 : 0;
  const matter = c.matters[index];
  const answer = matter.choices[picked[index]];
  const first = c.matters[0].choices[picked[0]], second = c.matters[1].choices[picked[1]];
  const words: readonly Word[] = step === 5 ? [c.lea, ...first.words, ...second.words] : answer.words;
  const answered = step === 2 || step === 4 || step === 5;

  return (
    <div ref={page} className={s.page} data-mora-room="" data-step={step} data-here={here ? 'true' : 'false'}>
      <div className={s.frame}>
        <div ref={picture} className={s.picture}>
          {format && !calm ? (
            <>
              <video
                key={`fahrt-${format}`} ref={ride} className={s.film} muted playsInline preload="auto" aria-label={c.film}
                poster={`/film/schluss-${format}.webp`} src={`/film/mora-fahrt-${format}.mp4`} onEnded={float} onError={float}
              />
              <video
                key={`mora-${format}`} ref={loop} className={s.film} data-on={alive ? 'true' : 'false'} muted loop playsInline preload="auto"
                aria-hidden="true" tabIndex={-1} poster={`/film/mora-${format}.webp`} src={`/film/mora-${format}.mp4`}
              />
            </>
          ) : null}
          {calm ? <div className={s.stillness} /> : null}
          <span ref={orb} className={s.orb} aria-hidden="true">{answered ? <b key={step} /> : null}</span>
        </div>
      </div>
      <div className={s.shade} aria-hidden="true" />

      <svg className={s.threads} aria-hidden="true">
        {answered ? threads.map((d, i) => (
          <g key={`${step}-${i}`} style={{ '--i': i } as React.CSSProperties}><path className={s.halo} d={d} pathLength={1} /><path d={d} pathLength={1} /></g>
        )) : null}
      </svg>

      <section id="zusammenhang" className={s.panel} aria-live="polite" data-testid="mora-room">
        <div key={step} className={s.scene}>
          {step === 0 ? (
            <>
              <h1 ref={title}>{c.hello}</h1>
              <p className={s.intro}>{c.intro}</p>
              <button type="button" className={s.go} onClick={() => go(1)}>{c.start}</button>
            </>
          ) : null}

          {step === 1 || step === 3 ? (
            <>
              <p className={s.count}>{index === 0 ? c.one : c.two}</p>
              <h1 ref={title} tabIndex={-1}>{matter.ask}</h1>
              <div className={s.choices}>
                {matter.choices.map((choice, i) => (
                  <button key={choice.label} type="button" onClick={() => decide(index, i as 0 | 1)}><strong>{choice.label}</strong><span>{choice.why}</span></button>
                ))}
              </div>
              <details className={s.how}>
                <summary>{c.how}</summary>
                <dl>{matter.sources.map(([from, text]) => <div key={from + text}><dt>{from}</dt><dd>{text}</dd></div>)}</dl>
              </details>
            </>
          ) : null}

          {answered ? (
            <>
              <h1 ref={title} tabIndex={-1}>{step === 5 ? c.end : answer.done}</h1>
              {step === 5 ? <p className={s.intro}>{c.endNote}</p> : null}
              <ul ref={people} className={s.people} data-short={step === 5 ? 'true' : undefined}>
                {words.map(([name, says], i) => (
                  <li key={name + says} style={{ '--i': i } as React.CSSProperties}><i aria-hidden="true" /><strong>{name}</strong><span>{says}</span></li>
                ))}
              </ul>
              {step === 5 ? (
                <nav className={s.end} aria-label="MÔRA">
                  <Link className={s.go} href={de ? '/de/kontakt' : '/en/contact'}>{c.talk}</Link>
                  <button type="button" onClick={() => go(1)}>{c.again}</button>
                  <Link href={de ? '/de/os' : '/en/os'}>{c.ship}</Link>
                </nav>
              ) : <button type="button" className={s.go} onClick={() => go(step === 2 ? 3 : 5)}>{step === 2 ? c.next : c.last}</button>}
            </>
          ) : null}
        </div>
      </section>

      <aside id="im-os" className={s.aside}>
        <p>{c.note}</p>
        <details>
          <summary>{c.see}</summary>
          <p>{c.seeText} <Link href={de ? '/de/trust' : '/en/trust'}>{c.seeLink}</Link></p>
        </details>
      </aside>
    </div>
  );
}
