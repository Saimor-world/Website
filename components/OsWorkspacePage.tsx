'use client';
import { useState } from 'react';
import { ArrowDown, ArrowUpRight, PanelsTopLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import MoraMission from './MoraMission';
import s from './OsWorkspacePage.module.css';

const content = {
 de:{tag:'SAIMÔR OS · DEIN ARBEITSPLATZ',title:'Dein Unternehmen. Ein Arbeitsraum.',intro:'Kehre zu einer Mail, einem Termin oder einem Entwurf zurück, ohne den Zusammenhang neu zusammensuchen zu müssen.',try:'Vorgang ausprobieren',mora:'MÔRA kennenlernen',tabs:['Brücke','Post und Kalender'],caption:'Originalaufnahmen aus Lichtung · Beispieldaten, kein Live-HQ',enlarge:'Aufnahme in voller Größe öffnen',demo:'Vom Hinweis bis zum Entwurf.',footer:'SAIMÔR OS ist der Arbeitsplatz. MÔRA hilft darin; CORE hält die Quellen und Zugriffsrechte zusammen.'},
 en:{tag:'SAIMÔR OS · YOUR WORKSPACE',title:'One workspace for your company.',intro:'Return to a message, meeting or draft without having to reconstruct the context.',try:'Try a workflow',mora:'Meet MÔRA',tabs:['Bridge','Mail and Calendar'],caption:'Original captures from Lichtung · sample data, not the live HQ',enlarge:'Open the full-size capture',demo:'From a change to an editable draft.',footer:'SAIMÔR OS is your workspace. MÔRA helps you work in it; CORE connects the sources and enforces access.'},
} as const;
const scenes = [
  {file:'/brand/preview/lichtung-bruecke.jpg',width:1920,height:1080,
   de:'Lichtung: Erdaufgang, Glasplaneten und die Brücke mit Post, MÔRA und Heute',
   en:'Lichtung: Earthrise, glass planets and the bridge with mail, MÔRA and Today'},
  {file:'/brand/preview/lichtung-post-kalender.jpg',width:1440,height:900,
   de:'Lichtung: Post und Kalender nebeneinander in zwei geöffneten Arbeitsfenstern',
   en:'Lichtung: mail and calendar side by side in two open work windows'},
] as const;
export default function OsWorkspacePage({locale}:{locale:'de'|'en'}){
 const c=content[locale], [current,select]=useState<0|1>(0),active=scenes[current];
 const mora=locale==='de'?'/mora':'/en/mora';
 return <main className={s.page} id="main-content">
  <header className={s.hero}>
   <div><p className={s.kicker}>{c.tag}</p><h1>{c.title}</h1><p>{c.intro}</p>
   <div className={s.links}><a href="#os-workflow">{c.try}<ArrowDown size={16}/></a><Link href={mora}>{c.mora}<ArrowUpRight size={16}/></Link></div></div>
   <figure className={s.window}>
     <div className={s.windowHead}><PanelsTopLeft size={17} aria-hidden="true"/> <span>SAIMÔR OS</span><small>Lichtung · 5790fe9</small></div>
     <div className={s.tabs} aria-label={locale==='de'?'Aufnahme auswählen':'Choose a capture'} role="group">
      {([0,1] as const).map(index=><button type="button" key={index} aria-pressed={index===current} onClick={()=>select(index)}>{c.tabs[index]}</button>)}
     </div>
     <a className={s.capture} href={active.file} target="_blank" rel="noopener" aria-label={c.enlarge+': '+c.tabs[current]}>
      <Image src={active.file} width={active.width} height={active.height} alt={active[locale]} sizes="(max-width:850px) 100vw, 58vw" unoptimized priority />
      <span>{c.enlarge}<ArrowUpRight size={14} aria-hidden="true" /></span>
     </a>
     <figcaption>{c.caption}</figcaption>
   </figure>
  </header>
  <section id="os-workflow" className={s.workflow}><div><p className={s.kicker}>SAIMÔR OS · MÔRA · CORE</p><h2>{c.demo}</h2><p>{c.footer}</p></div><MoraMission locale={locale}/></section>
 </main>;
}
