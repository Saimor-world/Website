'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './SystemWorldHome.module.css';

export const HERO_MOTION_KEY = 'saimor-hero-motion';
const HeroPaused = createContext(false);
const HeroToggle = createContext<{ toggle: () => void; label: string; play: string } | null>(null);
/** True while the visitor paused hero motion (or starts with reduced motion and has not chosen to play). */
export const useHeroPaused = () => useContext(HeroPaused);

/**
 * The hero section with a real pause control. `data-paused` freezes every hero animation in CSS.
 * A stored choice wins; otherwise reduced-motion visitors start paused and may choose to play.
 */
export default function HeroMotionStage({ locale, className, labelledBy, children, controlInside = false }: {
  locale: 'de' | 'en'; className: string; labelledBy: string; children: ReactNode;
  /** The page places the control itself (HeroMotionToggle) next to what moves, instead of the hero corner. */
  controlInside?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const [chosen, setChosen] = useState(false);
  useEffect(() => {
    let stored: string | null = null;
    try { stored = window.localStorage.getItem(HERO_MOTION_KEY); } catch {}
    if (stored === 'paused' || stored === 'playing') { setPaused(stored === 'paused'); setChosen(true); return; }
    setPaused(Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));
  }, []);
  const toggle = () => {
    const next = !paused;
    setPaused(next); setChosen(true);
    try { window.localStorage.setItem(HERO_MOTION_KEY, next ? 'paused' : 'playing'); } catch {}
  };
  const label = locale === 'de' ? 'Bewegung pausieren' : 'Pause motion';
  return <section className={className} aria-labelledby={labelledBy} data-paused={paused} data-motion={chosen && !paused ? 'play' : undefined}>
    {controlInside ? null : <button type="button" className={styles.motionControl} aria-pressed={paused} onClick={toggle}>
      {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      <span className={styles.motionText}>{label}</span>
    </button>}
    <HeroToggle.Provider value={{ toggle, label, play: locale === 'de' ? 'Abspielen' : 'Play' }}><HeroPaused.Provider value={paused}>{children}</HeroPaused.Provider></HeroToggle.Provider>
  </section>;
}

/** The pause control, placed by the page right beside the motion it stops; the visible word says what it does. */
export function HeroMotionToggle({ className, textClassName }: { className?: string; textClassName?: string }) {
  const paused = useContext(HeroPaused);
  const ctx = useContext(HeroToggle);
  if (!ctx) return null;
  return <button type="button" className={className} aria-pressed={paused} onClick={ctx.toggle} aria-label={ctx.label}>
    {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
    <span className={textClassName} aria-hidden="true">{paused ? ctx.play : 'Pause'}</span>
  </button>;
}
