'use client';
import Image from 'next/image';
import {useState} from 'react';
import styles from './HomeEditorial.module.css';

export default function HomeAtelier({de}:{de:boolean}) {
 const [index,choose]=useState(0);
 const scenes=de?[
 ['Briefing','Der Auftrag beginnt','20 Sekunden. Auftakt im Wald, dann Fluss und Erdaufgang. Das Briefing reist mit in die Werkstatt.','Skizzen am Atelierfenster'],
 ['Freigabe','Das Storyboard wartet','Drei Szenen, ein Entwurf. Erst wenn das Storyboard freigegeben ist, geht der Auftrag weiter.','Storyboard in der Werkstatt'],
 ['Abrechnung','Der Rechnungsentwurf','Storyboard und Schnittkonzept stehen fest. Das Honorar bleibt offen, bis ihr es vereinbart habt.','Offenes Auftragsbuch']
 ]:[
 ['Brief','The commission begins','20 seconds. First the forest, then the river and Earthrise. The brief follows the work into the studio.','Sketches by the studio window'],
 ['Approval','The storyboard is ready for approval','Three scenes, one draft. Approval lets the work move on.','Storyboard in the workshop'],
 ['Billing','The invoice draft','Storyboard and editing concept are recorded. The fee stays open until agreed.','Open studio ledger']
 ];
 const scene=scenes[index];
 return <div className={styles.story}>
   <div className={styles.house}>

          <p className={styles.imprint}><span className={styles.chapter} aria-hidden="true">02</span>{de ? 'ATELIER FÜR KREATIVE' : 'ATELIER FOR CREATIVES'}</p>
          <h2 id="yori-title" className={styles.yoriLabel}>YORI</h2>
          <p className={styles.lead}>{de ? 'Raum für Kundenaufträge, vom ersten Briefing bis zur Rechnung.' : 'A space for client work, from the first brief to the invoice.'}</p>
    <p className={styles.exampleLabel}>{de?'Beispielauftrag':'Sample commission'} <strong>Nordlicht · Reel 04</strong></p>
    <div className={styles.stageRail} role="group" aria-label={de?'Arbeitsschritt':'Work stage'}>
     {scenes.map(([name],i)=><button type="button" key={name} aria-pressed={i===index} onClick={()=>choose(i)}><span aria-hidden="true">0{i+1}</span>{name}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true"><h3>{scene[1]}</h3><p className={styles.lead}>{scene[2]}</p></div>
   </div>
   <figure data-image-line="ink"><Image key={index} src={'/brand/evolution/'+['ink-yori-desk','ink-dawn','ink-yori-ledger'][index]+'.webp'} alt={scene[3]} fill unoptimized loading={index === 0 ? "lazy" : "eager"} sizes="(max-width:760px) 100vw, 55vw"/></figure>
 </div>;
}
