'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DoorOpen, Pause, Play } from 'lucide-react';
import type { MoraMood } from './MoraCharacter';
import JadePresence from './JadePresence';
import GlassPlanet, { type GlassBiome } from './GlassPlanet';
import styles from './MoraProductPage.module.css';

type Props = { locale: 'de' | 'en' };

const COPY = {
  de: {
    file: 'Dateien',
    calendar: 'Termine',
    open: 'Offene Dinge',
    personaEyebrow: 'WER MÔRA IST',
    personaTitle: 'Eine eigene Art, an deiner Seite zu sein.',
    personaText: 'MÔRA ist lebendiges Jadelicht. Ihre feinen Linien stehen für die Verbindungen zwischen Wissen und Arbeit. Sie reagiert ruhig auf den jeweiligen Zustand. Du gibst die Richtung vor.',
    statesLabel: 'Zustand wählen',
    states: [
      ['rest', 'Ruht', 'Nichts Neues. MÔRA hält den Stand und bleibt still.'],
      ['dream', 'Träumt', 'MÔRA ordnet, was passiert ist: verbindet nur mit Grund und verwirft Rauschen.'],
      ['speak', 'Spricht', 'MÔRA bringt einen Gedanken auf den Punkt und macht den nächsten Schritt nachvollziehbar.'],
      ['listen', 'Hört zu', 'Du gibst den Gedanken vor. MÔRA bleibt aufmerksam und hält den Zusammenhang.'],
    ] as [MoraMood, string, string][],
    sample: 'EIN BEISPIEL · KEINE LIVE-DATEN',
    contextHint: 'Wähle einen Zusammenhang.',
    contexts: [
      ['Die aktuelle Fassung.', 'Die Rückfrage gehört zum Angebot. Beides bleibt zusammen, bevor du weiterarbeitest.'],
      ['Mit Kontext in den Termin.', 'Zum Gespräch am Freitag gehören das Angebot und die noch offene Rückfrage.'],
      ['Ein klarer nächster Schritt.', 'Die Freigabe fehlt noch. Erst prüfen, dann das Angebot vor dem Termin bereitstellen.'],
    ],
    exampleEyebrow: 'EIN ZUSAMMENHANG',
    exampleTitle: 'Drei Signale. Eine Arbeitslage.',
    exampleBody: 'Statt drei Apps und einem Chat bleibt eine gemeinsame Lage.',
    deepDoor: 'Woher weiß MÔRA das?',
    deepDoorLabel: 'Woher weiß MÔRA das? Hinter der Tür: Deep View',
  },
  en: {
    file: 'Files',
    calendar: 'Meetings',
    open: 'Open work',
    personaEyebrow: 'WHO MÔRA IS',
    personaTitle: 'Her own way of being by your side.',
    personaText: 'MÔRA is living jade light. Her fine lines represent the connections between knowledge and work. Her presence responds calmly to the current state. You set the direction.',
    statesLabel: 'Choose a state',
    states: [
      ['rest', 'Resting', 'Nothing new. MÔRA keeps the state and stays quiet.'],
      ['dream', 'Dreaming', 'MÔRA sorts what happened: connects only with a reason and drops noise.'],
      ['speak', 'Speaking', 'MÔRA puts a thought into words and makes the next step understandable.'],
      ['listen', 'Listening', 'You bring the thought. MÔRA stays attentive and keeps the context together.'],
    ] as [MoraMood, string, string][],
    sample: 'AN EXAMPLE · NO LIVE DATA',
    contextHint: 'Choose a connection.',
    contexts: [
      ['The current version.', 'The question belongs with the proposal. Both stay together before you continue.'],
      ['Context for the meeting.', 'Friday’s conversation connects to the proposal and the remaining question.'],
      ['A clear next step.', 'Approval is still pending. Check it first, then prepare the proposal before the meeting.'],
    ],
    exampleEyebrow: 'ONE CONTEXT',
    exampleTitle: 'Three signals. One working state.',
    exampleBody: 'Instead of three apps and a chat, one shared picture.',
    deepDoor: 'How does MÔRA know?',
    deepDoorLabel: 'How does MÔRA know? Behind the door: Deep View',
  },
};

/** The three signals as small nature planets, the same as in the hero and the Deep View. */
const NODES: GlassBiome[] = ['forest', 'water', 'light'];

export default function MoraProductPage({ locale }: Props) {
  const c = COPY[locale];
  const [context, setContext] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const visibility = () => setHidden(document.hidden);
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(Boolean(media?.matches));
    visibility(); motion();
    document.addEventListener('visibilitychange', visibility); media?.addEventListener?.('change', motion);
    return () => { document.removeEventListener('visibilitychange', visibility); media?.removeEventListener?.('change', motion); };
  }, []);
  const still = paused || hidden;
  const deepHref = `${locale === 'de' ? '/mora/deep-view' : '/en/mora/deep-view'}?from=mora`;

  return (
    <div className={styles.page} data-testid="mora-product" data-paused={still}>
      {/* Die MÔRA-Szene. Deep View liegt hinter einer kleinen Tür an der Quelle, nicht als eigener Abschnitt. */}
      <section id="deep-view" className={styles.scene}>
        <div className={styles.sceneGrid}>
          <div>
            <p className={styles.sceneEyebrow}>{c.exampleEyebrow}</p>
            <h2 className={styles.sceneTitle}>{c.exampleTitle}</h2>
            <p className={styles.sceneBody}>{c.exampleBody}</p>
          </div>
          <div className={styles.contextBlock}>
            <div className={styles.contextMap} role="group" aria-label={c.contextHint}>
              <div className={styles.orbit} aria-hidden="true" />
              {/* MÔRA between the three signals, looking at the one you chose. */}
              <div className={styles.characterStage} aria-hidden="true">
                <JadePresence size={150} decorative state={still||reduced?'rest':'think'} />
              </div>
              {[c.file, c.calendar, c.open].map((label, i) => <ContextNode key={label} active={context === i} onClick={() => setContext(i)}
                className={[styles.files, styles.calendar, styles.openWork][i]} label={label}
                icon={<span className={styles.planetDot}><GlassPlanet biome={NODES[i]} size={24} still={still || reduced} /></span>} />)}
            </div>
            <div className={`${styles.contextReadout} ${styles.bubble}`} data-testid="mora-context-preview">
              <div aria-live="polite">
                <span>{c.sample}</span>
                <h3>{c.contexts[context][0]}</h3>
                <p>{c.contexts[context][1]}</p>
              </div>
              <Link href={deepHref} className={styles.door} aria-label={c.deepDoorLabel} data-deep-door>
                <DoorOpen size={15} strokeWidth={1.6} aria-hidden="true" />{c.deepDoor}
              </Link>
            </div>
            <button type="button" className={styles.motion} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
              {paused ? <Play size={13} /> : <Pause size={13} />}
              {locale === 'de' ? paused ? 'Bewegung fortsetzen' : 'Bewegung pausieren' : paused ? 'Resume motion' : 'Pause motion'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContextNode({ className, icon, label, active, onClick }: { className: string; icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return <button type="button" className={`${styles.contextNode} ${className}`} aria-pressed={active} onClick={onClick}>
    {icon}<span>{label}</span>
  </button>;
}
