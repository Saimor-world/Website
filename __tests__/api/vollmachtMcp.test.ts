// @vitest-environment node
import { createHash } from 'crypto';
import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const db = vi.hoisted(() => ({ $transaction: vi.fn(), mandate: { findUnique: vi.fn(), updateMany: vi.fn() }, mandateRequest: { findFirst: vi.fn(), updateMany: vi.fn() } }));
vi.mock('@/lib/prisma', () => ({ prisma: db }));
vi.mock('@/lib/analytics', () => ({ captureApiError: vi.fn() }));
import { GET, POST } from '@/app/api/vollmacht/mcp/route';
import { entscheide, schreibe } from '@/lib/vollmacht-server';

const KEY = `vm_${'a'.repeat(43)}`, NR = 'b'.repeat(32), PFAD = 'pfad:M1.0 2.0L3.0 4.0L5.0 6.0';
const m = { id: 'c'.repeat(32), helper: 'Claude', ownerEmail: 'o@example.com', validUntil: '2999-01-01', revokedAt: null, rules: [{ tat: 'Einkaufen', art: 'allein', bis: 50 }, { tat: 'Verträge', art: 'nie' }] };
const ruf = async (body: unknown, key: string | null = KEY) => {
  const r = await POST(new NextRequest('http://x/api/vollmacht/mcp', { method: 'POST', headers: key ? { authorization: `Bearer ${key}` } : {}, body: typeof body === 'string' ? body : JSON.stringify(body) }));
  return { status: r.status, json: r.status === 202 ? null : await r.json() };
};
const werkzeug = (name: string, args = {}) => ruf({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } });
beforeEach(() => { vi.resetAllMocks(); db.mandate.findUnique.mockResolvedValue(m); });

describe('Anschluss für KI-Helfer', () => {
  it('lässt ohne gültigen Schlüssel niemanden rein und sucht nur nach dem Prüfwert', async () => {
    expect((await ruf({}, null)).status).toBe(401); expect((await ruf({}, 'falsch')).status).toBe(401);
    expect(db.mandate.findUnique).not.toHaveBeenCalled();
    db.mandate.findUnique.mockResolvedValue(null); expect((await ruf({})).status).toBe(401);
    expect(db.mandate.findUnique).toHaveBeenCalledWith({ where: { tokenHash: createHash('sha256').update(KEY).digest('hex') } });
  });
  it('spricht das Protokoll', async () => {
    expect((await ruf({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } })).json.result.protocolVersion).toBe('2025-03-26');
    expect((await ruf({ jsonrpc: '2.0', method: 'notifications/initialized' })).status).toBe(202);
    expect((await ruf({ jsonrpc: '2.0', id: 2, method: 'tools/list' })).json.result.tools).toHaveLength(4);
    expect((await ruf({ jsonrpc: '2.0', id: 3, method: 'geheim' })).json.error.code).toBe(-32601);
    expect((await ruf('kaputt')).status).toBe(400); expect((await ruf('x'.repeat(10_001))).status).toBe(413); expect(GET().status).toBe(405);
  });
  it('zeigt das Blatt und sagt bei einer beendeten Vollmacht Nein', async () => {
    expect((await werkzeug('vollmacht_lesen')).json.result.content[0].text).toContain('Einkaufen bis 50');
    db.mandate.findUnique.mockResolvedValue({ ...m, revokedAt: new Date() });
    expect((await werkzeug('vollmacht_lesen')).json.result.structuredContent.stand).toBe('beendet');
    db.mandateRequest.findFirst.mockResolvedValue({ id: NR, status: 'erlaubt', createdAt: new Date(), decidedAt: new Date(), resultAt: null, rule: 'x' });
    expect((await werkzeug('antwort_abholen', { nummer: NR })).json.result.structuredContent.stand).toBe('beendet');
  });
  it('sagt bei einem Ausfall nie Ja und verrät nichts', async () => {
    db.$transaction.mockRejectedValue(new Error('geheimer Datenbankname'));
    const { result } = (await werkzeug('darf_ich', { tat: 'Einkaufen', was: 'Papier', betrag_euro: 5 })).json;
    expect(result.isError).toBe(true); expect(result.content[0].text).toMatch(/Handle nicht/); expect(result.content[0].text).not.toMatch(/geheim|JA/);
  });
  it('weist schlechte Angaben ab, bevor etwas gespeichert wird', async () => {
    for (const a of [{}, { tat: 'Einkaufen' }, { tat: 'Einkaufen', was: 'x', betrag_euro: -5 }, { tat: 'Einkaufen', was: 'x', betrag_euro: '5' }]) expect((await werkzeug('darf_ich', a)).json.result.isError).toBe(true);
    expect(db.$transaction).not.toHaveBeenCalled();
  });
});

