import { createHash, randomBytes } from 'crypto';
import type { Mandate, MandateRequest, Prisma } from '@prisma/client';
import { z } from 'zod';
import { captureApiError } from '@/lib/analytics';
import { schicke } from '@/lib/owner-mail';
import { prisma } from '@/lib/prisma';
import { FRIST_STUNDEN, MORA_TATEN, cent, pruefe, schlageVor, stand, tag, uebernimm, type Regel, type Stand } from '@/lib/vollmacht';

/** Fehler mit einem Satz, den ein Mensch oder ein Helfer lesen darf. */
export class Nein extends Error {}
export const JE_STUNDE = 60; // Fragen eines Helfers
export const OFFEN_HOECHSTENS = 20;
const neueId = () => randomBytes(16).toString('hex');
const istId = (s: unknown): s is string => typeof s === 'string' && /^[0-9a-f]{32}$/.test(s);
const hash = (s: string) => createHash('sha256').update(s).digest('hex');
const frist = () => new Date(Date.now() - FRIST_STUNDEN * 3600e3);

const text = (max: number, was: string) => z.string(`${was} fehlt.`).trim().min(1, `${was} fehlt.`).max(max, `${was} ist zu lang.`);
const ganzeEuro = z.number().int('Bitte ganze Euro.').min(0, 'Bitte keinen Betrag unter 0.').max(1_000_000, 'Der Betrag ist zu hoch.').optional();
const Blatt = z.object({
  helfer: text(40, 'Der Name des Helfers'),
  gueltig: z.string('Bitte ein Datum wählen.').regex(/^\d{4}-\d\d-\d\d$/, 'Bitte ein Datum wählen.').refine((d) => !Number.isNaN(Date.parse(d)) && d >= tag(), 'Das Datum liegt in der Vergangenheit.'),
  regeln: z.array(z.object({ tat: text(60, 'Was erlaubt oder verboten ist'), art: z.enum(['allein', 'fragen', 'nie']), bis: ganzeEuro, monat: ganzeEuro, nur: z.string().trim().max(80).optional().transform((s) => s || undefined) })
    .transform((r): Regel => (r.art === 'allein' ? r : { tat: r.tat, art: r.art, nur: r.nur }))).min(1, 'Schreib mindestens eine Sache auf.').max(30, 'Mehr als 30 Zeilen passen nicht aufs Blatt.'),
  unterschrift: z.string('Die Unterschrift fehlt.').refine((s) => /^name:[^\n]{2,80}$/.test(s) || /^pfad:M[\d. ML]{12,8000}$/.test(s), 'Die Unterschrift fehlt.'),
});
const lies = <T>(schema: z.ZodType<T>, roh: unknown): T => {
  const e = schema.safeParse(roh);
  if (!e.success) throw new Nein(e.error.issues[0].message);
  return e.data;
};
export const regelnVon = (m: Pick<Mandate, 'rules'>) => m.rules as unknown as Regel[];
export const gilt = (m: Pick<Mandate, 'revokedAt' | 'validUntil'>) => !m.revokedAt && m.validUntil >= tag();
const giltJetzt = () => ({ revokedAt: null, validUntil: { gte: tag() } });
const json = (x: unknown) => JSON.parse(JSON.stringify(x)) as Prisma.InputJsonValue; // wirft undefined heraus

