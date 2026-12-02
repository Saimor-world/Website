import JadePresence from './JadePresence';
import GlassPlanet from './GlassPlanet';
import styles from './TwinAtlas.module.css';
const nodes=[
 {biome:'earth',de:'Menschen',en:'People',deSub:'Rollen & Teams',enSub:'Roles & teams'},
 {biome:'forest',de:'Wissen',en:'Knowledge',deSub:'Dateien & Quellen',enSub:'Files & sources'},
 {biome:'water',de:'Vorgänge',en:'Operations',deSub:'Aufgaben & Zusagen',enSub:'Tasks & commitments'},
 {biome:'light',de:'Zeit',en:'Time',deSub:'Verlauf & Termine',enSub:'History & meetings'},
] as const;
export default function TwinAtlas({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 return <figure className={styles.atlas} data-testid="hero-orbits" aria-label={de?'Vision eines verbundenen Unternehmens':'Vision of a connected company'}>
  <svg className={styles.lines} viewBox="0 0 520 470" aria-hidden="true">
   <defs><radialGradient id="twinfield"><stop stopColor="#b5d9c7" stopOpacity=".18"/><stop offset="1" stopColor="#b5d9c7" stopOpacity="0"/></radialGradient></defs>
   <circle cx="260" cy="225" r="205" fill="url(#twinfield)"/>
   <g fill="none" stroke="#d4c7eb" strokeOpacity=".3"><ellipse cx="260" cy="225" rx="211" ry="129" transform="rotate(-27 260 225)"/><ellipse cx="260" cy="225" rx="211" ry="129" transform="rotate(27 260 225)"/><circle cx="260" cy="225" r="161" strokeDasharray="1 9"/></g>
   <g stroke="#c7e9d8" strokeWidth="1" strokeOpacity=".53" fill="none"><path d="M260 225 Q184 150 113 105 M260 225 Q333 158 410 105 M260 225 Q336 300 410 345 M260 225 Q184 296 113 345"/><path d="M113 105 Q260 36 410 105 M113 345 Q260 414 410 345" strokeDasharray="3 7"/></g>
   <g className={styles.signal} data-cheap-motion fill="#f3b1c8"><circle cx="260" cy="64" r="3"/><circle cx="421" cy="225" r="2"/><circle cx="260" cy="386" r="3"/><circle cx="99" cy="225" r="2"/></g>
  </svg>
  <div className={styles.center}><JadePresence size={176} decorative/><strong>MÔRA</strong><span>{de?'verbindet den Kontext':'connects the context'}</span><small>CORE</small></div>
  {nodes.map((node,i)=><div className={styles.node} data-position={i} key={node.biome}><GlassPlanet biome={node.biome} size={60} still/><strong>{de?node.de:node.en}</strong><span>{de?node.deSub:node.enSub}</span></div>)}
  <figcaption>{de?'DIE VISION · EIN LEBENDER ZWILLING':'THE VISION · A LIVING TWIN'}</figcaption>
 </figure>;
}
