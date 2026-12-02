'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './JadePresence.module.css';
export type JadeState='rest'|'think'|'listen'|'speak';

/** Dieselbe Jade wie im OS (public/brand/worlds/mora-jade-light.webp = mora-ui public/mora/jade-light.webp, identische Datei).
 *  `alive`: Charakter ohne Gesicht. Atmende Ringe, ein Lichtkern, der dem Zeiger (oder dem Scrollen) folgt,
 *  leises Umherschauen im Leerlauf, Aufmerken bei Hover, ein Puls beim Antippen. Bei reduzierter Bewegung: still. */
export default function JadePresence({size=128,state='rest',decorative=false,label='MÔRA',className='',alive=false}:{size?:number;state?:JadeState;decorative?:boolean;label?:string;className?:string;alive?:boolean}){
 const ref=useRef<HTMLSpanElement>(null);
 const [pulse,setPulse]=useState(0);
 useEffect(()=>{
  const el=ref.current;
  if(!alive||!el||typeof window==='undefined')return;
  if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let raf=0,tx=0,ty=0,x=0,y=0,idle=0,lastScroll=window.scrollY;
  const set=(nx:number,ny:number)=>{tx=nx;ty=ny;idle=performance.now();el.dataset.idle='false';};
  const onMove=(e:PointerEvent)=>{
   const r=el.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;
   const dx=e.clientX-cx,dy=e.clientY-cy;const d=Math.hypot(dx,dy)||1;const k=Math.min(1,d/(r.width*2.2));
   set(dx/d*k,dy/d*k);
  };
  const onScroll=()=>{const s=window.scrollY;const v=Math.max(-1,Math.min(1,(s-lastScroll)/40));lastScroll=s;set(tx*.6,v*.8);};
  const tick=(now:number)=>{
   if(now-idle>3200){el.dataset.idle='true';const t=now/1000;tx=Math.sin(t*.45)*.55;ty=Math.sin(t*.31+1)*.35;}
   x+=(tx-x)*.08;y+=(ty-y)*.08;
   el.style.setProperty('--gx',x.toFixed(3));el.style.setProperty('--gy',y.toFixed(3));
   raf=requestAnimationFrame(tick);
  };
  window.addEventListener('pointermove',onMove,{passive:true});
  window.addEventListener('scroll',onScroll,{passive:true});
  raf=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('pointermove',onMove);window.removeEventListener('scroll',onScroll);};
 },[alive]);
 return <span ref={ref} data-jade-presence data-state={state} data-alive={alive||undefined} data-pulse={pulse%2===1?'a':pulse>0?'b':undefined}
  className={styles.presence+' '+className} style={{'--jade-size':size+'px'} as CSSProperties}
  role={decorative?undefined:'img'} aria-label={decorative?undefined:label} aria-hidden={decorative?true:undefined}
  onPointerDown={alive?()=>setPulse(p=>p+1):undefined}>
  <span className={styles.glow} aria-hidden="true"/>
  {alive&&<><span className={styles.ring} aria-hidden="true"/><span className={styles.ring} aria-hidden="true"/><span className={styles.ring} aria-hidden="true"/></>}
  <span className={styles.body}>
   {/* Gemaltes Fallback-Orb darunter: bleibt der Kreis nie leer, falls das Bild (noch) nicht da ist (iOS). */}
   <span className={styles.orb} aria-hidden="true"/>
   <picture>
    <source srcSet="/brand/worlds/mora-jade-light.webp" type="image/webp"/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/brand/worlds/mora-jade-light.png" alt="" width={size} height={size} draggable={false} decoding="async" fetchPriority={size>=150?'high':'auto'}/>
   </picture>
   {alive&&<span className={styles.core} aria-hidden="true"/>}
  </span>
 </span>;
}
