'use client';
import {useState} from 'react';
import styles from './MoraExamples.module.css';

const stories = {
 de:[
 ['Werkstatt','Kann die Lieferung morgen raus?','Die Werkstatt meldet den Auftrag als fertig. Der Kurier braucht bis 16 Uhr eine Zusage.','In der Kundenakte fehlt die Versandfreigabe.','Wer kann die Freigabe vor 16 Uhr bestätigen?','Fertigmeldung','Abholfrist','Kundenakte'],
 ['Agentur','Welches Motiv geht in den Druck?','Gestern hat die Kundin Motiv A freigegeben. Heute bittet sie um eine andere Uhrzeit auf dem Plakat.','Für die geänderte Fassung liegt noch keine Freigabe vor.','Du entscheidest, welche Fassung du noch einmal vorlegst.','Freigabe','Kundenmail','Druckdatei'],
 ['Veranstaltung','Reichen die Plätze im Saal?','Die Raumplanung sieht 40 Plätze vor. Auf der neuesten Anmeldeliste stehen 46 Namen.','Sechs Plätze fehlen. Ob die Bestuhlung geändert werden darf, ist offen.','Du klärst mit dem Haus, welcher Raum passt.','Raumplan','Anmeldeliste','Kapazität']
 ],
 en:[
 ['Workshop','Can we ship tomorrow?','The workshop has finished the order. The courier needs confirmation by 4 pm.','The customer record has no shipping approval.','Who can confirm approval before 4 pm?','Work order','Pickup deadline','Customer record'],
 ['Agency','Which design goes to print?','The client approved design A yesterday. Today they asked for a different time on the poster.','The updated version has no approval yet.','You decide which version to share for review.','Approval','Client email','Print file'],
 ['Events','Are there enough seats?','The floor plan shows 40 seats. The latest guest list has 46 names.','Six seats are missing. It is unclear whether the seating can change.','Check with the venue to find a suitable room.','Floor plan','Guest list','Capacity']
 ]
};
export default function MoraExamples({locale}:{locale:'de'|'en'}){
 const [index,select]=useState(0);
 const de=locale==='de', options=stories[locale], item=options[index];
 return <section className={styles.examples} aria-labelledby="example-title">
  <small>{de?'Beispieldaten · Drei Arbeitsbereiche':'Sample data · Three workplaces'}</small>
  <div role="group" aria-label={de?'Arbeitsbereich auswählen':'Choose workplace'}>
   {options.map(([name],i)=><button type="button" key={name} aria-pressed={i===index} onClick={()=>select(i)}>{name}</button>)}
  </div>
  <div className={styles.reading} aria-live="polite">
   <h2 id="example-title">{item[1]}</h2>
   <div><p>{item[2]}</p><p><strong>{item[3]}</strong></p><p>{item[4]}</p></div>
  </div>
  <small>{de?'Verglichene Angaben':'Compared information'} · {item.slice(5).join(' · ')}</small>
 </section>;
}
