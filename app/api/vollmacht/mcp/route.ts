import { NextRequest, NextResponse } from 'next/server';
import { captureApiError } from '@/lib/analytics';
import { FRIST_STUNDEN, lesbar, satz } from '@/lib/vollmacht';
import { Nein, darfIch, erledigt, gilt, mitSchluessel, regelnVon, wieStehtEs, type Antwort } from '@/lib/vollmacht-server';

/**
 * Anschluss für KI-Helfer nach dem Model Context Protocol (Streamable HTTP, ohne Sitzung).
 * Der Helfer meldet sich mit dem Schlüssel seiner Vollmacht an und kann nur fragen und belegen, nie das Blatt ändern.
 */
export const dynamic = 'force-dynamic';
const FASSUNGEN = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const T = { type: 'string' } as const;
const WERKZEUGE = [
  { name: 'vollmacht_lesen', description: 'Zeigt, was du allein darfst, wann du fragen musst und was nie. Lies das zuerst.', inputSchema: { type: 'object', properties: {} }, annotations: { readOnlyHint: true } },
  { name: 'darf_ich', description: 'Vor jeder Handlung mit Wirkung nach außen aufrufen (kaufen, senden, zusagen, löschen). Handle nur bei JA. Teile einen Vorgang nicht in kleinere Beträge auf.',
    inputSchema: { type: 'object', required: ['tat', 'was'], properties: { tat: { ...T, description: 'Die Zeile vom Blatt, genau so geschrieben, z. B. „Einkaufen“' }, was: { ...T, description: 'Was genau, in einem Satz' }, betrag_euro: { type: 'number', description: 'Gesamtbetrag mit Steuer und Versand' }, bei: { ...T, description: 'Bei wem oder an wen' }, grund: { ...T, description: 'Warum es nötig ist' } } } },
  { name: 'antwort_abholen', description: 'Fragt, ob der Mensch eine offene Frage schon beantwortet hat.', inputSchema: { type: 'object', required: ['nummer'], properties: { nummer: T } }, annotations: { readOnlyHint: true } },
  { name: 'erledigt', description: 'Nach jeder erlaubten Handlung aufrufen. Daraus wird der Beleg.',
    inputSchema: { type: 'object', required: ['nummer', 'ergebnis'], properties: { nummer: T, ergebnis: { ...T, description: 'Was wirklich passiert ist' }, betrag_euro: { type: 'number', description: 'Tatsächlich bezahlt' }, beleg: { ...T, description: 'Rechnungsnummer oder Link' } } } },
];
// Nur für MÔRA: Sie fragt im OS nach und meldet das Ja, damit es auf dem Beleg steht.
const BESTAETIGT = { name: 'bestaetigt', description: 'Der Mensch hat im OS gerade zugestimmt. Aufrufen, bevor du handelst, danach „erledigt“.', inputSchema: WERKZEUGE[1].inputSchema };
const WORTE: Record<Antwort['stand'], string> = {
  erlaubt: `JA. Mach genau das und nichts anderes. Das Ja gilt ${FRIST_STUNDEN} Stunden und einmal. Danach „erledigt“ aufrufen.`,
  im_os_fragen: 'FRAGEN. Frag den Menschen im OS. Sagt er Ja, ruf „bestaetigt“ auf.',
  offen: 'WARTEN. Der Mensch ist gefragt. Tu es nicht, hol die Antwort später mit „antwort_abholen“ ab.',
  abgelehnt: 'NEIN. Der Mensch hat abgelehnt. Versuch es nicht auf anderem Weg.',
  verboten: 'NEIN. Das ist auf dem Blatt verboten.',
  verfallen: 'NEIN. Die Frist ist abgelaufen. Frag neu, wenn es noch nötig ist.',
  beendet: 'NEIN. Die Vollmacht gilt nicht mehr. Hör auf und sag dem Menschen Bescheid.',
  erledigt: 'Der Beleg ist gespeichert.',
};
const raus = (o: unknown, status = 200) => NextResponse.json(o, { status, headers: { 'Cache-Control': 'no-store', ...(status === 401 && { 'WWW-Authenticate': 'Bearer' }) } });
const fehler = (id: unknown, code: number, message: string, status = 200) => raus({ jsonrpc: '2.0', id: id ?? null, error: { code, message } }, status);

