'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import { FileText, CalendarDays, MessageSquare, Pause, Play } from 'lucide-react';
import { DemoLaunchButton } from './DemoLaunchButton';
import JadePresence from './JadePresence';
import GlassPlanet, { type GlassBiome } from './GlassPlanet';
import styles from './MoraLandingPage.module.css';

type Props = { locale: 'de' | 'en'; children?: ReactNode };

const COPY = {
  de: {
    eyebrow: 'MÔRA · SAIMÔR OS',
    hero: ['MÔRA.', 'Sie hält den Faden.'],
    heroSub: 'MÔRA ist die Begleiterin im SAIMÔR OS. Sie hält zusammen, was zusammengehört, und bleibt still, wenn nichts ansteht.',
    cta: 'MÔRA im OS erleben',
    threads: ['Dateien', 'Termine', 'Nachrichten'],
    stone: 'MÔRA als ruhige Jade-Präsenz',
    pause: 'Hintergrundbewegung pausieren',
    resume: 'Hintergrundbewegung fortsetzen',
    featuresTitle: 'Aus Fragmenten wird Klarheit.',
    features: [
      { title: 'Sie hält den Zusammenhang', text: 'Dateien, Termine und Nachrichten finden zusammen. MÔRA weiß, worum es gerade geht.' },
      { title: 'Sie bereitet vor', text: 'Nächste Schritte, Entwürfe und Fragen liegen bereit, wenn du sie brauchst. Entscheiden tust du.' },
      { title: 'Sie bleibt ruhig', text: 'Keine Flut an Hinweisen. MÔRA meldet sich, wenn etwas wirklich zählt.' },
    ],
    trustTitle: 'Klare Grenzen',
    trustNote: 'MÔRA kann nur mit Kontext arbeiten, der im System vorhanden oder verbunden ist. Für Sprach- und Denkaufgaben können unterschiedliche externe Modellanbieter genutzt werden; MÔRA selbst ist nicht das Modell. Aktionen laufen über freigegebene Fähigkeiten und sollen sichtbar bleiben.',
    trust: [
      'MÔRA arbeitet nur mit Kontext, den du verbindest.',
      'MÔRA ist nicht das Modell, sie orchestriert.',
      'Aktionen laufen nur über freigegebene Fähigkeiten.',
      'Datenflüsse und Aktionen sollen nachvollziehbar bleiben.',
    ],
    osTitle: 'MÔRA lebt im Arbeitsraum.',
    osText: 'In der Mitte des Arbeitsplatzes: MÔRA. Probier es in der Demo aus, sie läuft mit Beispieldaten und getrennt von echten Daten.',
    note: 'Echte Oberfläche · Demo-Café „Morgenrot“ mit Beispieldaten',
    glanceTitle: 'MÔRA, heute früh',
    glance: ['Zwei Dateien gehören zum Angebot Nordsee.', 'Um 14:00 wartet das Teamgespräch, alles liegt bereit.', 'Eine Nachricht braucht nur ein Ja.'],
  },
  en: {
    eyebrow: 'MÔRA · SAIMÔR OS',
    hero: ['MÔRA.', 'She keeps the thread.'],
    heroSub: 'MÔRA is the companion inside SAIMÔR OS. She keeps together what belongs together and stays quiet when nothing needs attention.',
    cta: 'Experience MÔRA in the OS',
    threads: ['Files', 'Meetings', 'Messages'],
    stone: 'MÔRA as a calm jade presence',
    pause: 'Pause background motion',
    resume: 'Resume background motion',
    featuresTitle: 'From fragments to clarity.',
    features: [
      { title: 'She keeps the context', text: 'Files, meetings and messages come together. MÔRA knows what matters right now.' },
      { title: 'She prepares', text: 'Next steps, drafts and questions are ready when you need them. You decide.' },
      { title: 'She stays calm', text: 'No flood of notifications. MÔRA speaks up when something really counts.' },
    ],
    trustTitle: 'Clear boundaries',
    trustNote: 'MÔRA can only work with context that exists in the system or is connected to it. Different external model providers may be used for language and reasoning; MÔRA itself is not the model. Actions run through approved capabilities and are intended to remain visible.',
    trust: [
      'MÔRA only works with context you connect.',
      'MÔRA is not the model, she orchestrates.',
      'Actions only run through approved capabilities.',
      'Data flows and actions are designed to remain traceable.',
    ],
    osTitle: 'MÔRA lives in the workspace.',
    osText: 'At the centre of the workspace: MÔRA. Try it in the demo, it runs on sample data, separate from real data.',
    note: 'Real interface · demo café “Morgenrot” with sample data',
    glanceTitle: 'MÔRA, this morning',
    glance: ['Two files belong to the North Sea offer.', 'Your 2 pm team call is prepared.', 'One message only needs a yes.'],
  },
} as const;

