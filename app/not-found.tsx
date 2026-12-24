import Link from 'next/link';

export const metadata = { title: { absolute: 'Seite nicht gefunden | SAIMÔR' }, robots: { index: false } };

const links = [
  { href: '/de', label: 'Zur Startseite' },
  { href: '/mora', label: 'MÔRA' },
  { href: '/de/ueber', label: 'Gründer' },
  { href: '/de/kontakt', label: 'Kontakt' },
];

export default function NotFound() {
  return (
    <div data-not-found className="min-h-[70svh] bg-[#fbf3ee] px-6 pb-20 pt-36 text-[#34263d]">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[.18em] text-[#7a5368]">SAIMÔR / 404</p>
        <h1 className="mt-4 font-serif text-[44px] font-light leading-[1.05] md:text-[64px]">Diese Seite gibt es nicht.</h1>
        <p className="mt-5 text-lg leading-8 text-[#5b425d]">Vielleicht wurde der Link verschoben. Hier geht es weiter:</p>
        <nav aria-label="Weiterführende Seiten" className="mt-8 flex flex-wrap gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-12 items-center px-6 text-sm font-semibold"
              style={{ borderRadius: 'var(--org-step)', background: '#ffdfca', color: '#36243f' }}>{l.label}</Link>
          ))}
        </nav>
        <p lang="en" className="mt-10 text-sm leading-7 text-[#7a5368]">
          This page could not be found. <Link href="/en" className="underline underline-offset-4">Go to the English homepage</Link>.
        </p>
      </div>
    </div>
  );
}
