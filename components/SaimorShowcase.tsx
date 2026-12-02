import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import styles from './SaimorShowcase.module.css';
import MoraCharacter from './MoraCharacter';

type Locale = 'de' | 'en';

const copy = {
  de: {
    eyebrow: 'SAIMÔR / DIE WELTEN',
    heading: 'Zwei Arbeitswelten.\nMehr Raum für das Wesentliche.',
    intro: 'Für Unternehmen, die zusammenarbeiten. Und für kreative Menschen, die ihren eigenen Weg gestalten.',
    moraCategory: '01 / FÜR UNTERNEHMEN · PRODUKTVORSCHAU',
    moraTitle: 'SAIMÔR OS',
    moraStatement: 'Dein Unternehmen. Eine lebendige Arbeitswelt.',
    moraBody: 'Ein gemeinsamer Ort für Nachrichten, Aufgaben, Termine und betriebliche Vorgänge. MÔRA begleitet dich durch den Tag und hilft, den Zusammenhang zu behalten. Das OS befindet sich in Entwicklung.',
    moraCta: 'MÔRA im Detail entdecken',
    moraArtworkLabel: 'Prinzipdarstellung · keine Live-Daten',
    moraRingTop: 'QUELLEN',
    moraRingRight: 'KONTEXT',
    moraRingBottom: 'FREIGABEN',
    yoriCategory: '02 / CREATIVE HOUSE · PILOT',
    yoriTitle: 'YORI',
    yoriStatement: 'Ein Zuhause für deine kreative Arbeit.',
    yoriBody: 'Ankommen, Begegnungen vorbereiten, Zusagen festhalten und den Tag abschließen. Ein Haus für Selbstständige und Creator, in dem deine Arbeit ihren Platz findet. YORI ist ein Pilot.',
    yoriCta: 'Das YORI-Haus entdecken',
    yoriArtworkLabel: 'Raummotiv aus der YORI-Produktvorschau',
    studioCategory: '03 / ZUSAMMENARBEIT',
    studioTitle: 'Etwas Eigenes vor?',
    studioBody: 'Von der ersten Frage bis zu einem sinnvollen Prototyp. Beratung, Workshops und Umsetzung – ohne unnötigen Überbau.',
    studioCta: 'Studio entdecken',
  },
  en: {
    eyebrow: 'SAIMÔR / THE WORLDS',
    heading: 'Two worlds of work.\nMore room for what matters.',
    intro: 'For companies working together. And for creative people shaping their own way of working.',
    moraCategory: '01 / FOR COMPANIES · PRODUCT PREVIEW',
    moraTitle: 'SAIMÔR OS',
    moraStatement: 'Your company. A living world of work.',
    moraBody: 'One place for messages, tasks, appointments and business operations. MÔRA accompanies you through the day and helps keep the thread. The OS is in development.',
    moraCta: 'Explore MÔRA',
    moraArtworkLabel: 'Concept illustration · no live data',
    moraRingTop: 'SOURCES',
    moraRingRight: 'CONTEXT',
    moraRingBottom: 'APPROVALS',
    yoriCategory: '02 / CREATIVE HOUSE · PILOT',
    yoriTitle: 'YORI',
    yoriStatement: 'A home for your creative work.',
    yoriBody: 'Arrive, prepare for meetings, keep track of commitments and close the day. A house for independent professionals and creators where your work finds its place. YORI is a pilot.',
    yoriCta: 'Explore the YORI house',
    yoriArtworkLabel: 'Room artwork from the YORI product preview',
    studioCategory: '03 / WORKING TOGETHER',
    studioTitle: 'Something in mind?',
    studioBody: 'From the first question to a useful prototype. Consulting, workshops and implementation without unnecessary complexity.',
    studioCta: 'Explore Studio',
  },
} as const;

export default function SaimorShowcase({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <section id="products" className={styles.section} aria-labelledby="products-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{c.eyebrow}</span>
          <div className={styles.headerGrid}>
            <h2 id="products-title">{c.heading.split('\n').map((line, i) => <span key={line}>{i > 0 ? <span className={styles.headingSecond}>{line}</span> : line}</span>)}</h2>
            <p>{c.intro}</p>
          </div>
        </header>

        <article className={`${styles.feature} ${styles.mora}`}>
          <div className={styles.featureCopy}>
            <span className={styles.featureNumber}>{c.moraCategory}</span>
            <h3 className={styles.osTitle}>{c.moraTitle}</h3>
            <p className={styles.featureStatement}>{c.moraStatement}</p>
            <p className={styles.featureBody}>{c.moraBody}</p>
            <Link href={locale === 'de' ? '/demo' : '/demo?lang=en'} className={`${styles.featureLink} ${styles.demoLink}`}>{locale === 'de' ? 'Demo ausprobieren' : 'Try the demo'}<ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="https://hq.saimor.world/os" className={styles.featureLink}>{locale === 'de' ? 'OS öffnen · Anmeldung' : 'Open OS · sign in'}<ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href={locale === 'de' ? '/mora' : '/en/mora'} className={styles.featureLink}>{c.moraCta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className={styles.moraArtwork} aria-label={c.moraArtworkLabel} role="img">
            <div className={styles.moraGlow} />
            <div className={styles.moraOrbitOne} />
            <div className={styles.moraOrbitTwo} />
            <div className={styles.moraOrbitThree} />
            <span className={styles.orbitTop}>{c.moraRingTop}</span>
            <span className={styles.orbitRight}>{c.moraRingRight}</span>
            <span className={styles.orbitBottom}>{c.moraRingBottom}</span>
            <MoraCharacter size={190} className={styles.moraIdentity} />
            <span className={styles.artworkDisclaimer}>{c.moraArtworkLabel}</span>
          </div>
        </article>

        <article className={`${styles.feature} ${styles.yori}`}>
          <div className={styles.yoriArtwork}>
            <Image src="/world/luana/room-desk.webp" alt="" fill sizes="(max-width: 800px) 100vw, 55vw" className={styles.yoriImage} />
            <span className={styles.yoriArtworkCaption}>{c.yoriArtworkLabel}</span>
          </div>
          <div className={styles.featureCopy}>
            <span className={styles.featureNumber}>{c.yoriCategory}</span>
            <h3>{c.yoriTitle}</h3>
            <p className={styles.featureStatement}>{c.yoriStatement}</p>
            <p className={styles.featureBody}>{c.yoriBody}</p>
            <Link href={locale === 'de' ? '/yori' : '/en/yori'} className={styles.featureLink}>{c.yoriCta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </article>

        <div className={styles.studioRow}>
          <div>
            <span className={styles.featureNumber}>{c.studioCategory}</span>
            <h3>{c.studioTitle}</h3>
            <p>{c.studioBody}</p>
          </div>
          <Link href={locale === 'de' ? '/studio' : '/en/studio'} className={styles.studioLink}>{c.studioCta}<ArrowRight size={19} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
