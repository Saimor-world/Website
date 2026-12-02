import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, LogIn, ShieldCheck } from 'lucide-react';

import styles from './SystemWorldHome.module.css';
import HeroMotionStage from './HeroMotionStage';
import MoraGuide from './MoraGuide';
import TruthProbe from './TruthProbe';
import SignatureMoment from './SignatureMoment';

type Locale = 'de' | 'en';
type Props = { locale: Locale };

/* Story: docs/website-story.md. Jede Zeile hier dient einem Satz:
   „Hier bekommt meine Arbeit einen ruhigen Raum. MÔRA hält den Faden, und ich entscheide.“ */
const COPY = {
  de: {
    kicker: 'Für alle, die ihr Geschäft selbst tragen',
    statement: ['Arbeit braucht', 'Raum.'],
    lead: 'Mail, Termine und Aufgaben an einem ruhigen Ort. MÔRA hält den Faden. Du entscheidest.',
    cta: 'SAIMÔR OS ansehen', check: 'Kostenloser Security Check',
    forWhom: ['Gründer:innen', 'Cafés & Läden', 'Freelancer & Creator'],
    diffEyebrow: 'Der Unterschied',
    diffScattered: ['Die Anfrage im Postfach.', 'Der Termin im Kalender.', 'Die Aufgabe im Kopf.'],
    diffJoined: 'In SAIMÔR ist das ein Vorgang.',
    caseTitle: 'Beispiel · Hochzeit Samstag, 40 Gäste',
    caseItems: [['Mail', 'Catering-Anfrage von Lena K.'], ['Termin', 'Probeessen Do 15 Uhr'], ['Aufgabe', 'Angebot schicken']],
    caseMora: 'MÔRA: Angebot vorbereitet. Freigeben?',
    osEyebrow: 'SAIMÔR OS · das Flaggschiff',
    osTitle: 'Dein Geschäft auf einen Blick.',
    osText: 'So sieht der Arbeitsplatz aus: oben deine Bereiche, in der Mitte MÔRA, unten das, was heute zählt.',
    osPoints: [['Alles an einem Ort', 'Post, Termine, Aufgaben und Dateien bleiben beieinander.'], ['MÔRA bereitet vor', 'Sie sortiert, erinnert und schlägt den nächsten Schritt vor.'], ['Du gibst frei', 'Nichts geht raus, ohne dass du es bestätigst.']],
    osTruth: 'Echte Oberfläche · Demo-Café „Morgenrot“ mit Beispieldaten',
    demo: 'Demo ausprobieren', login: 'Anmelden',
    truthEyebrow: 'Vertrauen',
    truthTitle: ['Überzeugend.', 'Aber wahr?'],
    truthText: 'KI-Antworten klingen schnell sicher. MÔRA zeigt dir, worauf eine Aussage beruht und was noch auf deine Freigabe wartet.',
    checkTitle: 'Fang mit etwas Echtem an.',
    checkText: 'Was sieht das Internet über dein Unternehmen? Der Security Check prüft deine Domain. Der Bericht wird dein erstes Objekt im OS.',
    trustLink: 'Sicherheit & Transparenz',
    waysEyebrow: 'Zwei weitere Wege',
    yoriTitle: 'YORI', yoriKanji: '縁', yoriText: 'Ein japanisches Haus für kreative Arbeit. Für Creator, Coaches und alle, die mit Menschen arbeiten.', yoriCta: 'Das Haus betreten',
    studioTitle: 'Studio', studioText: 'Lieber mit Menschen reden? Wir klären, was du wirklich brauchst, und bauen es mit dir.', studioOffers: ['Beratung', 'Workshops', 'Umsetzung'], studioCta: 'Studio kennenlernen',
    giftTitle: 'Lass uns über deine Arbeit reden.', giftText: 'Eine kurze Nachricht reicht. Wir antworten persönlich.', giftCta: 'Gespräch anfragen', giftAlt: 'oder schreib an contact@saimor.world',
  },
  en: {
    kicker: 'For people who run their business themselves',
    statement: ['Work needs', 'room.'],
    lead: 'Mail, meetings and tasks in one calm place. MÔRA keeps the thread. You decide.',
    cta: 'See SAIMÔR OS', check: 'Free security check',
    forWhom: ['Founders', 'Cafés & shops', 'Freelancers & creators'],
    diffEyebrow: 'The difference',
    diffScattered: ['The request in your inbox.', 'The meeting in your calendar.', 'The task in your head.'],
    diffJoined: 'In SAIMÔR, that is one matter.',
    caseTitle: 'Example · Wedding Saturday, 40 guests',
    caseItems: [['Mail', 'Catering request from Lena K.'], ['Meeting', 'Tasting Thu 3 pm'], ['Task', 'Send the quote']],
    caseMora: 'MÔRA: quote prepared. Approve?',
    osEyebrow: 'SAIMÔR OS · the flagship',
    osTitle: 'Your business at a glance.',
    osText: 'This is the workspace: your areas above, MÔRA in the middle, below what matters today.',
    osPoints: [['Everything in one place', 'Mail, meetings, tasks and files stay together.'], ['MÔRA prepares', 'She sorts, reminds and suggests the next step.'], ['You approve', 'Nothing goes out unless you confirm it.']],
    osTruth: 'Real interface · demo café “Morgenrot” with sample data',
    demo: 'Try the demo', login: 'Log in',
    truthEyebrow: 'Trust',
    truthTitle: ['Convincing.', 'But true?'],
    truthText: 'AI answers sound certain quickly. MÔRA shows you what a statement rests on and what still waits for your approval.',
    checkTitle: 'Start with something real.',
    checkText: 'What does the internet see about your business? The security check reviews your domain. The report becomes your first object in the OS.',
    trustLink: 'Trust & safety',
    waysEyebrow: 'Two more ways in',
    yoriTitle: 'YORI', yoriKanji: '縁', yoriText: 'A Japanese house for creative work. For creators, coaches and everyone who works with people.', yoriCta: 'Enter the house',
    studioTitle: 'Studio', studioText: 'Rather talk to people? We find out what you really need and build it with you.', studioOffers: ['Consulting', 'Workshops', 'Implementation'], studioCta: 'Meet the Studio',
    giftTitle: 'Let’s talk about your work.', giftText: 'A short message is enough. We answer personally.', giftCta: 'Start a conversation', giftAlt: 'or write to contact@saimor.world',
  },
} as const;

