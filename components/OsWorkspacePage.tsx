'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import GlassPlanet, { type GlassBiome } from './GlassPlanet';
import { MoraLight } from './MoraLight';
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

const planets: { biome: GlassBiome; name: 'post' | 'termine' | 'aufgaben' | 'freigaben' }[] = [
  { biome: 'forest', name: 'post' },
  { biome: 'water', name: 'termine' },
  { biome: 'earth', name: 'aufgaben' },
  { biome: 'stone', name: 'freigaben' },
];

const content = {
  de: {
    kicker: 'SAIMÔR OS',
    title: 'Ein Raum statt zehn Tabs.',
    lead: 'Deine Arbeit an einem ruhigen Ort.',
    enter: 'Den Unterschied sehen',
    talk: 'Gespräch',
    preview: 'SAIMÔR OS Universe',
    names: { post: 'Post', termine: 'Termine', aufgaben: 'Aufgaben', freigaben: 'Freigaben' },
    quiet: ['2 Mails warten', '1 Freigabe', '14:00'],
    contrastTitle: 'Zehn Tabs. Oder ein Raum.',
    contrastLead: 'Schalte um. Der Unterschied ist in zwei Sekunden da.',
    without: 'Ohne OS',
    withOs: 'Mit SAIMÔR OS',
    chaos: ['Postfach · 3 offen', 'Kalender · 14:00', 'Aufgabe · überfällig', 'Freigabe fehlt'],
    settled: ['Postfach · 3 offen', 'Kalender · 14:00', 'Aufgabe', '1 Freigabe'],
    ready: 'Entwurf bereit · du entscheidest',
    chaosStatus: 'Ohne OS liegen die Signale verstreut.',
    calmStatus: 'Mit SAIMÔR OS liegt alles an einem Ort. MÔRA wartet auf dein Go.',
    coreChaos: 'OS einschalten',
    coreCalm: 'Wieder ohne OS zeigen',
    insights: [
      'Das Universe zeigt, was gerade zählt.',
      'MÔRA bereitet im Hintergrund vor.',
      'Du entscheidest.',
    ],
    contact: 'Gespräch anfragen',
    mora: 'MÔRA kennenlernen',
  },
  en: {
    kicker: 'SAIMÔR OS',
    title: 'One room instead of ten tabs.',
    lead: 'Your work in one quiet place.',
    enter: 'See the difference',
    talk: 'Talk',
    preview: 'SAIMÔR OS Universe',
    names: { post: 'Mail', termine: 'Calendar', aufgaben: 'Tasks', freigaben: 'Approvals' },
    quiet: ['2 mails waiting', '1 approval', '14:00'],
    contrastTitle: 'Ten tabs. Or one room.',
    contrastLead: 'Switch it. The difference is there in two seconds.',
    without: 'Without the OS',
    withOs: 'With SAIMÔR OS',
    chaos: ['Inbox · 3 open', 'Calendar · 14:00', 'Task · overdue', 'Approval missing'],
    settled: ['Inbox · 3 open', 'Calendar · 14:00', 'Task', '1 approval'],
    ready: 'Draft ready · you decide',
    chaosStatus: 'Without the OS, the signals sit scattered.',
    calmStatus: 'With SAIMÔR OS, everything sits in one place. MÔRA waits for your go.',
    coreChaos: 'Turn the OS on',
    coreCalm: 'Show it without the OS again',
    insights: [
      'The Universe shows what matters now.',
      'MÔRA prepares in the background.',
      'You decide.',
    ],
    contact: 'Request a conversation',
    mora: 'Meet MÔRA',
  },
} as const;