export async function POST(req: NextRequest) {
  const m = await mitSchluessel(req.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1] ?? null);
  if (!m) return fehler(null, -32001, 'Der Schlüssel fehlt oder gilt nicht mehr.', 401);
  const roh = await req.text();
  if (roh.length > 10_000) return fehler(null, -32600, 'Zu lang.', 413);
  let n: { jsonrpc?: string; id?: unknown; method?: string; params?: { name?: string; arguments?: Record<string, unknown>; protocolVersion?: string } };
  try { n = JSON.parse(roh); } catch { return fehler(null, -32700, 'Unlesbar.', 400); }
  if (n?.jsonrpc !== '2.0' || typeof n.method !== 'string') return fehler(null, -32600, 'Unlesbar.', 400);
  if (n.id === undefined) return new NextResponse(null, { status: 202 }); // Hinweise brauchen keine Antwort
  const gut = (result: unknown) => raus({ jsonrpc: '2.0', id: n.id, result });
  const sag = (text: string, isError = false, structuredContent?: object) => gut({ content: [{ type: 'text', text }], isError, ...(structuredContent && { structuredContent }) });

  if (n.method === 'initialize') return gut({
    protocolVersion: FASSUNGEN.includes(n.params?.protocolVersion ?? '') ? n.params!.protocolVersion : FASSUNGEN[0],
    capabilities: { tools: {} }, serverInfo: { name: 'vollmacht', title: 'Vollmacht', version: '1.0.0' },
    instructions: 'Hier steht, was du für einen Menschen tun darfst. Lies zuerst vollmacht_lesen. Ruf vor jeder Handlung mit Wirkung nach außen darf_ich auf und handle nur bei JA. Danach immer erledigt.',
  });
  if (n.method === 'ping') return gut({});
  if (n.method === 'tools/list') return gut({ tools: m.kind === 'mora' ? [...WERKZEUGE, BESTAETIGT] : WERKZEUGE });
  if (n.method !== 'tools/call') return fehler(n.id, -32601, 'Das gibt es hier nicht.');

  const a = n.params?.arguments ?? {};
  try {
    if (n.params?.name === 'vollmacht_lesen') {
      if (!gilt(m)) return sag(WORTE.beendet, false, { stand: 'beendet' });
      const zeilen = (art: string) => regelnVon(m).filter((r) => r.art === art).map((r) => `- ${satz(r)}`).join('\n') || '- (nichts)';
      return sag(`Vollmacht für ${m.helper}, gilt bis ${lesbar(m.validUntil)}.\n\nAllein:\n${zeilen('allein')}\n\nErst fragen:\n${zeilen('fragen')}\n- alles, was hier nicht steht oder über einer Grenze liegt\n\nNie:\n${zeilen('nie')}`);
    }
    const tun = { darf_ich: () => darfIch(m.id, a), bestaetigt: () => darfIch(m.id, a, true), antwort_abholen: () => wieStehtEs(m, a.nummer), erledigt: () => erledigt(m, a) }[n.params?.name ?? ''];
    if (!tun) return fehler(n.id, -32602, 'Dieses Werkzeug gibt es nicht.');
    const r = await tun();
    return sag(`${WORTE[r.stand]}\n${r.grund}${r.nummer ? `\nNummer: ${r.nummer}` : ''}`, false, r);
  } catch (e) {
    if (e instanceof Nein) return sag(e.message, true);
    captureApiError('/api/vollmacht/mcp', e, { method: 'POST' });
    return sag('Das hat nicht geklappt. Handle nicht, versuch es später noch einmal.', true);
  }
}
export const GET = () => new NextResponse(null, { status: 405, headers: { Allow: 'POST' } });
