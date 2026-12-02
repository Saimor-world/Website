'use client';
import {useId,type CSSProperties} from 'react';
import styles from './JadePresence.module.css';
export type JadeState='rest'|'think'|'listen'|'speak';
export default function JadePresence({size=128,state='rest',decorative=false,label='MÔRA',className=''}:{size?:number;state?:JadeState;decorative?:boolean;label?:string;className?:string}){
 const id='jade'+useId().replace(/[^a-zA-Z0-9_-]/g,'');
 const fill=(suffix:string)=>'url(#'+id+suffix+')';
 return <span data-jade-presence data-state={state} className={styles.presence+' '+className} style={{'--jade-size':size+'px'} as CSSProperties} role={decorative?undefined:'img'} aria-label={decorative?undefined:label} aria-hidden={decorative?true:undefined}>
  <svg viewBox="0 0 200 200" aria-hidden="true">
   <defs>
    <radialGradient id={id+'halo'}><stop stopColor="#b6ffda" stopOpacity=".38"/><stop offset="1" stopColor="#a5efce" stopOpacity="0"/></radialGradient>
    <linearGradient id={id+'thread'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4ffe4"/><stop offset=".34" stopColor="#b5f6d4"/><stop offset=".72" stopColor="#69b7a3"/><stop offset="1" stopColor="#d0edc0"/></linearGradient>
    <radialGradient id={id+'core'} cx=".38" cy=".35"><stop stopColor="#d9ffe3" stopOpacity=".8"/><stop offset=".45" stopColor="#83d7b4" stopOpacity=".22"/><stop offset="1" stopColor="#5fae9f" stopOpacity="0"/></radialGradient>
   </defs>
   <circle cx="100" cy="100" r="95" fill={fill('halo')}/>
   <circle cx="100" cy="100" r="55" fill={fill('core')}/>
   <g className={styles.filaments} fill="none" stroke={fill('thread')} strokeLinecap="round">
    {Array.from({length:28},(_,i)=>{const a=i/27, x=31+26*Math.sin(a*Math.PI), y=49+102*a;return <path key={i} d={`M${x} ${y} C${68+a*11} ${8+a*92} ${126-a*17} ${182-a*160} ${169-26*Math.sin(a*Math.PI)} ${151-102*a}`} strokeWidth={i%7===0?1.7:.65} opacity={i%7===0?.95:.64}/>})}
    {Array.from({length:12},(_,i)=><ellipse key={i} cx="100" cy="100" rx={39+i*1.1} ry={62-i*2.7} transform={`rotate(${i*13-70} 100 100)`} strokeWidth=".55" opacity=".48"/>)}
   </g>
   <g fill="#eaffdd"><circle cx="100" cy="100" r="2.5"/><circle cx="57" cy="72" r="1.5"/><circle cx="142" cy="125" r="1.8"/></g>
  </svg>
 </span>;
}