// ---------- Für den Menschen, immer mit seiner Mailadresse ----------
const ART = z.enum(['helfer', 'mora']);
/** MÔRAs Blatt kennt genau das, was sie im OS tun kann, jedes einmal. Alles andere stünde nur zum Schein darauf. */
function nurMora(regeln: Regel[]) {
  if (regeln.length !== MORA_TATEN.length || !MORA_TATEN.every((t) => regeln.some((r) => r.tat === t))) throw new Nein('Auf MÔRAs Blatt gehört jedes der vier Dinge genau einmal.');
  return regeln.map(({ tat, art }): Regel => ({ tat, art }));
}
export async function schreibe(ownerEmail: string, id: string | null, roh: unknown, fuer: unknown = 'helfer') {
  const b = lies(Blatt, roh);
  const kind = id === null ? lies(ART, fuer) : (await vollmacht(ownerEmail, id))?.kind;
  if (kind === 'mora') b.regeln = nurMora(b.regeln);
  const data = { helper: b.helfer, rules: json(b.regeln), validUntil: b.gueltig, signature: b.unterschrift, signedAt: new Date() };
  if (id !== null) {
    const { count } = istId(id) ? await prisma.mandate.updateMany({ where: { id, ownerEmail, revokedAt: null }, data }) : { count: 0 };
    if (!count) throw new Nein('Diese Vollmacht gibt es nicht mehr.');
    return { id };
  }
  const schluessel = `vm_${randomBytes(32).toString('base64url')}`;
  const m = await prisma.mandate.create({ data: { ...data, kind, id: neueId(), ownerEmail, tokenHash: hash(schluessel) } });
  return { id: m.id, schluessel };
}
export async function neuerSchluessel(ownerEmail: string, id: string) {
  const schluessel = `vm_${randomBytes(32).toString('base64url')}`;
  const { count } = istId(id) ? await prisma.mandate.updateMany({ where: { id, ownerEmail, revokedAt: null }, data: { tokenHash: hash(schluessel) } }) : { count: 0 };
  if (!count) throw new Nein('Diese Vollmacht gibt es nicht mehr.');
  return schluessel;
}
export async function beende(ownerEmail: string, id: string) {
  if (istId(id)) await prisma.mandate.updateMany({ where: { id, ownerEmail, revokedAt: null }, data: { revokedAt: new Date() } });
}
export const vollmachten = (ownerEmail: string) => prisma.mandate.findMany({ where: { ownerEmail }, orderBy: { createdAt: 'desc' } });
export const vollmacht = async (ownerEmail: string, id: string) => (istId(id) ? prisma.mandate.findFirst({ where: { id, ownerEmail } }) : null);
export const frage = async (ownerEmail: string, id: string) => (istId(id) ? prisma.mandateRequest.findFirst({ where: { id, mandate: { ownerEmail } }, include: { mandate: true } }) : null);
export const offene = (ownerEmail: string) => prisma.mandateRequest.findMany({
  where: { status: 'offen', createdAt: { gt: frist() }, mandate: { ownerEmail, ...giltJetzt() } }, orderBy: { createdAt: 'asc' }, include: { mandate: true },
});
/** Belege: alles, was der Helfer durfte, versucht hat oder nicht durfte. Neueste zuerst. */
export const belege = (ownerEmail: string, vor?: Date, take = 40, ohneOffene = false) => prisma.mandateRequest.findMany({
  where: { mandate: { ownerEmail }, ...(vor && { createdAt: { lt: vor } }), ...(ohneOffene && { status: { not: 'offen' } }) }, orderBy: { createdAt: 'desc' }, take, include: { mandate: { select: { helper: true } } },
});

export async function entscheide(ownerEmail: string, id: string, ja: boolean, unterschrift?: string) {
  if (!istId(id)) throw new Nein('Diese Frage gibt es nicht.');
  const signature = ja ? lies(Blatt.shape.unterschrift, unterschrift) : null;
  // Nur wenn sie noch offen ist und die Vollmacht noch gilt, auch bei zwei Klicks im selben Augenblick.
  const { count } = await prisma.mandateRequest.updateMany({
    where: { id, status: 'offen', createdAt: { gt: frist() }, mandate: { ownerEmail, ...giltJetzt() } },
    data: { status: ja ? 'erlaubt' : 'abgelehnt', decidedBy: ownerEmail, decidedAt: new Date(), signature },
  });
  if (!count) throw new Nein('Diese Frage ist schon beantwortet oder abgelaufen.');
}

