import Link from 'next/link';
import FounderSignature from './FounderSignature';

type Locale = 'de' | 'en';

const COPY = {
  en: {
    eyebrow: 'SAIMÔR / ABOUT',
    title: 'Spaces and technology,', accent: 'thought together.',
    intro:
      'SAIMÔR is built by Marius Fahrländer, an independent founder based in Stuttgart, Germany.',
    facts: [
      ['Name', 'Marius Fahrländer'],
      ['Based in', 'Stuttgart, Germany'],
      ['Background', 'media technology, IT systems management and technical consulting'],
      ['Role', 'Solo founder of SAIMÔR'],
    ],
    storyTitle: 'Why SAIMÔR',
    story: [
      'My background is media technology, IT systems management and technical consulting, not a classic software career. I learn by building: the website, the OS and MÔRA are how I learn.',
      'SAIMÔR is not another chatbot. It is a place for work where context stays together. Models will keep changing. What people decide and approve should not get lost.',
      'It is early, and I say so openly.',
    ],
    ctaTitle: 'Want to talk?',
    ctaText: 'I am happy to hear from people who want to build, test or challenge this.',
    contact: 'Get in touch',
    contactHref: '/en/contact',
    mail: 'contact@saimor.world',
  },
  de: {
    eyebrow: 'SAIMÔR / ÜBER UNS',
    title: 'Räume und Technik', accent: 'zusammen\u00addenken.',
    intro: 'Hinter SAIMÔR steht Marius Fahrländer, ein unabhängiger Gründer aus Stuttgart.',
    facts: [
      ['Name', 'Marius Fahrländer'],
      ['Sitz', 'Stuttgart'],
      ['Hintergrund', 'Medientechnik, IT-Systemmanagement und technische Beratung'],
      ['Rolle', 'Solo-Gründer von SAIMÔR'],
    ],
    storyTitle: 'Warum SAIMÔR',
    story: [
      'Ich komme aus Medientechnik, IT-Systemmanagement und technischer Beratung, nicht aus einer klassischen Laufbahn als Entwickler. Ich lerne, indem ich baue: Website, OS und MÔRA sind mein Weg dahin.',
      'SAIMÔR ist kein weiterer Chatbot. Es ist ein Ort für Arbeit, an dem der Zusammenhang bleibt. Modelle werden sich ändern. Was Menschen entscheiden und freigeben, soll dabei nicht verloren gehen.',
      'Es ist früh, und das sage ich offen.',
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
    <div data-contact-page data-about-page className="min-h-screen bg-[#fcfaf7] pb-24 text-[#28243f]">
      <header data-world-hero className="px-6 pb-20 pt-32 sm:pb-28 sm:pt-44"><div className="mx-auto max-w-6xl">
        <p data-world-eyebrow>{c.eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(52px,7.4vw,112px)]">{c.title} <em>{c.accent}</em></h1>
        <p data-world-lead className="mt-7 max-w-2xl text-lg leading-8">{c.intro}</p>
      </div></header>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-20">
          <section aria-labelledby="about-story">
            <h2 id="about-story" className="font-sans text-4xl font-bold tracking-[-.05em]">{c.storyTitle}</h2>
            <div className="mt-6 space-y-5 border-t border-[#b9b1df]/60 pt-6 text-[17px] leading-8 text-[#4c4560]">
              {c.story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>

          <aside className="self-start rounded-[1.6rem] bg-[#0f2a22] border border-[#b6a6ff55] p-7 text-[#fcfaf7] sm:p-9">
            <div className="mb-7 border-b border-white/10 pb-7"><FounderSignature locale={locale} /></div>
            <dl className="divide-y divide-white/10">
              {c.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-3.5 text-[15px]">
                  <dt className="font-mono text-[11px] uppercase tracking-[.16em] text-[#ffd0dd]/80">{k}</dt>
                  <dd className="text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 font-sans text-3xl font-bold tracking-[-.04em]">{c.ctaTitle}</h3>
            <p className="mt-3 text-base leading-7 text-white/75">{c.ctaText}</p>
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
