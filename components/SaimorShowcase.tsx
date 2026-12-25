import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import styles from './SaimorShowcase.module.css';

type Locale = 'de' | 'en';

const copy = {
  de: {
    moraCategory: '01 / SAIMÔR OS',
    moraTitle: 'MÔRA',
    moraStatement: 'Ein Gedanke geht weiter.',
    moraBody: 'MÔRA hält zusammen, was zwischen Nachrichten, Terminen und Projekten sonst verloren geht.',
    moraCta: 'MÔRA im Detail entdecken',
    yoriCategory: '02 / CREATIVE HOUSE · PILOT',
    yoriTitle: 'YORI',
    yoriStatement: 'Arbeit braucht einen Ort.',
    yoriBody: 'Vom ersten Briefing bis zum Honorar: Ein Raum für alles, was zu deinem Projekt gehört.',
    yoriCta: 'Das YORI-Haus entdecken',
  },
  en: {
    moraCategory: '01 / SAIMÔR OS',
    moraTitle: 'MÔRA',
    moraStatement: 'Keep the thought moving.',
    moraBody: 'MÔRA keeps together what gets lost between messages, meetings and projects.',
    moraCta: 'Explore MÔRA',
    yoriCategory: '02 / CREATIVE HOUSE · PILOT',
    yoriTitle: 'YORI',
    yoriStatement: 'Work deserves a place.',
    yoriBody: 'From first brief to payment: a place for everything that belongs to your project.',
    yoriCta: 'Explore the YORI house',
  },
} as const;

export default function SaimorShowcase({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <section id="products" className={styles.section} data-evolution="gallery" aria-labelledby="products-title">
      <div className={styles.inner}>
        <h2 id="products-title" className="sr-only">{locale === 'de' ? 'Produkte' : 'Products'}</h2>
        <Link className={styles.featureLink} href={locale === "de" ? "/studio" : "/en/studio"}>{locale === "de" ? "Studio entdecken" : "Explore Studio"}<ArrowUpRight size={18} aria-hidden /></Link>

        <article className={`${styles.feature} ${styles.mora}`} data-evolution="mora-story">
          <div className={styles.featureCopy}>
            <span className={styles.featureNumber}>{c.moraCategory}</span>
            <h3>{c.moraTitle}</h3>
            <p className={styles.featureStatement}>{c.moraStatement}</p>
            <p className={styles.featureBody}>{c.moraBody}</p>
            <Link href={locale === 'de' ? '/mora' : '/en/mora'} className={styles.featureLink}>{c.moraCta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <figure className={styles.moraArtwork} data-evolution="ink-river">
            <Image src="/brand/evolution/ink-river.webp" alt={locale === 'de' ? 'Mehrere Flussarme finden zu einem Lauf zusammen. Tuschezeichnung.' : 'Several river channels converge into one. Ink drawing.'} fill sizes="(max-width: 760px) 100vw, 55vw" />
          </figure>
        </article>

        <article className={`${styles.feature} ${styles.yori}`} data-evolution="yori-story">
          <div className={styles.yoriArtwork} data-evolution="ink-yori">
            <figure data-evolution="ink-desk">
              <Image src="/brand/evolution/ink-yori-desk.webp" alt={locale === 'de' ? 'Hände ordnen Filmstreifen und Skizzen auf einem Tisch am Fenster.' : 'Hands arrange film strips and sketches on a desk by a window.'} fill sizes="(max-width: 760px) 100vw, 55vw" />
            </figure>
            <figure data-evolution="ink-print">
              <Image src="/brand/evolution/ink-yori-print.webp" alt={locale === 'de' ? 'Im Atelier wird ein frisch gedrucktes Blatt angehoben.' : 'An artist lifts a freshly printed sheet in the studio.'} fill sizes="(max-width: 760px) 100vw, 55vw" />
            </figure>
          </div>
          <div className={styles.featureCopy}>
            <span className={styles.featureNumber}>{c.yoriCategory}</span>
            <h3>{c.yoriTitle}</h3>
            <p className={styles.featureStatement}>{c.yoriStatement}</p>
            <p className={styles.featureBody}>{c.yoriBody}</p>
            <Link href={locale === 'de' ? '/yori' : '/en/yori'} className={styles.featureLink}>{c.yoriCta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </article>


      </div>
    </section>
  );
}
