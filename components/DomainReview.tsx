'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { domainReportKey, normalizeDomainInput, readDomainReport, reportSelectionKey, type DomainReport } from '@/lib/domain-review-flow';
import { sampleFindingCopy, sampleDomain, findingIds } from '@/lib/security-sample';
import s from './FieldNotes.module.css';

const copy = {
 de:{intro:'Ein Blick von außen. Kein Sicherheitsversprechen.', tab:'Eigene Domain prüfen', sample:'Beispiel ausprobieren', domain:'Domain',email:'E-Mail-Adresse',note:'Der bestehende Check benötigt eine E-Mail-Adresse. Sie wird mit der Anfrage an SAIMÔR übermittelt. Diese Oberfläche verschickt nicht automatisch einen Demo-Link.', permission:'Ich darf diese Domain prüfen lassen.', submit:'Prüfung starten', loading:'Öffentliche Signale werden abgerufen …', invalid:'Bitte gib nur eine Domain ein, ohne Unterseite, Port oder weitere Angaben.', fail:'Die Prüfung konnte nicht abgeschlossen werden. Bitte versuche es erneut.', limited:'Zu viele Anfragen. Bitte versuche es später erneut.', rejected:'Der Prüfdienst hat diese Domain nicht angenommen. Prüfe die Eingabe.', partial:'Keine vollständige Außenansicht. Die folgenden Punkte sind Hinweise, keine bestätigten Ergebnisse.', complete:'Öffentlich sichtbare Beobachtungen. Interne Zugriffe und die Anwendung selbst wurden nicht auditiert.', empty:'Keine einzelnen Beobachtungen verfügbar. Das bedeutet nicht, dass die Domain sicher ist.', preview:'Interaktive Vorschau · keine Domain wird abgefragt und keine Daten werden übertragen.', previewSubmit:'Beispielprüfung starten', demo:'Ausgewählten Befund in die Demo mitnehmen', demoAlt:'Beispiel-Demo öffnen', report:'Dein Bericht', exampleReport:'Beispielbericht', local:'Bericht und Auswahl bleiben für die Demo in diesem Tab. Keine E-Mail, kein HQ-Zugriff.', unavailable:'Dieser Browser erlaubt keine tab-lokale Übergabe. Der Bericht bleibt geöffnet.', readMore:'Was der Check aussagt',     fallback:'Ausgewertete Domain', sampleBadge:'Fiktiver Datensatz'},
 en:{intro:'An outside view. Not a security guarantee.', tab:'Check your domain', sample:'Try an example', domain:'Domain',email:'Email address',note:'The existing check requires an email address. It is sent to SAIMÔR with the request. This interface does not automatically email a demo link.', permission:'I have permission to check this domain.', submit:'Run check', loading:'Retrieving public signals …', invalid:'Enter a domain only, without a path, port or other details.', fail:'The check could not be completed. Please try again.', limited:'Too many requests. Please try again later.', rejected:'The service did not accept this domain. Check your input.', partial:'The outside view is incomplete. The items below are suggestions, not confirmed results.', complete:'Public observations only. Internal access and the application itself have not been audited.', empty:'No individual observations are available. This does not mean the domain is secure.', preview:'Interactive preview · no domain is queried and no data is sent.', previewSubmit:'Run the sample check', demo:'Take the selected finding into the demo', demoAlt:'Open the sample demo', report:'Your report', exampleReport:'Sample report', local:'The report and selection stay in this tab for the demo. No email or HQ access.', unavailable:'This browser blocked the tab-local handoff. The report stays open.', readMore:'What the check tells you',     fallback:'Domain checked', sampleBadge:'Fictional data'},
};

