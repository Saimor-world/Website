import Image from 'next/image';
import { MoraLight } from './MoraLight';
import styles from './MoraWorld.module.css';

/**
 * MÔRA in der Welt des Erdaufgangs: derselbe Fluss, dasselbe Morgenlicht.
 * Der Leuchtstein geht über dem Horizont auf und wirft ein weiches Spiegelbild ins Wasser.
 */
export default function MoraWorld({ sizes, priority = false }: { uid?: string; sizes: string; priority?: boolean }) {
  return (
    <span className={styles.world} aria-hidden="true">
      <Image className={styles.river} src="/brand/evolution/world-daybreak.webp" alt="" fill sizes={sizes} priority={priority} />
      <span className={styles.sunrise} />
      <span className={styles.reflection}>
        <Image src="/brand/worlds/mora-jade-reflection.webp" alt="" width={540} height={640} sizes={sizes} />
      </span>
      <span className={styles.orb}>
        <MoraLight orbit priority={priority} />
      </span>
    </span>
  );
}
