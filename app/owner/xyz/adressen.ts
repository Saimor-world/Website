// Welche Adresse gerade dran ist. Vorschlag von Claude, Quellen geprüft am 28.12.2026.
export type Adresse = { name: string; farbe: string; warum: string; quelle?: [string, string] };
export const GEPRUEFT = '28.12.2026';
export const GRUPPEN: { titel: string; gross?: boolean; adressen: Adresse[] }[] = [
  { titel: 'Jetzt', gross: true, adressen: [
    { name: 'belege', farbe: '#f6c945', warum: 'Ab 1. Januar 2027 müssen Firmen über 800.000 € Umsatz untereinander E-Rechnungen schicken, ab 2028 fast alle.', quelle: ['Landesamt für Steuern', 'https://www.lfst.bayern.de/steuerinfos/weitere-themen/e-rechnung'] },
    { name: 'vollmacht', farbe: '#cfc6f7', warum: 'Am 2. Januar 2027 soll „d-you“ starten, der staatliche Ausweis fürs Handy. Wie man damit für jemand anderen handelt, ist noch offen.', quelle: ['Fragen zur Wallet', 'https://eudi-wallet.gov.de/faq'] },
  ] },
  { titel: 'Im Blick', adressen: [
    { name: 'agentpolicy', farbe: '#ff7a59', warum: 'Bezahlregeln für Agenten werden gerade zum Standard gemacht.', quelle: ['AP2', 'https://ap2-protocol.org/ap2/specification/index.md'] },
    { name: 'cosigners', farbe: '#2743d9', warum: 'Gleiches Thema: Wer nickt, bevor ein Agent zahlt?', quelle: ['Safe', 'https://docs.safe.global/home/ai-agent-quickstarts/human-approval'] },
    { name: 'agentaccount', farbe: '#8fe0b8', warum: 'Mit A2A gibt es ein Format, in dem Agenten sich vorstellen.', quelle: ['A2A', 'https://a2a-protocol.org/latest/'] },
    { name: 'contentlicensing', farbe: '#ffa552', warum: 'Webseiten können KI-Diensten Bedingungen stellen.', quelle: ['RSL', 'https://rslstandard.org/rsl'] },
  ] },
  { titel: 'Ruhig', adressen: [
    { name: 'foerdermittel', farbe: '#f9b4cd', warum: 'Kein aktueller Anlass.' },
    { name: 'pflegeplatz', farbe: '#2b1b47', warum: 'Kein aktueller Anlass.' },
    { name: 'digitalinheritance', farbe: '#0f4d3f', warum: 'Kein aktueller Anlass.' },
    { name: 'remittances', farbe: '#a8d1ff', warum: 'Geld bewegen braucht eine Erlaubnis. Nur der Name zählt.' },
    { name: 'agentaddress', farbe: '#8fe0b8', warum: 'Führt zu agentaccount.xyz.' },
    { name: 'saimor', farbe: '#17131f', warum: 'Führt zu saimor.world, demo.saimor.xyz läuft darunter.' },
  ] },
];

/** Ablaufdatum aus dem öffentlichen Domain-Register, höchstens einmal am Tag gefragt. */
export async function ablauf(name: string): Promise<string | null> {
  try {
    const r = await fetch(`https://rdap.centralnic.com/xyz/domain/${name}.xyz`, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(3000) });
    if (!r.ok) return null;
    const j = (await r.json()) as { events?: { eventAction: string; eventDate: string }[] };
    return j.events?.find((e) => e.eventAction === 'expiration')?.eventDate.slice(0, 10) ?? null;
  } catch {
    return null;
  }
}
