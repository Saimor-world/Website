import type { CSSProperties } from 'react';

/**
 * MÔRA als Licht: derselbe Stein wie im OS (Jade, feine Goldfassung, Adern),
 * hier von innen leuchtend und im Licht des Erdaufgangs gezeichnet.
 * Reines SVG, keine Fotografie. Einmal gezeichnet, überall verwendet.
 */
export function MoraLight({ uid, orbit = false, className, style }: { uid: string; orbit?: boolean; className?: string; style?: CSSProperties }) {
  const c = 100;
  const r = 62;
  return (
    <svg viewBox="0 0 200 200" overflow="visible" aria-hidden="true" focusable="false" className={className} style={style}>
      <defs>
        <radialGradient id={`${uid}-body`} cx="50%" cy="54%" r="56%">
          <stop offset="0" stopColor="#ecfdee" />
          <stop offset=".3" stopColor="#93e3bb" />
          <stop offset=".62" stopColor="#36a784" />
          <stop offset=".88" stopColor="#1b7761" />
          <stop offset="1" stopColor="#14604d" />
        </radialGradient>
        <radialGradient id={`${uid}-limb`} cx="42%" cy="40%" r="62%">
          <stop offset=".6" stopColor="#211927" stopOpacity="0" />
          <stop offset="1" stopColor="#211927" stopOpacity=".34" />
        </radialGradient>
        <radialGradient id={`${uid}-bounce`} cx="64%" cy="98%" r="60%">
          <stop offset="0" stopColor="#ffcfb4" stopOpacity=".62" />
          <stop offset="1" stopColor="#ffcfb4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c9fbe0" stopOpacity=".6" />
          <stop offset=".4" stopColor="#ffd9bd" stopOpacity=".26" />
          <stop offset="1" stopColor="#ffd9bd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c9" />
          <stop offset=".5" stopColor="#efd08a" />
          <stop offset="1" stopColor="#bf9442" />
        </linearGradient>
        <filter id={`${uid}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <clipPath id={`${uid}-clip`}>
          <circle cx={c} cy={c} r={r} />
        </clipPath>
      </defs>
      <circle cx={c} cy={c} r={r * 2.5} fill={`url(#${uid}-halo)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        <circle cx={c} cy={c} r={r} fill={`url(#${uid}-body)`} />
        <circle cx={c} cy={c} r={r} fill={`url(#${uid}-limb)`} />
        <circle cx={c} cy={c} r={r} fill={`url(#${uid}-bounce)`} />
        <g fill="none" stroke="#f1fff4" strokeLinecap="round" opacity=".34">
          <path d="M62 112 C74 96 80 104 92 88 S112 78 124 64" strokeWidth="1.3" />
          <path d="M92 88 C98 98 106 100 112 112 S126 126 138 120" strokeWidth=".9" />
          <path d="M74 132 C84 126 92 132 102 124" strokeWidth=".8" />
          <path d="M112 78 C118 84 124 82 130 90" strokeWidth=".8" />
        </g>
        <ellipse cx="78" cy="68" rx="20" ry="9" fill="#fff" opacity=".42" transform="rotate(-30 78 68)" filter={`url(#${uid}-soft)`} />
      </g>
      <circle cx={c} cy={c} r={r + 2.5} fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2" />
      <circle cx={c} cy={c} r={r + 7.5} fill="none" stroke="#efd08a" strokeOpacity=".4" strokeWidth=".8" strokeDasharray="1.5 5" strokeLinecap="round" />
      {orbit ? (
        <g transform={`rotate(-23 ${c} ${c})`}>
          <ellipse cx={c} cy={c} rx={r * 1.55} ry={r * 1.04} fill="none" stroke="#efd08a" strokeOpacity=".55" strokeWidth="1" />
          <circle cx={c + r * 1.55} cy={c} r="2.4" fill="#fff2cf" />
        </g>
      ) : null}
    </svg>
  );
}

/** Spiegelung auf dem Wasser: Licht in kurzen, gebrochenen Strichen wie auf einem Fluss. */
const STREAKS: Array<[number, number, number, number]> = [
  // x, y, Länge, Deckkraft
  [100, 6, 84, 0.62], [78, 17, 36, 0.5], [124, 19, 44, 0.46],
  [96, 31, 62, 0.46], [118, 43, 30, 0.34], [84, 47, 38, 0.34],
  [102, 62, 46, 0.26], [92, 80, 28, 0.18], [108, 98, 20, 0.12],
];
export function MoraGlitter({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 110" aria-hidden="true" focusable="false" className={className} preserveAspectRatio="xMidYMin meet">
      <defs>
        <linearGradient id="mora-streak-j" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#c8f7de" stopOpacity="0" />
          <stop offset=".5" stopColor="#c8f7de" />
          <stop offset="1" stopColor="#c8f7de" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mora-streak-g" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffe6bd" stopOpacity="0" />
          <stop offset=".5" stopColor="#ffe6bd" />
          <stop offset="1" stopColor="#ffe6bd" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="mora-glow" cx="50%" cy="0%" r="75%">
          <stop offset="0" stopColor="#d6fbe6" stopOpacity=".5" />
          <stop offset=".5" stopColor="#ffd9bd" stopOpacity=".22" />
          <stop offset="1" stopColor="#ffd9bd" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="0" rx="78" ry="108" fill="url(#mora-glow)" />
      {STREAKS.map(([x, y, len, o], i) => (
        <ellipse key={i} cx={x} cy={y} rx={len * 0.62} ry={1.3 + (i % 3) * 0.35} fill={i % 3 === 0 ? 'url(#mora-streak-j)' : 'url(#mora-streak-g)'} opacity={Math.min(1, o * 1.5)} />
      ))}
    </svg>
  );
}
