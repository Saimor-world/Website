import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const copy = {
  de: {
    tag: 'SAIMÔR · VERTRAUEN', title: 'Was mit Daten passiert.',
    subtitle: 'Die Demo und ein echter Arbeitsraum sind nicht dasselbe. Hier steht, was du jeweils beachten solltest.',
    sections: [
      ['Demo', 'Der Demo-Arbeitsraum zeigt Abläufe mit Beispieldaten. Bitte gib dort keine vertraulichen Informationen ein.'],
      ['Verarbeitung', 'SAIMÔR Core wird in der EU betrieben. Für KI-Antworten können externe Modellanbieter eingesetzt werden.'],
      ['Statistik', 'Die Website fragt vor optionaler Nutzungsstatistik nach deiner Einwilligung. Weitere Informationen findest du in der Datenschutzerklärung.'],
      ['Ein echter Arbeitsraum', 'Für produktive Projekte klären wir Zugriffsrollen, Daten und Anbindungen vorab. Die Demo bestätigt keine Freigabe für deinen Betrieb.'],
    ],
    privacy: 'Datenschutzerklärung', contact: 'Frage stellen',
  },
  en: {
    tag: 'SAIMÔR · TRUST', title: 'What happens to data.',
    subtitle: 'A demo and a working environment are different. Here is what to know about each.',
    sections: [
      ['Demo', 'The demo workspace shows how things work with sample data. Please do not enter confidential information.'],
      ['Processing', 'SAIMÔR Core is hosted in the EU. External model providers may be used for AI responses.'],
      ['Analytics', 'This website asks for consent before optional analytics. See the privacy notice for more information.'],
      ['A working environment', 'For live projects we discuss access roles, data and integrations first. The demo does not grant clearance for your business.'],
    ],
    privacy: 'Privacy notice', contact: 'Ask a question',
  },
};

export default function TrustContent({locale='de'}:{locale?:'de'|'en'}) {
  const c=copy[locale];
  const de=locale==='de';
  return <main data-editorial-trust className="min-h-screen px-6 pb-24 pt-32 sm:px-10 sm:pt-40">
    <article className="mx-auto max-w-5xl">
      <p className="font-mono text-xs font-semibold tracking-[.18em] text-[#75425e]">{c.tag}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-[clamp(3.2rem,7vw,6.8rem)] leading-[.9] tracking-[-.045em]">{c.title}</h1>
      <p className="mt-6 max-w-xl leading-7 text-[#554459]">{c.subtitle}</p>
      <dl className="mt-11 grid gap-x-10 sm:grid-cols-2">
        {c.sections.map(([title,text])=><div key={title} className="border-t border-[#a88398]/55 py-5">
          <dt className="font-serif text-3xl">{title}</dt><dd className="mt-2 max-w-md text-sm leading-6 text-[#554459]">{text}</dd>
        </div>)}
      </dl>
      <div className="mt-6 flex flex-wrap gap-5">
        <Link className="inline-flex min-h-11 items-center gap-2 border-b border-current font-semibold" href={de?'/de/rechtliches/datenschutz':'/en/legal/privacy'}>{c.privacy}<ArrowUpRight size={16} aria-hidden /></Link>
        <Link className="inline-flex min-h-11 items-center gap-2 border-b border-current font-semibold" href={de?'/de/kontakt':'/en/contact'}>{c.contact}<ArrowUpRight size={16} aria-hidden /></Link>
      </div>
    </article>
  </main>;
}
