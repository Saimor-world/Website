import MoraExamples from './MoraExamples';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import MoraWorld from './MoraWorld';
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
  return <div className={`${styles.page} ${direction.welcomeMora}`} data-editorial-page="mora">
    <section className={styles.hero} aria-labelledby="mora-hero-title">
      <figure className={styles.art} data-mora-art data-image-line="photo">
        <MoraWorld scene="plain" priority sizes="(max-width: 760px) 100vw, 58vw" />
      </figure>
      <div className={styles.seam} aria-hidden="true">
        <span className={styles.seamOrb} data-mora-seam>
          <svg className={styles.seamMark} viewBox="0 0 108 108" focusable="false">
            <ellipse cx="52" cy="58" rx="40" ry="32" fill="#d2bce6" />
            <ellipse cx="40" cy="46" rx="22" ry="17" fill="#efe4f7" />
            <circle cx="76" cy="34" r="16" fill="#c3aad9" />
            <circle cx="30" cy="74" r="11" fill="#e4d4f0" />
            <path d="M12 78c20 22 64 24 88-8" fill="none" stroke="#5141ac" strokeWidth="2" strokeLinecap="round" opacity=".78" />
            <path d="M18 30c20-22 56-24 74 6" fill="none" stroke="#c02e65" strokeWidth="1.5" strokeLinecap="round" opacity=".48" />
          </svg>
        </span>
        <svg className={styles.seamThread} viewBox="0 0 240 340" overflow="visible" focusable="false">
          <defs>
            <linearGradient id="mora-seam-fade" x1="90" y1="8" x2="220" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#efd08a" />
              <stop offset=".72" stopColor="#efd08a" stopOpacity=".7" />
              <stop offset="1" stopColor="#efd08a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M90 8 C90 86 150 140 220 268" fill="none" stroke="url(#mora-seam-fade)" strokeWidth="1.45" strokeLinecap="round" />
        </svg>
      </div>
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
    <MoraExamples locale={locale} />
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
  </div>;
}