async function entschieden(m: Mandate) {
  const alle = await prisma.mandateRequest.findMany({ where: { mandateId: m.id, decidedBy: { not: null }, status: { in: ['erlaubt', 'abgelehnt'] } }, orderBy: { decidedAt: 'desc' }, take: 300 });
  return alle.map((r) => ({ tat: r.action, bei: r.partner, cent: r.cents, erlaubt: r.status === 'erlaubt', wann: r.decidedAt! }));
}
export async function vorschlagFuer(m: Mandate) {
  return gilt(m) ? schlageVor(regelnVon(m), await entschieden(m), m.dismissed as Record<string, string>) : null;
}
export async function lerne(ownerEmail: string, id: string, schluessel: string, ja: boolean) {
  const m = await vollmacht(ownerEmail, id);
  const v = m && await vorschlagFuer(m);
  if (!m || !v || v.schluessel !== schluessel) throw new Nein('Dieser Vorschlag gilt nicht mehr.');
  const data = ja ? { rules: json(uebernimm(regelnVon(m), v.regel)) } : { dismissed: { ...(m.dismissed as Record<string, string>), [schluessel]: new Date().toISOString() } };
  const { count } = await prisma.mandate.updateMany({ where: { id, updatedAt: m.updatedAt }, data }); // hat sich das Blatt inzwischen geändert, zählt der Klick nicht
  if (!count) throw new Nein('Dieser Vorschlag gilt nicht mehr.');
}

// ---------- Für den Helfer, immer mit seinem Schlüssel ----------
export async function mitSchluessel(schluessel: string | null) {
  return schluessel && /^vm_[\w-]{43}$/.test(schluessel) ? prisma.mandate.findUnique({ where: { tokenHash: hash(schluessel) } }) : null;
}
const betrag = z.number('Der Betrag muss eine Zahl sein.').min(0, 'Der Betrag darf nicht unter 0 liegen.').max(1_000_000, 'Der Betrag ist zu hoch.').nullish().transform((x) => x ?? undefined);
const kurz = (max: number) => z.string().trim().max(max).nullish().transform((s) => s || undefined);
const Bitte = z.object({ tat: text(60, 'tat'), was: text(200, 'was'), betrag_euro: betrag, bei: kurz(80), grund: kurz(300) });
const Fertig = z.object({ nummer: z.string().refine(istId, 'Diese Nummer gibt es nicht.'), ergebnis: text(300, 'ergebnis'), betrag_euro: betrag, beleg: kurz(300) });

export interface Antwort { nummer?: string; stand: Stand | 'beendet'; grund: string }
const zeig = (r: MandateRequest): Antwort => ({ nummer: r.id, stand: stand(r), grund: r.rule });

