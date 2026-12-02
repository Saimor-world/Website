import Link from 'next/link';
import JadePresence from './JadePresence';
import GlassPlanet from './GlassPlanet';
import styles from './ConnectionField.module.css';
export default function ConnectionField({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 const nodes=[['earth',de?'Menschen':'People'],['forest',de?'Wissen':'Knowledge'],['water',de?'Vorgänge':'Operations'],['light',de?'Zeit':'Time']] as const;
 return <div className={styles.field}><div className={styles.graph}>
 <svg viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#c1d9d3" strokeOpacity=".44">{Array.from({length:11},(_,i)=><path key={i} d={`M90 ${50+i*3} Q${150+i*9} 160 310 ${270-i*3} M310 ${50+i*3} Q${250-i*9} 160 90 ${270-i*3}`} strokeWidth=".6"/>)}<path d="M90 64H310M90 256H310" strokeDasharray="2 7"/></g></svg>
 <div className={styles.center}><JadePresence size={148} decorative/><strong>MÔRA</strong></div>
 {nodes.map(([biome,label],i)=><div className={styles.node} data-position={i} key={biome}><GlassPlanet biome={biome} size={48} still/><span>{label}</span></div>)}
 </div><div className={styles.footer}><span>CORE / {de?'VERBUNDENE ARBEIT':'CONNECTED WORK'}</span><Link href={`${de?'':'/en'}/mora/deep-view?from=portal`}>{de?'Zusammenhänge entdecken':'Explore connections'} ↗</Link></div></div>;
}