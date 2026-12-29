import { createHash, randomBytes } from 'crypto';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { ABBRECHBAR, BELEGT, WEITER, gebuehr, istDomain, preisGueltig, type Domain, type Stand } from '@/lib/domain-markt';

export class Nein extends Error {
  constructor(message: string, public status = 400) { super(message); }
}
const STUNDE = 3600e3;
const TAG = 24 * STUNDE;
export const AUFBEWAHRUNG_TAGE = 90;
export const JE_ANSCHLUSS = 5; // Angebote je Stunde von einem Internetanschluss
export const JE_STUNDE = 30; // Angebote je Stunde insgesamt
const FELDER = { id: true, domain: true, price: true, fee: true, status: true } as const; // nie die Mailadresse

const Eingabe = z.object({
  domain: z.unknown().refine(istDomain, 'Diese Adresse steht nicht zur Wahl.').transform((d) => d as Domain),
  preis: z.unknown().refine(preisGueltig, 'Bitte ein ganzer Betrag von 100 bis 50.000 €.').transform((p) => p as number),
  mail: z.string('Diese Mailadresse stimmt noch nicht.').trim().max(200, 'Diese Mailadresse stimmt noch nicht.').pipe(z.email('Diese Mailadresse stimmt noch nicht.')),
  idee: z.string().trim().max(300, 'Bitte höchstens 300 Zeichen.').optional(),
});

function anschluss(ip: string) {
  const geheim = process.env.MORA_TICKET_SECRET || process.env.NEXTAUTH_SECRET;
  if (!geheim) throw new Error('MORA_TICKET_SECRET oder NEXTAUTH_SECRET fehlt');
  return createHash('sha256').update(`${geheim}|markt|${ip}`).digest('hex').slice(0, 32);
}

/** Löscht, was wir laut Datenschutzseite nicht länger behalten. Läuft bei jedem Aufruf des Markts mit. */
export async function aufraeumen(jetzt = Date.now()) {
  await prisma.domainOffer.deleteMany({
    where: { status: { in: ['offen', 'abgelehnt', 'abgebrochen'] }, updatedAt: { lt: new Date(jetzt - AUFBEWAHRUNG_TAGE * TAG) } },
  });
  // Roh, damit updatedAt nicht springt und die Frist von vorn beginnt.
  await prisma.$executeRaw`UPDATE "DomainOffer" SET "ipHash" = NULL WHERE "ipHash" IS NOT NULL AND "createdAt" < ${new Date(jetzt - TAG)}`;
}

export async function vergeben(): Promise<string[]> {
  return (await prisma.domainOffer.findMany({ where: { status: { in: BELEGT } }, select: { domain: true } })).map((a) => a.domain);
}

export async function neuesAngebot(roh: unknown, ip: string) {
  const e = Eingabe.safeParse(roh);
  if (!e.success) throw new Nein(e.error.issues[0].message);
  const { domain, preis, mail, idee } = e.data;
  const ipHash = anschluss(ip);
  const seit = { gt: new Date(Date.now() - STUNDE) };
  const [eigene, gesamt, belegt] = await Promise.all([
    prisma.domainOffer.count({ where: { ipHash, createdAt: seit } }),
    prisma.domainOffer.count({ where: { createdAt: seit } }),
    prisma.domainOffer.count({ where: { domain, status: { in: BELEGT } } }),
  ]);
  if (eigene >= JE_ANSCHLUSS || gesamt >= JE_STUNDE) throw new Nein('Gerade kommen zu viele Angebote. Versuch es in einer Stunde noch einmal.', 429);
  if (belegt) throw new Nein('Diese Adresse ist schon vergeben.', 409);
  return prisma.domainOffer.create({
    data: { id: randomBytes(16).toString('hex'), domain, price: preis, fee: gebuehr(preis), email: mail, idea: idee || null, ipHash },
    select: FELDER,
  });
}

export async function zeigAngebot(id: string) {
  if (!/^[0-9a-f]{32}$/.test(id)) return null;
  return prisma.domainOffer.findUnique({ where: { id }, select: FELDER });
}

export async function alleAngebote() {
  return prisma.domainOffer.findMany({ orderBy: { createdAt: 'desc' }, take: 200, select: { ...FELDER, email: true, idea: true, createdAt: true } });
}

/** Feste Texte: Über einen Link lässt sich so kein fremder Text in die Owner-Ansicht schreiben. */
export const HINWEISE = {
  weiter: 'Das Angebot ist inzwischen schon weiter.',
  zugesagt: 'Für diese Adresse hast du schon zugesagt.',
  schritt: 'Diesen Schritt gibt es nicht.',
} as const;
export class Hinweis extends Error {
  constructor(public art: keyof typeof HINWEISE) { super(HINWEISE[art]); }
}

/** Wechselt den Stand nur, wenn er noch so ist, wie beim Klicken gesehen. */
async function wechsel(id: string, von: Stand[], nach: Stand) {
  try {
    const { count } = await prisma.domainOffer.updateMany({ where: { id, status: { in: von } }, data: { status: nach } });
    if (!count) throw new Hinweis('weiter');
  } catch (e) {
    if ((e as { code?: string })?.code === 'P2002') throw new Hinweis('zugesagt');
    throw e;
  }
}
export const antworten = (id: string, ja: boolean) => wechsel(id, ['offen'], ja ? 'zugesagt' : 'abgelehnt');
export const abbrechen = (id: string) => wechsel(id, ABBRECHBAR, 'abgebrochen');
export async function weiter(id: string, von: Stand) {
  const nach = Object.hasOwn(WEITER, von) ? WEITER[von] : undefined;
  if (!nach) throw new Hinweis('schritt');
  await wechsel(id, [von], nach);
}
