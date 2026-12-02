'use client';
import { useEffect, useRef, useState } from 'react';
import { SIGNATURE_STROKES, SIGNATURE_TIMES, SIGNATURE_MARKS, SIGNATURE_CONNECTIONS } from './signature-lettering';
import styles from './FounderSignature.module.css';

export default function FounderSignature({ locale }: { locale: 'de' | 'en' }) {
 const de=locale==='de';
 const section=useRef<HTMLElement>(null);
 const [play,setPlay]=useState(0);
 useEffect(()=>{
  if(!section.current || typeof IntersectionObserver==='undefined' || (typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){setPlay(n=>n||1);observer.disconnect();}
  },{threshold:.35});
  observer.observe(section.current);
  return ()=>observer.disconnect();
 },[]);
 return (
  <section ref={section} id="signature" className={styles.section} aria-labelledby="signature-title">
   <div className={styles.inner}>
    <p className={styles.eyebrow}>{de?'EIN PERSÖNLICHES VERSPRECHEN':'A PERSONAL PROMISE'}</p>
    <h2 id="signature-title" className={styles.sr} lang="en">Make work fun again.</h2>
    <p className={styles.copy}>{de?'Mehr Raum für das, was Menschen gerne tun. Dafür bauen wir SAIMÔR.':'More room for the work people love. That is why we are building SAIMÔR.'}</p>
    <div className={styles.canvas}>
     <svg key={play} className={styles.animated} viewBox="0 0 640 220" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
       {SIGNATURE_STROKES.map((stroke,i)=><path key={i} data-morph-stroke d={stroke.opening} stroke={i>=8&&i<=10?"#c02e65":undefined}>
        {play>0&&<>
         <animate attributeName="d" dur="6.8s" fill="freeze" keyTimes={SIGNATURE_TIMES} values={[stroke.opening,stroke.opening,stroke.fusion,stroke.fusion,stroke.name,stroke.name,stroke.signature,stroke.signature].join(';')} />
         {i>=8&&i<=10&&<animate attributeName="stroke" dur="6.8s" fill="freeze" keyTimes="0;.17;.39;1" values="#c02e65;#c02e65;#79506b;#79506b"/>}
         {!stroke.anchor&&<animate attributeName="opacity" dur="6.8s" fill="freeze" keyTimes={SIGNATURE_TIMES} values="1;1;0;0;1;1;1;1"/>}
        </>}
       </path>)}
       {SIGNATURE_MARKS.map((mark,i)=><circle key={i} cx={mark.opening[0]} cy={mark.opening[1]} r="1.8" fill="currentColor" stroke="none" opacity={mark.visibleOpening?1:0}>
        {play>0&&<>
         <animate attributeName="cx" dur="6.8s" fill="freeze" keyTimes={SIGNATURE_TIMES} values={[mark.opening[0],mark.opening[0],320,320,mark.name[0],mark.name[0],mark.signature[0],mark.signature[0]].join(';')}/>
         <animate attributeName="cy" dur="6.8s" fill="freeze" keyTimes={SIGNATURE_TIMES} values={[mark.opening[1],mark.opening[1],103,103,mark.name[1],mark.name[1],mark.signature[1],mark.signature[1]].join(';')}/>
         <animate attributeName="opacity" dur="6.8s" fill="freeze" keyTimes={SIGNATURE_TIMES} values={[+mark.visibleOpening,+mark.visibleOpening,0,0,+mark.visibleEnd,+mark.visibleEnd,+mark.visibleEnd,+mark.visibleEnd].join(';')}/>
        </>}
       </circle>)}
       <g opacity="0">
        <path d="M233 103 H349" strokeWidth="1.5"/>
        {play>0&&<animate attributeName="opacity" dur="6.8s" fill="freeze" keyTimes="0;.26;.39;.50;.65;1" values="0;0;1;1;0;0"/>}
       </g>
       {SIGNATURE_CONNECTIONS.map((d,i)=><path key={i} d={d} strokeWidth="1.6" opacity="0">{play>0&&<animate attributeName="opacity" dur="6.8s" fill="freeze" keyTimes="0;.80;.94;1" values="0;0;1;1"/>}</path>)}
       <path d="M85 157 Q278 144 552 151" strokeWidth="1.6" pathLength="1" strokeDasharray="1" strokeDashoffset="1">{play>0&&<animate attributeName="stroke-dashoffset" dur="6.8s" fill="freeze" keyTimes="0;.8;.96;1" values="1;1;0;0"/>}</path>
      </g>
     </svg>
     <div className={styles.reduced}><span lang="en">Make work <em className={styles.fun}>fun</em> again.</span><span className={styles.nameStill}>Marius Fahrländer</span></div>
     <p className={styles.signed}>Marius Fahrländer <span aria-hidden="true">·</span> SAIMÔR</p>
    </div>
    <button type="button" className={styles.button} onClick={()=>setPlay(n=>n+1)}>{de?'Verwandlung ansehen':'Watch the transformation'}</button>
   </div>
  </section>
 );
}
