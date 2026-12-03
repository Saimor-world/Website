import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact & Collaboration – Saimôr',
  description: 'Talk to SAIMÔR about workflows, disconnected tools, AI workshops and connected digital workspaces.',
};

const steps = [
  ['01', 'Understand', 'We start with your situation, the needs behind it and the tools already in use.'],
  ['02', 'Focus', 'What would make a meaningful difference? Together we define a manageable next step.'],
  ['03', 'Build', 'When there is a fit, we shape a concrete pilot, workshop or integration with clear boundaries.'],
];

export default function Page() {
  return (
    <div data-contact-page className="min-h-screen bg-[#f9fbf8] pb-24 text-[#293a33]">
      <header data-world-hero className="px-6 pb-20 pt-32 sm:pb-28 sm:pt-44"><div className="mx-auto max-w-6xl">
        <p data-world-eyebrow>SAIMÔR / CONTACT</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(56px,8vw,120px)]">What’s <em>on your mind?</em></h1>
        <p data-contact-intro data-world-lead className="mt-7 max-w-2xl text-lg leading-8">An idea, a problem or a next step. Tell us a little about it. You do not need a finished brief.</p>
      </div></header>
      <div className="mx-auto max-w-6xl px-6">
        <div data-contact-layout className="mt-14 grid gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-20">
          <section data-contact-process aria-labelledby="contact-process">
            <h2 id="contact-process" className="font-sans text-4xl font-bold tracking-[-.05em]">How we begin.</h2>
            <ol className="mt-6 border-t border-[#bad6ca]/60">
              {steps.map(([number, title, description]) => (
                <li key={number} className="grid grid-cols-[40px_1fr] gap-4 border-b border-[#bad6ca]/50 py-6">
                  <span className="pt-1 font-mono text-xs text-[#4b7262]">{number}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#3b4642]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section data-contact-direct aria-labelledby="contact-direct" className="self-start rounded-[28px] bg-[#0f2a22] p-7 text-[#fff8f7] shadow-[0_40px_80px_-40px_rgba(39,57,49,.6)] border border-[#baebd755] sm:p-10">
            <p className="font-mono text-[10px] tracking-[.2em] text-[#ffd7d0]">DIRECT CONTACT</p>
            <h2 id="contact-direct" className="mb-5 mt-4 font-sans text-4xl font-bold tracking-[-.04em] leading-tight">Write to us.</h2>
            <ContactForm locale="en" />
          </section>
        </div>
      </div>
    </div>
  );
}