describe('MÔRAs Blatt', () => {
  const mora = { ...m, kind: 'mora', helper: 'MÔRA', rules: [{ tat: 'Notizen anlegen', art: 'allein' }, { tat: 'Notizen ändern', art: 'fragen' }, { tat: 'Ordner anlegen', art: 'nie' }, { tat: 'Sich etwas merken', art: 'fragen' }] };
  const mit = (blatt: unknown) => {
    const create = vi.fn(async ({ data }) => ({ ...data, createdAt: new Date(), resultAt: null }));
    db.mandate.findUnique.mockResolvedValue(blatt);
    db.$transaction.mockImplementation((f) => f({ $queryRaw: vi.fn(), mandate: { findUnique: async () => blatt }, mandateRequest: { findMany: async () => [], count: async () => 0, create } }));
    return create;
  };
  const stand = async (name: string, tat: string) => (await werkzeug(name, { tat, was: 'x' })).json.result;
  it('fragt im OS statt per Mail und schreibt das Ja erst dann auf', async () => {
    const create = mit(mora);
    expect((await stand('darf_ich', 'Notizen ändern')).structuredContent.stand).toBe('im_os_fragen'); expect(create).not.toHaveBeenCalled();
    expect((await stand('bestaetigt', 'Notizen ändern')).structuredContent.stand).toBe('erlaubt'); expect(create.mock.calls[0][0].data).toMatchObject({ status: 'erlaubt', decidedBy: 'im-os' });
    expect((await stand('darf_ich', 'Notizen anlegen')).structuredContent.stand).toBe('erlaubt'); expect(create.mock.calls[1][0].data.decidedBy).toBeNull();
  });
  it('lässt ein Nie auch nach einem Ja im OS nicht durch', async () => { mit(mora); expect((await stand('bestaetigt', 'Ordner anlegen')).structuredContent.stand).toBe('verboten'); });
  it('gibt das Bestätigen keinem anderen Helfer', async () => {
    const create = mit({ ...m, kind: 'helfer' });
    expect((await stand('bestaetigt', 'Einkaufen')).isError).toBe(true); expect(create).not.toHaveBeenCalled();
    expect(JSON.stringify((await ruf({ jsonrpc: '2.0', id: 2, method: 'tools/list' })).json)).not.toContain('bestaetigt');
  });
  it('nimmt nur ihre vier Dinge, jedes einmal', async () => {
    const b = { helfer: 'MÔRA', gueltig: '2999-01-01', unterschrift: PFAD };
    for (const regeln of [mora.rules.slice(1), [...mora.rules, { tat: 'Einkaufen', art: 'allein' }], [mora.rules[0], mora.rules[0], mora.rules[1], mora.rules[2]]]) await expect(schreibe('o@example.com', null, { ...b, regeln }, 'mora')).rejects.toThrow('genau einmal');
  });
});

describe('Nur der Mensch entscheidet', () => {
  it('erlaubt nur mit Unterschrift und nur, was ihm gehört und noch offen ist', async () => {
    await expect(entscheide('o@example.com', NR, true)).rejects.toThrow('Unterschrift');
    db.mandateRequest.updateMany.mockResolvedValue({ count: 0 });
    await expect(entscheide('o@example.com', NR, true, PFAD)).rejects.toThrow('schon beantwortet');
    expect(db.mandateRequest.updateMany.mock.calls[0][0].where).toMatchObject({ id: NR, status: 'offen', mandate: { ownerEmail: 'o@example.com', revokedAt: null } });
  });
  it('nimmt kein Blatt ohne Unterschrift, mit altem Datum oder fremdem Code', async () => {
    const b = { helfer: 'Claude', gueltig: '2999-01-01', regeln: [{ tat: 'Einkaufen', art: 'allein' }], unterschrift: PFAD };
    for (const x of [{ unterschrift: '' }, { unterschrift: 'pfad:M1 1"/><script>' }, { gueltig: '2020-01-01' }, { regeln: [] }, { regeln: [{ tat: '', art: 'allein' }] }]) await expect(schreibe('o@example.com', null, { ...b, ...x })).rejects.toThrow();
  });
});
