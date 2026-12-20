'use client';
import { useId, useState } from 'react';
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import DomainReview from './DomainReview';
import { findingIds, findingFromParam, sampleFindingCopy, sampleDomain } from '@/lib/security-sample';
import s from './FieldNotes.module.css';

const content = {
 de:{tag:'Nachtwache · Security Check',title:'Was ist von deiner Website öffentlich sichtbar?',intro:'Schau dir erst an, wie ein Befund aussieht. Dann entscheidest du, ob du deine eigene Domain prüfen möchtest.',example:'Beispielbefund durchgehen',check:'Zur Domain-Prüfung',note:'Fiktives Beispiel · keine Domain wird abgefragt.',sample:'atelier.example', tabs:['Verbindung','Browser-Schutz','Grenzen'],
    handoff:'Der echte Check läuft getrennt. Prüfe nur eine Domain, die du betreust oder prüfen darfst.', knowledge:'Zum Wissensbereich'},
 en:{tag:'Nightwatch · Security Check',title:'What is publicly visible about your website?',intro:'See what a finding looks like first. Then decide whether to check your own domain.',example:'Walk through a sample finding',check:'Open the domain check',note:'Fictional example · no domain is queried.',sample:'atelier.example',tabs:['Connection','Browser protection','Limits'],
    handoff:'The real check is separate. Only check a domain you administer or have permission to review.', knowledge:'Open the knowledge room'},
} as const;

export default function SecurityGuide({locale,preview=false,finding,restore=false}:{locale:'de'|'en';preview?:boolean;finding?:string | null;restore?:boolean}){
 const c=content[locale], de=locale==='de', id=useId();
 const starting=findingFromParam(finding);
 const [started,setStarted]=useState(starting!==null),[selected,select]=useState(starting===null?0:findingIds.indexOf(starting));
 const row=sampleFindingCopy[locale][selected];
 const section=de?'/de/einstieg':'/en/entry';
 const demo=section+'/security-demo?finding='+findingIds[selected];
 return <section className={s.field} aria-labelledby={id}>
  <header className={s.hero}><p className={s.kicker}><ShieldCheck size={16}/> {c.tag}</p><h1 id={id}>{c.title}</h1><p>{c.intro}</p><div className={s.inlineActions}><a href="#domain-check" className={s.button}>{c.check}<ArrowDown size={16}/></a><a href="#sample-security">{c.example}</a><a href="#security-notes">{de?'Was der Check aussagt':'What the check tells you'}</a></div></header>
  <DomainReview locale={locale} preview={preview} restore={restore}/>
  <div id="sample-security" className={s.layout}>
   <div><p className={s.kicker}>{sampleDomain}</p><h2>{de?'Der Befund, Zeile für Zeile.':'The finding, line by line.'}</h2><p>{c.note}</p></div>
   <div className={s.panel}>
    {!started?<button type="button" className={s.button} onClick={()=>setStarted(true)}>{de?'Beispiel öffnen':'Open the sample'}<ArrowRight size={17}/></button>:<>
      <div className={s.choices} role="group" aria-label={de?'Befund auswählen':'Choose a finding'}>{c.tabs.map((label,i)=><button type="button" key={label} aria-pressed={i===selected} onClick={()=>select(i)}>{label}</button>)}</div>
      <div className={s.finding} aria-live="polite"><p className={s.kicker}>{row[0]}</p><h3>{row[1]}</h3><p>{row[2]}</p><details key={selected}><summary>{de?'Beleg und Einordnung':'Evidence and context'}</summary><p>{row[3]}</p></details></div>
      <div className={s.demoHandoff}><Link href={demo} className={s.button}>{de?'Diesen Befund in die Demo mitnehmen':'Take this finding into the demo'}<ArrowRight size={17}/></Link><small>{de?'Die Demo öffnet genau diesen Befund. Keine E-Mail nötig.':'The demo opens this exact finding. No email needed.'}</small></div>
    </>}
   </div>
  </div>
  <div className={s.actions}><Link href={section}>{c.knowledge}</Link></div>
 </section>;
}
