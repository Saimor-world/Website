'use client';

import { FormEvent, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { MoraLight } from './MoraLight';
import OsField from './OsField';
import s from './OsWorkspacePage.module.css';

function scrollToRoomTarget(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function RoomJump({ href, className, children }: { href: `#${string}`; className?: string; children: ReactNode }) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const id = href.slice(1);
    if (!document.getElementById(id)) return;
    event.preventDefault();
    scrollToRoomTarget(id);
    history.replaceState(history.state, '', href);
  };
  return <a className={className} href={href} onClick={onClick}>{children}</a>;
}

const content = {
  de: {
    kicker: 'SAIMÔR OS',
    title: ['Der Faden', 'bleibt.'] as const,
    lead: 'Draußen bleibt der Lärm. Drinnen bleibt, was zusammengehört.',
    enter: 'In die Tiefe',
    talk: 'Gespräch',
    roomTitle: 'Was treibt gerade durch den Tag?',
    roomLead: 'Berühre einen Impuls. Der Raum antwortet.',
    idle: 'Noch unruhig. Ein Griff genügt.',
    hold: 'Weiter in die Stille',
    own: 'Eigenen Impuls legen',
    ownAction: 'Impuls halten',
    release: 'Wieder öffnen',
    signals: [
      { id: 'open', label: 'noch offen', note: 'Was offen ist, bleibt sichtbar.' },
      { id: 'time', label: '14:00', note: 'Die Zeit bleibt. Der Rest darf sich legen.' },
      { id: 'who', label: 'wer kommt', note: 'Die Frage bleibt, bis du sie hältst.' },
      { id: 'draft', label: 'der Entwurf', note: 'Du kommst zurück. Der Satz wartet.' },
      { id: 'place', label: 'Hofeingang', note: 'Die neuere Spur liegt neben der älteren.' },
      { id: 'later', label: 'später', note: 'Später ist kein Verlust. Nur ein Abstand.' },
    ],
    customNote: 'Dein Impuls bleibt. Der Rest wird still.',
    depthTitle: 'Du gehst. Der Faden nicht.',
    depthLead: 'Ein Zustand bleibt stehen, auch wenn der Tag weiterzieht.',
    closeTitle: 'Wenn du näherkommen willst.',
    mora: 'MÔRA kennenlernen',
    contact: 'Gespräch vereinbaren',
    knowledge: 'Wissen',
  },
  en: {
    kicker: 'SAIMÔR OS',
    title: ['The thread', 'remains.'] as const,
    lead: 'The noise stays outside. Inside, what belongs together remains.',
    enter: 'Into the depth',
    talk: 'Talk',
    roomTitle: 'What is drifting through the day?',
    roomLead: 'Touch an impulse. The room answers.',
    idle: 'Still restless. One hold is enough.',
    hold: 'Further into the quiet',
    own: 'Leave your own impulse',
    ownAction: 'Hold',
    release: 'Open again',
    signals: [
      { id: 'open', label: 'still open', note: 'What is open stays visible.' },
      { id: 'time', label: '2 pm', note: 'The time stays. The rest may settle.' },
      { id: 'who', label: 'who is coming', note: 'The question stays until you hold it.' },
      { id: 'draft', label: 'the draft', note: 'You return. The sentence is waiting.' },
      { id: 'place', label: 'courtyard', note: 'The newer trace sits beside the older one.' },
      { id: 'later', label: 'later', note: 'Later is not a loss. Only a distance.' },
    ],
    customNote: 'Your impulse stays. The rest goes quiet.',
    depthTitle: 'You leave. The thread does not.',
    depthLead: 'One state remains, even as the day moves on.',
    closeTitle: 'If you want to come closer.',
    mora: 'Meet MÔRA',
    contact: 'Book a conversation',
    knowledge: 'Knowledge',
  },
} as const;

