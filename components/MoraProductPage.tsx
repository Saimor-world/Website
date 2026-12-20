import MoraMission from './MoraMission';
import Image from 'next/image';
import styles from './MoraSecondLook.module.css';

const copy = {
  de: {
    heading: 'Welcher Eingang stimmt?',
    invitation: 'Einladung',
    note: 'Neue Teamnotiz',
    before: 'Haupteingang',
    after: 'Hofeingang',
    change: 'MÔRA · Unterschied gefunden',
    reveal: 'Beide Quellen ansehen',
    source: 'Teamnotiz',
    quote: '„Empfang am Hofeingang.“',
    previous: 'Bisherige Einladung',
    old: '„Bitte den Haupteingang benutzen.“',
    pending: 'Du entscheidest, wen du informierst.',
    example: 'Beispiel mit fiktiven Daten',
  },
  en: {
    heading: 'Which entrance is it?',
    invitation: 'Invitation',
    note: 'New team note',
    before: 'main entrance',
    after: 'courtyard entrance',
    change: 'MÔRA · Details differ',
    reveal: 'View both sources',
    source: 'Team note',
    quote: '“Welcome guests at the courtyard entrance.”',
    previous: 'Previous invitation',
    old: '“Please use the main entrance.”',
    pending: 'You decide who to tell.',
    example: 'Example with fictional data',
  },
} as const;

export default function MoraProductPage({ locale }: { locale: keyof typeof copy }) {
  const c = copy[locale];

  return (
    <section id="zusammenhang" className={styles.scene} aria-labelledby="mora-example-title" data-testid="mora-product">
      <div className={styles.inner}>
        <div className={styles.setting}>
          <div className={styles.sketch} data-image-line="ink">
            <Image src="/brand/evolution/mora-courtyard-study.webp" alt="" fill sizes="(max-width: 700px) 100vw, 600px" />
          </div>
          <h2 id="mora-example-title">{c.heading}</h2>
        </div>

        <div className={styles.work}>
          <MoraMission locale={locale} />
          <details className={`${styles.layers} ${styles.reference}`} data-source-comparison>
            <summary className={styles.invitation}>
              <span className={styles.sentence}>
                <span><span className={styles.label}>{c.invitation}</span>{c.before}</span>
                <span><span className={styles.label}>{c.note}</span>{c.after}</span>
              </span>
              <span className={styles.invitationFoot}>
                <span className={styles.mora}>{c.change}</span>
                <span className={styles.reveal}>{c.reveal}</span>
                <span className={styles.hideSource}>{locale==='de'?'Quellen schließen':'Hide sources'}</span>
              </span>
            </summary>
            <div className={styles.depth}>
              <p className={styles.label}>Deep View</p>
              <figure>
                <figcaption>{c.source}</figcaption>
                <blockquote>{c.quote}</blockquote>
              </figure>
              <figure>
                <figcaption>{c.previous}</figcaption>
                <blockquote>{c.old}</blockquote>
              </figure>
            </div>
          </details>
          <p className={styles.status}><span>{c.pending}</span><span>{c.example}</span></p>
        </div>
      </div>
    </section>
  );
}
