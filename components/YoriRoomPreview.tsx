'use client';
import Image from 'next/image';
import { useState } from 'react';
import styles from './YoriRoomPreview.module.css';
const rooms=[
 {image:'/world/luana/room-desk.webp',de:'Schreibtisch',en:'Desk',deText:'Gedanken sammeln und Begegnungen vorbereiten.',enText:'Collect thoughts and prepare for meetings.',deObject:'Terminmappe öffnen',enObject:'Open meeting folder',deDetail:'Beispiel: Ein Kennenlerngespräch steht an. Die Mappe verbindet Termin, Notizen und die nächste Zusage.',enDetail:'Example: an introductory meeting is approaching. The folder connects the appointment, notes and next commitment.'},
 {image:'/world/luana/room-workshop.webp',de:'Werkstatt',en:'Workshop',deText:'Ideen entwickeln und an eigenen Vorhaben arbeiten.',enText:'Develop ideas and work on your own projects.',deObject:'Vorhaben ansehen',enObject:'Open project',deDetail:'Beispiel: Ein neuer Workshop entsteht. Idee, Entwurf und Vorbereitung bleiben im gleichen Vorhaben.',enDetail:'Example: a new workshop is taking shape. Idea, draft and preparation stay in one project.'},
 {image:'/world/luana/room-cash.webp',de:'Finanzen',en:'Finances',deText:'Den Überblick über die eigene Arbeit behalten.',enText:'Keep an overview of your own work.',deObject:'Kassenbuch ansehen',enObject:'Open cashbook',deDetail:'Beispiel: Eine Rechnung ist noch offen. Das Kassenbuch hält den Vorgang sichtbar, ohne eine Zahlung auszulösen.',enDetail:'Example: an invoice is still open. The cashbook keeps it visible without triggering payment.'},
] as const;
export default function YoriRoomPreview({locale}:{locale:'de'|'en'}){
 const [active,setActive]=useState(0),[opened,setOpened]=useState(false);const room=rooms[active],de=locale==='de';
 return <div className={styles.preview} data-testid="yori-room-preview">
  <div className={styles.image}><Image key={room.image} src={room.image} alt="" fill sizes="(max-width: 760px) 100vw, 55vw" className={styles.photo}/></div>
  <div className={styles.overlay}>
   <p className={styles.label}>{de?'EIN BLICK INS HAUS':'A LOOK INSIDE THE HOUSE'}</p>
   <div aria-live="polite"><h4>{de?room.de:room.en}</h4><p className={styles.desc}>{de?room.deText:room.enText}</p></div>
   <div className={styles.rooms} role="group" aria-label={de?'Raum wählen':'Choose a room'}>{rooms.map((r,i)=><button type="button" key={r.image} aria-pressed={i===active} onClick={()=>{setActive(i);setOpened(false)}}>{de?r.de:r.en}</button>)}</div>
   <button type="button" className={styles.object} aria-expanded={opened} onClick={()=>setOpened(!opened)}>{de?room.deObject:room.enObject} <span aria-hidden="true">{opened?'−':'+'}</span></button>
   {opened&&<p className={styles.objectDetail} aria-live="polite">{de?room.deDetail:room.enDetail}</p>}
   <p className={styles.caption}>{de?'Raummotive aus der YORI-Produktvorschau':'Room artwork from the YORI product preview'}</p>
  </div>
 </div>;
}
