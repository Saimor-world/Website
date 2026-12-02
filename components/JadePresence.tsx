import type { CSSProperties } from 'react';
import styles from './JadePresence.module.css';
export type JadeState='rest'|'think'|'listen'|'speak';
/** Original OS jade asset, without a second visual identity. */
export default function JadePresence({size=128,state='rest',decorative=false,label='MÔRA',className=''}:{size?:number;state?:JadeState;decorative?:boolean;label?:string;className?:string}){
 return <span data-jade-presence data-state={state} className={styles.presence+' '+className} style={{'--jade-size':size+'px'} as CSSProperties} role={decorative?undefined:'img'} aria-label={decorative?undefined:label} aria-hidden={decorative?true:undefined}>
  <span className={styles.glow} aria-hidden="true"/>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/brand/worlds/mora-jade-01.png" alt="" width={Math.round(size*276/360)} height={size} draggable={false}/>
 </span>;
}