'use client';
import { useState } from 'react';
import { ArrowRight, Clock3, FileText, GitBranch, ShieldCheck } from 'lucide-react';
import JadePresence from './JadePresence';
import styles from './ContextExplorer.module.css';
const facets=[
 {icon:FileText,de:'Quelle',en:'Source',deTitle:'Eine Nachricht ist der Anfang.',enTitle:'A message is the beginning.',deText:'Eine Reservierungsanfrage für zwölf Gäste gehört zum Vorgang Kanzlei Weber. Der ursprüngliche Eingang bleibt nachvollziehbar.',enText:'A reservation request for twelve guests belongs to the Weber office booking. Its original source stays traceable.',deMeta:'Posteingang · 07:30 · Beispieldaten',enMeta:'Inbox · 07:30 · sample data'},
 {icon:GitBranch,de:'Verbindung',en:'Relationship',deTitle:'Der Vorgang ist mehr als eine Mail.',enTitle:'The process is more than an email.',deText:'Kunde, Termin und Tischvorbereitung hängen zusammen. Die Aufgabe bleibt dem Vorgang zugeordnet, auch wenn sie in einem anderen Arbeitsraum erledigt wird.',enText:'Customer, appointment and table preparation belong together. The task stays linked even when completed in a different workspace.',deMeta:'Kanzlei Weber → Reservierung → Aufgabe',enMeta:'Weber office → booking → task'},
 {icon:Clock3,de:'Verlauf',en:'History',deTitle:'Der Stand verändert sich.',enTitle:'The state evolves.',deText:'Eine erledigte Aufgabe soll nicht einfach verschwinden. Ihr Übergang bleibt im Bordbuch nachvollziehbar, sodass die nächste Schicht weiß, was passiert ist.',enText:'A completed task should not simply vanish. Its transition stays traceable in the log so the next shift knows what happened.',deMeta:'07:30 Eingang · 10:15 Vorbereitung · 16:00 Übergabe',enMeta:'07:30 arrival · 10:15 preparation · 16:00 handover'},
 {icon:ShieldCheck,de:'Zugriff',en:'Access',deTitle:'Verbindung bedeutet nicht grenzenlosen Zugriff.',enTitle:'Connection does not mean unlimited access.',deText:'Die Service-Abteilung benötigt den Reservierungsvorgang, aber keine privaten Notizen oder fremden Personalvorgänge. CORE entwickelt dafür kontextgebundene Zugriffsgrenzen.',enText:'Service needs the booking, not private notes or unrelated personnel records. CORE is developing context-bound access controls for this.',deMeta:'Beispielrolle: Service & Gastraum',enMeta:'Sample role: service & dining room'}
] as const;
export default function ContextExplorer({locale}:{locale:'de'|'en'}){
 const [active,setActive]=useState(0),de=locale==='de',item=facets[active];
 return <div className={styles.explorer} data-testid="context-explorer">
  <div className={styles.visual}>
   <p className={styles.label}>{de?'EIN VORGANG · VIER PERSPEKTIVEN':'ONE PROCESS · FOUR PERSPECTIVES'}</p>
   <div className={styles.map}>
    <svg viewBox="0 0 360 245" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#b9daca" strokeOpacity=".53"><path d="M180 122 L90 60 M180 122 L270 60 M180 122 L90 187 M180 122 L270 187"/><ellipse cx="180" cy="122" rx="130" ry="87" strokeDasharray="2 6" strokeOpacity=".3"/></g></svg>
    <div className={styles.core}><span>CORE</span><small>{de?'Vorgang':'Process'}</small></div>
    {facets.map((node,i)=>{const Icon=node.icon;return <button key={node.de} data-node={i} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><Icon size={20} aria-hidden="true"/><span>{de?node.de:node.en}</span></button>})}
   </div>
   <p className={styles.note}>{de?'Interaktive Prinzipdarstellung · keine Live-Daten':'Interactive concept · no live data'}</p>
  </div>
  <div className={styles.readout} aria-live="polite">
   <div className={styles.byline}><JadePresence size={58} decorative/><span>MÔRA / {de?item.de:item.en}</span></div>
   <h3>{de?item.deTitle:item.enTitle}</h3><p>{de?item.deText:item.enText}</p>
   <div className={styles.meta}>{de?item.deMeta:item.enMeta}</div>
   <button type="button" onClick={()=>setActive((active+1)%facets.length)}>{de?'Nächster Zusammenhang':'Next connection'}<ArrowRight size={15} aria-hidden="true"/></button>
  </div>
 </div>;
}