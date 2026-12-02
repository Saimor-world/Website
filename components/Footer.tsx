'use client';

import BrandSigil from './BrandSigil';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ResponsiveDetails from './ResponsiveDetails';
import ShareButton from '@/components/ShareButton';
import FooterPromise from './FooterPromise';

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
        tagline: 'Digitale Arbeitswelten. Entwickelt für Menschen und künstliche Intelligenz.',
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
        tagline: 'Independent work. Shared intelligence.',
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
      : 'bg-[#51485e]/40';

  return (
    <footer data-public-footer className="relative bg-[linear-gradient(180deg,#fff8ef_0%,#f8f2ff_55%,#f1ebff_100%)] px-5 pb-8 text-[#28243f] sm:px-8 lg:px-10">
      <div className="relative -mx-5 sm:-mx-8 lg:-mx-10"><FooterPromise locale={locale} /></div>

      <div className="relative mx-auto max-w-7xl">
        <div data-footer-grid className="grid gap-8 border-t border-[#28243f]/10 pt-12 border-b border-[#28243f]/10 pb-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div data-footer-brand>
            <Link href={homeHref} className="inline-flex items-center gap-3">
              <span className="block h-20 w-20 shrink-0"><BrandSigil /></span>
              <span>
                <span className="block font-sans text-3xl font-semibold tracking-[.10em] leading-none text-[#28243f]">SAIMÔR</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-base leading-7 text-[#4c4560]">{c.tagline}</p>
          </div>

          <ResponsiveDetails title={c.system}>
            <div className="mt-4 grid gap-1 text-[15px] text-[#4c4560]">
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={`${homeHref}#system`}>{c.overview}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={`${homeHref}#products`}>SAIMÔR OS</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={locale === 'de' ? '/yori' : '/en/yori'}>YORI</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={locale === 'de' ? '/de/kontakt' : '/en/contact'}>{locale === 'de' ? 'Kontakt' : 'Contact'}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={locale === 'de' ? '/de/ueber' : '/en/about'}>{c.about}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={moraHref}>MÔRA</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={locale === 'de' ? '/studio' : '/en/studio'}>{c.studio}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={securityHref}>{c.entry}</Link>
              <a className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={`/login?callbackUrl=%2Faccount%2Fbridge${locale === 'en' ? '&lang=en' : ''}`}>{c.access}</a>
            </div>
          </ResponsiveDetails>

          <ResponsiveDetails title={c.legal}>
            <div className="mt-4 grid gap-1 text-[15px] text-[#4c4560]">
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={legal.trust}>{c.trust}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={legal.imprint}>{c.imprint}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={legal.privacy}>{c.privacy}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={legal.terms}>{c.terms}</Link>
              <Link className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href={legal.refund}>{c.refund}</Link>
              <a className="flex min-h-11 items-center transition hover:text-[#5141ac] md:min-h-8" href="/xyz">.xyz Universum</a>
            </div>
          </ResponsiveDetails>
        </div>

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-[.14em] text-[#4c4560]">
            <span>© {year} SAIMÔR</span>
            <span>EU / REMOTE</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="[&_button]:!border-[#28243f]/10 [&_button]:!bg-[#28243f]/5 [&_button]:!text-[#28243f]"><ShareButton locale={locale} /></div>
            <div
              role="status"
              aria-live="polite"
              data-system-status={systemStatus}
              className="flex items-center gap-2 border border-[#28243f]/10 px-3 py-2"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotClass} ${systemStatus === 'checking' ? 'animate-pulse' : ''}`} />
              <span className="font-mono text-[12px] uppercase tracking-[.1em] text-[#4c4560]">{c.status[systemStatus]}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