/** `imOs`: Der Inhaber hat in MÔRA schon Ja gesagt. Das darf nur MÔRAs eigenes Blatt melden, und ein Nie bleibt ein Nie. */
export async function darfIch(mandateId: string, roh: unknown, imOs = false): Promise<Antwort> {
  const b = lies(Bitte, roh);
  const [antwort, melden] = await prisma.$transaction(async (tx): Promise<[Antwort, Mandate | null]> => {
    // Eine Frage nach der anderen, sonst könnten zwei gleichzeitige Käufe die Monatsgrenze überschreiten.
    await tx.$queryRaw`SELECT "id" FROM "Mandate" WHERE "id" = ${mandateId} FOR UPDATE`;
    const m = await tx.mandate.findUnique({ where: { id: mandateId } });
    if (!m || !gilt(m)) return [{ stand: 'beendet', grund: 'Die Vollmacht gilt nicht mehr.' }, null];
    if (imOs && m.kind !== 'mora') throw new Nein('Dieses Werkzeug gibt es nicht.');
    const c = b.betrag_euro === undefined ? null : cent(b.betrag_euro);
    const offen = await tx.mandateRequest.findMany({ where: { mandateId, status: 'offen', createdAt: { gt: frist() } } });
    const schon = offen.find((r) => r.action === b.tat && r.what === b.was && r.cents === c && r.partner === (b.bei ?? null));
    if (schon) return [zeig(schon), null];
    if (offen.length >= OFFEN_HOECHSTENS) throw new Nein('Es warten schon zu viele Fragen. Warte auf Antworten.');
    if (await tx.mandateRequest.count({ where: { mandateId, createdAt: { gt: new Date(Date.now() - 3600e3) } } }) >= JE_STUNDE) throw new Nein('Zu viele Fragen in einer Stunde. Versuch es später.');
    const monat = tag().slice(0, 7);
    const bisher = (await tx.mandateRequest.findMany({ where: { mandateId, status: 'erlaubt', decidedBy: null, createdAt: { gt: new Date(Date.now() - 32 * 86400e3) } } }))
      .filter((r) => tag(r.createdAt).startsWith(monat)).map((r) => ({ tat: r.action, bei: r.partner, cent: Math.max(r.cents ?? 0, r.resultCents ?? 0) }));
    const u = pruefe(regelnVon(m), { tat: b.tat, betrag: b.betrag_euro, bei: b.bei }, bisher);
    if (m.kind === 'mora' && !imOs && u.antwort === 'fragen') return [{ stand: 'im_os_fragen', grund: u.grund }, null]; // sie fragt dort, wo der Inhaber gerade ist
    const gefragt = imOs && u.antwort === 'fragen';
    const r = await tx.mandateRequest.create({ data: {
      id: neueId(), mandateId, action: b.tat, what: b.was, cents: c, partner: b.bei ?? null, reason: b.grund ?? null, rule: u.grund,
      status: gefragt ? 'erlaubt' : { ja: 'erlaubt', fragen: 'offen', nein: 'verboten' }[u.antwort],
      decidedBy: gefragt ? 'im-os' : null, decidedAt: u.antwort === 'fragen' && !gefragt ? null : new Date(),
    } });
    return [zeig(r), u.antwort === 'fragen' && !gefragt ? m : null];
  });
  if (melden) {
    // Ohne den Text des Helfers: In der Mail steht nur, dass etwas wartet. Eine kaputte Mail darf die Frage nicht scheitern lassen.
    try { await schicke(melden.ownerEmail, `${melden.helper} fragt dich etwas`, `${melden.helper} wartet auf dein Ja oder Nein.\n\nhttps://owner.saimor.world/owner/vollmacht/frage/${antwort.nummer}\n\nOhne Antwort verfällt die Frage nach ${FRIST_STUNDEN} Stunden.`); }
    catch (e) { captureApiError('/api/vollmacht:mail', e); }
  }
  return antwort;
}
export async function wieStehtEs(m: Mandate, nummer: unknown): Promise<Antwort> {
  const r = istId(nummer) ? await prisma.mandateRequest.findFirst({ where: { id: nummer, mandateId: m.id } }) : null;
  if (!r) throw new Nein('Diese Nummer gibt es nicht.');
  const a = zeig(r);
  return !gilt(m) && ['offen', 'erlaubt'].includes(a.stand) ? { ...a, stand: 'beendet', grund: 'Die Vollmacht gilt nicht mehr.' } : a;
}
/** Der Beleg geht auch noch, wenn die Vollmacht inzwischen beendet ist: Was getan wurde, muss drinstehen. */
export async function erledigt(m: Mandate, roh: unknown): Promise<Antwort> {
  const f = lies(Fertig, roh);
  const { count } = await prisma.mandateRequest.updateMany({
    where: { id: f.nummer, mandateId: m.id, status: 'erlaubt', resultAt: null },
    data: { result: f.ergebnis, resultCents: f.betrag_euro === undefined ? null : cent(f.betrag_euro), resultRef: f.beleg ?? null, resultAt: new Date() },
  });
  if (!count) throw new Nein('Das war nicht erlaubt oder ist schon belegt.');
  return { nummer: f.nummer, stand: 'erledigt', grund: 'Beleg gespeichert.' };
}
