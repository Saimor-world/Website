import Link from 'next/link';
import styles from './WorkWithUs.module.css';
import direction from './PublicDirection.module.css';

type Locale = 'de' | 'en';
const COPY = {
  de: {
    title: 'Wer SAIMÔR baut.',
    name: 'Marius Fahrländer',
    intro: 'Solo-Gründer in Stuttgart, mit Hintergrund in IT-Systemmanagement und technischer Beratung.',
    reason: 'Wissen soll bei der Arbeit bleiben.',
    story: 'Mit SAIMÔR baue ich einen Arbeitsraum, in dem nachvollziehbar bleibt, was Menschen wissen, entscheiden und freigeben. Auch wenn sich die Werkzeuge drumherum ändern.',
    status: 'Noch im Aufbau.',
    current: 'OS und MÔRA entwickeln sich weiter. Die Beispiele zeigen, woran ich arbeite und wo diese Idee heute schon greifbar ist.',
    next: 'Eine Frage oder Rückmeldung?',
    contact: 'Kontakt aufnehmen',
    contactHref: '/de/kontakt',
  },
  en: {
    title: 'Who builds SAIMÔR.',
    name: 'Marius Fahrländer',
    intro: 'Solo founder based in Stuttgart, Germany, with a background in IT systems management and technical consulting.',
    reason: 'Good work keeps its context.',
    story: 'I’m building SAIMÔR so that what people know, decide and approve stays traceable, even as the tools around them change.',
    status: 'Still taking shape.',
    current: 'The OS and MÔRA are still developing. The examples show what I’m working on and where the idea already takes shape.',
    next: 'A question or feedback?',
    contact: 'Get in touch',
    contactHref: '/en/contact',
  },
} as const;

export default function AboutFounder({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return <div data-about-page className={`${direction.contact} ${styles.page}`}>
    <div className={styles.frame}>
      <header className={styles.hero}>
        <p className={styles.kicker}>{locale === 'de' ? 'SAIMÔR / ÜBER UNS' : 'SAIMÔR / ABOUT'}</p>
        <h1>{c.title}</h1>
        <p><strong>{c.name}</strong> · {c.intro}</p>
      </header>
      <div className={styles.grid}>
        <section className={styles.chapter}><h2>{c.reason}</h2><p>{c.story}</p></section>
        <section className={styles.panel}><h2>{c.status}</h2><p>{c.current}</p></section>
      </div>
      <section className={styles.colophon}>
        <h2>{c.next}</h2>
        <Link href={c.contactHref}>{c.contact}</Link>
      </section>
    </div>
  </div>;
}
