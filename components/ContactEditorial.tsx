import Link from 'next/link';
import ContactForm from './ContactForm';
import styles from './WorkWithUs.module.css';
import direction from './PublicDirection.module.css';

type Locale = 'de' | 'en';
const COPY = {
  de: {
    eyebrow: 'SAIMÔR / KONTAKT', heading: 'Was soll leichter werden?',
    intro: 'Erzähl, was du vorhast oder wo es gerade hakt. Ein paar Sätze reichen.',
    email: 'Schreib uns.', next: 'Noch auf der Suche nach dem passenden Einstieg?',
    nextText: 'Im Studio findest du Beratung, Workshops und Umsetzung.',
    studio: 'Zum Studio', studioHref: '/studio#wege',
  },
  en: {
    eyebrow: 'SAIMÔR / CONTACT', heading: 'What could work better?',
    intro: 'Tell us what you want to do or where you’re stuck. A few sentences are enough.',
    email: 'Write to us.', next: 'Still finding the right place to start?',
    nextText: 'The Studio brings together consulting, workshops and implementation.',
    studio: 'Explore the Studio', studioHref: '/en/studio#wege',
  },
} as const;

export default function ContactEditorial({locale}:{locale:Locale}) {
  const c = COPY[locale];
  return <div data-contact-page className={`${direction.contact} ${styles.page}`}>
    <div className={styles.frame}>
      <header className={styles.hero}>
        <p className={styles.kicker}>{c.eyebrow}</p>
        <h1>{c.heading}</h1>
        <p>{c.intro}</p>
      </header>
      <div className={styles.grid}>
        <section className={styles.panel} aria-labelledby="contact-direct">
          <h2 id="contact-direct">{c.email}</h2>
          <ContactForm locale={locale} compact />
        </section>
        <section className={styles.chapter} aria-labelledby="contact-studio">
          <h2 id="contact-studio">{c.next}</h2>
          <p>{c.nextText}</p>
          <Link className={styles.quietLink} href={c.studioHref}>{c.studio}</Link>
        </section>
      </div>
    </div>
  </div>;
}
