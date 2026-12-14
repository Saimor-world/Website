import Link from 'next/link';
import styles from './WorkWithUs.module.css';
import direction from './PublicDirection.module.css';

type Locale = 'de' | 'en';
const COPY = {
  de: {
    title: 'Wer SAIMÔR baut.',
    name: 'Marius',
    intro: '26, aus Stuttgart. Ich komme aus dem IT-Systemmanagement und der technischen Beratung. SAIMÔR baue ich allein.',
    contact: 'Kontakt aufnehmen',
    contactHref: '/de/kontakt',
  },
  en: {
    title: 'Who builds SAIMÔR.',
    name: 'Marius',
    intro: '26, from Stuttgart. I come from IT systems management and technical consulting. I’m building SAIMÔR on my own.',
    contact: 'Get in touch',
    contactHref: '/en/contact',
  },
} as const;

export default function AboutFounder({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return <div data-about-page className={`${direction.contact} ${styles.page}`}>
    <div className={styles.frame}>
      <header className={styles.hero}>
        <p className={styles.kicker}>{locale === 'de' ? 'SAIMÔR / GRÜNDER' : 'SAIMÔR / FOUNDER'}</p>
        <h1>{c.title}</h1>
        <p><strong>{c.name}</strong> · {c.intro}</p>
      </header>
      <section className={styles.colophon}>

        <Link href={c.contactHref}>{c.contact}</Link>
      </section>
    </div>
  </div>;
}
