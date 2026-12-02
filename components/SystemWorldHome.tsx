import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, LogIn, Mic2, ShieldCheck, Sparkles } from 'lucide-react';

import styles from './SystemWorldHome.module.css';
import HeroMotionStage from './HeroMotionStage';
import OrbitalScene from './OrbitalScene';
import SaimorShowcase from './SaimorShowcase';
import ConnectionField from './ConnectionField';
import ResponsiveDetails from './ResponsiveDetails';
import EarthMycelium from './EarthMycelium';
import YoriPath from './YoriPath';
import FounderSignature from './FounderSignature';

type Locale = 'de' | 'en';
type Props = { locale: Locale };

const COPY = {
  de: {
    eyebrow: 'KLARHEIT IM WANDEL',
    intro: 'Wir entwickeln digitale Arbeitsräume für Selbstständige und kleine Unternehmen. Für Menschen, die selbst gestalten – und für die KI, die mit ihnen arbeitet.',
    enter: 'Produkte entdecken', learn: 'Security Check', login: 'Einloggen', training: 'Beratung · Workshops · Umsetzung', yori: 'YORI für Creator',
    orbit: [['DATEIEN', 'im Zusammenhang'], ['MÔRA', 'proaktive Assistenz'], ['ARBEIT', 'Kalender · Inbox · Board'], ['AGENTS', 'Ausführung im Hintergrund']],
    fieldEyebrow: 'KONTEXT', fieldTitle: 'Alles, was zusammengehört, bleibt verbunden.',
    saimor: 'SAIMÔR', saimorText: 'Eine Nachricht, ein Termin und eine Aufgabe gehören oft zum selben Vorgang. MÔRA verbindet sie, damit du nicht immer wieder von vorn anfangen musst.', mora: 'MÔRA', moraText: 'merkt, was sich verändert',
    entryLabel: 'EINSTIEG / SECURITY CHECK', entryTitle: 'Mit etwas Echtem statt mit einer leeren Promptbox starten.',
    entryText: 'Du startest mit deiner Domain. Der Security Report wird zum ersten echten Objekt im OS. Damit beginnt der Raum bereits mit realem Kontext.', entryCta: 'Security Check starten',
    studioEyebrow: 'SAIMÔR · BERATUNG / WORKSHOPS / UMSETZUNG', studioTitle: 'Technik, die zu deiner Arbeit passt.',
    studioText: 'Wir beginnen nicht mit einem Tool, sondern mit dem Zusammenhang. Erst klären wir, was wirklich gebraucht wird. Dann entsteht, was hilft: ein Workshop, ein Pilot oder eine sauber integrierte Arbeitslösung.',
    offers: [['Beratung', 'Erstgespräch und Standortbestimmung: Wo entsteht Reibung, was ist schon da und wo lohnt sich ein nächster Schritt?'], ['Workshops', 'Gemeinsame Arbeitsformate, in denen Teams KI verständlich einordnen und praktisch anwenden.'], ['Umsetzung', 'Integrationen, Automatisierungen und Arbeitsräume – mit klaren Grenzen, echten Daten und nachvollziehbaren Aktionen.']],
    talk: 'Gespräch anfragen', experiments: 'Produkte', experimentsText: 'ausgewählte Experimente und Prototypen',
    intelligenceEyebrow: 'SAIMÔR / DER LEBENDE ZWILLING',
    intelligenceTitle: 'Das Wissen bleibt. Die Technik entwickelt sich weiter.',
    intelligenceText: 'CORE verbindet Wissen, Herkunft, Verlauf und Zugriffsrechte. MÔRA arbeitet damit; Agenten und Modelle unterstützen dich. Die Entscheidung bleibt beim Menschen.',
    intelligenceMora: 'MÔRA hält den Zusammenhang',
    intelligenceCore: 'CORE hält Quellen, Verlauf, Identität und Rechte',
    intelligenceWorkers: 'Modelle, Agents und Tools bleiben austauschbar',
    finalEyebrow: 'KONTAKT / NÄCHSTER SCHRITT', finalTitle: 'Lass uns ins Gespräch kommen.', finalText: 'Ob ein eigener Arbeitsraum, eine konkrete Integration oder der Einstieg in KI: Wir schauen gemeinsam, was sinnvoll ist.', finalCta: 'Kontakt öffnen', scroll: 'WEITERSCROLLEN',
  },
  en: {
    eyebrow: 'CLARITY THROUGH CHANGE',
    intro: 'We build intelligent environments for independent businesses and creative work. One shared context for people, knowledge and AI.',
    enter: 'Explore products', learn: 'Security Check', login: 'Log in', training: 'Consulting · Workshops · Implementation', yori: 'YORI for creators',
    orbit: [['FILES', 'kept in context'], ['MÔRA', 'proactive assistant'], ['WORK', 'calendar · inbox · board'], ['AGENTS', 'background execution']],
    fieldEyebrow: 'CONTEXT', fieldTitle: 'Everything that belongs together stays connected.',
    saimor: 'SAIMÔR', saimorText: 'A message, a meeting and a task often belong to the same piece of work. MÔRA helps you keep that context.', mora: 'MÔRA', moraText: 'notices when something changes',
    entryLabel: 'ENTRY / SECURITY CHECK', entryTitle: 'Start with something real instead of an empty prompt box.',
    entryText: 'You start with your domain. The Security Report becomes the first real object inside the OS, so the space begins with real context.', entryCta: 'Start Security Check',
    studioEyebrow: 'SAIMÔR · CONSULTING / WORKSHOPS / IMPLEMENTATION', studioTitle: 'Make something real out of a good idea.',
    studioText: 'We do not begin with a tool, but with the context. First we clarify what is truly needed. Then we shape what helps: a workshop, a pilot or a cleanly integrated working solution.',
    offers: [['Consulting', 'A first conversation and clear assessment: where is the friction, what already exists and where is the next useful move?'], ['Workshops', 'Shared formats that help teams understand AI and apply it in real work.'], ['Implementation', 'Integrations, automations and workspaces with clear boundaries, real data and auditable actions.']],
    talk: 'Start a conversation', experiments: 'Products', experimentsText: 'selected experiments and prototypes',
    intelligenceEyebrow: 'SAIMÔR / THE LIVING TWIN',
    intelligenceTitle: 'Technology changes. Your knowledge stays.',
    intelligenceText: 'CORE connects knowledge, sources, history and permissions. MÔRA works with it; agents and models support you. People retain the decision.',
    intelligenceMora: 'MÔRA keeps the thread',
    intelligenceCore: 'CORE keeps sources, history, identity and permissions',
    intelligenceWorkers: 'Models, agents and tools stay replaceable',
    finalEyebrow: 'CONTACT / NEXT STEP', finalTitle: "Let's talk about your work.", finalText: 'What should become easier? What gets lost today between people and tools? From there, we can shape something concrete.', finalCta: 'Open contact', scroll: 'SCROLL / LEARN MORE',
  },
} as const;

