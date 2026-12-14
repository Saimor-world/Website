import Link from 'next/link';
import styles from './WorkWithUs.module.css';
import direction from './PublicDirection.module.css';

type Locale = 'de' | 'en';
const COPY = {
  de: {
    title: 'Wer SAIMÔR baut.',
    name: 'Marius',
    intro: '26, aus Stuttgart. Ich komme aus dem IT-Systemmanagement und der technischen Beratung. SAIMÔR baue ich allein.',
    contact: 'Kontakt aufnehmen',
    contactHref: '/de/kontakt',
  },
  en: {
    title: 'Who builds SAIMÔR.',
    name: 'Marius',
    intro: '26, from Stuttgart. I come from IT systems management and technical consulting. I’m building SAIMÔR on my own.',
    contact: 'Get in touch',
    contactHref: '/en/contact',
  },
} as const;

export default function AboutFounder({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return <div data-about-page className={`${direction.contact} ${styles.page}`}>
    <div className={styles.frame}>
      <header className={styles.hero}>
        <p className={styles.kicker}>{locale === 'de' ? 'SAIMÔR / GRÜNDER' : 'SAIMÔR / FOUNDER'}</p>
        <h1>{c.title}</h1>
        <p><strong>{c.name}</strong> · {c.intro}</p>
      </header>
      <section className={styles.letter}>
        <h2>{locale==='de'?'Warum ich SAIMÔR baue.':'Why I’m building SAIMÔR.'}</h2>
        {locale==='de' ? <div>
          <p>Mich beschäftigt ein ganz alltäglicher Moment. Ich sitze an einem Auftrag, das Telefon klingelt. Zwanzig Minuten später bin ich zurück. Welche Fassung war freigegeben? Was wollte ich noch klären? Und hat sich in der Zwischenzeit etwas geändert?</p>
          <p>Genau dort soll SAIMÔR helfen. Ich möchte die letzte Rückmeldung neben dem Angebot sehen und mit einem Klick zur ursprünglichen Nachricht kommen. Wie ich antworte, bleibt meine Entscheidung.</p>
          <p>Ich baue SAIMÔR zuerst für meinen eigenen Arbeitsalltag. Wenn du allein oder in einem kleinen Team arbeitest, interessiert mich, wo du nach einer Unterbrechung am längsten suchen musst.</p>
        </div> : <div>
          <p>I keep coming back to a familiar moment. I’m working on a project when the phone rings. Twenty minutes later, I’m back. Which version was approved? What did I need to check? Has anything changed?</p>
          <p>That’s where I want SAIMÔR to help. I want to see the latest feedback beside the quote and open the original message in one click. How I reply is up to me.</p>
          <p>I’m building SAIMÔR for my own working day first. If you work alone or with a small team, I’d like to hear what takes you the longest to find after an interruption.</p>
        </div>}
      </section>
      <section className={styles.colophon}>

        <Link href={c.contactHref}>{c.contact}</Link>
      </section>
    </div>
  </div>;
}