export default function OsWorkspacePage({ locale }: { locale: 'de' | 'en' }) {
  const c = content[locale];
  const de = locale === 'de';
  const mora = de ? '/mora' : '/en/mora';
  const contact = de ? '/de/kontakt' : '/en/contact';
  const knowledge = de ? '/de/einstieg' : '/en/entry';
  const [held, setHeld] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [custom, setCustom] = useState('');
  const [depth, setDepth] = useState(0);
  const [core, setCore] = useState({ x: 0.62, y: 0.46 });
  const heldSignal = useMemo(() => c.signals.find((signal) => signal.id === held) ?? null, [c.signals, held]);
  const calm = held || custom ? 1 : Math.min(0.42, depth * 0.55);
  const note = custom ? c.customNote : heldSignal ? heldSignal.note : c.idle;

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === 'os-room' || id === 'os-workflow') {
      requestAnimationFrame(() => scrollToRoomTarget(id));
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.max(window.scrollY, document.body.scrollTop, document.documentElement.scrollTop);
      setDepth(Math.min(1, y / max));
    };
    onScroll();
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => document.removeEventListener('scroll', onScroll, { capture: true });
  }, []);

  useEffect(() => {
    const measure = () => {
      const node = document.querySelector('[data-os-core]');
      if (!node) return;
      const box = node.getBoundingClientRect();
      const visible = box.bottom > 72 && box.top < window.innerHeight - 48;
      if (!visible) return;
      const next = {
        x: Math.min(0.84, Math.max(0.16, (box.left + box.width / 2) / Math.max(window.innerWidth, 1))),
        y: Math.min(0.78, Math.max(0.22, (box.top + box.height / 2) / Math.max(window.innerHeight, 1))),
      };
      setCore((current) => (
        Math.abs(current.x - next.x) < 0.002 && Math.abs(current.y - next.y) < 0.002 ? current : next
      ));
    };
    measure();
    window.addEventListener('resize', measure);
    document.addEventListener('scroll', measure, { passive: true, capture: true });
    return () => {
      window.removeEventListener('resize', measure);
      document.removeEventListener('scroll', measure, { capture: true });
    };
  }, [held, custom]);

  const holdSignal = (id: string) => {
    setCustom('');
    setHeld((current) => (current === id ? null : id));
  };

  const holdCustom = (event: FormEvent) => {
    event.preventDefault();
    const next = draft.trim().slice(0, 42);
    if (!next) return;
    setHeld(null);
    setCustom(next);
    setDraft('');
  };

  const release = () => {
    setHeld(null);
    setCustom('');
  };

  return (
    <div className={s.page} data-os-room="" data-os-calm={calm > 0.7 ? 'true' : 'false'} style={{ ['--depth' as string]: depth }}>
      <OsField calm={calm} depth={depth} coreX={core.x} coreY={core.y} className={s.field} />

      <section className={s.hero} aria-labelledby="os-title">
        <div className={s.heroInner}>
          <p className={s.kicker}>{c.kicker}</p>
          <h1 id="os-title">{c.title[0]}<br />{c.title[1]}</h1>
          <p className={s.lead}>{c.lead}</p>
          <div className={s.actions}>
            <RoomJump className={s.enter} href="#os-room">{c.enter}<ArrowDown size={16} aria-hidden="true" /></RoomJump>
            <Link className={s.talk} href={contact}>{c.talk}</Link>
          </div>
        </div>
      </section>

      <section id="os-room" className={s.room} aria-labelledby="os-room-title">
        <div className={s.roomCopy}>
          <h2 id="os-room-title">{c.roomTitle}</h2>
          <p>{c.roomLead}</p>
        </div>

        <div className={s.stage}>
          <div className={`${s.core} ${calm > 0.7 ? s.coreOn : ''}`} data-os-core="" aria-hidden={calm < 0.7}>
            <MoraLight tone="soft" orbit />
          </div>
          <div className={s.signals} role="group" aria-label={c.roomTitle}>
            {c.signals.map((signal, index) => {
              const quiet = calm > 0.7 && held !== signal.id;
              return (
                <button
                  key={signal.id}
                  type="button"
                  className={s.signal}
                  data-slot={index}
                  aria-pressed={held === signal.id}
                  aria-hidden={quiet || undefined}
                  tabIndex={quiet ? -1 : undefined}
                  onClick={() => holdSignal(signal.id)}
                >
                  <span className={s.signalBody}>{signal.label}</span>
                </button>
              );
            })}
            {custom ? (
              <p className={`${s.signal} ${s.customSignal}`} aria-live="polite">{custom}</p>
            ) : null}
          </div>
          <p className={s.note} aria-live="polite">{custom ? `${custom}. ${note}` : note}</p>
          {calm > 0.7 ? (
            <button type="button" className={s.release} onClick={release}>{c.release}</button>
          ) : null}
        </div>

        <form className={s.own} onSubmit={holdCustom}>
          <label className={s.ownLabel} htmlFor="os-impulse">{c.own}</label>
          <div className={s.ownRow}>
            <input
              id="os-impulse"
              className={s.ownInput}
              value={draft}
              maxLength={42}
              onChange={(event) => setDraft(event.target.value)}
              autoComplete="off"
            />
            <button type="submit" className={s.enter}>{c.ownAction}</button>
          </div>
        </form>
        <RoomJump className={s.talk} href="#os-workflow">{c.hold}</RoomJump>
      </section>

      <section id="os-workflow" className={s.depth} aria-labelledby="os-depth-title">
        <h2 id="os-depth-title">{c.depthTitle}</h2>
        <p>{c.depthLead}</p>
      </section>

      <section className={s.close} aria-labelledby="os-close-title">
        <h2 id="os-close-title">{c.closeTitle}</h2>
        <nav className={s.closeNav} aria-label={c.closeTitle}>
          <Link href={mora}>{c.mora}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href={contact}>{c.contact}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href={knowledge}>{c.knowledge}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
      </section>
    </div>
  );
}
