export type EntryLocale = 'de' | 'en';
export type EntryPillar = 'digital-self' | 'security' | 'ai-business';
export type EntryActionKind = 'digital-self-form' | 'security-check-form' | 'demo-track';
export type EntryArticle = {
  slug: string;
  pillar: EntryPillar;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  intro: string;
  tags: string[];
  sections: Array<{ title: string; body: string }>;
  ctaLabel: string;
  ctaHref: string;
  actionKind?: EntryActionKind;
  sources?: { label: string; href: string }[];
};

export const entryReviewedAt = '2026-12-16';
const eurostat = 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2';
const nist = 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf';
const de: EntryArticle[] = [
  {
    slug:'security-check',pillar:'security',category:'Sicherheit',readTime:'3 Min.',
    title:'Was ein Blick von außen über deine Website verrät',
    excerpt:'HTTPS erreichbar, Browser-Schutz unklar: Was ein öffentlicher Befund aussagt und wie daraus eine Aufgabe wird.',
    intro:'Ein Zertifikat ist sichtbar. Ob jemand nach dem Ausscheiden noch Zugriff auf das Postfach hat, ist es nicht. Der Unterschied bestimmt, was du aus einem Security Check überhaupt ableiten kannst.',
    tags:['Website','Sicherheit','Nachtwache'],
    sections:[
      {title:'Beobachtung statt Sicherheitsnote',body:'Ein erreichbarer HTTPS-Aufruf zeigt, dass die Verbindung auf diesem Weg verschlüsselt ist. Er beweist nicht, dass die Anwendung sicher ist. Und eine nicht sichtbare Schutzregel ist zunächst eine Rückfrage, kein Nachweis eines Angriffs.'},
      {title:'Was du an deine Website-Betreuung weitergibst',body:'Halte Beobachtung, Quelle und Datum zusammen. Fragt zuerst: Ist das Signal tatsächlich nicht vorhanden, oder fehlt es nur in diesem Ausschnitt? Formuliere daraus eine Aufgabe mit einer verantwortlichen Person, statt eine Punktzahl weiterzuleiten.'},
      {title:'Was in der Demo passiert',body:'Du öffnest einen fiktiven Befund und nimmst genau diesen Beleg mit in den Demo-Arbeitsraum. Dort kannst du eine Rückfrage als Aufgabenentwurf formulieren. Es wird keine Domain abgefragt, kein Konto angelegt und keine Nachricht verschickt.'},
      {title:'Was du separat prüfen musst',body:'Berechtigungen, Backups, Geräte und interne Daten sieht der öffentliche Check nicht. Für die eigene Domain gibt es einen getrennten Einstieg. Prüfe nur eine Domain, die du betreust oder prüfen darfst.'},
    ],
    ctaLabel:'Beispielbefund in den Arbeitsraum mitnehmen',ctaHref:'/de/einstieg/security-check#sample-security',
  },
  {
    slug:'digital-self',pillar:'digital-self',category:'MÔRA und CORE',readTime:'3 Min.',
    title:'Was MÔRA wissen sollte. Und was nicht.',
    excerpt:'Guter Kontext ist nicht möglichst viel Kontext. Er ist belegt, relevant und für dich freigegeben.',
    intro:'In der Einladung steht Haupteingang. In der neueren Teamnotiz steht Hofeingang. Die Hilfe besteht nicht darin, dass eine KI dich besonders gut kennt. Sie besteht darin, dass du beide Quellen siehst und weißt, welche Entscheidung noch offen ist.',
    tags:['MÔRA','Quellen','Berechtigungen'],
    sections:[
      {title:'Fang mit dem Vorgang an',body:'Verbinde zunächst nur die Quellen, die der Vorgang braucht. Für den Empfang reichen Einladung und Teamnotiz; das ganze private Postfach wäre dafür nicht nötig. Was fehlt, muss als fehlend erkennbar bleiben.'},
      {title:'Ein Vorschlag ist noch kein Beleg',body:'Generative Modelle können überzeugend formulieren und trotzdem falsche Aussagen machen. Lass dir deshalb die Originalquelle zeigen. Ist keine eindeutige Quelle vorhanden, soll MÔRA nachfragen statt die Lücke auszuschmücken.'},
      {title:'Wer wofür zuständig ist',body:'CORE ist die Grundlage für Quellen und Zugriffsrechte. MÔRA hilft, den Zusammenhang zu verstehen und einen nächsten Schritt vorzubereiten. Welche Antwort nach außen geht, entscheidest du. Firmenwechsel und entzogene Rechte müssen sich auch in der Wiederaufnahme widerspiegeln.'},
      {title:'Eine einfache Abnahme',body:'Öffne zwei ähnlich betitelte Nachrichten. Prüfe, dass der Entwurf zur ausgewählten Originalmail gehört. Entziehe im Test den Zugriff auf eine Quelle und prüfe, ob sie auch aus dem Vorschlag verschwindet. Ein gutes Ergebnis lässt sich am Original nachprüfen.'},
    ],
    ctaLabel:'Das Quellenbeispiel mit MÔRA ausprobieren',ctaHref:'/mora#zusammenhang',
    sources:[{label:'NIST · Risikoprofil für generative KI',href:nist}],
  },
  {
    slug:'ai-local-business',pillar:'ai-business',category:'Praxis',readTime:'3 Min.',
    title:'Drei KI-Abläufe, die sich im kleinen Betrieb testen lassen',
    excerpt:'Anfrage sortieren, eine Änderung einordnen, einen Entwurf vorbereiten. Miss den Nutzen am echten Vorgang.',
    intro:'Laut Eurostat nutzten 2026 32,5 % der EU-Unternehmen mit mindestens zehn Beschäftigten KI. Das sagt nichts über Solo-Unternehmen aus. Ob sich ein Ablauf für dich lohnt, findest du mit einem echten Auftrag besser heraus als mit einer Statistik.',
    tags:['KI','Automation','Solo'],
    sections:[
      {title:'01 · Anfragen vorsortieren',body:'Nimm zehn typische Anfragen. Lass die KI Anliegen, Frist und offene Frage notieren. Vergleiche mit dem, was du selbst herauslesen würdest. Fristen ohne Beleg sollen nicht erfunden werden.'},
      {title:'02 · Eine Änderung sichtbar machen',body:'Nimm einen Vorgang mit einer neuen Termin- oder Lieferinfo. Prüfe, ob die bisherige Zusage und die neuere Quelle nebeneinander stehen und unveränderte Angaben erhalten bleiben. Das ist nützlicher als ein weiteres allgemeines Tagesbriefing.'},
      {title:'03 · Einen Entwurf vorbereiten',body:'Lass eine Antwort vorschlagen und miss, wie lange deine Korrektur dauert. Wenn Prüfung und Nacharbeit mehr Zeit kosten als die Antwort selbst, ist das noch keine gute Automation. Senden bleibt in der ersten Runde manuell.'},
      {title:'Wann du den Ablauf behältst',body:'Vergleiche zehn ähnliche Fälle mit und ohne Hilfe. Behalte den Ablauf nur, wenn er Zeit spart, wichtige Details nicht öfter verloren gehen und du ihn am nächsten Arbeitstag freiwillig wieder nutzt.'},
    ],
    ctaLabel:'Den Ablauf in der OS-Vorschau durchspielen',ctaHref:'/de/os#os-workflow',
    sources:[{label:'Eurostat · KI-Nutzung in EU-Unternehmen, 15.12.2026',href:eurostat}],
  },
  {
    slug:'adaptive-os',pillar:'digital-self',category:'SAIMÔR OS',readTime:'3 Min.',
    title:'Ein Arbeitsplatz, an dem du wieder anknüpfen kannst',
    excerpt:'Was ein adaptiver Arbeitsraum ändern darf, und was am selben Platz bleiben muss.',
    intro:'Du liest eine Mail, öffnest den Kalender daneben und beginnst eine Antwort. Dann kommt etwas dazwischen. Entscheidend ist, ob du später zum Entwurf und seiner Originalquelle zurückfindest, nicht ob sich die Oberfläche eindrucksvoll umsortiert.',
    tags:['Arbeitsraum','Fenster','Wiederaufnahme'],
    sections:[
      {title:'Drei Wege zum selben Vorgang',body:'Du kannst über den Unternehmensbereich einsteigen, direkt die Post öffnen oder beim laufenden Vorgang weitermachen. Die gewählte Ansicht darf sich ändern. Die zugehörigen Quellen, Entwürfe und Entscheidungen müssen dieselben bleiben.'},
      {title:'Was sich anpassen darf',body:'Wenn es um einen Termin geht, kann der Kalender neben der Mail aufgehen. Brauchst du Ruhe, bleibt das Dokument im Vordergrund. Minimieren oder Zurückgehen darf deine Auswahl nicht löschen. Navigation und Rechte ändern sich nicht, nur weil die KI etwas vorschlägt.'},
      {title:'Was du heute sehen kannst',body:'Die OS-Seite führt zuerst in den Raum und lässt dich einen Moment berühren. Darunter liegt ein klickbarer Ablauf mit Beispieldaten. Das ist kein Nachweis, dass jede Quelle im Live-HQ angebunden ist oder Entwürfe geräteübergreifend synchronisiert werden.'},
      {title:'Woran wir echten Nutzen erkennen',body:'Spiel einen unterbrochenen Arbeitstag durch: Originalmail öffnen, Kalender daneben sehen, Entwurf beginnen, zurückkehren. Du solltest den konkreten Vorgang schneller wiederfinden, ohne dass Quelle oder Firmenkontext verloren gehen.'},
    ],
    ctaLabel:'Den Raum und den Arbeitsablauf ansehen',ctaHref:'/de/os',
  },
];
const en: EntryArticle[] = [
  {
    slug:'security-check',pillar:'security',category:'Security',readTime:'3 min',
    title:'What a public check can tell you about your website',
    excerpt:'HTTPS works, a browser setting is unclear: what a public observation means and how it becomes a task.',
    intro:'A certificate is visible from outside. Whether a former employee still has mailbox access is not. That distinction determines what a public security check can tell you.',
    tags:['Website','Security','Nightwatch'],
    sections:[
      {title:'An observation, not a safety score',body:'A working HTTPS connection shows that traffic on that connection is encrypted. It does not prove that the application is safe. A browser protection setting that is not visible is a question, not evidence of an intrusion.'},
      {title:'What to send to your website maintainer',body:'Keep the observation, source and date together. Ask whether the signal is missing or simply not visible in this result. Turn that question into a task with an owner instead of forwarding a score.'},
      {title:'What happens in the demo',body:'Open a fictional finding and take that exact evidence into the sample workspace. You can turn it into a draft follow-up. No domain is queried, no account is created and nothing is sent.'},
      {title:'What to check separately',body:'A public view cannot assess access rights, backups, devices or internal records. The real domain check is a separate action. Only check domains you manage or have permission to review.'},
    ],ctaLabel:'Take a sample finding into the workspace',ctaHref:'/en/entry/security-check#sample-security',
  },
  {
    slug:'digital-self',pillar:'digital-self',category:'MÔRA and CORE',readTime:'3 min',
    title:'What MÔRA should know, and what it should not',
    excerpt:'Good context is not more data. It is relevant, supported by a source, and available to the right person.',
    intro:'The invitation says main entrance. The newer team note says courtyard entrance. The real help is seeing both sources and understanding which decision is still yours.',
    tags:['MÔRA','Sources','Permissions'],
    sections:[
      {title:'Start with the task',body:'Connect what the task actually needs. An invitation and a team note are enough for the reception. A whole personal mailbox is not. Missing sources should stay visibly missing.'},
      {title:'A suggestion is not evidence',body:'Generative models can write confidently and still be wrong. Check the original source. When the evidence does not settle a question, MÔRA should ask rather than fill in the gap.'},
      {title:'Keep responsibilities distinct',body:'CORE provides the source and access context. MÔRA helps make sense of it and prepares a next step. You decide what is sent. Switching companies or losing access must affect what can be reopened.'},
      {title:'A simple acceptance test',body:'Open two messages with similar subjects and check that the draft links to the selected original. Then remove access to a source in a test and check that it disappears from the suggestion as well.'},
    ],ctaLabel:'Try the source example with MÔRA',ctaHref:'/en/mora#zusammenhang',sources:[{label:'NIST · Generative AI risk profile',href:nist}],
  },
  {
    slug:'ai-local-business',pillar:'ai-business',category:'Practical AI',readTime:'3 min',
    title:'Three AI workflows worth testing in a small business',
    excerpt:'Triage an inquiry, understand a change, and prepare a reply. Judge the benefit on real work.',
    intro:'Eurostat reports that 32.5% of EU enterprises with at least ten employees used AI in 2026. That says nothing about solo businesses. A real job is a better way to judge whether a workflow helps you.',
    tags:['AI','Automation','Solo'],
    sections:[
      {title:'01 · Triage incoming requests',body:'Take ten typical requests. Ask AI to identify the request, deadline and open question. Compare the output with what you would have noted. Deadlines without evidence should remain unknown.'},
      {title:'02 · Surface a change',body:'Pick a case with updated timing or delivery information. Check whether the older commitment and the new source are shown together, and whether details that did not change are preserved.'},
      {title:'03 · Prepare a reply',body:'Ask for a draft and time how long it takes to correct. If review costs more time than writing the reply yourself, it is not a good automation yet. Keep sending manual in the first round.'},
      {title:'When to keep it',body:'Compare ten similar cases with and without the workflow. Keep it only if it saves time without losing important details, and if you would choose to use it again tomorrow.'},
    ],ctaLabel:'Try the workflow in the OS preview',ctaHref:'/en/os#os-workflow',sources:[{label:'Eurostat · AI use in EU enterprises, 15 Dec 2026',href:eurostat}],
  },
  {
    slug:'adaptive-os',pillar:'digital-self',category:'SAIMÔR OS',readTime:'3 min',
    title:'A workspace that lets you pick up where you left off',
    excerpt:'What an adaptive workspace can rearrange, and what has to stay put.',
    intro:'You read an email, open a calendar next to it and start a reply. Then something interrupts you. The real test is whether you can return to the draft and its original source without piecing everything together again.',
    tags:['Workspace','Windows','Continuity'],
    sections:[
      {title:'Three ways back to the same job',body:'Start from a department, open mail directly, or pick up the task in progress. The view can change; sources, drafts and decisions should still belong to the same job.'},
      {title:'What may adapt',body:'The calendar can open beside the message. When you need to focus, the document can stay in front. Minimising or going back should not clear your selection. Navigation and access rights do not change just because AI suggests an action.'},
      {title:'What you can see today',body:'The OS page first lets you enter the room and touch a moment. Below that is a clickable workflow with sample data. That does not prove all real sources are connected or that drafts sync across devices.'},
      {title:'What useful means',body:'Test an interrupted workday: open the original email, look at the calendar, begin a draft and come back. You should regain the exact work context without losing its source or company scope.'},
    ],ctaLabel:'Enter the room and try the workflow',ctaHref:'/en/os',
  },
];
export const entryContent: Record<EntryLocale,EntryArticle[]> = { de,en };
