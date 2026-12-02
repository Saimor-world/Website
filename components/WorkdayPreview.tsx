'use client';
import { useState } from 'react';
import { ArrowRight, Check, Clock, Mail, Sparkles } from 'lucide-react';
import styles from './WorkdayPreview.module.css';

const content={
 de:{
  label:'CAFÉ MORGENROT · BEISPIELTAG',description:'Interaktive Illustration · keine Live-Daten',
  stages:[{time:'07:30',title:'Ankommen',subject:'Heute im Café',body:'Eine Reservierungsanfrage, zwei Vorbereitungen und ein freier Zeitraum am Nachmittag.',items:['Reservierung · 12 Personen','Tische vorbereiten','Lieferung um 10 Uhr'],mora:'Guten Morgen. Die Reservierung und die Tischvorbereitung gehören zusammen.'},
   {time:'10:15',title:'Arbeiten',subject:'Service & Gastraum',body:'Die passende Aufgabe und die dazugehörige Nachricht liegen beieinander.',items:['Reservierung · bestätigt','Tische vorbereiten','Lieferung · eingetroffen'],mora:'Die Reservierung ist bestätigt. Die Tischvorbereitung ist der nächste Schritt.'},
   {time:'16:00',title:'Abschließen',subject:'Den Tag übergeben',body:'Offene Aufgaben bleiben für die nächste Schicht im Blick.',items:['Reservierung · erledigt','Tische · vorbereitet','Übergabe · morgen'],mora:'Zwei Dinge sind abgeschlossen. Die morgige Übergabe bleibt sichtbar.'}],
  done:'Aufgabe erledigt',complete:'Vorbereitung abschließen',reset:'Beispiel zurücksetzen',next:'Nächster Moment'
 },
 en:{
  label:'CAFÉ MORGENROT · SAMPLE DAY',description:'Interactive illustration · no live data',
  stages:[{time:'07:30',title:'Arrive',subject:'Today at the café',body:'A reservation request, two preparations and a free slot in the afternoon.',items:['Reservation · 12 guests','Prepare tables','Delivery at 10'],mora:'Good morning. The reservation and table preparation belong together.'},
   {time:'10:15',title:'Work',subject:'Service & dining room',body:'The relevant task and its message sit together.',items:['Reservation · confirmed','Prepare tables','Delivery · arrived'],mora:'The reservation is confirmed. Preparing the tables is next.'},
   {time:'16:00',title:'Close the day',subject:'Hand over the day',body:'Open tasks remain visible for the next shift.',items:['Reservation · complete','Tables · prepared','Handover · tomorrow'],mora:'Two things are complete. Tomorrow’s handover remains visible.'}],
  done:'Task completed',complete:'Complete preparation',reset:'Reset example',next:'Next moment'
 }
} as const;
export default function WorkdayPreview({locale}:{locale:'de'|'en'}){
 const c=content[locale], [step,setStep]=useState(0),[done,setDone]=useState(false);
 const current=c.stages[step];
 return <div className={styles.preview} data-testid="workday-preview">
  <div className={styles.top}><span>{c.label}</span><Clock size={14} aria-hidden="true"/><span>{current.time}</span></div>
  <div className={styles.steps} role="group" aria-label={locale==='de'?'Tagesverlauf':'Day progression'}>{c.stages.map((s,i)=><button type="button" key={s.time} aria-pressed={i===step} onClick={()=>setStep(i)}><span>{s.time}</span>{s.title}</button>)}</div>
  <div className={styles.scene} aria-live="polite">
   <h4>{current.subject}</h4><p>{current.body}</p>
   <div className={styles.thread}>{current.items.map((item,i)=><div key={i} className={styles.item}>{i===1&&(done||step===2)?<Check size={17} aria-hidden="true"/>:i===0?<Mail size={17} aria-hidden="true"/>:<span className={styles.dot} aria-hidden="true"/>}<span className={i===1&&done?styles.done:undefined}>{i===1&&done?c.done:item}</span></div>)}</div>
   <div className={styles.mora}><Sparkles size={18} aria-hidden="true"/><div><strong>MÔRA</strong><p>{current.mora}</p></div></div>
  </div>
  <div className={styles.actions}>{step===1&&!done?<button type="button" onClick={()=>setDone(true)}><Check size={16} aria-hidden="true"/>{c.complete}</button>:step<2?<button type="button" onClick={()=>setStep(step+1)}>{c.next}<ArrowRight size={16} aria-hidden="true"/></button>:<button type="button" onClick={()=>{setStep(0);setDone(false)}}>{c.reset}</button>}</div>
  <p className={styles.disclaimer}>{c.description}</p>
 </div>;
}
