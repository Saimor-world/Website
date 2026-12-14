import Image from 'next/image';
import { MoraLight } from './MoraLight';
import styles from './MoraWorld.module.css';

/**
 * Die Flusslandschaft aus dem Erdaufgang.
 * scene "dawn": MÔRA ist das Aufgangslicht selbst – klein am Horizont, ihr Schein färbt Himmel und Wasser.
 * scene "plain": der Fluss bleibt rein, ohne Stein und ohne Spiegelung (MÔRA sitzt daneben, am Papier).
 */
export default function MoraWorld({
  sizes,
  priority = false,
  scene = 'dawn',
}: {
  uid?: string;
  sizes: string;
  priority?: boolean;
  scene?: 'dawn' | 'plain';
}) {
  return (
    <span className={styles.world} data-mora-scene={scene} aria-hidden="true">
      <Image className={styles.river} src={scene === 'plain' ? '/brand/evolution/river-valley.webp' : '/brand/evolution/world-daybreak.webp'} unoptimized={scene === 'plain'} alt="" fill sizes={sizes} priority={priority} />
      {scene === 'dawn' ? (
        <>
          <span className={styles.tint} />
          <span className={styles.path} />
          <span className={styles.orb}>
            <MoraLight tone="soft" priority={priority} />
          </span>
        </>
      ) : (
        <span className={styles.cleanEdge} />
      )}
    </span>
  );
}
