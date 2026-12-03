/**
 * MÔRA's lines on the website (homepage tour and Deep View universe).
 * DRAFT copy for Marius' approval before anything goes live: short, warm, honest.
 * Product statements only repeat what the site already says (no new claims).
 */
export type GuideStop = { id: string; label: string; text: string; action?: { label: string; href: string } };

export const GUIDE = {
  de: {
    name: 'MÔRA',
    hello: 'Hallo, ich bin MÔRA. Soll ich dir kurz zeigen, worum es hier geht?',
    sleepy: 'Oh, schon spät. Ich bin trotzdem da, wenn du magst.',
    yes: 'Ja, zeig mal', self: 'Ich schau selbst',
    next: 'Weiter', close: 'Hinweise schließen', poke: 'MÔRA antippen', about: 'ZU',
    stops: [
      { id: 'unterschied', label: 'DER UNTERSCHIED', text: 'Mail, Termin und Aufgabe gehören oft zum selben Vorgang. Ich halte sie zusammen, damit du nicht dreimal suchst.' },
      { id: 'os', label: 'SAIMÔR OS', text: 'Das ist die echte Oberfläche. Ich schlage vor, du gibst frei. Probier die Demo, sie läuft mit Beispieldaten.', action: { label: 'Demo', href: '/demo' } },
      { id: 'wahr', label: 'ABER WAHR?', text: 'KI klingt schnell sicher. Frag mich ruhig nach: Ich zeige dir Quelle, Lücke und was auf dich wartet.' },
      { id: 'wege', label: 'YORI · STUDIO', text: 'Für Creator gibt es YORI, ein eigenes Haus. Und wenn du lieber mit Menschen redest: das Studio.' },
      { id: 'gabe', label: 'VERSPRECHEN', text: 'Make work fun again: Das ist unser Versprechen. Schreib uns, wenn du magst.', action: { label: 'Kontakt', href: '/de/kontakt' } },
    ] as GuideStop[],
  },
  en: {
    name: 'MÔRA',
    hello: 'Hi, I’m MÔRA. Want a quick look at what this is about?',
    sleepy: 'Oh, it’s late. I’m still here if you like.',
    yes: 'Yes, show me', self: 'I’ll look around',
    next: 'Next', close: 'Close hints', poke: 'Tap MÔRA', about: 'ON',
    stops: [
      { id: 'unterschied', label: 'THE DIFFERENCE', text: 'An email, a meeting and a task often belong to one matter. I keep them together, so you never search three times.' },
      { id: 'os', label: 'SAIMÔR OS', text: 'This is the real interface. I suggest, you approve. Try the demo, it runs on sample data.', action: { label: 'Demo', href: '/demo?lang=en' } },
      { id: 'wahr', label: 'BUT TRUE?', text: 'AI sounds certain quickly. Ask me back: I show you the source, the gap and what waits for you.' },
      { id: 'wege', label: 'YORI · STUDIO', text: 'Creators get YORI, a house of their own. And if you would rather talk to people: the Studio.' },
      { id: 'gabe', label: 'PROMISE', text: 'Make work fun again. That is the promise. Write to us if you like.', action: { label: 'Contact', href: '/en/contact' } },
    ] as GuideStop[],
  },
} as const;

export type UniverseStop = { id: string; title: string; sub: string; text: string; moons?: string[]; action?: { label: string; href: string } };

/** Deep View: three sentences for the film, then the lights above the forest (SAIMÔR's parts, as on the homepage). */
export const UNIVERSE = {
  de: {
    title: 'Was deine Arbeit verbindet', back: 'Zurück', pause: 'Bewegung pausieren', status: 'PRODUKTVORSCHAU · KEINE LIVE-DATEN',
    film: ['Dein Unternehmen ist mehr als seine Tools.', 'MÔRA hält den Faden. CORE hält den Zusammenhang.', 'Du siehst klar. Du entscheidest.'],
    skip: 'Überspringen', hint: 'Entdecke, wie die Teile zusammenarbeiten.', next: 'Weiter', overview: 'Zur Übersicht', again: 'Noch einmal',
    endAction: { label: 'MÔRA im OS entdecken', href: '/mora#im-os' },
    stops: [
      { id: 'os', title: 'SAIMÔR OS', sub: 'Deine Arbeitswelt', text: 'Hier kommt alles zusammen: Dateien, Arbeit und ich. Eigene Daten kommen nur über Quellen, die du verbindest.' },
      { id: 'files', title: 'DATEIEN', sub: 'Wissen & Quellen', text: 'Dateien bleiben bei dem, wozu sie gehören, statt in Ordnern zu verschwinden.' },
      { id: 'work', title: 'ARBEIT', sub: 'Aufgaben & Vorgänge', moons: ['KALENDER', 'INBOX', 'BOARD'], text: 'Eine Reservierung verbindet Nachricht, Kunde, Termin und Aufgabe. Du arbeitest am Vorgang statt in getrennten Apps.' },
      { id: 'agents', title: 'AGENTS', sub: 'Unterstützung', text: 'Manches läuft im Hintergrund. Was wirklich passiert, entscheidest du: Aktionen brauchen deine Freigabe.' },
      { id: 'security', title: 'SECURITY', sub: 'Rechte & Grenzen', text: 'Fang mit etwas Echtem an: deine Domain, ein Security Report, das erste Objekt im OS.', action: { label: 'Security Check', href: '/de/einstieg/security-check' } },
    ] as UniverseStop[],
  },
  en: {
    title: 'What connects your work', back: 'Back', pause: 'Pause motion', status: 'PRODUCT PREVIEW · NO LIVE DATA',
    film: ['Your company is more than its tools.', 'MÔRA keeps the thread. CORE connects the context.', 'You see clearly. You decide.'],
    skip: 'Skip', hint: 'Discover how the parts work together.', next: 'Next', overview: 'Overview', again: 'Experience again',
    endAction: { label: 'Discover MÔRA in the OS', href: '/en/mora#im-os' },
    stops: [
      { id: 'os', title: 'SAIMÔR OS', sub: 'Your workspace', text: 'Everything comes together here: files, work and me. Your own data only comes through sources you connect.' },
      { id: 'files', title: 'FILES', sub: 'Knowledge & sources', text: 'Files stay with what they belong to instead of disappearing into folders.' },
      { id: 'work', title: 'WORK', sub: 'Tasks & processes', moons: ['CALENDAR', 'INBOX', 'BOARD'], text: 'A booking links a message, customer, appointment and task. Work on the process instead of separate apps.' },
      { id: 'agents', title: 'AGENTS', sub: 'Assistance', text: 'Some things run in the background. What really happens is your call: actions need your approval.' },
      { id: 'security', title: 'SECURITY', sub: 'Access & boundaries', text: 'Start with something real: your domain, a security report, the first object in the OS.', action: { label: 'Security Check', href: '/en/entry/security-check' } },
    ] as UniverseStop[],
  },
} as const;
