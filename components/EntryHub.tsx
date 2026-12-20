'use client';

import Link from 'next/link';
import { ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { useState } from 'react';
import { entryContent, type EntryLocale, type EntryPillar } from '@/lib/entry-content';
import s from './FieldNotes.module.css';

type Filter = 'all'|EntryPillar;
const options = {
 de:[['all','Alle'],['security','Was ist öffentlich sichtbar?'],['digital-self','Wie behalte ich den Faden?'],['ai-business','Was kann ich vereinfachen?']],
 en:[['all','All'],['security','What is visible in public?'],['digital-self','How can I keep the thread?'],['ai-business','What can I simplify?']],
} as const satisfies Record<EntryLocale,readonly (readonly [Filter,string])[]>;

export default function EntryHub({locale}:{locale:EntryLocale}){
 const de=locale==='de', path=de?'/de/einstieg':'/en/entry';
 const [filter,setFilter]=useState<Filter>('all'),[query,setQuery]=useState('');
 const needle=query.trim().toLocaleLowerCase(locale);
 const results=entryContent[locale].filter(a=>(filter==='all'||a.pillar===filter)&&[a.title,a.excerpt,a.category,...a.tags].join(' ').toLocaleLowerCase(locale).includes(needle));
 return <main className={s.field} id="main-content">
  <header className={s.hero}><p className={s.kicker}><BookOpen size={16}/> SAIMÔR · {de?'WISSEN':'KNOWLEDGE'}</p><h1>{de?'Fang mit deiner Frage an.':'Start with your question.'}</h1><p>{de?'Konkrete Einstiege in KI, Zusammenarbeit und Sicherheit für deinen Betrieb. Alle vier Beiträge überarbeitet am 16. Dezember 2026.':'Practical starting points for AI, collaboration and security. All four articles revised on 16 December 2026.'}</p></header>
  <div className={s.layout}>
   <aside>
    <p className={s.kicker}>{de?'THEMEN': 'TOPICS'}</p>
    <div className={s.topicChoices} role="group" aria-label={de?'Thema filtern':'Filter by topic'}>{options[locale].map(([key,label])=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label}</button>)}</div>
    <label className={s.search}><span>{de?'Beiträge suchen':'Search articles'}</span><Search size={16}/><input type="search" value={query} onChange={event=>setQuery(event.currentTarget.value)} placeholder={de?'Zum Beispiel Automation':'For example, automation'} /></label>
   </aside>
   <div className={s.panel}>
    <p className={s.kicker} role="status">{results.length} {de?(results.length===1?'Beitrag':'Beiträge'):(results.length===1?'article':'articles')}</p>
    {results.length===0 ? <p>{de?'Keine Treffer. Probier ein anderes Wort oder wähle „Alle“.':'No matches. Try another word or choose “All”.'}</p> : <ol className={s.list}>{results.map(a=><li key={a.slug}><p className={s.kicker}>{a.category} · {a.readTime}</p><h2><Link href={path+'/'+a.slug+(a.slug==='security-check'?'#security-notes':'')}>{a.title}<ArrowUpRight size={17}/></Link></h2><p>{a.excerpt}</p></li>)}</ol>}
   </div>
  </div>
  <div className={s.actions}><Link className={s.button} href={path+'/security-check'}>{de?'Security Check ausprobieren':'Try the Security Check'}<ArrowUpRight size={16}/></Link><p>{de?'Erst ein Beispiel. Keine Eingabe nötig.':'Start with a sample. No input required.'}</p></div>
 </main>;
}
