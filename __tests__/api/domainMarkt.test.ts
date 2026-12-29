// @vitest-environment node
import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const m = vi.hoisted(() => ({
  count: vi.fn(), create: vi.fn(), updateMany: vi.fn(), deleteMany: vi.fn(), findUnique: vi.fn(), raw: vi.fn(),
  melde: vi.fn(), session: vi.fn(),
}));
vi.mock('@/lib/prisma', () => ({
  prisma: { domainOffer: { count: m.count, create: m.create, updateMany: m.updateMany, deleteMany: m.deleteMany, findUnique: m.findUnique }, $executeRaw: m.raw },
}));
vi.mock('@/lib/domain-markt-mail', async (echt) => ({ ...(await echt<object>()), meldeAngebot: m.melde }));
vi.mock('@/lib/auth', () => ({ authOptions: {} }));
vi.mock('next-auth', () => ({ getServerSession: m.session }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (u: string) => { throw new Error(`REDIRECT ${u}`); } }));

import { POST } from '@/app/api/markt/route';
import * as aktionen from '@/app/owner/xyz/actions';

const gut = { domain: 'belege', preis: 2500, mail: 'kauf@example.com', idee: 'Belege für Agenten' };
const post = (body: unknown, typ = 'application/json') => POST(new NextRequest('https://www.saimor.world/api/markt', {
  method: 'POST', headers: { 'content-type': typ, 'x-forwarded-for': '198.51.100.7' }, body: typeof body === 'string' ? body : JSON.stringify(body),
}));
const formular = (o: Record<string, string>) => { const f = new FormData(); Object.entries(o).forEach(([k, v]) => f.set(k, v)); return f; };

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv('MARKT_OFFEN', '1');
  vi.stubEnv('MORA_TICKET_SECRET', 'nur-fuer-tests-nur-fuer-tests-nur-fuer-tests');
  m.count.mockResolvedValue(0);
  m.create.mockImplementation(async ({ data }) => ({ id: data.id, domain: data.domain, price: data.price, fee: data.fee, status: 'offen' }));
});

describe('Angebot abgeben', () => {
  it('speichert, meldet und gibt nur den Link zurück', async () => {
    const r = await post(gut);
    expect(r.status).toBe(200);
    expect(r.headers.get('cache-control')).toBe('no-store');
    const j = await r.json();
    expect(Object.keys(j)).toEqual(['id']);
    expect(j.id).toMatch(/^[0-9a-f]{32}$/);
    const { data } = m.create.mock.calls[0][0];
    expect(data).toMatchObject({ domain: 'belege', price: 2500, fee: 65, email: 'kauf@example.com' });
    expect(JSON.stringify(data)).not.toContain('198.51.100.7');
    expect(m.melde).toHaveBeenCalledOnce();
    expect(JSON.stringify(m.melde.mock.calls[0])).not.toContain('kauf@example.com');
  });
  it('ist zu, solange der Schalter nicht auf 1 steht', async () => {
    vi.stubEnv('MARKT_OFFEN', '');
    expect((await post(gut)).status).toBe(404);
    expect(m.create).not.toHaveBeenCalled();
  });
  it.each([
    [{ ...gut, domain: 'saimor' }, 400], [{ ...gut, preis: 99 }, 400], [{ ...gut, preis: '2500' }, 400], [{ ...gut, mail: 'nix' }, 400],
    [{ ...gut, mail: 'a@example.com\nBcc: b@example.com' }, 400], [{ ...gut, idee: 'x'.repeat(301) }, 400], [{ ...gut, fax: '1' }, 400],
    ['kein json', 400], ['null', 400], ['[]', 400], ['x'.repeat(4001), 413],
  ])('lehnt Unsinn ab: %j', async (body, status) => {
    const r = await post(body);
    expect(r.status).toBe(status);
    expect((await r.json()).fehler).toBeTruthy();
    expect(m.create).not.toHaveBeenCalled();
  });
  it('nimmt keine Formulare fremder Seiten', async () => {
    expect((await post(JSON.stringify(gut), 'text/plain')).status).toBe(415);
  });
  it('bremst einen Anschluss und die Gesamtzahl', async () => {
    m.count.mockResolvedValueOnce(5);
    expect((await post(gut)).status).toBe(429);
    m.count.mockResolvedValueOnce(0).mockResolvedValueOnce(30);
    expect((await post(gut)).status).toBe(429);
    expect(m.create).not.toHaveBeenCalled();
  });
  it('nimmt nichts für eine vergebene Adresse', async () => {
    m.count.mockResolvedValueOnce(0).mockResolvedValueOnce(0).mockResolvedValueOnce(1);
    expect((await post(gut)).status).toBe(409);
  });
  it('verliert kein Angebot, wenn die Mail scheitert, und verrät bei Fehlern nichts', async () => {
    m.melde.mockRejectedValueOnce(new Error('smtp geheim'));
    expect((await post(gut)).status).toBe(200);
    m.create.mockRejectedValueOnce(new Error('postgres://geheim'));
    const r = await post(gut);
    expect(r.status).toBe(500);
    expect(await r.text()).not.toContain('geheim');
  });
});

