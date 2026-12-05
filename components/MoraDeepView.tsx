'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu } from 'lucide-react';
import styles from './MoraDeepView.module.css';

type Origin = 'portal' | 'mora' | null;
type Choice = 'clarify' | 'hold';
const steps = [0, 1, 2] as const;
type Step = typeof steps[number];

const copy = {
  de: {
    title: 'Freigegeben?',
    question: 'Im Chat steht Ja. Im Angebot steht etwas anderes.',
    example: 'Fiktives Beispiel · keine Live-Daten',
    steps: ['Beleg', 'Einordnung', 'Entscheidung'],
    progress: 'Deep View: drei Schritte',
    evidence: 'Zwei Stellen, zwei Aussagen.',
    evidenceHeading: 'Was steht wo?',
    sources: [
      ['Team-Chat', '14:42 · Projektteam', '„Das Angebot ist freigegeben.“'],
      ['Angebot · Version 3', '14:58 · Freigabevermerk', 'Zur Prüfung. Freigabe steht aus.'],
    ],
    evidenceLabel: 'Belege auswählen', nextEvidence: 'Einordnen',
    interpretation: 'MÔRAs Einordnung',
    inference: 'Der Chat meldet eine Freigabe. Der Freigabevermerk bestätigt sie nicht.',
    limit: 'Eine Freigabe ist nicht belegt.',
    nextDecision: 'Entscheiden',
    decide: 'Was soll als Nächstes passieren?',
    clarify: 'Klärung vormerken', hold: 'Offen lassen',
    clarified: 'Im Beispiel ist eine Rückfrage vorgemerkt. Nichts wurde gesendet.',
    held: 'Die Entscheidung bleibt offen. Nichts wurde gesendet.',
    noAction: 'Die Auswahl bleibt in diesem Beispiel. Sie löst nichts aus.',
    reset: 'Von vorn', back: 'Zur Startseite', portal: 'Zurück zum Einstieg', mora: 'Zurück zu MÔRA',
    menu: 'Menü', nav: 'Navigation', product: 'MÔRA im SAIMÔR OS', home: 'SAIMÔR Startseite',
    language: 'Switch to English', lab: 'Früheres Experiment',
  },
  en: {
    title: 'Approved?',
    question: 'The chat says yes. The quote says otherwise.',
    example: 'Fictional example · no live data',
    steps: ['Evidence', 'Interpretation', 'Decision'],
    progress: 'Deep View: three steps',
    evidence: 'Two places, two accounts.',
    evidenceHeading: 'What does each source say?',
    sources: [
      ['Team chat', '14:42 · Project team', '“The quote is approved.”'],
      ['Quote · version 3', '14:58 · Approval record', 'Under review. Approval pending.'],
    ],
    evidenceLabel: 'Choose a source', nextEvidence: 'Interpret',
    interpretation: 'MÔRA’s interpretation',
    inference: 'The chat reports approval. The approval record does not confirm it.',
    limit: 'Approval is unverified.',
    nextDecision: 'Decide',
    decide: 'What should happen next?',
    clarify: 'Flag for clarification', hold: 'Leave open',
    clarified: 'A follow-up is noted in this example. Nothing was sent.',
    held: 'The decision stays open. Nothing was sent.',
    noAction: 'This example keeps your selection here. It triggers no action.',
    reset: 'Start over', back: 'Back to home', portal: 'Back to the introduction', mora: 'Back to MÔRA',
    menu: 'Menu', nav: 'Navigation', product: 'MÔRA in SAIMÔR OS', home: 'SAIMÔR homepage',
    language: 'Auf Deutsch wechseln', lab: 'Earlier experiment',
  },
} as const;