export default function SystemWorldHome({ locale }: Props) {
  const c = COPY[locale];
  const securityHref = locale === 'de' ? '/de/einstieg/security-check' : '/en/entry/security-check';
  const contactHref = locale === 'de' ? '/de/kontakt' : '/en/contact';

  return (
    <div className={styles.world} data-home-globe>
      <HeroMotionStage locale={locale} className={styles.hero} labelledBy="world-title">
        <Image src="/images/saimor-cosmos-layer.webp" alt="" fill priority quality={95} sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroShade} aria-hidden="true" />
        {/* Variante „Waldspur“: feine Lichtstrahlen und Myzel-Linien als leise Erinnerung an den Wald, in der Stand-10-Palette. */}
        <div className={styles.lightRays} aria-hidden="true" data-waldspur="licht" />
        <div className={styles.myzel} aria-hidden="true" data-waldspur="myzel" />
        
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{locale==='de'?'DIGITALE ARBEITSWELTEN':'INDEPENDENT BY DESIGN'} <span className={styles.signal} aria-hidden="true"><i/><i/><i/><i/></span></p>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="world-title">Saimôr</h1>
              <p className={styles.thesis}>{locale==='de'?<>Arbeit braucht <span className={styles.claimAccent}>Raum.</span></>:<>A different <span className={styles.claimAccent}>way to work.</span></>}</p><p className={styles.missionLine} lang="en">Make work <span className={styles.funAccent}>fun</span> again.</p>
              <p className={styles.intro}><span className={styles.desktopIntro}>{c.intro}</span><span className={styles.mobileIntro}>{locale === 'de' ? 'Digitale Arbeitsräume für Selbstständige und kleine Unternehmen. Für Menschen und KI.' : 'Intelligent environments for independent businesses and creative work.'}</span></p>
              <div className={styles.actions}>
                <Link href="#products" className={styles.primary}>{c.enter}<ArrowRight size={19} aria-hidden="true" /></Link>
                <Link href={locale === 'de' ? '/demo' : '/demo?lang=en'} className={styles.textLink}>{locale === 'de' ? 'Demo ausprobieren' : 'Try the demo'}<ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
              <ResponsiveDetails className={styles.utilityDisclosure} title={locale === 'de' ? 'Weitere Wege' : 'More ways in'}><div className={styles.utilityLinks}>
                <Link href={`/login?callbackUrl=%2Faccount%2Fbridge${locale === "en" ? "&lang=en" : ""}`}><LogIn size={14} aria-hidden="true" />{c.login}</Link>
                <Link href={securityHref}><ShieldCheck size={14} aria-hidden="true" />{c.learn}</Link>
                <Link href={locale === 'de' ? '/yori' : '/en/yori'}><Sparkles size={14} aria-hidden="true" />{c.yori}</Link>
                <Link href={locale === 'de' ? '/studio' : '/en/studio'} aria-label={c.training}><Mic2 size={14} aria-hidden="true" /><span className={styles.desktopIntro}>{c.training}</span><span className={styles.mobileIntro}>Studio</span></Link>
              </div></ResponsiveDetails>
            </div>
            <div className={styles.heroHorizon} aria-hidden="true"><OrbitalScene /></div>

          </div>
          <div className={styles.sceneFooter}><span>{locale === 'de' ? 'EIN ORT · ALLES IM KONTEXT' : 'ONE PLACE · EVERYTHING IN CONTEXT'}</span><Link href="#system">{c.scroll}<ArrowRight size={14} aria-hidden="true" /></Link></div>
        </div>
      </HeroMotionStage>

      <section id="system" className={styles.system} aria-labelledby="inside-title">
        <div className={styles.threshold}>
          <Image src="/images/saimor-forest-threshold.webp" alt="" fill quality={90} sizes="100vw" className={styles.forestImage} /><div className={styles.fieldBackdrop} aria-hidden="true" />
          <div className={styles.forestShade} aria-hidden="true" />
          <div className={styles.thresholdMist} aria-hidden="true" />
          <div className={styles.thresholdInner}>
            <div className={styles.contextCopy}>
              <p className={styles.eyebrow}>{c.fieldEyebrow}</p>
              <h2 id="inside-title"><span className={styles.desktopIntro}>{c.fieldTitle}</span><span className={styles.mobileIntro}>{locale === 'de' ? 'Dein Kontext. Mit dir verbunden.' : 'Your context. Always with you.'}</span></h2>
              <p className={styles.contextBody}><span className={styles.desktopIntro}>{c.saimorText}</span><span className={styles.mobileIntro}>{locale === 'de' ? 'Eine Welt für alles, was zusammengehört. Komm einen Schritt näher.' : 'A world for everything that belongs together. Take a step closer.'}</span></p>
              <Link data-testid="mobile-threshold-entry" className={styles.thresholdAction} href={`${locale === 'de' ? '' : '/en'}/mora/deep-view?from=portal`}>{locale === 'de' ? 'MÔRA begegnen' : 'Meet MÔRA'}<ArrowRight size={16} aria-hidden="true" /></Link>
              <p className={styles.moraLink}><Link href={locale==='de'?'/mora':'/en/mora'}>{locale==='de'?'MÔRA kennenlernen':'Get to know MÔRA'} <ArrowRight size={14} aria-hidden="true"/></Link></p>
            </div>
            <div className={styles.contextStage}>
              <div className={styles.portalCanvas}>
                <ConnectionField locale={locale} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="earth-horizon" className={styles.return} data-testid="earth-horizon" aria-label="Earth">
        <div className={styles.returnDisk} aria-hidden="true">
          <Image src="/images/saimor-cosmos-layer.webp" alt="" fill quality={95} sizes="100vw" className={styles.returnImage} />
        </div>
        <div className={styles.returnMist} aria-hidden="true" />
        <div className={styles.returnShade} aria-hidden="true" />
        <EarthMycelium><YoriPath locale={locale} /></EarthMycelium>
      </section>

      <section id="blick" className={styles.trustStrip} aria-labelledby="trust-strip-title">
        <div><p className={styles.eyebrow}>{locale==='de'?'VERANTWORTUNG':'TRUST BY DESIGN'}</p><h2 id="trust-strip-title">{locale==='de'?'Vertrauen braucht Nachvollziehbarkeit.':'Trust starts with traceability.'}</h2><p>{locale==='de'?'Quellen, Zugriffsrechte und Freigaben gehören zur Arbeit mit KI.':'Sources, permissions and approvals belong in AI-assisted work.'}</p></div>
        <div className={styles.stripLinks}><Link href={locale==='de'?'/de/trust':'/en/trust'}>{locale==='de'?'Sicherheit & Transparenz':'Trust & safety'}<ArrowUpRight size={16}/></Link><Link href={securityHref}>{c.entryCta}<ArrowUpRight size={16}/></Link><Link href={locale==='de'?'/mora/deep-view':'/en/mora/deep-view'}>{locale==='de'?'Deep View öffnen':'Open Deep View'}<ArrowUpRight size={16}/></Link></div>
      </section>

      <SaimorShowcase locale={locale} />

      <section className={styles.foundation} aria-labelledby="intelligence-title">
        <div><p className={styles.eyebrow}>CORE / MÔRA / AGENTS</p><h2 id="intelligence-title">{locale==='de'?'Eine gemeinsame Grundlage.':'One shared foundation.'}</h2><p>{locale==='de'?'CORE verbindet Wissen, Zeit und Rechte. MÔRA macht diesen Zusammenhang nutzbar. Die Modelle können sich ändern; dein Kontext bleibt.':'CORE keeps knowledge, history and permissions together. MÔRA makes that context useful. Models can change; your context stays.'}</p></div>
        <Link href={locale==='de'?'/mora#kontext':'/en/mora#kontext'}>{locale==='de'?'So funktioniert der Zusammenhang':'See how context works'}<ArrowUpRight size={17}/></Link>
      </section>

      <section id="studio" className={styles.studioCompact} aria-labelledby="studio-home-title">
        <div><p className={styles.eyebrow}>SAIMÔR / STUDIO</p><h2 id="studio-home-title">{locale==='de'?'Technik, die zu deiner Arbeit passt.':'Technology shaped around your work.'}</h2><p>{locale==='de'?'Gemeinsam entwickeln wir Arbeitsräume, Integrationen und einen sinnvollen Einstieg in KI.':'We design workspaces, integrations and practical ways into AI.'}</p></div>
        <div className={styles.stripLinks}>{c.offers.map(([name],index)=><Link key={name} href={`${locale==='de'?'/studio':'/en/studio'}#${['beratung','workshops','umsetzung'][index]}`}>{name}<ArrowUpRight size={16}/></Link>)}<Link href={locale==='de'?'/studio':'/en/studio'}>{locale==='de'?'Studio entdecken':'Explore Studio'}<ArrowUpRight size={16}/></Link></div>
      </section>
      <section id="contact" className={styles.contactCompact} aria-labelledby="home-contact-title"><div><p className={styles.eyebrow}>SAIMÔR / {locale==='de'?'KONTAKT':'CONTACT'}</p><h2 id="home-contact-title">{c.finalTitle}</h2></div><Link href={contactHref} className={styles.primary}>{c.finalCta}<ArrowUpRight size={17}/></Link></section>

      <FounderSignature locale={locale} />
    </div>
  );
}
