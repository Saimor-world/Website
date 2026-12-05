import Image from 'next/image';
import { MoraGlitter, MoraLight } from './MoraLight';
import styles from './MoraWorld.module.css';

/**
 * MÔRA in der Welt des Erdaufgangs: dasselbe Morgenlicht, derselbe Fluss,
 * MÔRA geht als Leuchtstein über dem Horizont auf und spiegelt sich im Wasser.
 * Wird in jedem Bildrahmen von MÔRA verwendet (Startseite, /mora).
 */
export default function MoraWorld({ uid, sizes, priority = false }: { uid: string; sizes: string; priority?: boolean }) {
  return (
    <span className={styles.world} aria-hidden="true">
      <Image className={styles.river} src="/brand/evolution/world-daybreak.webp" alt="" fill sizes={sizes} priority={priority} />
      <span className={styles.sunrise} />
      <MoraGlitter className={styles.glitter} />
      <span className={styles.orb}>
        <MoraLight uid={uid} orbit />
      </span>
    </span>
  );
}
