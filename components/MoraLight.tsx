import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './MoraLight.module.css';

/**
 * MÔRA als dasselbe Wesen wie im OS: der Leuchtstein aus jade-light
 * (auf die Kugel geschnitten, ohne den dunklen Rand), mit feiner Goldfassung
 * und warmem Randlicht aus dem Erdaufgang.
 *
 * tone "calm" – der Stein als ruhige Gestalt (am Papier, mit Fassung).
 * tone "soft" – der Stein als Licht: weiche Kante, goldgrünes Bloom, keine harte Fassung.
 */
export function MoraLight({
  orbit = false,
  tone = 'calm',
  className,
  style,
  priority = false,
  sizes = '(max-width: 760px) 96px, 144px',
}: {
  orbit?: boolean;
  tone?: 'calm' | 'soft';
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <span className={`${styles.light} ${tone === 'soft' ? styles.soft : ''} ${className ?? ''}`} style={style} data-mora-tone={tone}>
      <span className={styles.bloom} aria-hidden="true" />
      {orbit ? (
        <svg className={styles.orbit} viewBox="0 0 200 200" overflow="visible" aria-hidden="true" focusable="false">
          <g transform="rotate(-23 100 100)">
            <ellipse cx="100" cy="100" rx="155" ry="104" fill="none" stroke="#efd08a" strokeOpacity=".55" strokeWidth="1" />
            <circle cx="255" cy="100" r="2.2" fill="#fff2cf" />
          </g>
        </svg>
      ) : null}
      <span className={styles.setting}>
        <Image
          className={styles.stone}
          src="/brand/worlds/mora-jade-light.webp"
          alt=""
          width={512}
          height={512}
          sizes={sizes}
          priority={priority}
          draggable={false}
        />
        <span className={styles.rim} aria-hidden="true" />
        <span className={styles.gold} aria-hidden="true" />
      </span>
    </span>
  );
}
