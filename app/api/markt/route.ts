import { NextRequest, NextResponse } from 'next/server';
import { captureApiError } from '@/lib/analytics';
import { marktOffen } from '@/lib/domain-markt';
import { meldeAngebot } from '@/lib/domain-markt-mail';
import { Nein, aufraeumen, neuesAngebot } from '@/lib/domain-markt-server';
import { getClientIP } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';
const raus = (o: object, status = 200) => NextResponse.json(o, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: NextRequest) {
  if (!marktOffen()) return raus({ fehler: 'Der Markt ist gerade zu.' }, 404);
  // Nur JSON: Damit kann keine fremde Webseite unbemerkt ein Formular hierher schicken.
  if (!req.headers.get('content-type')?.startsWith('application/json')) return raus({ fehler: 'Unlesbar.' }, 415);
  try {
    const text = await req.text();
    if (text.length > 4000) throw new Nein('Zu lang.', 413);
    let roh: Record<string, unknown>;
    try { roh = JSON.parse(text); } catch { throw new Nein('Unlesbar.'); }
    // Das Feld ist für Menschen unsichtbar. Wer es ausfüllt, ist ein Programm.
    if (roh?.fax) throw new Nein('Das hat nicht geklappt.');
    await aufraeumen();
    const a = await neuesAngebot(roh, getClientIP(req));
    // Das Angebot ist gespeichert, eine kaputte Mail darf es nicht scheitern lassen.
    try { await meldeAngebot(a); } catch (e) { captureApiError('/api/markt:mail', e); }
    return raus({ id: a.id });
  } catch (e) {
    if (e instanceof Nein) return raus({ fehler: e.message }, e.status);
    captureApiError('/api/markt', e, { method: 'POST' });
    return raus({ fehler: 'Das hat nicht geklappt. Versuch es gleich noch einmal.' }, 500);
  }
}
