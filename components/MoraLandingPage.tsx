import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './MoraEditorial.module.css';
import direction from './PublicDirection.module.css';

type Props = { locale: 'de' | 'en'; children?: ReactNode };
const COPY = {
  de: {
    title: 'Den Faden behalten.',
    intro: 'MÔRA hilft dir in SAIMÔR OS, von einer Nachricht zum nächsten sinnvollen Schritt zu kommen.',
    example: 'MÔRA erleben',
    demo: 'Gespräch vereinbaren',
    demoTitle: 'Lass sie dir zeigen.',
    trust: 'Welche Informationen kann MÔRA nutzen?',
    note: 'MÔRA arbeitet mit Informationen, die im OS vorhanden oder verbunden sind. Je nach Aufgabe kann ein externer Modellanbieter zum Einsatz kommen.',
    trustLink: 'Mehr über Datenschutz und Zugriff',
  },
  en: {
    title: 'Keep the thread.',
    intro: 'In SAIMÔR OS, MÔRA helps you turn a message into a clear next step.',
    example: 'Experience MÔRA',
    demo: 'Book a conversation',
    demoTitle: 'Let us show you.',
    trust: 'What information can MÔRA use?',
    note: 'MÔRA works with information that is available in or connected to the OS. An external model provider may be used depending on the task.',
    trustLink: 'More about privacy and access',
  },
};

export default function MoraLandingPage({ locale, children }: Props) {
  const c = COPY[locale];
  return <main className={`${styles.page} ${direction.welcomeMora}`} data-editorial-page="mora">
    <section className={styles.hero} aria-labelledby="mora-hero-title">
      <figure className={styles.art} data-mora-art data-image-line="photo">
        <Image src="/brand/evolution/mora-jade-water.webp" alt="" fill priority sizes="(max-width: 760px) 100vw, 58vw" />
      </figure>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>MÔRA · SAIMÔR OS</p>
        <h1 id="mora-hero-title">{c.title}</h1>
        <p className={styles.lead}>{c.intro}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#zusammenhang">{c.example}<ArrowDown size={16} aria-hidden /></a>
        </div>
      </div>
    </section>
    {children}
    <section id="im-os" className={styles.demo} aria-labelledby="mora-demo-title">
      <div className={styles.inner}>
        <div>
          <h2 id="mora-demo-title">{c.demoTitle}</h2>
          <Link className={styles.primary} href={locale === 'de' ? '/de/kontakt' : '/en/contact'}>{c.demo}<ArrowUpRight size={16} aria-hidden /></Link>
        </div>
        <details className={styles.disclosure}>
          <summary>{c.trust}</summary>
          <p>{c.note}</p>
          <Link className={styles.textLink} href={locale === 'de' ? '/de/trust' : '/en/trust'}>{c.trustLink}<ArrowUpRight size={15} aria-hidden /></Link>
        </details>
      </div>
    </section>
  </main>;
}
