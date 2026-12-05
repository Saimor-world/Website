import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Kontakt & Zusammenarbeit – Saimôr',
  description: 'Sprich mit SAIMÔR über Arbeitsprozesse, verknüpfte Werkzeuge, KI-Workshops und digitale Arbeitsräume. Ein direkter Weg von der Idee zum nächsten Schritt.',
};

const steps = [
  ['01', 'Verstehen', 'Worum geht es wirklich? Wir sortieren Ausgangslage, Anforderungen und bereits vorhandene Werkzeuge.'],
  ['02', 'Eingrenzen', 'Was würde einen spürbaren Unterschied machen? Daraus entsteht ein überschaubarer nächster Schritt.'],
  ['03', 'Umsetzen', 'Wenn es passt, entwickeln wir einen konkreten Pilot, Workshop oder eine Integration – mit klaren Grenzen.'],
];

export default function Page() {
  return (
    <div data-contact-page className="min-h-screen bg-[#fcfaf7] pb-24 text-[#28243f]">
      <header data-world-hero className="px-6 pb-20 pt-32 sm:pb-28 sm:pt-44"><div className="mx-auto max-w-6xl">
        <p data-world-eyebrow>SAIMÔR / KONTAKT</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(56px,8vw,120px)]">Was beschäftigt <em>dich?</em></h1>
        <p data-contact-intro data-world-lead className="mt-7 max-w-2xl text-lg leading-8">Eine Idee, ein Problem oder ein nächster Schritt. Erzähl uns kurz davon. Ein fertiges Briefing brauchst du nicht.</p>
      </div></header>
      <div className="mx-auto max-w-6xl px-6">
        <div data-contact-layout className="mt-14 grid gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-20">
          <section data-contact-process aria-labelledby="contact-process">
            <h2 id="contact-process" className="font-sans text-4xl font-bold tracking-[-.05em]">So beginnen wir.</h2>
            <ol className="mt-6 border-t border-[#b9b1df]/60">
              {steps.map(([number, title, description]) => (
                <li key={number} className="grid grid-cols-[40px_1fr] gap-4 border-b border-[#b9b1df]/50 py-6">
                  <span className="pt-1 font-mono text-xs text-[#6550a2]">{number}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#51485e]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section data-contact-direct aria-labelledby="contact-direct" className="self-start rounded-[28px] border border-[#cfc6ea] bg-[radial-gradient(70%_60%_at_100%_0%,#dce9df,transparent_70%),linear-gradient(160deg,#ffffff,#f4effd)] p-7 text-[#292844] shadow-[0_30px_60px_-40px_rgba(41,40,68,.45)] sm:p-10">
            <p className="font-mono text-[10px] tracking-[.2em] text-[#2f6f58]">DIREKTER KONTAKT</p>
            <h2 id="contact-direct" className="mb-5 mt-4 font-sans text-4xl font-bold tracking-[-.04em] leading-tight">Schreib uns.</h2>
            <ContactForm locale="de" tone="day" />
          </section>
        </div>
      </div>
    </div>
  );
}
