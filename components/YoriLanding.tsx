import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import YoriHousePreview from './YoriHousePreview';
import { yoriOrigin } from '@/lib/product-origins';
import s from './YoriEditorialHouse.module.css';

type Props = { locale: 'de' | 'en' };
const YORI_ORIGIN = yoriOrigin() || 'https://yori.saimor.world';
const copy = {
  de: {
    brand:'Creative House von SAIMÔR', back:'Zu SAIMÔR', login:'Anmelden',
    overline:'Ein Atelier für selbstständige Kreative', title:'Deine Arbeit hat jetzt ein Zuhause.',
    intro:'Am Schreibtisch fängt ein Auftrag an. In der Werkstatt nimmt er Form an. Und wenn er fertig ist, findest du die Freigabe und das Honorar wieder, ohne neu suchen zu müssen.',
    demo:'Einen Auftrag durchs Haus begleiten', format:'Illustrierte Hausansicht',
    routeTitle:'Ein Auftrag. Kein Neuanfang.',
    routeIntro:'Nordlicht braucht ein kurzes Reel. Öffne das Briefing, prüfe das Storyboard und geh mit demselben Auftrag bis zum Rechnungsentwurf.',
    rooms:[['Schreibtisch','Das Briefing verstehen'],['Werkstatt','Das Storyboard prüfen'],['Cash','Abrechnung vorbereiten']],
    end:'Das ist ein Arbeitsbeispiel, keine Vorschau auf ein persönliches Kundenhaus.',
  },
  en: {
    brand:'Creative House by SAIMÔR', back:'Back to SAIMÔR', login:'Sign in',
    overline:'An atelier for independent creatives', title:'Give your work a place to live.',
    intro:'A commission starts at the desk and takes shape in the workshop. When it’s done, the approval and the fee are still with the project.',
    demo:'Follow a commission through the house', format:'Illustrated house view',
    routeTitle:'One commission. No starting over.',
    routeIntro:'Nordlicht needs a short reel. Open the brief, review its storyboard and follow the same commission through to a draft invoice.',
    rooms:[['Desk','Read the brief'],['Workshop','Review the storyboard'],['Cash','Prepare the invoice']],
    end:'This is a work example, not a preview of a personal client house.',
  },
} as const;

export default function YoriLanding({ locale }: Props) {
  const de=locale==='de',c=copy[locale];
  const home=de?'/de':'/en';
  const login=YORI_ORIGIN+'/login';
  return <main className={s.house} data-editorial-page="yori-house-new" id="main-content">
    <header className={s.top}>
      <Link href={home} aria-label={c.back} className={s.word}>YORI<span>{c.brand}</span></Link>
      <nav aria-label="YORI"><Link href={home}>{c.back}</Link><Link href={de?'/de/einstieg':'/en/entry'}>{de?'Wissen':'Knowledge'}</Link><a href={login}>{c.login}<ArrowUpRight size={14} /></a></nav>
    </header>
    <section className={s.arrival} aria-labelledby="yori-title">
      <div className={s.welcome}>
        <p className={s.kicker}>{c.overline}</p>
        <h1 id="yori-title">{c.title}</h1>
        <p className={s.lead}>{c.intro}</p>
        <a href="#yori-house-stage" className={s.button}>{c.demo}<ArrowDown size={16}/></a>
      </div>
      <figure className={s.heroImage}>
        <Image src="/brand/views/yori-haus.webp" alt={de?'Blick in ein warmes Kreativatelier':'A warm creative atelier'} width={2000} height={1163} sizes="(max-width:760px) 100vw, 60vw" unoptimized priority />
        <figcaption>{c.format}</figcaption>
      </figure>
    </section>
    <section className={s.route} aria-labelledby="yori-route-title">
      <div>
        <p className={s.kicker}>NORDLICHT · REEL 04</p>
        <h2 id="yori-route-title">{c.routeTitle}</h2>
        <p>{c.routeIntro}</p>
      </div>
      <ol>{c.rooms.map(([name,job],i)=><li key={name}><span>0{i+1}</span><div><strong>{name}</strong><small>{job}</small></div></li>)}</ol>
    </section>
    <div className={s.lab}><YoriHousePreview locale={locale}/><p className={s.limit}>{c.end}</p></div>
  </main>;
}
