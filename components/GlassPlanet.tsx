import type { CSSProperties } from 'react';
import { UsersRound, Network, Workflow, Clock3, ShieldCheck } from 'lucide-react';
import styles from './GlassPlanet.module.css';
export type GlassBiome='forest'|'water'|'earth'|'light'|'stone';
export const TINT:Record<GlassBiome,string>={forest:'193,181,235',water:'244,174,197',earth:'180,228,204',light:'246,216,169',stone:'184,199,223'};
const glyph={forest:Network,water:Workflow,earth:UsersRound,light:Clock3,stone:ShieldCheck};
export default function GlassPlanet({biome,size,still=false,className,style}:{biome:GlassBiome;size:number;still?:boolean;className?:string;style?:CSSProperties}){
 const Icon=glyph[biome];
 return <span className={styles.planet+(className?' '+className:'')} data-glass={biome} data-still={still} aria-hidden="true" style={{...style,'--d':size+'px','--tint':TINT[biome]} as CSSProperties}>
  <span className={styles.frame}/><Icon size={Math.max(14,size*.48)} strokeWidth={1.35} className={styles.glyph}/>
 </span>;
}