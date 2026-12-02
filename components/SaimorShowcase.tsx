import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import styles from './SaimorShowcase.module.css';
import WorkdayPreview from './WorkdayPreview';
import YoriRoomPreview from './YoriRoomPreview';

type Locale = 'de' | 'en';

const copy = {
  de: {
    eyebrow: 'SAIMÔR / DIE WELTEN',
    heading: 'Arbeit, wie sie\nsich anfühlen sollte.',
    intro: 'Ein Betrieb und ein kreatives Zuhause brauchen unterschiedliche Räume. Beide verdienen ein System, das mitdenkt.',
    moraCategory: '01 / FÜR UNTERNEHMEN · PRODUKTVORSCHAU',
    moraTitle: 'SAIMÔR OS',
    moraStatement: 'Nicht noch eine App. Dein ganzer Betrieb.',
    moraBody: 'Post, Heute, MÔRA, Werkstatt und Finanzen: verschiedene Arbeitsräume, ein gemeinsamer Zusammenhang. Das OS befindet sich in Entwicklung. Probiere einen beispielhaften Arbeitstag aus.',
    moraCta: 'MÔRA im Detail entdecken',
    moraArtworkLabel: 'Prinzipdarstellung · keine Live-Daten',
    moraRingTop: 'QUELLEN',
    moraRingRight: 'KONTEXT',
    moraRingBottom: 'FREIGABEN',
    yoriCategory: '02 / CREATIVE HOUSE · PILOT',
    yoriTitle: 'YORI',
    yoriStatement: 'Deine Ideen verdienen ein Zuhause.',
    yoriBody: 'Ein Haus statt noch eines Dashboards. Am Schreibtisch bereitest du Begegnungen vor, in der Werkstatt entwickelst du Ideen und im Kontor behältst du dein Geschäft im Blick. YORI ist ein Pilot.',
    yoriCta: 'Das YORI-Haus entdecken',
    yoriArtworkLabel: 'Raummotiv aus der YORI-Produktvorschau',
    studioCategory: '03 / ZUSAMMENARBEIT',
    studioTitle: 'Etwas Eigenes vor?',
    studioBody: 'Von der ersten Frage bis zu einem sinnvollen Prototyp. Beratung, Workshops und Umsetzung – ohne unnötigen Überbau.',
    studioCta: 'Studio entdecken',
  },
  en: {
    eyebrow: 'SAIMÔR / THE WORLDS',
    heading: 'Work, the way\nit should feel.',
    intro: 'A company and a creative home need different spaces. Both deserve a system that thinks along.',
    moraCategory: '01 / FOR COMPANIES · PRODUCT PREVIEW',
    moraTitle: 'SAIMÔR OS',
    moraStatement: 'Not another app. Your whole company.',
    moraBody: 'Mail, Today, MÔRA, Workshop and Finance: different workspaces, one shared context. The OS is in development. Explore an illustrative working day.',
    moraCta: 'Explore MÔRA',
    moraArtworkLabel: 'Concept illustration · no live data',
    moraRingTop: 'SOURCES',
    moraRingRight: 'CONTEXT',
    moraRingBottom: 'APPROVALS',
    yoriCategory: '02 / CREATIVE HOUSE · PILOT',
    yoriTitle: 'YORI',
    yoriStatement: 'Your ideas deserve a home.',
    yoriBody: 'A house instead of another dashboard. Prepare meetings at the desk, develop ideas in the workshop and keep track of business in the office. YORI is a pilot.',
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
          <WorkdayPreview locale={locale} />
        </article>

        <article className={`${styles.feature} ${styles.yori}`}>
          <YoriRoomPreview locale={locale} />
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
