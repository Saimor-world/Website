// Regeln des Domain-Markts, ohne Datenbank. Wird auf dem Server und im Browser benutzt.
export const IDEEN = {
  belege: 'Dein Agent kauft ein. Wo ist der Zettel?',
  agentpolicy: 'Bis 50 € darf er allein. Darüber fragt er.',
  cosigners: 'Er schlägt vor. Du unterschreibst.',
  agentaccount: 'Ein Ausweis für Agenten.',
  foerdermittel: 'Einer dieser Töpfe passt zu dir.',
  vollmacht: 'Er darf das für dich. Aber nur bis Freitag.',
  pflegeplatz: 'Irgendwo ist ein Zimmer frei.',
  contentlicensing: 'Lesen: ja. Damit trainieren: nein.',
  digitalinheritance: 'Wer bekommt deine Schlüssel, wenn du nicht mehr da bist?',
  remittances: 'Geld, das nach Hause fliegt.',
} as const;
export type Domain = keyof typeof IDEEN;
export const DOMAINS = Object.keys(IDEEN) as Domain[];
export const istDomain = (d: unknown): d is Domain => typeof d === 'string' && Object.hasOwn(IDEEN, d);

export type Stand = 'offen' | 'abgelehnt' | 'zugesagt' | 'bezahlt' | 'uebergeben' | 'fertig' | 'abgebrochen';
export const BELEGT: Stand[] = ['zugesagt', 'bezahlt', 'uebergeben', 'fertig'];
export const WEITER: Partial<Record<Stand, Stand>> = { zugesagt: 'bezahlt', bezahlt: 'uebergeben', uebergeben: 'fertig' };
export const ABBRECHBAR: Stand[] = ['zugesagt', 'bezahlt', 'uebergeben'];

export const VON = 100;
export const BIS = 50000;
// escrow.com/fee-calculator#EUR, abgelesen am 29.12.2026: [bis Betrag, Anteil in Promille, mindestens]
const STUFEN = [[5000, 26, 50], [50000, 24, 130]] as const;
export const preisGueltig = (p: unknown): p is number => Number.isInteger(p) && (p as number) >= VON && (p as number) <= BIS;
export function gebuehr(preis: number) {
  const [, promille, mindestens] = STUFEN.find(([bis]) => preis <= bis) ?? STUFEN[1];
  return Math.max(mindestens, Math.ceil((preis * promille) / 1000));
}
// Eigene Punkte statt toLocaleString, damit Server und Browser sicher dasselbe schreiben.
export const euro = (n: number) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}\u00a0€`;

/** Neue Angebote gehen nur, wenn der Markt ausdrücklich geöffnet ist. */
export const marktOffen = (env: Record<string, string | undefined> = process.env) => env.MARKT_OFFEN === '1';
