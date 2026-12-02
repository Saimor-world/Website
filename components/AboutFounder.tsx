import Link from 'next/link';

type Locale = 'de' | 'en';

const COPY = {
  en: {
    eyebrow: 'SAIMÔR / ABOUT',
    title: 'A background in spaces, technology and people.',
    intro:
      'SAIMÔR is built by Marius Fahrländer, an independent founder based in Stuttgart, Germany.',
    facts: [
      ['Name', 'Marius Fahrländer'],
      ['Based in', 'Stuttgart, Germany'],
      ['Background', 'media technology, IT systems management and technical consulting'],
      ['Role', 'Solo founder of SAIMÔR'],
    ],
    storyTitle: 'Designing around the way people work.',
    story: [
      'My background is IT systems management and technical consulting, not a classic software engineering career. I learn by building: the website, the OS, MÔRA and the infrastructure behind them are how I learn.',
      'SAIMÔR is not another chatbot. It is an operating environment where intelligence, context, infrastructure and real-world execution come together. Models will keep changing. What people decide, know and approve should not get lost along the way.',
      'It is early, and I say so openly. What you see here is work in progress, built carefully and honestly.',
    ],
    ctaTitle: 'Want to talk?',
    ctaText: 'I am happy to hear from people who want to build, test or challenge this.',
    contact: 'Get in touch',
    contactHref: '/en/contact',
    mail: 'contact@saimor.world',
  },
  de: {
    eyebrow: 'SAIMÔR / ÜBER UNS',
    title: 'Von der Medientechnik zu digitalen Arbeitswelten.',
    intro: 'Hinter SAIMÔR steht Marius Fahrländer, ein unabhängiger Gründer aus Stuttgart.',
    facts: [
      ['Name', 'Marius Fahrländer'],
      ['Sitz', 'Stuttgart'],
      ['Hintergrund', 'Medientechnik, IT-Systemmanagement und technische Beratung'],
      ['Rolle', 'Solo-Gründer von SAIMÔR'],
    ],
    storyTitle: 'Räume und Technik zusammendenken.',
    story: [
      'Mein Hintergrund ist IT-Systemmanagement und technische Beratung, keine klassische Laufbahn als Softwareentwickler. Ich lerne, indem ich baue: Die Website, das OS, MÔRA und die Infrastruktur dahinter sind mein Weg, zu lernen.',
      'SAIMÔR ist kein weiterer Chatbot. Es ist eine Arbeitsumgebung, in der Intelligenz, Kontext, Infrastruktur und echte Umsetzung zusammenkommen. Modelle werden sich weiter verändern. Was Menschen entscheiden, wissen und freigeben, soll dabei nicht verloren gehen.',
      'Es ist früh, und das sage ich offen. Was du hier siehst, ist im Aufbau – sorgfältig und ehrlich gebaut.',
    ],
    ctaTitle: 'Lust auf ein Gespräch?',
    ctaText: 'Ich freue mich über Menschen, die mitbauen, testen oder kritisch nachfragen wollen.',
    contact: 'Kontakt aufnehmen',
    contactHref: '/de/kontakt',
    mail: 'contact@saimor.world',
  },
} as const;

export default function AboutFounder({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <div data-contact-page data-about-page className="min-h-screen bg-[#fcfaf7] px-6 pb-24 pt-28 text-[#28243f] sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] font-semibold tracking-[.22em] text-[#5141ac]">{c.eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-sans text-5xl font-normal leading-[1.02] tracking-[-.04em] sm:text-7xl">{c.title}</h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-[#51485e] sm:text-lg">{c.intro}</p>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-20">
          <section aria-labelledby="about-story">
            <h2 id="about-story" className="font-sans text-4xl tracking-[-.025em]">{c.storyTitle}</h2>
            <div className="mt-6 space-y-5 border-t border-[#b9b1df]/60 pt-6 text-[15px] leading-7 text-[#51485e]">
              {c.story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>

          <aside className="self-start rounded-[1.6rem] bg-[#36315b] p-7 text-[#fcfaf7] sm:p-9">
            <dl className="divide-y divide-white/10">
              {c.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-3.5 text-sm">
                  <dt className="font-mono text-[11px] uppercase tracking-[.16em] text-[#ffd0dd]/80">{k}</dt>
                  <dd className="text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 font-sans text-3xl font-light">{c.ctaTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-white/70">{c.ctaText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={c.contactHref} className="inline-flex min-h-11 items-center rounded-md bg-[#ffd0dd] px-5 text-sm font-semibold text-[#36315b] transition hover:bg-[#ffe6ee]">{c.contact}</Link>
              <a href={`mailto:${c.mail}`} className="inline-flex min-h-11 items-center rounded-md border border-white/25 px-5 text-sm text-white/85 transition hover:border-white/50">{c.mail}</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
