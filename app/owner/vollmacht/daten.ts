import type { MandateRequest } from '@prisma/client';
import type { BelegDaten } from '@/components/vollmacht/Beleg';
import { stand } from '@/lib/vollmacht';

export const uhr = (d: Date) => d.toLocaleString('de-DE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' }).replace(' um ', ', ');
export const alsBeleg = (r: MandateRequest & { mandate: { helper: string } }): BelegDaten => ({
  id: r.id, helfer: r.mandate.helper, was: r.what, bei: r.partner, cent: r.cents, bezahlt: r.resultCents, ergebnis: r.result, ref: r.resultRef,
  regel: r.rule, stand: stand(r), mensch: Boolean(r.decidedBy), ort: r.decidedBy === 'im-os' ? 'in MÔRA' : undefined, wann: uhr(r.createdAt), entschieden: r.decidedAt && uhr(r.decidedAt),
});
