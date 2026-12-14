'use client';

import BrandSigil from './BrandSigil';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import ResponsiveDetails from './ResponsiveDetails';
import ShareButton from '@/components/ShareButton';

type Locale = 'de' | 'en';
type SystemStatus = 'checking' | 'available' | 'limited' | 'unknown';

export default function Footer({ locale }: { locale: Locale }) {
  const footer = useRef<HTMLElement>(null);
  const [year, setYear] = useState('2026');
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('checking');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const check = () => fetch('/api/health', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        const payload = (await response.json().catch(() => null)) as { ok?: boolean } | null;
        if (!active) return;
        setSystemStatus(response.ok && payload?.ok === true ? 'available' : 'limited');
      })
      .catch((error: unknown) => {
        if (!active || (error instanceof DOMException && error.name === 'AbortError')) return;
        setSystemStatus('unknown');
      });

    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer?.disconnect();
      void check();
    }, {rootMargin:'320px'});
    if (observer && footer.current) observer.observe(footer.current);
    else void check();
    return () => {
      observer?.disconnect();
      active = false;
      controller.abort();
    };
  }, []);

  const c = locale === 'de'
    ? {
        system: 'System', overview: 'Übersicht', about: 'Gründer', studio: 'Studio', entry: 'Wissenswertes', access: 'Zugang', legal: 'Rechtliches',
        trust: 'Sicherheit', imprint: 'Impressum', privacy: 'Datenschutz', terms: 'AGB', refund: 'Widerruf',
        tagline: 'Arbeitsraum, Kontext und KI in einem System.',
        status: {
          checking: 'Status wird geprüft',
          available: 'Website erreichbar',
          limited: 'Website eingeschränkt',
          unknown: 'Status unbekannt',
        },
      }
    : {
        system: 'System', overview: 'Overview', about: 'Founder', studio: 'Studio', entry: 'Reading room', access: 'Access', legal: 'Legal',
        trust: 'Security', imprint: 'Imprint', privacy: 'Privacy', terms: 'Terms', refund: 'Refund',
        tagline: 'Workspace, context and AI in one system.',
        status: {
          checking: 'Checking system status',
          available: 'Website available',
          limited: 'Website limited',
          unknown: 'Status unknown',
        },
      };

  const homeHref = `/${locale}`;
  const entryHref = locale === 'de' ? '/de/einstieg' : '/en/entry';
  const yoriHref = locale === 'de' ? '/yori' : '/en/yori';
  const contactHref = locale === 'de' ? '/de/kontakt' : '/en/contact';
  const moraHref = locale === 'de' ? '/mora' : '/en/mora';
  const legal = {
    trust: locale === 'de' ? '/de/trust' : '/en/trust',
    imprint: locale === 'de' ? '/de/rechtliches/impressum' : '/en/legal/imprint',
    privacy: locale === 'de' ? '/de/rechtliches/datenschutz' : '/en/legal/privacy',
    terms: locale === 'de' ? '/de/rechtliches/agb' : '/en/legal/terms',
    refund: locale === 'de' ? '/de/rechtliches/widerruf' : '/en/legal/refund',
  };

  const dotClass = systemStatus === 'available'
    ? 'bg-[#e6cee4] shadow-[0_0_10px_rgba(206,171,200,.55)]'
    : systemStatus === 'limited'
      ? 'bg-amber-300'
      : 'bg-white/30';

  return (
    <footer ref={footer} data-public-footer className="relative border-t border-[#ad8ba366] bg-[#faf1ec] px-5 py-10 text-[#34263d] sm:px-8 lg:px-10">
      <div className="pointer-events-none absolute inset-0 opacity-[.35] [background-image:linear-gradient(rgba(52,38,61,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(52,38,61,.03)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="relative mx-auto max-w-7xl">
        <div data-footer-grid className="grid gap-10 border-b border-[#ad8ba366] pb-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div data-footer-brand>
            <Link href={homeHref} className="inline-flex items-center gap-3">
              <span className="block h-11 w-11 shrink-0"><BrandSigil decorative /></span>
              <span>
                <span className="block font-serif text-2xl font-light leading-none text-[#34263d]">Saimôr</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#5b425d]">{c.tagline}</p>
          </div>

          <ResponsiveDetails title={c.system}>
            <div className="mt-4 grid gap-3 text-sm text-[#5b425d]">
              <Link className="transition hover:text-[#34263d]" href={`${homeHref}#system`}>{c.overview}</Link>
              <Link className="transition hover:text-[#34263d]" href={locale === 'de' ? '/de/ueber' : '/en/about'}>{c.about}</Link>
              <Link className="transition hover:text-[#34263d]" href={moraHref}>MÔRA</Link>
              <Link className="transition hover:text-[#34263d]" href={yoriHref}>YORI</Link>
              <Link className="transition hover:text-[#34263d]" href={contactHref}>{locale === 'de' ? 'Kontakt' : 'Contact'}</Link>
              <Link className="transition hover:text-[#34263d]" href={locale === 'de' ? '/studio' : '/en/studio'}>{c.studio}</Link>
              <Link className="transition hover:text-[#34263d]" href={entryHref}>{c.entry}</Link>
            </div>
          </ResponsiveDetails>

          <ResponsiveDetails title={c.legal}>
            <div className="mt-4 grid gap-3 text-sm text-[#5b425d]">
              <Link className="transition hover:text-[#34263d]" href={legal.trust}>{c.trust}</Link>
              <Link className="transition hover:text-[#34263d]" href={legal.imprint}>{c.imprint}</Link>
              <Link className="transition hover:text-[#34263d]" href={legal.privacy}>{c.privacy}</Link>
              <Link className="transition hover:text-[#34263d]" href={legal.terms}>{c.terms}</Link>
              <Link className="transition hover:text-[#34263d]" href={legal.refund}>{c.refund}</Link>
              <a className="transition hover:text-[#34263d]" href="/xyz">.xyz Universum</a>
            </div>
          </ResponsiveDetails>
        </div>

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-[.14em] text-[#5b425d]">
            <span>© {year} SAIMÔR</span>
            <span>EU / REMOTE</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 [&_button]:!border-[#34263d]/15 [&_button]:!bg-[#34263d]/5 [&_button]:!text-[#34263d]">
            <button type="button" className="min-h-11 px-3 text-xs" onClick={() => window.dispatchEvent(new Event('saimor-consent-open'))}>Cookies</button>
            <ShareButton locale={locale} />
            <div
              role="status"
              aria-live="polite"
              data-system-status={systemStatus}
              className="flex items-center gap-2 border border-[#ad8ba366] bg-white/50 px-3 py-2"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotClass} ${systemStatus === 'checking' ? 'animate-pulse' : ''}`} />
              <span className="font-mono text-[12px] uppercase tracking-[.1em] text-[#5b425d]">{c.status[systemStatus]}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