export default function DomainReview({locale, preview=false, restore=false}:{locale:'de'|'en';preview?:boolean;restore?:boolean}){
 const c=copy[locale];
 const [domain,setDomain]=useState(preview?sampleDomain:'');
 const [email,setEmail]=useState('');
 const [pending,setPending]=useState(false);
 const [report,setReport]=useState<DomainReport|null>(null);
 const [selected,setSelected]=useState(0);
 const [error,setError]=useState('');
 const resultHeading=useRef<HTMLHeadingElement>(null);

 useEffect(()=>{
  if(!restore||preview)return;
  try {
   const prior=readDomainReport(JSON.parse(sessionStorage.getItem(domainReportKey)??'null'));
   if(!prior)return;
   setReport(prior);setDomain(prior.domain);
   const index=Number(sessionStorage.getItem(reportSelectionKey));
   if(Number.isInteger(index)&&index>=0&&index<prior.findings.length)setSelected(index);
  }catch{/* no stored report */}
 },[restore,preview]);

 useEffect(()=>{ if(report&&!restore)resultHeading.current?.focus(); },[report,restore]);

 async function run(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(pending)return;
  const target=preview?sampleDomain:normalizeDomainInput(domain);
  if(!target){setError(c.invalid);return;}
  setPending(true);setError('');setReport(null);setSelected(0);
  try{
   if(preview){
    setReport({domain:target,checkedAt:new Date().toISOString(),partial:false,findings:sampleFindingCopy[locale].slice(0,2).map(row=>({title:row[1],note:row[3]}))});
    return;
   }
   const response=await fetch('/api/security-scan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:target,email:email.trim(),targetDomain:target,locale})});
   if(!response.ok){setError(response.status===429?c.limited:response.status===400?c.rejected:c.fail);return;}
   const payload=await response.json();
   if(payload?.success!==true||!payload.result){setError(c.fail);return;}
   const result=payload.result;
   const safe=readDomainReport({
    domain:target,checkedAt:new Date().toISOString(),partial:!result.categories,
    findings:(result.categories ? ['encryption','headers'].flatMap(key=>Array.isArray(result.categories[key]?.findings)?result.categories[key].findings:[]) : []).slice(0,20).map((item:{title?:unknown;desc?:unknown}|null)=>({title:item?.title,note:item?.desc})),
   });
   if(!safe){setError(c.fail);return;}
   setReport(safe);
  }catch{setError(c.fail);}
  finally{setPending(false);}
 }
 function prepare(event:React.MouseEvent<HTMLAnchorElement>){
  if(!report||preview)return;
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey){event.preventDefault();return;}
  try{
   sessionStorage.setItem(domainReportKey,JSON.stringify(report));
   sessionStorage.setItem(reportSelectionKey,String(selected));
  }catch{event.preventDefault();setError(c.unavailable);}
 }
 const row=report?.findings[selected];
 const root=locale==='de'?'/de/einstieg':'/en/entry';
 const demo=root+'/security-demo?finding='+(preview?findingIds[selected]:'own-report');
 return <section id="domain-check" className={s.domainReview} aria-labelledby="domain-check-title">
  <div className={s.reviewInner}>
   <header className={s.reviewHead}><p className={s.kicker}><ShieldCheck size={17}/>SECURITY CHECK</p><h2 id="domain-check-title">{c.tab}</h2><p>{c.intro}</p><a href="#sample-security">{c.sample} <ArrowDown size={15}/></a></header>
   <div className={s.reviewGrid}>
    <form className={s.panel} onSubmit={run} aria-busy={pending}>
     {preview&&<p className={s.previewNote}>{c.preview}</p>}
     {preview?<p className={s.reviewNote}>{c.domain}: <strong>{sampleDomain}</strong></p>:<>
     <label htmlFor="review-domain">{c.domain}</label>
     <input id="review-domain" placeholder="atelier.example" value={domain} onChange={event=>setDomain(event.target.value)} required maxLength={255} autoCapitalize="none" spellCheck={false} disabled={pending}/>
     </>}
     {!preview&&<>
      <label htmlFor="review-email">{c.email}</label>
      <input id="review-email" type="email" autoComplete="email" value={email} onChange={event=>setEmail(event.target.value)} required maxLength={254} disabled={pending}/>
      <p className={s.reviewNote}>{c.note}</p>
      <label className={s.consent}><input type="checkbox" required disabled={pending}/>{c.permission}</label>
     </>}
     <button className={s.button} type="submit" disabled={pending}>{preview?c.previewSubmit:c.submit}<ArrowRight size={17}/></button>
     {pending&&<p role="status">{c.loading}</p>}
     {error&&<p role="alert" className={s.reviewError}>{error}</p>}
    </form>
    <div className={s.panel}>
     {!report?<><p className={s.kicker}>{preview?c.exampleReport:c.report}</p><h3>{locale==='de'?'Befund. Beleg. Nächster Schritt.':'Finding. Evidence. Next step.'}</h3><p>{c.complete}</p><a href="#security-notes">{c.readMore} <ArrowRight size={15}/></a></>:<>
      <p className={s.kicker}>{preview?c.exampleReport:c.report} · {report.domain}</p><h3 ref={resultHeading} tabIndex={-1}>{preview?c.sampleBadge:c.fallback}</h3>
      <p role="status">{report.partial?c.partial:c.complete}</p>
      {row?<><div className={s.reviewList} role="group" aria-label={c.report}>{report.findings.map((item,i)=><button type="button" key={i} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{item.title}</button>)}</div>
       <p aria-live="polite" className={s.reviewEvidence}>{row.note}</p>
       {report.partial?<Link href={root+'/security-demo?finding=limits'} className={s.button}>{c.demoAlt}<ArrowRight size={16}/></Link>:<Link href={demo} onClick={prepare} className={s.button}>{c.demo}<ArrowRight size={16}/></Link>}
       {!preview&&!report.partial&&<p className={s.reviewNote}>{c.local}</p>}
      </>:<p>{c.empty}</p>}
     </>}
    </div>
   </div>
  </div>
 </section>;
}
