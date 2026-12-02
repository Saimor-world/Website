'use client';

import BrandSigil from './BrandSigil';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ResponsiveDetails from './ResponsiveDetails';
import ShareButton from '@/components/ShareButton';

type Locale = 'de' | 'en';
type SystemStatus = 'checking' | 'available' | 'limited' | 'unknown';

export default function Footer({ locale }: { locale: Locale }) {
  const [year, setYear] = useState('2026');
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('checking');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetch('/api/health', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        const payload = (await response.json().catch(() => null)) as { ok?: boolean } | null;
        if (!active) return;
        setSystemStatus(response.ok && payload?.ok === true ? 'available' : 'limited');
      })
      .catch((error: unknown) => {
        if (!active || (error instanceof DOMException && error.name === 'AbortError')) return;
        setSystemStatus('unknown');
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const c = locale === 'de'
    ? {
        system: 'Arbeitswelten', overview: 'Übersicht', about: 'Über uns', studio: 'Studio', entry: 'Entry', access: 'Zugang', legal: 'Rechtliches',
        trust: 'Sicherheit', imprint: 'Impressum', privacy: 'Datenschutz', terms: 'AGB', refund: 'Widerruf',
        tagline: 'Klarheit im Wandel. Mehr Raum für das, was Menschen gerne tun.',
        status: {
          checking: 'Status wird geprüft',
          available: 'Website erreichbar',
          limited: 'Website eingeschränkt',
          unknown: 'Status unbekannt',
        },
      }
    : {
        system: 'Work worlds', overview: 'Overview', about: 'About', studio: 'Studio', entry: 'Entry', access: 'Access', legal: 'Legal',
        trust: 'Security', imprint: 'Imprint', privacy: 'Privacy', terms: 'Terms', refund: 'Refund',
        tagline: 'Clarity through change. More room for the work people love.',
        status: {
          checking: 'Checking website status',
          available: 'Website available',
          limited: 'Website limited',
          unknown: 'Status unknown',
        },
      };

  const homeHref = `/${locale}`;
  const securityHref = locale === 'de' ? '/de/einstieg/security-check' : '/en/entry/security-check';
  const moraHref = locale === 'de' ? '/mora' : '/en/mora';
  const legal = {
    trust: locale === 'de' ? '/de/trust' : '/en/trust',
    imprint: locale === 'de' ? '/de/rechtliches/impressum' : '/en/legal/imprint',
    privacy: locale === 'de' ? '/de/rechtliches/datenschutz' : '/en/legal/privacy',
    terms: locale === 'de' ? '/de/rechtliches/agb' : '/en/legal/terms',
    refund: locale === 'de' ? '/de/rechtliches/widerruf' : '/en/legal/refund',
  };

  const dotClass = systemStatus === 'available'
    ? 'bg-[#7fd4c1] shadow-[0_0_12px_rgba(127,212,193,.7)]'
    : systemStatus === 'limited'
      ? 'bg-amber-300'
      : 'bg-[#52685b]/40';

  return (
    <footer data-public-footer className="relative border-t border-[#254638]/20 bg-[#f8f5ed] px-5 pb-8 pt-14 text-[#254638] sm:px-8 lg:px-10 border-[#aa905d]/30">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,#e9dff2,transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div data-footer-grid className="grid gap-10 border-b border-[#254638]/20 pb-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div data-footer-brand>
            <Link href={homeHref} className="inline-flex items-center gap-3">
              <span className="block h-20 w-20 shrink-0"><BrandSigil /></span>
              <span>
                <span className="block font-sans text-3xl font-semibold tracking-[.10em] leading-none text-[#254638]">SAIMÔR</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-base leading-7 text-[#52685b]">{c.tagline}</p>
          </div>

          <ResponsiveDetails title={c.system}>
            <div className="mt-4 grid gap-3 text-sm text-[#52685b]">
              <Link className="transition hover:text-[#80602b]" href={`${homeHref}#system`}>{c.overview}</Link>
              <Link className="transition hover:text-[#80602b]" href={`${homeHref}#products`}>SAIMÔR OS</Link>
              <Link className="transition hover:text-[#80602b]" href={locale === 'de' ? '/yori' : '/en/yori'}>YORI</Link>
              <Link className="transition hover:text-[#80602b]" href={locale === 'de' ? '/de/kontakt' : '/en/contact'}>{locale === 'de' ? 'Kontakt' : 'Contact'}</Link>
              <Link className="transition hover:text-[#80602b]" href={locale === 'de' ? '/de/ueber' : '/en/about'}>{c.about}</Link>
              <Link className="transition hover:text-[#80602b]" href={moraHref}>MÔRA</Link>
              <Link className="transition hover:text-[#80602b]" href={locale === 'de' ? '/studio' : '/en/studio'}>{c.studio}</Link>
              <Link className="transition hover:text-[#80602b]" href={securityHref}>{c.entry}</Link>
              <a className="transition hover:text-[#80602b]" href={`/login?callbackUrl=%2Faccount%2Fbridge${locale === 'en' ? '&lang=en' : ''}`}>{c.access}</a>
            </div>
          </ResponsiveDetails>

          <ResponsiveDetails title={c.legal}>
            <div className="mt-4 grid gap-3 text-sm text-[#52685b]">
              <Link className="transition hover:text-[#80602b]" href={legal.trust}>{c.trust}</Link>
              <Link className="transition hover:text-[#80602b]" href={legal.imprint}>{c.imprint}</Link>
              <Link className="transition hover:text-[#80602b]" href={legal.privacy}>{c.privacy}</Link>
              <Link className="transition hover:text-[#80602b]" href={legal.terms}>{c.terms}</Link>
              <Link className="transition hover:text-[#80602b]" href={legal.refund}>{c.refund}</Link>
              <a className="transition hover:text-[#80602b]" href="/xyz">.xyz Universum</a>
            </div>
          </ResponsiveDetails>
        </div>

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-[.14em] text-[#52685b]">
            <span>© {year} SAIMÔR</span>
            <span>EU / REMOTE</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="[&_button]:!border-[#254638]/20 [&_button]:!bg-[#254638]/5 [&_button]:!text-[#254638]"><ShareButton locale={locale} /></div>
            <div
              role="status"
              aria-live="polite"
              data-system-status={systemStatus}
              className="flex items-center gap-2 border border-[#254638]/20 px-3 py-2"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotClass} ${systemStatus === 'checking' ? 'animate-pulse' : ''}`} />
              <span className="font-mono text-[12px] uppercase tracking-[.1em] text-[#52685b]">{c.status[systemStatus]}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