const ICONS = [FileText, CalendarDays, MessageSquare];
/** Files, meetings and messages use the shared line-symbol system. */
const SIGNALS: { biome: GlassBiome; d: number; angle: number }[] = [
  { biome: 'forest', d: 20, angle: -150 },
  { biome: 'water', d: 24, angle: -30 },
  { biome: 'light', d: 18, angle: 90 },
];

export default function MoraLandingPage({ locale, children }: Props) {
  const c = COPY[locale];
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const m = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const w = window.matchMedia?.('(min-width: 901px)');
    const sync = () => { setReduced(m?.matches ?? false); setWide(w?.matches ?? false); };
    sync();
    m?.addEventListener?.('change', sync); w?.addEventListener?.('change', sync);
    return () => { m?.removeEventListener?.('change', sync); w?.removeEventListener?.('change', sync); };
  }, []);

  const still = paused || reduced;

  return (
    <div className={styles.page} data-still={still}>
      <div className={styles.sky} aria-hidden="true" />

      <section className={styles.hero} aria-labelledby="mora-hero-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{c.eyebrow}</p>
          <h1 id="mora-hero-title" className={styles.title}>
            <span>{c.hero[0]}</span>
            <span>{c.hero[1]}</span>
          </h1>
          <p className={styles.sub}>{c.heroSub}</p>
          <DemoLaunchButton locale={locale} label={c.cta} className={styles.cta} />
        </div>

        {/* MÔRA in the pixel sky: the sprite at a whole-number scale, three nature planets on one slow orbit.
            The ring turns in steps and each planet turns back, so labels stay upright; transform only. */}
        <div className={styles.stage}>
          <div className={styles.presence} role="img" aria-label={c.stone} data-mora-presence>
            <JadePresence size={wide ? 260 : 175} decorative state={still?'rest':'listen'} />
          </div>
          <ul className={styles.ring} data-cheap-motion aria-hidden="true">
            {c.threads.map((label, i) => {
              const signal = SIGNALS[i];
              return <li key={label} className={styles.satellite} data-cheap-motion style={{ '--angle': `${signal.angle}deg` } as CSSProperties}>
                <span className={styles.upright} data-cheap-motion>
                  <GlassPlanet biome={signal.biome} size={signal.d*(wide?3:2)} still={still} />
                  <span className={styles.signalLabel} style={{ top: `${(signal.d * (wide ? 3 : 2)) / 2 + 8}px` }}>{label}</span>
                </span>
              </li>;
            })}
          </ul>
        </div>

        <button type="button" className={styles.pause} onClick={() => setPaused(p => !p)} aria-label={paused ? c.resume : c.pause}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </section>

      <section className={styles.features} aria-labelledby="mora-features">
        <h2 id="mora-features">{c.featuresTitle}</h2>
        <div className={styles.cards}>
          {c.features.map((f, i) => {
            const Icon = ICONS[i];
            return (
              <article key={f.title} className={styles.card}>
                <Icon size={20} aria-hidden="true" />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {children}

      <section className={styles.trust} aria-labelledby="mora-trust">
        <h2 id="mora-trust">{c.trustTitle}</h2>
        <ul>{c.trust.map(t => <li key={t}>{t}</li>)}</ul>
      </section>

      <section id="im-os" className={styles.os} aria-labelledby="mora-os">
        <h2 id="mora-os">{c.osTitle}</h2>
        <p>{c.osText}</p>
        <figure className={styles.osShot}><Image src="/brand/views/os-cafe.webp" alt={locale === 'de' ? 'SAIMÔR OS mit MÔRA in der Mitte des Arbeitsplatzes' : 'SAIMÔR OS with MÔRA at the centre of the workspace'} width={2400} height={1460} sizes="(max-width: 900px) 100vw, 1100px" /></figure>
        <DemoLaunchButton locale={locale} label={c.cta} className={styles.cta} />
        <small>{c.note}</small>
      </section>
    </div>
  );
}
