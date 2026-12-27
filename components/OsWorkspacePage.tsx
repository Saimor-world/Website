'use client';

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import MoraMission from './MoraMission';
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
    // Keep Next.js history state. A native hash click stores null and breaks Back.
    history.replaceState(history.state, '', href);
  };
  return <a className={className} href={href} onClick={onClick}>{children}</a>;
}

const content = {
  de: {
    kicker: 'SAIMÔR OS',
    title: ['Der Faden', 'bleibt.'] as const,
    lead: 'Du kannst gehen. Die Arbeit nicht.',
    enter: 'Weiter in den Raum',
    talk: 'Gespräch',
    roomTitle: 'Berühre einen Moment.',
    roomLead: 'Der Rest bleibt in Reichweite.',
    idle: 'Noch still. Ein Moment genügt.',
    hold: 'Einen Vorgang halten',
    moments: [
      { id: 'time', label: '14:00', note: 'Die Zeit bleibt. Der Ort darf sich ändern.' },
      { id: 'place', label: 'Hofeingang', note: 'Die neuere Spur liegt neben der älteren.' },
      { id: 'draft', label: 'offen', note: 'Du kommst zurück. Der Entwurf wartet.' },
    ],
    workflowTitle: 'Ein Vorgang. Du entscheidest.',
    workflowLead: 'Beispieldaten. Es wird nichts gesendet.',
    closeTitle: 'Wenn du näherkommen willst.',
    mora: 'MÔRA kennenlernen',
    contact: 'Gespräch vereinbaren',
    knowledge: 'Wissen',
  },
  en: {
    kicker: 'SAIMÔR OS',
    title: ['The thread', 'remains.'] as const,
    lead: 'You can leave. The work does not.',
    enter: 'Further into the room',
    talk: 'Talk',
    roomTitle: 'Touch a moment.',
    roomLead: 'The rest stays within reach.',
    idle: 'Still quiet. One moment is enough.',
    hold: 'Hold a job',
    moments: [
      { id: 'time', label: '2 pm', note: 'The time stays. The place may change.' },
      { id: 'place', label: 'courtyard', note: 'The newer trace sits beside the older one.' },
      { id: 'draft', label: 'open', note: 'You return. The draft is waiting.' },
    ],
    workflowTitle: 'One job. You decide.',
    workflowLead: 'Sample data. Nothing is sent.',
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
  const roomRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const note = active === null ? c.idle : c.moments[active].note;

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === 'os-room' || id === 'os-workflow') {
      requestAnimationFrame(() => scrollToRoomTarget(id));
    }
  }, []);

  useEffect(() => {
    const room = roomRef.current;
    if (!room || typeof window.matchMedia !== 'function') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(pointer: fine)');
    const reset = () => {
      room.style.setProperty('--px', '0');
      room.style.setProperty('--py', '0');
    };
    const move = (event: globalThis.PointerEvent) => {
      if (reduce.matches || !fine.matches) return;
      const box = room.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
      const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      room.style.setProperty('--px', x.toFixed(3));
      room.style.setProperty('--py', y.toFixed(3));
    };
    room.addEventListener('pointermove', move);
    room.addEventListener('pointerleave', reset);
    return () => {
      room.removeEventListener('pointermove', move);
      room.removeEventListener('pointerleave', reset);
    };
  }, []);

  const onHeroPointer = (event: PointerEvent<HTMLElement>) => {
    if (typeof window.matchMedia !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--hx', `${((event.clientX - box.left) / box.width) * 100}%`);
    event.currentTarget.style.setProperty('--hy', `${((event.clientY - box.top) / box.height) * 100}%`);
  };

  return (
    <div className={s.page} data-os-room="">
      <section className={s.hero} aria-labelledby="os-title" onPointerMove={onHeroPointer}>
        <div className={s.heroGlow} aria-hidden="true" />
        <svg className={s.heroThread} viewBox="0 0 1200 800" aria-hidden="true" focusable="false">
          <path d="M560 168 C 690 118, 820 108, 960 156 S 1100 248, 1168 214" />
          <path d="M610 548 C 760 508, 900 528, 1040 456 S 1140 392, 1180 368" />
        </svg>
        <div className={s.heroInner}>
          <p className={s.kicker}>{c.kicker}</p>
          <h1 id="os-title">{c.title[0]}<br />{c.title[1]}</h1>
          <p className={s.lead}>{c.lead}</p>
          <div className={s.actions}>
            <RoomJump className={s.enter} href="#os-room">{c.enter}<ArrowDown size={16} aria-hidden="true" /></RoomJump>
            <Link className={s.talk} href={contact}>{c.talk}</Link>
          </div>
        </div>
        <div className={s.horizon} aria-hidden="true" />
      </section>

      <section
        id="os-room"
        ref={roomRef}
        className={s.room}
        aria-labelledby="os-room-title"
        style={{ '--px': 0, '--py': 0 } as CSSProperties}
      >
        <div className={s.roomCopy}>
          <h2 id="os-room-title">{c.roomTitle}</h2>
          <p>{c.roomLead}</p>
          <RoomJump className={s.talk} href="#os-workflow">{c.hold}</RoomJump>
        </div>
        <div className={s.clearing}>
          <svg className={s.roomThread} viewBox="0 0 640 420" aria-hidden="true" focusable="false">
            <path d="M132 214 C 210 168, 268 158, 328 186 S 448 228, 518 176" />
            <path d="M176 268 C 248 292, 338 298, 424 258" />
          </svg>
          <div className={s.moments} role="group" aria-label={c.roomTitle}>
            {c.moments.map((moment, index) => (
              <button
                key={moment.id}
                type="button"
                className={s.pebble}
                data-slot={index}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                {moment.label}
              </button>
            ))}
          </div>
          <p className={s.note} aria-live="polite">{note}</p>
        </div>
      </section>

      <section id="os-workflow" className={s.workflow} aria-labelledby="os-workflow-title">
        <div className={s.workflowCopy}>
          <h2 id="os-workflow-title">{c.workflowTitle}</h2>
          <p>{c.workflowLead}</p>
        </div>
        <div className={s.workflowStage}>
          <MoraMission locale={locale} />
        </div>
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
