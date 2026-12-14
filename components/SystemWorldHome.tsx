import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

import HeroThread from './HeroThread';
import direction from './PublicDirection.module.css';
import MoraWorld from './MoraWorld';
import { MoraLight } from './MoraLight';
import styles from './HomeEditorial.module.css';

type Locale = 'de' | 'en';
const copy = {
  de: {
    promise: 'SAIMÔR bringt Post, Aufgaben und Termine zusammen. MÔRA zeigt dir, wo du weitermachen kannst.',
    scroll: 'Dem Faden folgen', talk: 'Gespräch vereinbaren', moraLabel: 'MÔRA kennenlernen',
    thread: 'Arbeit, die im Zusammenhang bleibt.',
    threadLabel: 'Drei Wege durch SAIMÔR',
    turns: [['Den Überblick behalten', 'SAIMÔR OS', 'system'], ['Einen Auftrag umsetzen', 'YORI', 'atelier'], ['Etwas Neues entwickeln', 'Studio', 'studio']],
    systemTitle: 'Was hat sich seit gestern geändert?',
    systemIntro: 'Ein Kunde verschiebt den Termin. Deine Antwort ist schon geschrieben. In SAIMÔR OS siehst du die neue Nachricht neben deinem Entwurf und entscheidest, was du änderst.',
    systemAction: 'Änderung am Beispiel ansehen',
    studioHeadline: 'Etwas Eigenes vor?',
    offers: [['Beratung','beratung'], ['Workshops','workshops'], ['Umsetzung','umsetzung']],
    contactHeading: 'Arbeit kann sich anders anfühlen.', contactNote: 'Erzähl uns, was sich ändern soll.', contactEyebrow: 'Im Gespräch', contactLink: 'Kontakt aufnehmen',
  },
  en: {
    promise: 'SAIMÔR brings mail, tasks and meetings together. MÔRA shows you where to pick up.',
    scroll: 'Follow the thread', talk: 'Book a conversation', moraLabel: 'Meet MÔRA',
    thread: 'Keep the pieces of work connected.',
    threadLabel: 'Three paths through SAIMÔR',
    turns: [['Keep track of work', 'SAIMÔR OS', 'system'], ['Take a brief to delivery', 'YORI', 'atelier'], ['Make something new', 'Studio', 'studio']],
    systemTitle: 'What changed since yesterday?',
    systemIntro: 'A client moves a meeting. You’ve already drafted your reply. SAIMÔR OS shows the new message beside your draft so you can decide what to change.',
    systemAction: 'See a change in context',
    studioHeadline: 'Something of your own in mind?',
    offers: [['Consulting','beratung'], ['Workshops','workshops'], ['Implementation','umsetzung']],
    contactHeading: 'Work can feel different.', contactNote: 'Tell us what you’d like to change.', contactEyebrow: 'In conversation', contactLink: 'Get in touch',
  },
} as const;

