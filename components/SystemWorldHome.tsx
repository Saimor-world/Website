import HomeAtelier from './HomeAtelier';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

import HeroThread from './HeroThread';
import direction from './PublicDirection.module.css';
import MoraWorld from './MoraWorld';
import styles from './HomeEditorial.module.css';

type Locale = 'de' | 'en';
const copy = {
  de: {
    promise: 'Post, Termine und Aufgaben bleiben verbunden. Wenn sich etwas ändert, siehst du, was davon betroffen ist.',
    scroll: 'Arbeitsraum entdecken', talk: 'Gespräch vereinbaren', moraLabel: 'MÔRA kennenlernen',
    systemIntro: 'Vom ersten Hinweis bis zum nächsten Schritt bleibt der Zusammenhang sichtbar.',
    studioHeadline: 'Etwas Eigenes vor?',
    offers: [['Beratung','beratung'], ['Workshops','workshops'], ['Umsetzung','umsetzung']],
    contactHeading: 'Arbeit kann sich anders anfühlen.', contactNote: 'Erzähl uns, was sich ändern soll.', contactEyebrow: 'Im Gespräch', contactLink: 'Kontakt aufnehmen',
  },
  en: {
    promise: 'Keep mail, appointments and tasks connected. When plans change, see what else is affected.',
    scroll: 'Discover the workspace', talk: 'Book a conversation', moraLabel: 'Meet MÔRA',
    systemIntro: 'From the first update to the next step, the context stays with you.',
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
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet="/brand/evolution/orbit-portrait.webp" />
          <Image src="/brand/evolution/orbit-horizon.webp" alt="" fill unoptimized fetchPriority="high" loading="eager"
            className={styles.terrain} data-world-art="" />
        </picture>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 id="world-title" lang="en">Make work<br /><em>fun</em> again.</h1>
            <p className={styles.heroPromise}>{c.promise}</p>
            <div className={styles.heroActions}>
              <a data-thread-start className={styles.talk} href="#system"><span>{c.scroll}</span><ArrowDown size={16} aria-hidden /></a>
              <Link className={styles.down} href={contact}>{c.talk}</Link>
            </div>
          </div>
        </div>
      </section>
      <HeroThread orbSelector="[data-thread-start]" endSelector="#blick" heroSelector="[data-hero-section]" />

      <span id="products" aria-hidden="true" />
      <section id="system" className={styles.system} aria-labelledby="saimor-os-title">
        <div className={styles.systemInner}>
          <header className={styles.systemCopy}>
            <p className={styles.imprint}><span className={styles.chapter} aria-hidden="true">01</span>SAIMÔR OS</p>
            <h2 id="saimor-os-title">{de ? 'Hier läuft deine Arbeit zusammen.' : 'Where your work comes together.'}</h2>
            <p className={styles.lead}>{c.systemIntro}</p>
            <Link href={de ? '/de/os' : '/en/os'} className={styles.entry}>{de ? 'Zum SAIMÔR OS' : 'Explore SAIMÔR OS'} <ArrowUpRight size={17} aria-hidden /></Link>
          </header>
          <figure className={styles.jade} id="blick" data-image-line="photo">
            <MoraWorld scene="plain" sizes="(max-width:760px) 100vw, 52vw" />
            <Link className={styles.moraStar} href={mora} aria-label={c.moraLabel} data-river-light>
              <span className={styles.moraName} aria-hidden="true">{c.moraLabel} <ArrowUpRight size={14} /></span>
            </Link>
          </figure>
        </div>
      </section>

      <section id="atelier" className={styles.worktable} aria-labelledby="yori-title">
        <HomeAtelier de={de}/>
        <div className={styles.visit}>
          <Link href={yori} className={styles.entry}>{de ? 'YORI-Atelier entdecken' : 'Explore the YORI atelier'} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>
      <section id="studio" className={styles.studio} aria-labelledby="studio-title">
        <div className={styles.frame}>
          <figure className={styles.press} data-image-line="ink"><Image src="/brand/evolution/studio-plan.svg" alt={de ? 'Skizze eines gemeinsamen Projektplans.' : 'Sketch of a shared project plan.'} unoptimized fill sizes="(max-width:760px) 100vw, 48vw" /></figure>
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
