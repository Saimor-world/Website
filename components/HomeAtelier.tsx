'use client';
import Image from 'next/image';
import {useState} from 'react';
import styles from './HomeEditorial.module.css';

export default function HomeAtelier({de}:{de:boolean}) {
 const [index,choose]=useState(0);
 const scenes=de?[
 ['Briefing','Eine Plakatserie für das Kino','Drei Motive bis Freitag. Die Kundin liefert die Fotos, du übernimmst Satz und Druck.','Skizzen am Atelierfenster'],
 ['Freigabe','Zwei Motive sind freigegeben','Beim dritten fehlt die Uhrzeit. Du öffnest die letzte Rückmeldung und korrigierst genau diesen Entwurf.','Andruck in der Werkstatt'],
 ['Abrechnung','Was kommt auf die Rechnung?','Die drei Plakate gehören zum Angebot. Die zusätzlichen Postkarten rechnest du erst nach der Zusage ab.','Offenes Auftragsbuch']
 ]:[
 ['Brief','Cinema posters','Three designs by Friday. The client supplies photographs, you handle type and print.','Sketches by the studio window'],
 ['Approval','Two designs approved','The third needs a showtime. Open the latest feedback and update just that draft.','Proof on the studio press'],
 ['Billing','What goes on the invoice?','The quote covers three posters. Bill the extra postcards once the client agrees.','Open studio ledger']
 ];
 const scene=scenes[index];
 return <div className={styles.story}>
   <figure data-image-line="ink"><Image key={index} src={'/brand/evolution/ink-yori-'+['desk','print','ledger'][index]+'.webp'} alt={scene[3]} fill sizes="(max-width:760px) 100vw, 55vw"/></figure>
   <div className={styles.house}>

          <p className={styles.imprint}><span className={styles.chapter} aria-hidden="true">02</span>{de ? 'ATELIER FÜR KREATIVE' : 'ATELIER FOR CREATIVES'}</p>
          <h2 id="yori-title" className={styles.yoriLabel}>YORI</h2>
          <p className={styles.lead}>{de ? 'Raum für Kundenaufträge, vom ersten Briefing bis zur Rechnung.' : 'A space for client work, from the first brief to the invoice.'}</p>
    <p className={styles.imprint}>{de?'Beispielauftrag · Kino':'Sample commission · Cinema'}</p>
    <div role="group" aria-label={de?'Arbeitsschritt':'Work stage'}>
     {scenes.map(([name],i)=><button type="button" key={name} aria-pressed={i===index} onClick={()=>choose(i)}>{name}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true"><h3>{scene[1]}</h3><p className={styles.lead}>{scene[2]}</p></div>
   </div>
 </div>;
}