function UniverseStage({
  locale,
  calm,
  interactive,
  onToggle,
  labelledBy,
}: {
  locale: 'de' | 'en';
  calm: boolean;
  interactive?: boolean;
  onToggle?: () => void;
  labelledBy?: string;
}) {
  const c = content[locale];
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    if (typeof window.matchMedia !== 'function') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(pointer: fine)');
    const reset = () => {
      node.style.setProperty('--rx', '0deg');
      node.style.setProperty('--ry', '0deg');
    };
    const onMove = (event: globalThis.PointerEvent) => {
      if (reduce.matches || !fine.matches) return;
      const box = node.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      node.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      node.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    };
    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', reset);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', reset);
    };
  }, []);

  const signals = calm
    ? (interactive ? c.settled : c.quiet)
    : c.chaos;

  return (
    <div
      ref={stage}
      className={s.stage}
      data-os-stage=""
      data-calm={calm ? 'true' : 'false'}
      data-interactive={interactive ? 'true' : 'false'}
      aria-labelledby={labelledBy}
    >
      <div className={s.well} aria-hidden="true" />
      <div className={s.floor} aria-hidden="true" />
      {planets.map((planet, index) => (
        <span key={planet.biome} className={s.planet} data-planet={planet.name} style={{ ['--i' as string]: index }}>
          <GlassPlanet biome={planet.biome} size={index === 1 || index === 2 ? 92 : 78} />
          <span className={s.planetName}>{c.names[planet.name]}</span>
        </span>
      ))}
      {signals.map((label, index) => (
        <span key={`${calm ? 'calm' : 'chaos'}-${label}`} className={s.signal} data-signal={index}>
          {label}
        </span>
      ))}
      {interactive ? (
        <button
          type="button"
          className={s.core}
          aria-pressed={calm}
          aria-label={calm ? c.coreCalm : c.coreChaos}
          onClick={onToggle}
        >
          <MoraLight tone="soft" priority />
        </button>
      ) : (
        <span className={s.core} aria-hidden="true">
          <MoraLight tone="soft" priority />
        </span>
      )}
      {calm && interactive ? <p className={s.ready}>{c.ready}</p> : null}
    </div>
  );
}

export default function OsWorkspacePage({ locale }: { locale: 'de' | 'en' }) {
  const c = content[locale];
  const de = locale === 'de';
  const [calm, setCalm] = useState(false);
  const contact = de ? '/de/kontakt' : '/en/contact';
  const mora = de ? '/mora' : '/en/mora';

  return (
    <div className={s.page} data-os-room="" data-os-calm={calm ? 'true' : 'false'}>
      <section className={s.hero} aria-labelledby="os-title">
        <div className={s.heroCopy}>
          <p className={s.kicker}>{c.kicker}</p>
          <h1 id="os-title">{c.title}</h1>
          <p className={s.lead}>{c.lead}</p>
          <div className={s.actions}>
            <RoomJump className={s.enter} href="#os-room">{c.enter}<ArrowDown size={16} aria-hidden="true" /></RoomJump>
            <Link className={s.talk} href={contact}>{c.talk}</Link>
          </div>
        </div>
        <figure className={s.preview} aria-label={c.preview}>
          <UniverseStage locale={locale} calm />
        </figure>
      </section>

      <section id="os-room" className={s.contrast} aria-labelledby="os-room-title">
        <span id="os-workflow" className={s.anchor} />
        <header className={s.contrastHead}>
          <h2 id="os-room-title">{c.contrastTitle}</h2>
          <p>{c.contrastLead}</p>
        </header>
        <div className={s.switch} role="group" aria-label={c.contrastTitle}>
          <button type="button" aria-pressed={!calm} onClick={() => setCalm(false)}>{c.without}</button>
          <button type="button" aria-pressed={calm} onClick={() => setCalm(true)}>{c.withOs}</button>
        </div>
        <UniverseStage locale={locale} calm={calm} interactive onToggle={() => setCalm((value) => !value)} labelledBy="os-room-title" />
        <p className={s.status} role="status" aria-live="polite">{calm ? c.calmStatus : c.chaosStatus}</p>
      </section>

      <section className={s.close} aria-labelledby="os-close-title">
        <h2 id="os-close-title">{c.insights[0]}</h2>
        <ul>
          {c.insights.slice(1).map((line) => <li key={line}>{line}</li>)}
        </ul>
        <div className={s.closeNav}>
          <Link className={s.enter} href={contact}>{c.contact}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link className={s.mora} href={mora}>{c.mora}</Link>
        </div>
      </section>
    </div>
  );
}