export default function SystemWorldHome({ locale }: Props) {
  const c = COPY[locale];
  const de = locale === 'de';
  const securityHref = de ? '/de/einstieg/security-check' : '/en/entry/security-check';
  const contactHref = de ? '/de/kontakt' : '/en/contact';
  const loginHref = `/login?callbackUrl=%2Faccount%2Fbridge${de ? '' : '&lang=en'}`;

  return (
    <div className={styles.world} data-home-globe data-saimor-world="website">
      <div className={styles.opening}>
      <HeroMotionStage locale={locale} className={styles.hero} labelledBy="world-title">
        <Image src="/images/saimor-cosmos-layer.webp" alt="" fill priority quality={90} sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.lightRays} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{c.kicker}</p>
            <h1 id="world-title" className={styles.statement}>{c.statement[0]} <em>{c.statement[1]}</em></h1>
            <p className={styles.lead}>{c.lead}</p>
            <div className={styles.actions}>
              <Link href="#os" className={`${styles.cta} ${styles.heroCta}`}>{c.cta}<ArrowRight size={19} aria-hidden="true" /></Link>
              <Link href={securityHref} className={styles.quietLink}><ShieldCheck size={16} aria-hidden="true" />{c.check}</Link>
            </div>
            <ul className={styles.forWhom} aria-label={de ? 'Für wen' : 'For whom'}>{c.forWhom.map(w => <li key={w}>{w}</li>)}</ul>
          </div>
          <div className={styles.moraStage}>
            <span className={styles.halo} aria-hidden="true" />
            <span className={styles.ring} aria-hidden="true" /><span className={styles.ring} aria-hidden="true" />
            <MoraGuide locale={locale} appearance="jade" size={260} />
          </div>
        </div>
        <span className={styles.scrollHint} aria-hidden="true" />
      </HeroMotionStage>
      <div className={styles.signatureBand}><SignatureMoment locale={locale} /></div>
      </div>

      <section id="unterschied" className={styles.difference} aria-labelledby="difference-title">
        <div className={styles.myzel} aria-hidden="true" />
        <div className={styles.diffInner}>
          <div className={styles.diffCopy}>
            <p className={styles.eyebrow}>{c.diffEyebrow}</p>
            <ul className={styles.scattered}>{c.diffScattered.map(line => <li key={line}>{line}</li>)}</ul>
            <h2 id="difference-title" className={styles.joined}>{c.diffJoined}</h2>
          </div>
          <div className={styles.caseCard} aria-label={c.caseTitle}>
            <p className={styles.caseTitle}>{c.caseTitle}</p>
            <ul>{c.caseItems.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}</ul>
            <p className={styles.caseMora}><span className={styles.dot} aria-hidden="true" />{c.caseMora}</p>
          </div>
        </div>
      </section>

      <section id="os" className={styles.os} aria-labelledby="os-title">
        <div className={styles.osHead}>
          <p className={styles.eyebrowLight}>{c.osEyebrow}</p>
          <h2 id="os-title">{c.osTitle}</h2>
          <p>{c.osText}</p>
        </div>
        <figure className={styles.osStage}>
          <div className={styles.osFrame}>
            <Image src="/brand/views/os-cafe.webp" alt={de ? 'SAIMÔR OS: Arbeitsplatz des Demo-Cafés mit Bereichen, MÔRA und den Aufgaben des Tages' : 'SAIMÔR OS: the demo café workspace with areas, MÔRA and today’s tasks'} width={2400} height={1460} sizes="(max-width: 900px) 100vw, 1200px" quality={85} />
          </div>
          <div className={styles.osSide}>
            <Image src="/brand/views/os-post.webp" alt={de ? 'Postfach im OS: Bestellungen und Anfragen des Cafés' : 'Inbox in the OS: the café’s orders and requests'} width={2400} height={1460} sizes="(max-width: 900px) 50vw, 420px" />
            <Image src="/brand/views/os-werkstatt.webp" alt={de ? 'Werkstatt im OS: offene Arbeiten als Zettel am Brett' : 'Workshop in the OS: open work as notes on the board'} width={2400} height={1460} sizes="(max-width: 900px) 50vw, 420px" />
          </div>
          <figcaption>{c.osTruth}</figcaption>
        </figure>
        <ol className={styles.osPoints}>{c.osPoints.map(([t, d]) => <li key={t}><Check size={18} aria-hidden="true" /><div><strong>{t}</strong><span>{d}</span></div></li>)}</ol>
        <div className={styles.osActions}>
          <Link href={de ? '/demo' : '/demo?lang=en'} className={styles.ctaLight}>{c.demo}<ArrowRight size={18} aria-hidden="true" /></Link>
          <a href={loginHref} className={styles.ghostLight}><LogIn size={16} aria-hidden="true" />{c.login}</a>
          <Link href={de ? '/mora' : '/en/mora'} className={styles.textLight}>{de ? 'Mehr über MÔRA' : 'More about MÔRA'}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="wahr" className={styles.truth} aria-labelledby="truth-title">
        <div className={styles.truthCopy}>
          <p className={styles.eyebrow}>{c.truthEyebrow}</p>
          <h2 id="truth-title">{c.truthTitle[0]} <em>{c.truthTitle[1]}</em></h2>
          <p>{c.truthText}</p>
          <div className={styles.checkCard}>
            <ShieldCheck size={22} aria-hidden="true" />
            <div><h3>{c.checkTitle}</h3><p>{c.checkText}</p>
              <Link href={securityHref} className={styles.cta}>{de ? 'Security Check starten' : 'Start Security Check'}<ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href={de ? '/de/trust' : '/en/trust'} className={styles.textLink}>{c.trustLink}<ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <TruthProbe locale={locale} />
      </section>

      <section id="wege" className={styles.ways} aria-labelledby="ways-title">
        <h2 id="ways-title" className={styles.eyebrow}>{c.waysEyebrow}</h2>
        <div className={styles.wayGrid}>
          <Link href={de ? '/yori' : '/en/yori'} className={styles.yoriCard} aria-label={de ? 'Das YORI-Haus entdecken' : 'Explore the YORI house'}>
            <Image src="/brand/views/yori-haus.webp" alt="" fill sizes="(max-width: 900px) 100vw, 760px" className={styles.yoriImage} />
            <span className={styles.yoriShade} aria-hidden="true" />
            <span className={styles.wayBody}><span className={styles.wayTitle}>{c.yoriTitle} <span lang="ja">{c.yoriKanji}</span></span><span className={styles.wayText}>{c.yoriText}</span><span className={styles.wayLink}>{c.yoriCta}<ArrowRight size={16} aria-hidden="true" /></span></span>
          </Link>
          <Link href={de ? '/studio' : '/en/studio'} id="studio" className={styles.studioCard}>
            <span className={styles.wayBody}><span className={styles.wayTitle}>{c.studioTitle}</span><span className={styles.wayText}>{c.studioText}</span>
              <span className={styles.offers}>{c.studioOffers.map(o => <span key={o}>{o}</span>)}</span>
              <span className={styles.wayLink}>{c.studioCta}<ArrowRight size={16} aria-hidden="true" /></span></span>
          </Link>
        </div>
      </section>

      <section id="gabe" className={styles.gift} aria-labelledby="gift-title">
        <div className={styles.giftRays} aria-hidden="true" />
        <h2 id="gift-title" className={styles.giftTitle}>{c.giftTitle}</h2>
        <p className={styles.giftText}>{c.giftText}</p>
        <div id="contact" className={styles.giftActions}>
          <Link href={contactHref} className={styles.cta}>{c.giftCta}<ArrowRight size={19} aria-hidden="true" /></Link>
          <a href="mailto:contact@saimor.world" className={styles.quietLink}>{c.giftAlt}</a>
        </div>
        <div className={styles.giftSign}><SignatureMoment locale={locale} compact /></div>
      </section>
    </div>
  );
}
