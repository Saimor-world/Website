'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { usePublicLocale } from '@/lib/use-public-locale';
import Navbar from './Navbar';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import ScrollProgress from './ScrollProgress';
import RetroRun from './RetroRun';
import { getAchievementManager } from '@/lib/achievements';
import DesktopDiscoveries from './DesktopDiscoveries';
import ScrollAmbient from './ScrollAmbient';
import './PublicMobile.css';
import './EditorialPublic.css';

const unlockRetro = () => { getAchievementManager().unlock('konami'); };

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = usePublicLocale();
  const isYori = pathname === '/yori' || pathname === '/en/yori';
  const isClientWorld = pathname?.startsWith('/world/');
  // Owner console (login, chat, finance, …) is its own surface. Marketing
  // chrome (global nav / footer) overlaps sticky owner headers on desktop
  // (~1024px) and pulls the operator out of the room — same rationale as YORI.
  const isOwnerSurface = Boolean(pathname?.startsWith('/owner'));
  const isEncounter = pathname === '/mora/deep-view' || pathname === '/en/mora/deep-view';
  const editorial = /^(?:\/mora|\/studio|\/en\/(?:mora|studio|about|contact|trust|entry|legal)|\/de\/(?:ueber|kontakt|trust|einstieg|rechtliches))(?:\/|$)/.test(pathname ?? '') &&
    !(pathname ?? '').includes('/deep-view') && !(pathname ?? '').includes('/analog-affect') && !(pathname ?? '').includes('/leaderboard');
  // Domain-Markt und Vollmacht sehen aus wie das Schaufenster /xyz, ohne Kopf und Fuß der Website.
  const isXyz = /^\/(?:markt|vollmacht|agentpolicy|cosigners|belege)(?:\/|$)/.test(pathname ?? '');
  const isImmersive = isXyz || isYori || isClientWorld || isOwnerSurface || isEncounter;
  const isOsRoom = pathname === '/de/os' || pathname === '/en/os';

  useEffect(() => {
    if (isClientWorld || isOwnerSurface) return;
    const previous = document.documentElement.lang;
    document.documentElement.lang = locale;
    document.documentElement.dataset.publicReady = 'true';
    return () => {
      document.documentElement.lang = previous;
      delete document.documentElement.dataset.publicReady;
    };
  }, [locale, isClientWorld, isOwnerSurface]);

  // Immersive surfaces render without public-site chrome.
  // Sound lives in the navbar on public pages so it never overlays content.
  // Deep View / YORI keep a compact header-band control instead.
  return (
    <>
      {(isEncounter || isYori) && <RetroRun onUnlock={unlockRetro} />}
      {isEncounter ? <ScrollAmbient locale={locale} /> : null}
      {isImmersive ? isEncounter || isYori ? <div data-public-site data-editorial-shell={isYori ? 'yori' : undefined}>{children}{isYori ? <Footer locale={locale} /> : null}</div> : children : <div data-public-site data-editorial-shell={editorial ? 'subpage' : undefined}>
      <DesktopDiscoveries />
      <CommandPalette />
      <ScrollProgress />
      <Navbar locale={locale} />
      {children}
      {isOsRoom ? null : <Footer locale={locale} />}
    </div>}
    </>
  );
}
