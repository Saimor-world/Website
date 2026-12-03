'use client';

export default function ContactForm({ locale = 'de' as 'de' | 'en' }) {
  const de = locale === 'de';
  const cal = process.env.NEXT_PUBLIC_CAL_URL;
  const subject = encodeURIComponent(de ? 'Anfrage an SAIMÔR' : 'SAIMÔR enquiry');

  return (
    <div className="grid gap-5">
      <p data-contact-guidance className="text-sm leading-7 text-[#ecf6f2]">
        <span data-contact-desktop>{de
          ? 'Erzähl kurz, woran du arbeitest oder was in deinen Abläufen nicht zusammenpasst. Wir klären gemeinsam den nächsten sinnvollen Schritt.'
          : 'Tell us what you are working on or which parts of your workflow are disconnected. We can explore a useful next step together.'}</span><span data-contact-mobile className="hidden">{de ? 'Beschreibe kurz, was du vorhast.' : 'Briefly describe what you have in mind.'}</span>
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={`mailto:contact@saimor.world?subject=${subject}`}
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#ffd7d0] px-6 py-3 text-sm font-semibold text-[#2a3b34] transition hover:bg-[#ffeae6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {de ? 'E-Mail schreiben' : 'Send an email'}
        </a>
        {cal ? (
          <a
            href={cal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#d7f4e8]/60 px-6 py-3 text-sm font-semibold text-[#fff8f7] transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {de ? 'Gespräch buchen' : 'Book a call'}
          </a>
        ) : null}
      </div>
      <p className="text-xs leading-6 text-[#d8e7e1]">
        {de
          ? 'Kontakt per E-Mail; bei Terminbuchungen öffnet sich der externe Kalenderanbieter.'
          : 'Email contact; if online booking is available, it opens the external calendar provider.'}
      </p>
    </div>
  );
}