export default function SystemWorldHome({ locale }: { locale: Locale }) {
  const de = locale === 'de';
  const c = copy[locale];
  const studio = de ? '/studio' : '/en/studio';
  const mora = de ? '/mora' : '/en/mora';
  const yori = de ? '/yori' : '/en/yori';
  const contact = de ? '/de/kontakt' : '/en/contact';

  return (
    <div className={`${direction.home} ${styles.edition}`} data-home-globe data-public-edition="graphite">
      <section className={styles.hero} aria-labelledby="world-title" data-hero-section>
        <Image src="/brand/evolution/world-daybreak.webp" alt="" fill priority fetchPriority="high" sizes="100vw"
          className={styles.terrain} data-world-art="" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 id="world-title" lang="en">Make work<br /><em>fun</em> again.</h1>
            <p className={styles.heroPromise}>{c.promise}</p>
            <div className={styles.heroActions}>
              <a className={styles.down} href="#products"><span>{c.scroll}</span><ArrowDown size={16} aria-hidden /></a>
              <Link className={styles.talk} href={contact}>{c.talk}</Link>
            </div>
          </div>
        </div>
        <Link className={styles.moraStar} href={mora} aria-label={c.moraLabel} data-hero-orb>
          <span className={styles.moraHalo} aria-hidden="true" />
          <span className={styles.moraBody} aria-hidden="true"><MoraLight orbit priority /></span>
          <span className={styles.moraName} aria-hidden="true">MÔRA</span>
        </Link>
        <div className={styles.dawnEdge} aria-hidden="true" />
      </section>
      <HeroThread orbSelector="[data-hero-orb]" endSelector="#blick" heroSelector="[data-hero-section]" />

      <section id="products" className={styles.threshold} aria-labelledby="thread-title">
        <div className={styles.thresholdInner}>
          <div className={styles.thresholdHeading}>
            <p className={styles.imprint}>{de ? 'DREI WEGE' : 'THREE PATHS'}</p>
            <h2 id="thread-title">{c.thread}</h2>
          </div>
          <nav className={styles.wayfinding} aria-label={c.threadLabel}>
            <ol>
              {c.turns.map(([label, place, anchor], index) => (
                <li key={anchor}>
                  <a href={`#${anchor}`}>
                    <span className={styles.turnIndex} aria-hidden="true">0{index + 1}</span>
                    <span><span className={styles.turnLabel}>{label}</span><small>{place}</small></span>
                    <ArrowDown size={16} aria-hidden />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section id="system" className={styles.system} aria-labelledby="saimor-os-title">
        <div className={styles.systemInner}>
          <header className={styles.systemCopy}>
            <p className={styles.imprint}><span className={styles.chapter} aria-hidden="true">01</span>SAIMÔR OS</p>
            <h2 id="saimor-os-title">{c.systemTitle}</h2>
            <p className={styles.lead}>{c.systemIntro}</p>
            <Link className={styles.entry} href={`${mora}#zusammenhang`}>{c.systemAction}<ArrowUpRight size={17} aria-hidden /></Link>
          </header>
          <figure className={styles.jade} id="blick" data-image-line="photo">
            <MoraWorld scene="plain" sizes="(max-width:760px) 100vw, 52vw" />
            <figcaption>MÔRA</figcaption>
          </figure>
        </div>
      </section>

      <section id="atelier" className={styles.worktable} aria-labelledby="yori-title">
        <figure data-image-line="ink"><Image src="/brand/evolution/ink-yori-desk.webp" alt={de ? 'Ateliertisch mit Zeichnungen am Fenster.' : 'Drawings on a studio desk by the window.'} fill sizes="(max-width:760px) 100vw, 57vw" /></figure>
        <div className={styles.house}>
          <p className={styles.imprint}><span className={styles.chapter} aria-hidden="true">02</span>{de ? 'ATELIER FÜR KREATIVE' : 'ATELIER FOR CREATIVES'}</p>
          <h2 id="yori-title" className={styles.yoriLabel}>YORI</h2>
          <p className={styles.lead}>{de ? 'Raum für Kundenaufträge, vom ersten Briefing bis zur Rechnung.' : 'A space for client work, from the first brief to the invoice.'}</p>
          <Link href={yori} className={styles.entry}>{de ? 'YORI-Atelier entdecken' : 'Explore the YORI atelier'} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>
      <section id="studio" className={styles.studio} aria-labelledby="studio-title">
        <div className={styles.frame}>
          <figure className={styles.press} data-image-line="ink"><Image src="/brand/evolution/ink-yori-print.webp" alt={de ? 'Ein großformatiger Druck wird vom Ateliertisch gehoben.' : 'A large print is lifted from the studio table.'} fill sizes="(max-width:760px) 100vw, 48vw" /></figure>
          <div className={styles.studioHead}>
            <p className={styles.imprint}><span className={styles.chapter} aria-hidden="true">03</span>SAIMÔR STUDIO</p>
            <h2 id="studio-title">{c.studioHeadline}</h2>
          </div>
          <ul className={styles.offers}>
            {c.offers.map(([label,anchor]) => <li key={anchor}><Link href={`${studio}#${anchor}`}>{label}<ArrowUpRight size={17} aria-hidden /></Link></li>)}
          </ul>
        </div>
      </section>

      <section id="contact" className={styles.contact} aria-labelledby="contact-title" data-home-outro>
        <div className={styles.outroArt} aria-hidden="true" data-image-line="ink">
          <Image src="/brand/evolution/ink-river.webp" alt="" fill sizes="(max-width:760px) 100vw, 65vw" />
        </div>
        <div className={styles.frame}>
          <p className={styles.imprint}>{c.contactEyebrow}</p>
          <h2 id="contact-title">{c.contactHeading}</h2>
          <p className={styles.lead}>{c.contactNote}</p>
          <Link className={styles.entry} href={contact}>{c.contactLink} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>
    </div>
  );
}