describe('Owner', () => {
  const alle = Object.entries(aktionen);
  it.each([[null], [{ user: { role: 'trial' } }], [{ user: { email: 'x@example.com' } }]])('lässt sonst niemanden etwas ändern: %j', async (s) => {
    expect(alle).toHaveLength(4);
    m.session.mockResolvedValue(s);
    for (const [, a] of alle) await expect(a(formular({ id: 'a', von: 'zugesagt' }))).rejects.toThrow('REDIRECT /login?callbackUrl=/owner/xyz');
    expect(m.updateMany).not.toHaveBeenCalled();
  });
  it('ändert nur den Stand, den er beim Klicken gesehen hat', async () => {
    m.session.mockResolvedValue({ user: { role: 'owner' } });
    m.updateMany.mockResolvedValueOnce({ count: 1 });
    await expect(aktionen.weiterAction(formular({ id: 'a', von: 'zugesagt' }))).rejects.toThrow(/^REDIRECT \/owner\/xyz$/);
    expect(m.updateMany).toHaveBeenCalledWith({ where: { id: 'a', status: { in: ['zugesagt'] } }, data: { status: 'bezahlt' } });
    m.updateMany.mockResolvedValueOnce({ count: 0 });
    await expect(aktionen.weiterAction(formular({ id: 'a', von: 'zugesagt' }))).rejects.toThrow('hinweis=');
    for (const von of ['offen', 'fertig', 'constructor']) await expect(aktionen.weiterAction(formular({ id: 'a', von }))).rejects.toThrow('hinweis=');
    expect(m.updateMany).toHaveBeenCalledTimes(2);
  });
  it('sagt je Adresse nur einmal zu', async () => {
    m.session.mockResolvedValue({ user: { role: 'owner' } });
    m.updateMany.mockRejectedValueOnce({ code: 'P2002' });
    await expect(aktionen.zusagenAction(formular({ id: 'a' }))).rejects.toThrow('hinweis=zugesagt');
  });
});

describe('Nachricht', () => {
  it('geht nur aus der echten Website raus', async () => {
    const { meldeAngebot } = await vi.importActual<typeof import('@/lib/domain-markt-mail')>('@/lib/domain-markt-mail');
    for (const VERCEL_ENV of [undefined, 'preview', 'development'])
      expect(await meldeAngebot({ domain: 'belege', price: 100 }, { VERCEL_ENV, RESEND_API_KEY: 'x', SMTP_HOST: 'x', SMTP_USER: 'x', SMTP_PASS: 'x' })).toBe(false);
    expect(await meldeAngebot({ domain: 'belege', price: 100 }, { VERCEL_ENV: 'production' })).toBe(false);
  });
});
