'use client';
import { useId, type CSSProperties } from 'react';
import styles from './JadePresence.module.css';
export type JadeState = 'rest' | 'think' | 'listen' | 'speak';
/** A single visual identity: living jade light, no face, no sprite or flying mascot. */
export default function JadePresence({size=128,state='rest',decorative=false,label='MÔRA',className=''}:{size?:number;state?:JadeState;decorative?:boolean;label?:string;className?:string}){
 const id=useId().replace(/:/g,'');
 const gradient=(suffix:string)=>'url(#'+id+suffix+')';
 return <span data-jade-presence data-state={state} className={styles.presence+' '+className} style={{'--jade-size':size+'px'} as CSSProperties} role={decorative?undefined:'img'} aria-label={decorative?undefined:label} aria-hidden={decorative?true:undefined}>
  <span className={styles.aura}/>
  <svg viewBox="0 0 160 160" aria-hidden="true">
   <defs>
    <radialGradient id={id+'body'} cx=".34" cy=".27" r=".78"><stop stopColor="#efffe9"/><stop offset=".18" stopColor="#acebd0"/><stop offset=".47" stopColor="#58b79b"/><stop offset=".75" stopColor="#1c675c"/><stop offset="1" stopColor="#143738"/></radialGradient>
    <radialGradient id={id+'light'} cx=".43" cy=".38" r=".64"><stop stopColor="#f4ffe4" stopOpacity=".84"/><stop offset=".3" stopColor="#a8f3cb" stopOpacity=".37"/><stop offset="1" stopColor="#a8f3cb" stopOpacity="0"/></radialGradient>
    <linearGradient id={id+'rim'} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#efffe9" stopOpacity=".85"/><stop offset=".55" stopColor="#90d5bb" stopOpacity=".22"/><stop offset="1" stopColor="#d2ffe3" stopOpacity=".5"/></linearGradient>
    <clipPath id={id+'clip'}><circle cx="80" cy="80" r="52"/></clipPath>
   </defs>
   <circle cx="80" cy="80" r="54" fill="none" stroke="#bafbd3" strokeOpacity=".17" strokeWidth="1"/>
   <circle cx="80" cy="80" r="52" fill={gradient('body')} stroke={gradient('rim')} strokeWidth="1.3"/>
   <g clipPath={gradient('clip')} fill="none" strokeLinecap="round">
    <g stroke="#ddffdc" strokeOpacity=".34" strokeWidth=".8"><path d="M24 61 Q64 54 77 80 T130 103 M50 28 Q58 47 77 58 T103 83 T126 120 M34 115 Q53 89 73 91 T120 68 M72 26 Q85 40 95 60 T122 84 M28 81 Q50 76 63 63 T105 29"/><path d="M77 80 L93 64 L105 48 M73 91 L67 115 L80 133 M63 63 L42 47"/></g>
    <path d="M36 97 Q60 104 89 76 T129 46" stroke="#d4ffe3" strokeWidth="9" strokeOpacity=".09"/>
    <circle cx="74" cy="72" r="49" fill={gradient('light')}/>
    <g fill="#eaffde" stroke="none"><circle cx="77" cy="80" r="1.8"/><circle cx="95" cy="60" r="1.4"/><circle cx="63" cy="63" r="1.4"/><circle cx="73" cy="91" r="1.3"/></g>
   </g>
   <path d="M43 51 A49 49 0 0 1 98 32" stroke="#efffe8" strokeOpacity=".6" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>
 </span>;
}