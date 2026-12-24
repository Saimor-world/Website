'use client';

export default function ContactForm({ locale = 'de', compact = false }: {locale?: 'de' | 'en'; compact?: boolean}) {
  const de = locale === 'de';
  const cal = process.env.NEXT_PUBLIC_CAL_URL;
  const subject = encodeURIComponent(de ? 'Anfrage an SAIMÔR' : 'SAIMÔR enquiry');

  return (
    <div className={compact ? "mt-5 grid gap-2" : "grid gap-5"}>
      {!compact&&<p data-contact-guidance className="text-sm leading-7 text-[#e0eade]">
        <span data-contact-desktop>{de
          ? 'Erzähl kurz, woran du arbeitest oder was in deinen Abläufen nicht zusammenpasst. Wir klären gemeinsam den nächsten sinnvollen Schritt.'
          : 'Tell us what you are working on or which parts of your workflow are disconnected. We can explore a useful next step together.'}</span><span data-contact-mobile className="hidden">{de ? 'Beschreibe kurz, was du vorhast.' : 'Briefly describe what you have in mind.'}</span>
      </p>}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={`mailto:contact@saimor.world?subject=${subject}`}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8c985] px-6 py-3 text-sm font-semibold text-[#193c2b] transition hover:bg-[#f6dca1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {de ? 'E-Mail schreiben' : 'Send an email'}
        </a>
        {cal ? (
          <a
            href={cal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#33263c]/45 px-6 py-3 text-sm font-semibold text-[#33263c] transition hover:bg-[#33263c]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {de ? 'Gespräch buchen' : 'Book a call'}
          </a>
        ) : null}
      </div>
      <p className="text-sm select-all">contact@saimor.world</p>
      {cal&&<p className={compact ? "text-xs leading-6 text-[#5b425d]" : "text-xs leading-6 text-[#b8c9b9]"}>
        {de
          ? 'Für die Buchung öffnet sich der externe Kalender.'
          : 'Booking opens the external calendar.'}
      </p>}
    </div>
  );
}
