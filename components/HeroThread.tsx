'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroThread.module.css';

/**
 * Der goldene Faden: läuft von MÔRA (Hero) am rechten Rand nach unten und
 * zeichnet sich beim Scrollen weiter, bis zur MÔRA-Kugel im ersten hellen Abschnitt.
 * Rein dekorativ, ohne Daten; mit „weniger Bewegung“ steht er vollständig da.
 */
type Geometry = { d: string; length: number; width: number; height: number; startY: number; endY: number; heroBottom: number };

export default function HeroThread({ orbSelector, endSelector, heroSelector }: { orbSelector: string; endSelector: string; heroSelector: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const bead = useRef<SVGCircleElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [still, setStill] = useState(false);
  const [drawn, setDrawn] = useState(0);

  useEffect(() => {
    const root = svg.current?.parentElement;
    if (!root) return;
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setStill(preference?.matches ?? false);
    updatePreference();
    preference?.addEventListener?.('change', updatePreference);

    const measure = () => {
      const orb = document.querySelector(orbSelector);
      const end = document.querySelector(endSelector);
      const hero = document.querySelector(heroSelector);
      if (!orb || !end || !hero || !path.current) return;
      const base = root.getBoundingClientRect();
      const o = orb.getBoundingClientRect();
      const e = end.getBoundingClientRect();
      const h = hero.getBoundingClientRect();
      const width = Math.min(base.width, document.documentElement.clientWidth);
      const cx = o.left - base.left + o.width / 2;
      const actionsBottom = orb.parentElement?.getBoundingClientRect().bottom ?? o.bottom;
      // On narrow screens the contact link wraps below the first action.
      const startY = Math.max(o.top + o.height * 0.5 + Math.min(o.width * 0.55, 40), actionsBottom + 14) - base.top;
      const edge = Math.max(13, Math.min(30, width * 0.02));
      const ex = width - edge;
      const endY = e.top - base.top + e.height * 0.52;
      const drop = Math.min(210, Math.max(120, (h.bottom - base.top - startY) * 0.5));
      const d = `M ${cx} ${startY} C ${cx} ${startY + drop * 0.55} ${ex} ${startY + drop * 0.3} ${ex} ${startY + drop} L ${ex} ${endY}`;
      path.current.setAttribute('d', d);
      const length = path.current.getTotalLength?.() ?? 0;
      setGeo({ d, length, width, height: endY + 30, startY, endY, heroBottom: h.bottom - base.top });
    };

    measure();
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    ro?.observe(root);
    const actions = document.querySelector(orbSelector)?.parentElement;
    if (actions) ro?.observe(actions);
    window.addEventListener('resize', measure);
    const late = window.setTimeout(measure, 600); // Bilder/Fonts verschieben Abschnitte
    return () => { preference?.removeEventListener?.('change', updatePreference); ro?.disconnect(); window.removeEventListener('resize', measure); window.clearTimeout(late); };
  }, [orbSelector, endSelector, heroSelector]);

  useEffect(() => {
    if (!geo || !geo.length) return;
    if (still) { setDrawn(geo.length); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = svg.current?.parentElement;
      if (!root) return;
      const top = root.getBoundingClientRect().top;
      const tip = -top + window.innerHeight * 0.78; // Spitze ~ unteres Viertel des Bildschirms
      const t = Math.min(1, Math.max(0, (tip - geo.startY) / (geo.endY - geo.startY)));
      // Beim Laden ist der Hero-Teil schon sichtbar angelegt, danach läuft die Linie mit dem Scrollen.
      setDrawn(geo.length * Math.max(t, Math.min(0.14, 140 / (geo.endY - geo.startY))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => { document.removeEventListener('scroll', onScroll, true); if (frame) cancelAnimationFrame(frame); };
  }, [geo, still]);

  useEffect(() => {
    if (!geo || !path.current || !bead.current || !geo.length) return;
    const point = path.current.getPointAtLength(Math.min(drawn, geo.length));
    bead.current.setAttribute('cx', String(point.x));
    bead.current.setAttribute('cy', String(point.y));
  }, [drawn, geo]);

  const length = geo?.length ?? 0;
  return (
    <svg ref={svg} className={styles.thread} data-still={still || undefined} aria-hidden="true" focusable="false"
      width={geo?.width ?? 0} height={geo?.height ?? 0} viewBox={`0 0 ${geo?.width ?? 1} ${geo?.height ?? 1}`}>
      <defs>
        <linearGradient id="threadGold" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={geo?.startY ?? 0} y2={(geo?.heroBottom ?? 600) + 140}>
          <stop offset="0" stopColor="#f6dc9c" />
          <stop offset="1" stopColor="#c9964a" />
        </linearGradient>
      </defs>
      <path ref={path} className={styles.line} fill="none" stroke="url(#threadGold)" strokeWidth="1.5" strokeLinecap="round"
        strokeDasharray={length || undefined} strokeDashoffset={length ? length - drawn : undefined} style={{ opacity: length ? 1 : 0 }} />
      <circle ref={bead} className={styles.bead} r="3" style={{ opacity: length && !still ? 1 : 0 }} />
      {geo && still ? <circle className={styles.endpoint} r="3" cx={geo.width - Math.max(13, Math.min(30, geo.width * 0.02))} cy={geo.endY} /> : null}
    </svg>
  );
}
