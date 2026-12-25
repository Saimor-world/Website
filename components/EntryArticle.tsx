import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { entryContent, entryReviewedAt, type EntryLocale } from '@/lib/entry-content';
import s from './FieldNotes.module.css';

export default function EntryArticle({locale,slug,embedded=false}:{locale:EntryLocale;slug:string;embedded?:boolean}){
 const de=locale==='de', items=entryContent[locale], article=items.find(a=>a.slug===slug);
 if(!article) return null;
 const overview=de?'/de/einstieg':'/en/entry';
 const Tag=embedded?'section':'main', Title=embedded?'h2':'h1';
 const related=[...items.filter(a=>a.slug!==slug&&a.pillar===article.pillar),...items.filter(a=>a.slug!==slug&&a.pillar!==article.pillar)].slice(0,2);
 return <Tag id={embedded?'security-notes':'main-content'} className={`${s.field} ${embedded?s.embedded:''}`} aria-labelledby="knowledge-article-title">
  <article className={s.article}>
   <Link href={overview} className={s.articleBack}><ArrowLeft size={16}/> {de?'Alle Beiträge':'All articles'}</Link>
   <header className={s.articleHero}>
    <p className={s.kicker}>{article.category} · {article.readTime} · <time dateTime={entryReviewedAt}>{de?'Stand: 16. Dezember 2026':'Reviewed: 16 December 2026'}</time></p>
    <Title id="knowledge-article-title">{article.title}</Title><p className={s.articleIntro}>{article.intro}</p>
   </header>
   <div className={s.articleBody}>
    {article.sections.map(({title,body},i)=><section key={title}><span className={s.kicker} aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></section>)}
   </div>
   {article.sources?.length ? <aside className={s.sources}><p className={s.kicker}>{de?'Quellen':'Sources'}</p><ul>{article.sources.map(source=><li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul></aside>:null}
   <div className={s.actions}><Link href={article.ctaHref} className={s.button}>{article.ctaLabel}<ArrowUpRight size={16}/></Link></div>
   <aside className={s.more}><p className={s.kicker}>{de?'Weiterlesen':'Keep reading'}</p><ul>{related.map(item=><li key={item.slug}><Link href={overview+'/'+item.slug+(item.slug==='security-check'?'#security-notes':'')}>{item.title}<ArrowUpRight size={16}/></Link></li>)}</ul></aside>
  </article>
 </Tag>;
}
