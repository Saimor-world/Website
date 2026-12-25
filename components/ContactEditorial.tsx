import ContactForm from './ContactForm';
import styles from './WorkWithUs.module.css';
import direction from './PublicDirection.module.css';

type Locale = 'de' | 'en';
const COPY = {
  de: {
    eyebrow: 'SAIMÔR / KONTAKT', heading: 'Was soll leichter werden?',
    intro: 'Ein paar Sätze reichen.',
    email: 'Schreib uns.',
  },
  en: {
    eyebrow: 'SAIMÔR / CONTACT', heading: 'What could work better?',
    intro: 'A few sentences are enough.',
    email: 'Write to us.',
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
      </div>
    </div>
  </div>;
}
