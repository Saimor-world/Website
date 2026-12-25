'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import styles from './YoriHousePreview.module.css';

type Room = 0 | 1 | 2;
const ART = ['ink-yori-desk', 'ink-yori-print', 'ink-yori-ledger'];
const FRAMES = ['ink-dawn', 'ink-river', 'world-daybreak'];
const PROJECT_NAME = 'Nordlicht · Reel 04';
const text = {
  de: {
    title:'Ein Auftrag, drei Räume.', rooms:['Schreibtisch','Werkstatt','Cash'], roomHeadings:['Briefing','Storyboard','Abrechnung'],
    disclaimer:'Interaktives Beispiel · nichts wird versendet.',
    roomHint:['Ein neues Briefing ist eingegangen.', 'Das Storyboard wartet auf deine Entscheidung.', 'Der Rechnungsentwurf hängt von der Freigabe ab.'],
    paper:['Briefing öffnen','Storyboard öffnen','Rechnungsentwurf öffnen'],
    briefing:'20 Sekunden. Auftakt im Wald, dann Fluss und Erdaufgang.',
    boards:['Auftakt','Fluss','Erdaufgang'],
    workshop:'In die Werkstatt', approve:'Storyboard freigeben', done:'Storyboard freigegeben',
    cash:'Entwurf im Cash-Raum ansehen', wait:'Noch nicht bereit: Die Freigabe fehlt.',
    invoice:'Rechnungsentwurf bereit', invoiceNote:'Nicht versendet', invoiceFields:[['Leistung','Storyboard und Schnittkonzept'],['Honorar','Noch offen']],
    reset:'Beispiel zurücksetzen',
  },
  en: {
    title:'One job, three rooms.', rooms:['Desk','Workshop','Cash'], roomHeadings:['Brief','Storyboard','Billing'],
    disclaimer:'Interactive example · nothing is sent.',
    roomHint:['A new brief has arrived.', 'The storyboard is ready for your decision.', 'The invoice draft depends on approval.'],
    paper:['Open the brief','Open the storyboard','Open the invoice draft'],
    briefing:'20 seconds. First the forest, then the river and Earthrise.',
    boards:['Opening','River','Earthrise'],
    workshop:'Go to the workshop', approve:'Approve the storyboard', done:'Storyboard approved',
    cash:'View the draft in the cash room', wait:'Not ready yet: the storyboard is awaiting approval.',
    invoice:'Invoice draft ready', invoiceNote:'Not sent', invoiceFields:[['Service','Storyboard and edit concept'],['Fee','Not yet set']],
    reset:'Reset example',
  },
};
export default function YoriHousePreview({locale}:{locale:'de'|'en'}){
  const c=text[locale];
  const [room,setRoom]=useState<Room>(0);
  const [open,setOpen]=useState(false);
  const [approved,setApproved]=useState(false);
  const [openedBrief,setOpenedBrief]=useState(false);
  const [reviewed,setReviewed]=useState(false);
  const [frame,setFrame]=useState(0);
  const target=useRef<'object'|'invoice'|'continue'|null>(null);
  const objectButton=useRef<HTMLButtonElement>(null);
  const invoiceStatus=useRef<HTMLParagraphElement>(null);
  const continueButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!target.current)return;
    const element=target.current==='object'?objectButton.current:target.current==='invoice'?invoiceStatus.current:continueButton.current;
    element?.focus({preventScroll:true});
    target.current=null;
  },[room,approved,open]);
  function visit(next:Room, focus=false){
    target.current=focus?'object':null;
    setOpen(false);
    setRoom(next);
  }
  function show(){
    if(room===0)setOpenedBrief(true);
    if(room===1)setReviewed(true);
    setOpen(true);
  }
  function reset(){
    visit(0,true);setFrame(0);setApproved(false);setOpenedBrief(false);setReviewed(false);
  }
  return <section id="yori-house-stage" data-yori-workflow className={styles.stage} aria-labelledby="yori-stage-title">
    <header className={styles.heading}>
      <div><h2 id="yori-stage-title">{c.title}</h2><p>{c.disclaimer}</p><p data-yori-project>{PROJECT_NAME}</p></div>
      {(openedBrief||reviewed||approved)&&<button type="button" className={styles.reset} onClick={reset}><RotateCcw size={14} aria-hidden />{c.reset}</button>}
    </header>
    <div className={styles.rooms} role="group" aria-label={locale==='de'?'Räume':'Rooms'}>
      {c.rooms.map((label,i)=><button type="button" key={label} aria-pressed={i===room} onClick={()=>visit(i as Room)}>{label}</button>)}
    </div>
    <div className={styles.sheet}>
      <div className={styles.scene}>
        {/* Plain local raster, stable 16:10 framing keeps hotspots aligned in all viewports. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={'/brand/evolution/'+ART[room]+'.webp'} alt="" loading="lazy" decoding="async" />
        <button ref={objectButton} type="button" onClick={show} aria-expanded={open} aria-controls="yori-work-note" className={styles.hotspot} data-room={room}>
          <span>{c.paper[room]}</span><ArrowRight size={16} aria-hidden />
        </button>
      </div>
      <div id="yori-work-note" className={styles.note}>
        <h3 className={styles.project}>{c.roomHeadings[room]}</h3>
        {!open&&<p>{c.roomHint[room]}</p>}
        <div aria-live="polite">
          {approved&&room!==2&&<p className={styles.status}><Check size={17} aria-hidden />{c.done}</p>}
          {room===0&&open&&<p>{c.briefing}</p>}
          {room===2&&open&&<>{approved?<><p ref={invoiceStatus} tabIndex={-1} className={styles.status}><Check size={17} aria-hidden />{c.invoice}</p><dl className={styles.invoice}>{c.invoiceFields.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className={styles.unposted}>{c.invoiceNote}</p></>:<p>{c.wait}</p>}</>}
        </div>
        {room===1&&open&&<div className={styles.storyboard}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={'/brand/evolution/'+FRAMES[frame]+'.webp'} alt={c.boards[frame]} />
          <div className={styles.frames} role="group" aria-label={locale==='de'?'Storyboard-Bilder':'Storyboard frames'}>
            {c.boards.map((name,i)=><button type="button" key={name} onClick={()=>setFrame(i)} aria-pressed={frame===i}>{name}</button>)}
          </div>
        </div>}
        {room===0&&open&&<button type="button" className={styles.action} onClick={()=>visit(1,true)}>{c.workshop}<ArrowRight size={16} aria-hidden /></button>}
        {room===1&&open&&!approved&&<button type="button" className={styles.action} onClick={()=>{target.current='continue';setApproved(true);}}>{c.approve}<Check size={16} aria-hidden /></button>}
        {room===1&&approved&&<button ref={continueButton} type="button" className={styles.action} onClick={()=>{visit(2);target.current='invoice';setOpen(true);}}>{c.cash}<ArrowRight size={16} aria-hidden /></button>}
        {room===2&&open&&!approved&&<button type="button" className={styles.action} onClick={()=>visit(1,true)}>{c.workshop}<ArrowRight size={16} aria-hidden /></button>}
      </div>
    </div>
  </section>;
}