export default function MoraDeepView({ locale }: { locale: keyof typeof copy }) {
  const c = copy[locale];
  const german = locale === 'de';
  const [origin, setOrigin] = useState<Origin>(null);
  const [step, setStep] = useState<Step>(0);
  const [source, setSource] = useState<0 | 1>(0);
  const [choice, setChoice] = useState<Choice | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const readOrigin = () => {
      const current = new URLSearchParams(location.search).get('from');
      setOrigin(current === 'portal' || current === 'mora' ? current : null);
    };
    readOrigin();
    addEventListener('popstate', readOrigin);
    return () => removeEventListener('popstate', readOrigin);
  }, []);

  const home = german ? '/de' : '/en';
  const product = german ? '/mora' : '/en/mora';
  const alternate = german ? '/en/mora/deep-view' : '/mora/deep-view';
  const backHref = origin === 'portal' ? `${home}#system` : origin === 'mora' ? `${product}#deep-view` : home;
  const backText = origin === 'portal' ? c.portal : origin === 'mora' ? c.mora : c.back;
  const go = (next: Step) => {
    if (next === step) return;
    setStep(next);
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  return <main className={styles.page} data-deep-view>
    <div className={styles.landscape} aria-hidden="true">
      <Image src="/brand/evolution/mora-jade-water.webp" alt="" fill sizes="100vw" className={styles.art} priority />
    </div>
    <header className={styles.top}>
      <Link href={backHref} className={styles.back}><ArrowLeft size={16} aria-hidden="true" />{backText}</Link>
      <span className={styles.signature}>SAIMÔR</span>
      <nav className={styles.nav} aria-label={c.nav}>
        <Link aria-label={c.language} hrefLang={german ? 'en' : 'de'} href={alternate + (origin ? `?from=${origin}` : '')}>{german ? 'EN' : 'DE'}</Link>
        <details ref={menuRef} className={styles.menu} onKeyDown={event => {
          if (event.key === 'Escape' && menuRef.current?.open) {
            menuRef.current.open = false;
            menuRef.current.querySelector('summary')?.focus();
          }
        }}>
          <summary aria-label={c.menu}><Menu size={18} aria-hidden="true" /><span>{c.menu}</span></summary>
          <div className={styles.menuPanel}>
            <Link href={home}>{c.home}</Link>
            <Link href={product}>MÔRA</Link>
            <Link href={`${product}/deep-view/lab`}>{c.lab}</Link>
          </div>
        </details>
      </nav>
    </header>

    <div className={styles.inner}>
      <section className={styles.intro} aria-labelledby="deep-view-title">
        <p className={styles.eyebrow}>MÔRA <span aria-hidden="true">/</span> DEEP VIEW</p>
        <h1 id="deep-view-title">{c.title}</h1>
        <p className={styles.question}>{c.question}</p>
      </section>

      <section className={styles.paper} aria-labelledby="deep-stage-title">
        <div className={styles.stepRail} role="group" aria-label={c.progress}>
          {steps.map(i => <button key={i} type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}>
            <span className={styles.stepIndex} aria-hidden="true">0{i + 1}</span>{c.steps[i]}
          </button>)}
        </div>
        <div className={styles.stage} data-deep-stage={step + 1}>
          {step === 0 && <>
            <h2 id="deep-stage-title" ref={titleRef} tabIndex={-1}>{c.evidenceHeading}</h2>
            <p className={styles.lead}>{c.evidence}</p>
            <div className={styles.sources} role="group" aria-label={c.evidenceLabel}>
              {c.sources.map(([label], i) => <button key={label} type="button" aria-pressed={i === source} aria-controls="deep-evidence" onClick={() => setSource(i as 0 | 1)}>{label}</button>)}
            </div>
            <figure className={styles.quote} id="deep-evidence" aria-live="polite">
              <figcaption>{c.sources[source][1]}</figcaption>
              <blockquote>{c.sources[source][2]}</blockquote>
            </figure>
            <button type="button" className={styles.next} onClick={() => go(1)}>{c.nextEvidence}<ArrowRight size={17} aria-hidden="true" /></button>
          </>}
          {step === 1 && <>
            <h2 id="deep-stage-title" ref={titleRef} tabIndex={-1}>{c.interpretation}</h2>
            <p className={styles.lead}>{c.inference}</p>
            <p className={styles.conclusion}>{c.limit}</p>
            <button type="button" className={styles.next} onClick={() => go(2)}>{c.nextDecision}<ArrowRight size={17} aria-hidden="true" /></button>
          </>}
          {step === 2 && <>
            <h2 id="deep-stage-title" ref={titleRef} tabIndex={-1}>{c.decide}</h2>
            <p className={styles.lead}>{c.noAction}</p>
            <div className={styles.choices}>
              <button type="button" aria-pressed={choice === 'clarify'} onClick={() => setChoice('clarify')}>{c.clarify}</button>
              <button type="button" aria-pressed={choice === 'hold'} onClick={() => setChoice('hold')}>{c.hold}</button>
            </div>
            <p role="status" className={styles.choiceStatus}>{choice === 'clarify' ? c.clarified : choice === 'hold' ? c.held : null}</p>
            <button type="button" className={styles.reset} onClick={() => { setChoice(null); setSource(0); go(0); }}>{c.reset}</button>
          </>}
        </div>
        <p className={styles.example}>{c.example}</p>
      </section>

      <footer className={styles.footer}>
        <Link href={`${product}#im-os`}>{c.product}<ArrowUpRight size={15} aria-hidden="true" /></Link>
      </footer>
    </div>
  </main>;
}
