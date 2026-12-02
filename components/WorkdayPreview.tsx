'use client';
import { useState } from 'react';
import { ArrowRight, CalendarDays, Check, Clock, FileText, Hammer, Mail, Wallet } from 'lucide-react';
import JadePresence from './JadePresence';
import styles from './WorkdayPreview.module.css';
const stages=[{time:'07:30',de:'Ankommen',en:'Arrive'},{time:'10:15',de:'Arbeiten',en:'Work'},{time:'16:00',de:'Abschließen',en:'Close the day'}] as const;
const docks=[
 {id:'mail',icon:Mail,de:'Post',en:'Mail'},{id:'today',icon:CalendarDays,de:'Heute',en:'Today'},{id:'mora',icon:null,de:'MÔRA',en:'MÔRA'},{id:'workshop',icon:Hammer,de:'Werkstatt',en:'Workshop'},{id:'finance',icon:Wallet,de:'Finanzen',en:'Finance'}
] as const;
type Dock=typeof docks[number]['id'];
type Event={time:string;kind:'approval'|'task'};
export default function WorkdayPreview({locale}:{locale:'de'|'en'}){
 const de=locale==='de',[step,setStep]=useState(0),[events,setEvents]=useState<Event[]>([]),[dock,setDock]=useState<Dock>('today'),[history,setHistory]=useState(false);
 const t=(a:string,b:string)=>de?a:b;
 const approved=events.some(e=>e.kind==='approval'),done=events.some(e=>e.kind==='task');
 const status=approved?t('Reservierung · bestätigt','Booking · confirmed'):t('Reservierung · Freigabe offen','Booking · approval pending');
 const task=done?t('Aufgabe erledigt','Task completed'):t('Tische vorbereiten','Prepare tables');
 const message=step===2?t(done&&approved?'Die Übergabe ist vorbereitet. Beide Schritte stehen im Bordbuch.':'Die Übergabe zeigt noch offene Arbeit. Nichts wird stillschweigend erledigt.',done&&approved?'The handover is prepared. Both steps are in the log.':'The handover shows open work. Nothing is silently completed.'):done?t('Die Vorbereitung ist abgeschlossen. Der Vorgang behält seinen Verlauf.','Preparation is complete. The process retains its history.'):t('Die Reservierungsanfrage und die Tischvorbereitung gehören zusammen.','The booking request and table preparation belong together.');
 const reset=()=>{setStep(0);setEvents([]);setDock('today');setHistory(false)};
 const record=(kind:Event['kind'])=>setEvents(old=>old.some(e=>e.kind===kind)?old:[...old,{time:stages[step].time,kind}]);
 const list=(items:{label:string;done?:boolean}[])=><div className={styles.thread}>{items.map((item,i)=><div key={i} className={styles.item}>{item.done?<Check size={16} aria-hidden="true"/>:<span className={styles.dot} aria-hidden="true"/>}<span>{item.label}</span></div>)}</div>;
 const title=dock==='mail'?t('Posteingang','Inbox'):dock==='workshop'?t('Service & Gastraum','Service & dining room'):dock==='finance'?t('Betrieb im Blick','Business overview'):dock==='mora'?t('Was gehört zusammen?','What belongs together?'):step===0?t('Heute im Café','Today at the café'):step===1?t('Service & Gastraum','Service & dining room'):t('Den Tag übergeben','Hand over the day');
 return <div className={styles.preview} data-testid="workday-preview">
  <div className={styles.top}><span>CAFÉ MORGENROT · {t('BEISPIELTAG','SAMPLE DAY')}</span><Clock size={14} aria-hidden="true"/><span>{stages[step].time}</span></div>
  <div className={styles.window} role="img" aria-label={t('Prinzipdarstellung · keine Live-Daten','Concept illustration · no live data')}><div className={styles.windowShade}/><span>{t('BRÜCKE / SERVICE & GASTRAUM','BRIDGE / SERVICE & DINING ROOM')}</span><JadePresence size={78} decorative state={dock==='mora'?'speak':'rest'}/><small>{t('Ein Vorgang. Ein gemeinsamer Stand.','One process. One shared state.')}</small></div>
  <div className={styles.dock} role="group" aria-label={t('Arbeitsräume wählen','Choose a workspace')}>{docks.map(d=>{const Icon=d.icon;return <button key={d.id} type="button" aria-pressed={dock===d.id} onClick={()=>setDock(d.id)}>{Icon?<Icon size={18} aria-hidden="true"/>:<JadePresence size={23} decorative/>}<span>{de?d.de:d.en}</span></button>})}</div>
  <div className={styles.steps} role="group" aria-label={t('Tagesverlauf','Day progression')}>{stages.map((s,i)=><button type="button" key={s.time} aria-label={`${s.time} ${de?s.de:s.en}`} aria-pressed={i===step} onClick={()=>{setStep(i);setDock('today')}}><span>{s.time}</span>{de?s.de:s.en}</button>)}</div>
  <div className={styles.scene} aria-live="polite"><h4>{title}</h4>
   {dock==='today'&&<><p>{t('Kanzlei Weber · Reservierung für zwölf Gäste','Weber office · booking for twelve guests')}</p>{list([{label:status,done:approved},{label:task,done},{label:step>0?t('Lieferung · eingetroffen','Delivery · arrived'):t('Lieferung um 10 Uhr','Delivery at 10'),done:step>0}])}</>}
   {dock==='mail'&&<><p>{t('Quelle des Vorgangs: eine Reservierungsanfrage.','Process source: a booking request.')}</p><div className={styles.source}><Mail size={18} aria-hidden="true"/><div><strong>Kanzlei Weber</strong><p>{t('Können wir für Freitag zwölf Plätze reservieren?','Could we book twelve seats for Friday?')}</p></div></div><p>{status}</p></>}
   {dock==='workshop'&&<><p>{t('Die Aufgabe ist mit der Reservierung verknüpft.','The task is linked to the booking.')}</p>{list([{label:task,done},{label:t('Tischplan · Beispielvorgang','Table plan · sample process')}])}</>}
   {dock==='finance'&&<><p>{t('Zur Lieferung gehört ein betrieblicher Vorgang.','The delivery belongs to a business process.')}</p>{list([{label:t('Lieferung · Beleg noch nicht erfasst','Delivery · receipt not yet recorded')},{label:t('Keine Zahlung ausgelöst','No payment triggered')}])}</>}
   {dock==='mora'&&<><p>{t('MÔRA betrachtet den verbundenen Vorgang statt einzelner Apps.','MÔRA considers the connected process instead of individual apps.')}</p>{list([{label:t('Quelle: Reservierungsanfrage','Source: booking request')},{label:t('Verbindung: Tischvorbereitung','Relationship: table preparation')},{label:t('Freigabe und Verlauf bleiben sichtbar','Approval and history stay visible')}])}</>}
   <div className={styles.mora}><JadePresence size={43} decorative state={dock==='mora'?'speak':'rest'}/><div><strong>MÔRA</strong><p>{message}</p></div></div>
  </div>
  <div className={styles.actions}>
   {dock==='mail'&&!approved?<button type="button" onClick={()=>record('approval')}><Check size={16} aria-hidden="true"/>{t('Beispiel-Freigabe erteilen','Approve sample')}</button>:null}
   {(dock==='workshop'||(dock==='today'&&step===1))&&!done?<button type="button" onClick={()=>record('task')}><Check size={16} aria-hidden="true"/>{t('Vorbereitung abschließen','Complete preparation')}</button>:null}
   {dock==='today'&&(step!==1||done)&&<button type="button" onClick={()=>step===2?reset():setStep(step+1)}>{step===2?t('Beispiel zurücksetzen','Reset example'):t('Nächster Moment','Next moment')}<ArrowRight size={16} aria-hidden="true"/></button>}
   <button type="button" className={styles.secondary} aria-expanded={history} onClick={()=>setHistory(!history)}><FileText size={15} aria-hidden="true"/>{t('Bordbuch','Logbook')}</button>
  </div>
  {history&&<div className={styles.history}><strong>{t('Verlauf des Beispielvorgangs','Sample process history')}</strong><p>07:30 · {t('Anfrage eingegangen','Request received')}</p>{events.map((event,i)=><p key={i}>{event.time} · {event.kind==='approval'?t('Beispiel-Freigabe erteilt','Sample approval granted'):t('Vorbereitung abgeschlossen','Preparation completed')}</p>)}<p>{t('Nur lokale Vorschau. Keine echten Aktionen.','Local preview only. No real actions.')}</p></div>}
  <p className={styles.disclaimer}>{t('Interaktive Prinzipdarstellung des OS · keine Live-Daten','Interactive illustration of the OS · no live data')}</p>
 </div>;
}