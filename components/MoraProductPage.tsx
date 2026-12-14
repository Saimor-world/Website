import Image from 'next/image';
import styles from './MoraSecondLook.module.css';

const copy = {
  de: {
    heading: 'Eine andere Tür.',
    draft: 'Einladung · Entwurf',
    sentence: 'Wir empfangen Sie am',
    before: 'Haupteingang',
    after: 'Hofeingang',
    change: 'MÔRA · Änderung vorbereitet',
    reveal: 'Quelle ansehen',
    source: 'Teamnotiz',
    quote: '„Empfang am Hofeingang.“',
    previous: 'Bisherige Einladung',
    old: '„Bitte den Haupteingang benutzen.“',
    pending: 'Versand offen',
    example: 'Beispiel mit fiktiven Daten',
  },
  en: {
    heading: 'A different door.',
    draft: 'Invitation · Draft',
    sentence: 'We’ll welcome you at the',
    before: 'main entrance',
    after: 'courtyard entrance',
    change: 'MÔRA · Change prepared',
    reveal: 'View source',
    source: 'Team note',
    quote: '“Welcome guests at the courtyard entrance.”',
    previous: 'Previous invitation',
    old: '“Please use the main entrance.”',
    pending: 'Awaiting send',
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
          <details className={styles.layers}>
            <summary className={styles.invitation}>
              <span className={styles.label}>{c.draft}</span>
              <span className={styles.sentence}>
                {c.sentence}{' '}
                <del>{c.before}</del>{' '}
                <ins>{c.after}</ins>.
              </span>
              <span className={styles.invitationFoot}>
                <span className={styles.mora}>{c.change}</span>
                <span className={styles.reveal}>{c.reveal}</span>
                <span className={styles.hideSource}>{locale==='de'?'Quelle schließen':'Hide source'}</span>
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
