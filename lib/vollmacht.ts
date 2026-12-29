// Regeln der Vollmacht, ohne Datenbank. Dieselbe Prüfung läuft auf dem Server und in den Proben auf den Seiten.
export type Art = 'allein' | 'fragen' | 'nie';
export interface Regel { tat: string; art: Art; bis?: number; monat?: number; nur?: string } // Beträge in ganzen Euro
export interface Bitte { tat: string; betrag?: number; bei?: string } // Betrag in Euro, mit Cent
export interface Bisher { tat: string; bei: string | null; cent: number | null } // diesen Monat allein getan
export interface Urteil { antwort: 'ja' | 'fragen' | 'nein'; grund: string }
export interface Entschieden extends Bisher { erlaubt: boolean; wann: Date }
export interface Vorschlag { schluessel: string; mal: number; regel: Regel }

/** Was MÔRA im OS selbst tun kann. Dieselben Wörter stehen in CORE, services/vollmacht.py. */
export const MORA_TATEN = ['Notizen anlegen', 'Notizen ändern', 'Ordner anlegen', 'Sich etwas merken'];
export const FRIST_STUNDEN = 24; // so lange gilt eine Frage, und danach ein Ja
export const OFT_GENUG = 10;
const gleich = (s = '') => s.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('de');
export const cent = (euro: number) => Math.round(euro * 100);
export const euro = (c: number) => {
  const [ganz, rest] = [Math.floor(c / 100), c % 100];
  return `${String(ganz).replace(/\B(?=(\d{3})+$)/g, '.')}${rest ? `,${String(rest).padStart(2, '0')}` : ''}\u00a0€`;
};

const TAG = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' });
/** Kalendertag in Berlin, z. B. 2027-03-31. Gilt eine Vollmacht „bis“ zu einem Tag, zählt der ganze Tag. */
export const tag = (d = new Date()) => TAG.format(d);
export const lesbar = (t: string) => new Date(`${t}T12:00:00Z`).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/**
 * „Nie“ gewinnt immer. Danach zählt die genauere Regel (nur bei …) vor der allgemeinen, und bei mehreren die strengste.
 * Alles, was nicht auf dem Blatt steht, wird gefragt.
 */
export function pruefe(regeln: Regel[], b: Bitte, bisher: Bisher[] = []): Urteil {
  const treffer = regeln.filter((r) => gleich(r.tat) === gleich(b.tat) && (!r.nur || gleich(r.nur) === gleich(b.bei)));
  if (treffer.some((r) => r.art === 'nie')) return { antwort: 'nein', grund: `„${b.tat}“ steht unter Nie.` };
  if (!treffer.length) return { antwort: 'fragen', grund: `„${b.tat}“ steht nicht auf dem Blatt.` };
  const genau = treffer.filter((r) => r.nur);
  const gilt = genau.length ? genau : treffer;
  if (gilt.some((r) => r.art === 'fragen')) return { antwort: 'fragen', grund: `„${b.tat}“ steht unter Erst fragen.` };
  for (const r of gilt) {
    if (r.bis === undefined && r.monat === undefined) continue;
    if (b.betrag === undefined) return { antwort: 'fragen', grund: 'Der Betrag fehlt.' };
    if (r.bis !== undefined && cent(b.betrag) > r.bis * 100) return { antwort: 'fragen', grund: `Allein geht es nur bis ${euro(r.bis * 100)}.` };
    if (r.monat !== undefined) {
      const schon = bisher.filter((x) => gleich(x.tat) === gleich(r.tat) && (!r.nur || gleich(x.bei ?? '') === gleich(r.nur))).reduce((s, x) => s + (x.cent ?? 0), 0);
      if (schon + cent(b.betrag) > r.monat * 100) return { antwort: 'fragen', grund: `Damit wären es diesen Monat mehr als ${euro(r.monat * 100)}.` };
    }
  }
  return { antwort: 'ja', grund: satz(gilt[0]) };
}

export function satz(r: Regel) {
  return [r.tat, r.nur && `bei ${r.nur}`, r.bis !== undefined && `bis ${euro(r.bis * 100)}`].filter(Boolean).join(' ')
    + (r.monat !== undefined ? `, höchstens ${euro(r.monat * 100)} im Monat` : '');
}

const auf10 = (c: number) => Math.ceil(c / 1000) * 10;
/** Wer zehnmal hintereinander dasselbe erlaubt hat, wird einmal gefragt, ob es künftig ohne Frage geht. */
export function schlageVor(regeln: Regel[], entschieden: Entschieden[], weggelegt: Record<string, string> = {}): Vorschlag | null {
  const gruppen = new Map<string, Entschieden[]>();
  for (const e of [...entschieden].sort((a, b) => b.wann.getTime() - a.wann.getTime())) {
    if (!e.bei && !MORA_TATEN.includes(e.tat)) continue; // ohne Gegenüber nur bei MÔRAs eigenen vier Dingen
    const k = `${gleich(e.tat)}|${gleich(e.bei ?? '')}`;
    gruppen.set(k, [...(gruppen.get(k) ?? []), e]);
  }
  for (const [schluessel, alle] of gruppen) {
    const nein = alle.findIndex((e) => !e.erlaubt);
    const ja = (nein < 0 ? alle : alle.slice(0, nein)).filter((e) => !weggelegt[schluessel] || e.wann > new Date(weggelegt[schluessel]));
    if (ja.length < OFT_GENUG || ja.some((e) => (e.cent === null) !== (ja[0].cent === null))) continue;
    const regel: Regel = { tat: ja[0].tat, art: 'allein', nur: ja[0].bei ?? undefined };
    if (!regel.nur && regeln.some((r) => r.art === 'allein' && gleich(r.tat) === gleich(regel.tat))) continue; // eine vorhandene Grenze nie aufheben
    if (ja[0].cent !== null) {
      const monate: Record<string, number> = {};
      for (const e of ja) { const m = tag(e.wann).slice(0, 7); monate[m] = (monate[m] ?? 0) + e.cent!; }
      regel.bis = auf10(Math.max(...ja.map((e) => e.cent!)));
      regel.monat = auf10(Math.max(...Object.values(monate)));
    }
    // Inzwischen schon erlaubt oder ausdrücklich verboten: nichts vorschlagen.
    if (pruefe(regeln, { tat: regel.tat, bei: regel.nur, betrag: regel.bis }).antwort !== 'fragen') continue;
    return { schluessel, mal: ja.length, regel };
  }
  return null;
}
/** Die neue Regel ersetzt eine ältere für genau dasselbe. */
export const uebernimm = (regeln: Regel[], neu: Regel) => [...regeln.filter((r) => gleich(r.tat) !== gleich(neu.tat) || gleich(r.nur) !== gleich(neu.nur)), neu];

export type Stand = 'im_os_fragen' | 'offen' | 'erlaubt' | 'abgelehnt' | 'verboten' | 'verfallen' | 'erledigt';
interface Zeile { status: string; createdAt: Date; decidedAt: Date | null; resultAt: Date | null }
export function stand(z: Zeile, jetzt = Date.now()): Stand {
  if (z.resultAt) return 'erledigt';
  const seit = z.status === 'offen' ? z.createdAt : z.status === 'erlaubt' ? z.decidedAt ?? z.createdAt : null;
  return seit && jetzt - seit.getTime() > FRIST_STUNDEN * 3600e3 ? 'verfallen' : z.status as Stand;
}
