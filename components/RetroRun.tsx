'use client';
import {useEffect, useState} from 'react';
import {usePathname} from 'next/navigation';
import './retro-run.css';

const key = 'saimor-retro-71';
const sequence = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
type Run = {end:number; xrp:boolean};
function save(run:Run|null) {
  try {
    if(run) sessionStorage.setItem(key,JSON.stringify(run));
    else sessionStorage.removeItem(key);
  } catch { /* Continue without storage in private mode. */ }
}

export default function RetroRun({onUnlock}:{onUnlock:()=>void}) {
  const path=usePathname() || '/de';
  const de=!path.startsWith('/en');
  const [run,setRun]=useState<Run|null>(null);
  const [seconds,setSeconds]=useState(71);
  function stop(){save(null);setRun(null)}
  useEffect(()=>{
    try {
      const session=JSON.parse(sessionStorage.getItem(key)||'null');
      if(session && session.end>Date.now() && session.end<=Date.now()+71000 && typeof session.xrp==='boolean'){
        setSeconds(Math.ceil((session.end-Date.now())/1000));setRun(session);
      }else save(null);
    } catch { save(null) }
  },[]);
  useEffect(()=>{
    let keys:string[]=[];
    const handle=(event:KeyboardEvent)=>{
      if(event.repeat)return;
      if(event.key==='Escape'){stop();keys=[];return}
      if(event.ctrlKey||event.metaKey||event.altKey||(event.target instanceof HTMLElement &&
        (event.target.isContentEditable||event.target.closest('input,textarea,select,[role=textbox]')))){keys=[];return}
      keys.push(event.key.length===1?event.key.toLowerCase():event.key);
      while(keys.length && !keys.every((v,i)=>v===sequence[i]))keys.shift();
      if(keys.length!==sequence.length)return;
      keys=[];
      const next={end:Date.now()+71000,xrp:false};
      save(next);setRun(next);setSeconds(71);onUnlock();
    };
    window.addEventListener('keydown',handle);
    return ()=>window.removeEventListener('keydown',handle);
  },[path,onUnlock]);
  useEffect(()=>{
    if(!run)return;
    const tick=()=>{
      const left=Math.ceil((run.end-Date.now())/1000);
      if(left<=0)stop();else setSeconds(left);
    };
    document.documentElement.dataset.retro='71';
    tick();
    const timer=window.setInterval(tick,250);
    document.addEventListener('visibilitychange',tick);
    return ()=>{
      delete document.documentElement.dataset.retro;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange',tick);
    };
  },[path,run]);
  if(!run)return null;
  return <aside className="retro-run" aria-label={de?'Retro-Modus':'Retro mode'}>
    <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}><defs>
      <filter id="retro-palette" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues=".05 .16 .30 .56 .78 .98 1"/>
          <feFuncG type="discrete" tableValues=".02 .08 .17 .36 .62 .84 1"/>
          <feFuncB type="discrete" tableValues=".18 .38 .55 .7 .83 .93 .98"/>
        </feComponentTransfer>
      </filter>
    </defs></svg>
    <svg width="30" height="26" viewBox="0 0 15 13" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#66ffd6" d="M6 0h3v2h2v2h2v2h2v5h-2V9h-2v2H4V9H2v2H0V6h2V4h2V2h2z"/>
      <path fill="#2b1143" d="M4 5h2v3H4zm5 0h2v3H9z"/><path fill="#fd68b6" d="M3 11h2v2H3zm7 0h2v2h-2z"/>
    </svg>
    <strong>SAIMÔR ’86</strong>
    <time role="timer">{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</time>
    <button type="button" className="retro-xrp" aria-label={de?'XRP entdecken':'Discover XRP'} aria-pressed={run.xrp}
      onClick={()=>{
        const next={...run,xrp:!run.xrp};
        save(next);setRun(next);
      }}>
      <svg width="26" height="22" viewBox="0 0 32 26" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="3.5" d="M2 2l9 8q5 4 10 0l9-8M2 24l9-8q5-4 10 0l9 8"/>
      </svg>
      {run.xrp && <b>XRP · 589</b>}
    </button>
    <button type="button" onClick={stop} aria-label={de?'Retro-Modus beenden':'Exit retro mode'}>ESC ×</button>
    <i aria-hidden style={{width:seconds/71*100+'%'}}/>
  </aside>
}
