import JadePresence from './JadePresence';
import styles from './TwinAtlas.module.css';
export default function TwinAtlas({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 return <figure className={styles.atlas} data-testid="hero-orbits" aria-label={de?'Vision eines verbundenen Unternehmens':'Vision of a connected company'}>
  <div className={styles.presence}><JadePresence size={208} decorative/></div>
  <figcaption><span className={styles.index}>01 / MÔRA</span><strong>{de?'Ein Gefühl für das Ganze.':'A sense of the whole.'}</strong><span>{de?'Die Intelligenz deiner Arbeitswelt.':'The intelligence of your world of work.'}</span></figcaption>
 </figure>;
}