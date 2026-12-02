import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import AiRealityTeaser from './AiRealityTeaser';
import styles from './TrustPage.module.css';

type Locale = 'de' | 'en';

/* Eine Frage: Kann ich dem trauen? Nur Fakten, die vorher schon auf der Seite standen, ohne Superlative. */
const COPY = {
  de: {
    eyebrow: 'Sicherheit & Transparenz',
    title: 'Vertrauen', accent: 'braucht Belege.',
    lead: 'SAIMÔR ist noch ein Prototyp. Hier steht, was heute gilt und was noch nicht fertig ist.',
    nowTitle: 'Was heute gilt',
    facts: [
      ['Hosting', 'Server und Daten in der EU, bei Hetzner in Deutschland.', 'Aktiv'],
      ['Verbindungen', 'Alle Verbindungen sind verschlüsselt (TLS).', 'Aktiv'],
      ['Statistik', 'Anonymes Matomo auf EU-Servern, nur mit deiner Einwilligung.', 'Aktiv'],
      ['Demo', 'Die Demo läuft mit erzeugten Beispieldaten, nicht mit echten Kundendaten.', 'Demo'],
      ['KI-Antworten', 'Kommen über externe Modelle (Google, Anthropic, OpenAI). EU-Alternativen prüfen wir.', 'Offengelegt'],
      ['Freigaben', 'MÔRA schlägt vor. Was rausgeht, gibst du frei.', 'Prinzip'],
    ],
    openTitle: 'Was noch nicht fertig ist',
    open: ['Ende-zu-Ende-Verschlüsselung der gespeicherten Inhalte ist geplant.', 'Für echte Projekte gilt: so wenig Daten wie möglich, klare Rollen, Export jederzeit.'],
    aiTitle: 'KI nachvollziehbar einsetzen',
    ctaTitle: 'Fang mit deiner eigenen Domain an.',
    ctaText: 'Der Security Check zeigt, was das Internet über dein Unternehmen sieht.',
    cta: 'Security Check starten', privacy: 'Datenschutzerklärung', contact: 'Frage stellen',
  },
  en: {
    eyebrow: 'Trust & safety',
    title: 'Trust', accent: 'needs evidence.',
    lead: 'SAIMÔR is still a prototype. This page says what applies today and what is not finished yet.',
    nowTitle: 'What applies today',
    facts: [
      ['Hosting', 'Servers and data in the EU, at Hetzner in Germany.', 'Active'],
      ['Connections', 'All connections are encrypted (TLS).', 'Active'],
      ['Analytics', 'Anonymous Matomo on EU servers, only with your consent.', 'Active'],
      ['Demo', 'The demo runs on generated sample data, not on real customer data.', 'Demo'],
      ['AI answers', 'Come from external models (Google, Anthropic, OpenAI). We are reviewing EU alternatives.', 'Disclosed'],
      ['Approvals', 'MÔRA suggests. You approve what goes out.', 'Principle'],
    ],
    openTitle: 'What is not finished yet',
    open: ['End-to-end encryption of stored content is planned.', 'For real projects: as little data as possible, clear roles, export anytime.'],
    aiTitle: 'Traceable AI',
    ctaTitle: 'Start with your own domain.',
    ctaText: 'The security check shows what the internet sees about your business.',
    cta: 'Start Security Check', privacy: 'Privacy policy', contact: 'Ask a question',
  },
} as const;

export default function TrustPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const de = locale === 'de';
  return (
    <div className={styles.page}>
      <section className={styles.hero} data-world-hero aria-labelledby="trust-title">
        <div className={styles.inner}>
          <p data-world-eyebrow><ShieldCheck size={15} aria-hidden="true" /> {c.eyebrow}</p>
          <h1 id="trust-title" className={styles.title}>{c.title} <em>{c.accent}</em></h1>
          <p data-world-lead className={styles.lead}>{c.lead}</p>
        </div>
      </section>
      <section className={styles.facts} aria-labelledby="trust-now">
        <div className={styles.inner}>
          <h2 id="trust-now">{c.nowTitle}</h2>
          <dl className={styles.factGrid}>
            {c.facts.map(([k, v, s]) => (
              <div key={k} className={styles.fact}><dt>{k}<span>{s}</span></dt><dd>{v}</dd></div>
            ))}
          </dl>
          <div className={styles.open}>
            <h2>{c.openTitle}</h2>
            <ul>{c.open.map(o => <li key={o}>{o}</li>)}</ul>
          </div>
        </div>
      </section>
      <section id="ki-vertrauen" className={styles.ai} aria-labelledby="trust-ai">
        <div className={styles.inner}>
          <h2 id="trust-ai">{c.aiTitle}</h2>
          <AiRealityTeaser locale={locale} />
        </div>
      </section>
      <section className={styles.cta}>
        <div className={styles.inner}>
          <h2>{c.ctaTitle}</h2>
          <p>{c.ctaText}</p>
          <div className={styles.actions}>
            <Link href={de ? '/de/einstieg/security-check' : '/en/entry/security-check'} className={styles.primary}>{c.cta}<ArrowRight size={18} aria-hidden="true" /></Link>
            <Link href={de ? '/de/kontakt' : '/en/contact'} className={styles.link}>{c.contact}<ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link href={de ? '/de/rechtliches/datenschutz' : '/en/legal/privacy'} className={styles.link}>{c.privacy}<ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
