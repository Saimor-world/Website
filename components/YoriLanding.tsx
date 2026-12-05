'use client';

import Link from 'next/link';
import Image from 'next/image';
import direction from './PublicDirection.module.css';
import ScrollAmbient from './ScrollAmbient';
import YoriHousePreview from './YoriHousePreview';

import { yoriOrigin } from '@/lib/product-origins';

type Props = { locale: 'de' | 'en' };

const YORI_ORIGIN = yoriOrigin() || 'https://yori.saimor.world';

const COPY = {
  de: {
    back: '← SAIMÔR',
    brandSub: 'Ein Atelier von SAIMÔR',
    eyebrow: 'Für selbstständige Kreative',
    title: 'Raum für deine Arbeit.',
    lead: 'Ein Atelier für deine Kundenaufträge. Vom ersten Briefing bis zum Honorar.',
    enterDemo: 'Atelier erkunden',
    loginLabel: 'Mit Konto anmelden',
  },
  en: {
    back: '← SAIMÔR',
    brandSub: 'An atelier by SAIMÔR',
    eyebrow: 'For independent creatives',
    title: 'Make room for your work.',
    lead: 'An atelier for client work, from the first brief to the final invoice.',
    enterDemo: 'Explore the atelier',
    loginLabel: 'Sign in with account',
  },
} as const;

export default function YoriLanding({ locale }: Props) {
  const de = locale === 'de';
  const c = COPY[locale];
  const homeHref = de ? '/de' : '/en';

  const loginHref = `${YORI_ORIGIN}/login`;

  return (
    <main data-editorial-page="yori" data-yori-public className={`min-h-[100svh] overflow-hidden ${direction.yori}`}>
      {/* HERO + INTERACTIVE ROOM-FIRST HOUSE STAGE */}
      <section data-yori-arrival className="relative border-b border-[#f4ecdf]/10 pb-20 pt-6 sm:pb-28">
        <div
          aria-hidden="true" data-yori-wallwash
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(62,143,139,.14),transparent_38%),radial-gradient(circle_at_22%_38%,rgba(214,173,109,.10),transparent_42%),linear-gradient(180deg,#0c0a08_0%,#111617_52%,#0c0a08_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <header data-yori-top className="flex items-center justify-between border-b border-[#f4ecdf]/10 pb-5">
            <Link href={de ? '/yori' : '/en/yori'} aria-label={de ? 'YORI Start' : 'YORI home'} data-yori-signature className="flex min-h-11 flex-col items-start justify-center">
              <Image src="/brand/yori/zwischenraum-lockup.svg" alt="" width={154} height={48} priority />
              <span>{c.brandSub}</span>
            </Link>

            <div data-yori-controls className="flex items-center gap-5">
              <ScrollAmbient locale={locale} embedded />
              <a
                data-yori-top-login
                href={loginHref}
                className="hidden font-mono text-[10px] uppercase tracking-[.18em] text-[#f4ecdf]/68 transition hover:text-[#f4ecdf] sm:inline-block"
              >
                {c.loginLabel}
              </a>
              <Link
                href={homeHref}
                className="font-mono text-[10px] uppercase tracking-[.2em] text-[#d6ad6d]/85 transition hover:text-[#f4ecdf]"
              >
                {c.back}
              </Link>
            </div>
          </header>

          {/* Top Editorial Intro */}
          <div data-yori-intro className="mt-12 grid items-end gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-14">
            <div>
              <p data-yori-category className="font-mono text-[11px] font-semibold uppercase tracking-[.17em] text-[#f4c6b5]">{c.eyebrow}</p>
              <h1 className="mt-6 whitespace-pre-line font-serif text-[clamp(2.85rem,5.6vw,5.6rem)] font-light leading-[.92] tracking-[-.04em] text-[#f4ecdf]">
                {c.title}
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-xl text-[16px] leading-7 text-[#f4ecdf]/76 sm:text-[17px] sm:leading-8">
                {c.lead}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#yori-house-stage" data-yori-primary
                  className="inline-flex min-h-11 items-center gap-2.5 border-b border-[#e9c2ba] pb-1 text-sm font-semibold text-[#fff1e7] hover:border-white hover:text-white"
                >
                  {c.enterDemo} →
                </a>
                <a
                  href={loginHref}
                  className="inline-flex min-h-11 items-center pb-1 pl-2 text-sm font-medium text-[#f6e5e8] underline-offset-4 hover:underline"
                >
                  {c.loginLabel}
                </a>
              </div>

            </div>
          </div>

          <YoriHousePreview locale={locale} />

        </div>
      </section>
    </main>
  );
}
