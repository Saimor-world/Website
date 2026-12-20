'use client';
import { useEffect, useId, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { findingFromParam, findingIds, sampleDomain, sampleFindingCopy, type FindingId } from '@/lib/security-sample';
import { domainReportKey, readDomainReport, reportSelectionKey, type DomainReport } from '@/lib/domain-review-flow';
import s from './FieldNotes.module.css';

export default function SecurityDemoRoom({locale,finding}:{locale:'de'|'en';finding?:string | null}){
 if(finding==='own-report')return <LocalReportDemo locale={locale}/>;
 const selected=findingFromParam(finding),de=locale==='de',section=de?'/de/einstieg':'/en/entry';
 const back=section+'/security-check'+(selected?'?finding='+selected:'')+'#sample-security';
 if(!selected)return <main id="main-content" className={s.field}><div className={s.article}>
  <p className={s.kicker}>SAIMÔR OS · {de?'DEMO':'DEMO'}</p><h1>{de?'Wähle zuerst einen Befund.':'Choose a finding first.'}</h1>
  <p>{de?'Dann siehst du hier genau die Quelle, die du mitgenommen hast.':'Then this room will show the exact source you brought over.'}</p>
  <Link className={s.button} href={back}>{de?'Zum Beispiel-Check':'Open the sample check'}<ArrowRight size={16}/></Link>
 </div></main>;
 return <DemoWork key={selected} locale={locale} selected={selected} back={back}/>;
}

function DemoWork({locale,selected,back}:{locale:'de'|'en';selected:FindingId;back:string}){
 const de=locale==='de', id=useId(), row=sampleFindingCopy[locale][findingIds.indexOf(selected)];
 const key='saimor.security.sample.task.v1.'+locale+'.'+selected;
 const [draft,setDraft]=useState<string|null>(null);
 const [saved,setSaved]=useState<string|null>(null);
 const [saveError,setSaveError]=useState(false);
 useEffect(()=>{
  try {const existing=sessionStorage.getItem(key);if(existing&&existing.length<=1500){setSaved(existing);setDraft(existing);}}catch{/* no storage mode */}
 },[key]);
 function save(){
  if(!draft?.trim())return;
  const normalized=draft.trim();
  try{sessionStorage.setItem(key,normalized);setSaved(normalized);setDraft(normalized);setSaveError(false);}
  catch{setSaveError(true);}
 }
 return <main id="main-content" className={`${s.field} ${s.demoRoom}`}>
  <header className={s.hero}><div className={s.inlineActions}><Link className={s.articleBack} href={back}><ArrowLeft size={16}/>{de?'Zum ursprünglichen Befund':'Back to the original finding'}</Link><span className={s.kicker}>SAIMÔR OS · {de?'ISOLIERTE DEMO':'ISOLATED DEMO'}</span></div>
    <h1>{de?'Dein Befund ist schon da.':'Your finding is already here.'}</h1><p>{de?'Kein leeres Cockpit. Du startest mit der Beobachtung, ihrem Beleg und einem möglichen nächsten Schritt.':'No empty dashboard. Start with the observation, its evidence and a possible next step.'}</p>
  </header>
  <div className={`${s.layout} ${s.workLayout}`}>
   <section className={s.panel} aria-labelledby={id+'-source'}>
    <p className={s.kicker}><ShieldCheck size={16}/> {sampleDomain} · {de?'FIKTIVE QUELLE':'FICTIONAL SOURCE'}</p>
    <h2 id={id+'-source'}>{row[1]}</h2><p>{row[2]}</p><p><strong>{de?'Mitgenommener Beleg':'Evidence brought into the demo'}</strong></p><p>{row[3]}</p>
    <Link href={back} className={s.articleBack}>{de?'Im Bericht öffnen':'Open in the report'} <ArrowLeft size={15}/></Link>
   </section>
   <section className={s.panel} aria-labelledby={id+'-action'}>
    <p className={s.kicker}><FileText size={16}/> {de?'NÄCHSTER SCHRITT':'NEXT STEP'}</p><h2 id={id+'-action'}>{row[4]}</h2>
    <p>{de?'Der Vorschlag ist noch keine Aufgabe. Erst du entscheidest, ob du ihn in dieser Demo vormerkst.':'The suggestion is not a task yet. You decide whether to save it in this demo.'}</p>
    {draft===null?<button className={s.button} type="button" onClick={()=>setDraft(row[5])}>{de?'Entwurf öffnen':'Open the draft'}<ArrowRight size={16}/></button>:<>
      <label className={s.draftLabel} htmlFor={id+'-draft'}>{de?'Aufgabenentwurf':'Task draft'}</label>
      <textarea className={s.draftArea} id={id+'-draft'} rows={4} maxLength={1500} value={draft} onChange={(event)=>setDraft(event.currentTarget.value)}/>
      <button className={s.button} type="button" disabled={!draft.trim()||saved===draft.trim()} onClick={save}>{saved===draft.trim()?(de?'Vorgemerkt':'Saved'):(de?'In der Demo vormerken':'Save in this demo')} <CheckCircle2 size={16}/></button>
    </>}
    <p role="status">{saveError?(de?'Dieser Browser erlaubt keine lokale Speicherung. Der Entwurf bleibt offen.':'This browser does not allow local storage. The draft stays open.'):saved?(saved===draft?.trim()?(de?'In diesem Browser-Tab gespeichert. Nichts wurde versendet.':'Saved in this browser tab. Nothing was sent.'):(de?'Du hast ungespeicherte Änderungen.':'You have unsaved changes.')):(de?'Keine Live-Verbindung. Es wird keine Nachricht verschickt.':'No live connection. Nothing is sent.')}</p>
   </section>
  </div>
 </main>;
}


function LocalReportDemo({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 const [handoff,setHandoff]=useState<{report:DomainReport;index:number}|null>(null);
 const [loaded,setLoaded]=useState(false);
 const [draft,setDraft]=useState('');
 const [saved,setSaved]=useState(false);
 const [failure,setFailure]=useState(false);
 const back=(de?'/de/einstieg':'/en/entry')+'/security-check?report=tab#domain-check';
 const draftKey=handoff?'saimor.domain-review.task.v1.'+handoff.report.checkedAt+'.'+handoff.index:null;
 useEffect(()=>{
  try{
   const report=readDomainReport(JSON.parse(sessionStorage.getItem(domainReportKey)??'null'));
   const select=sessionStorage.getItem(reportSelectionKey);
   const index=Number(select);
   if(report&&!report.partial&&select!==null&&Number.isInteger(index)&&report.findings[index]){
    setHandoff({report,index});
    const old=sessionStorage.getItem('saimor.domain-review.task.v1.'+report.checkedAt+'.'+index);
    setDraft(old?.slice(0,1500)??(de?'Bitte diesen Befund einordnen und festhalten, ob eine Änderung nötig ist.':'Review this finding and record whether a change is needed.'));
    setSaved(!!old);
   }
  }catch{/* no handoff */}
  setLoaded(true);
 },[de]);
 const row=handoff?.report.findings[handoff.index];
 function save(){
  if(!draftKey||!draft.trim())return;
  try{sessionStorage.setItem(draftKey,draft.trim());setSaved(true);setFailure(false);}
  catch{setFailure(true);}
 }
 return <main id="main-content" className={`${s.field} ${s.demoRoom}`}>
  <header className={s.hero}><p className={s.kicker}>SAIMÔR OS · {de?'ISOLIERTE DEMO':'ISOLATED DEMO'}</p><h1>{de?'Arbeite mit deinem Befund weiter.':'Continue with your finding.'}</h1>
   <Link href={back} className={s.articleBack}><ArrowLeft size={16}/>{de?'Zurück zur Domainprüfung':'Back to the domain check'}</Link>
  </header>
  {!row?<div className={s.layout}><p role="status">{loaded?(de?'Kein Befund in diesem Tab. Öffne den Bericht und wähle dort einen Befund.':'No finding in this tab. Open the report and choose a finding there.'):(de?'Befund wird geladen.':'Loading the finding.')}</p></div>:
   <div className={`${s.layout} ${s.workLayout}`}>
    <section className={s.panel}><p className={s.kicker}><ShieldCheck size={16}/> {handoff?.report.domain}</p><h2>{row.title}</h2><p>{row.note}</p><small>{de?'Quelle: deine Domainprüfung. Keine Aussage über die Sicherheit der gesamten Website.':'Source: your domain check. This does not establish overall site security.'}</small></section>
    <section className={s.panel}><p className={s.kicker}><FileText size={16}/> {de?'NÄCHSTER SCHRITT':'NEXT STEP'}</p><h2>{de?'Aufgabe vorbereiten':'Prepare a task'}</h2>
      <label className={s.draftLabel} htmlFor="domain-draft">{de?'Aufgabenentwurf':'Task draft'}</label><textarea className={s.draftArea} id="domain-draft" rows={4} maxLength={1500} value={draft} onChange={event=>{setDraft(event.currentTarget.value);setSaved(false);}}/>
      <button className={s.button} type="button" disabled={!draft.trim()||saved} onClick={save}>{saved?(de?'Vorgemerkt':'Saved'):(de?'In der Demo vormerken':'Save in this demo')} <CheckCircle2 size={16}/></button>
      <p role="status">{failure?(de?'Dieses Browser-Tab erlaubt keine Speicherung.':'This tab blocked local storage.'):saved?(de?'In diesem Tab gespeichert. Nichts wurde versendet.':'Saved in this tab. Nothing was sent.'):(de?'Die Demo schreibt nicht ins echte HQ.':'The demo does not write to the real HQ.')}</p>
    </section>
   </div>}
 </main>;
}
