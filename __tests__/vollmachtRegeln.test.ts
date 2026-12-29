// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { euro, pruefe, satz, schlageVor, stand, tag, uebernimm, type Entschieden, type Regel } from '@/lib/vollmacht';

const blatt: Regel[] = [
  { tat: 'Termine bestätigen', art: 'allein' },
  { tat: 'Einkaufen', art: 'allein', bis: 50, monat: 200 },
  { tat: 'Mail an neue Kunden', art: 'fragen' },
  { tat: 'Verträge abschließen', art: 'nie' },
];
const kauf = (betrag?: number, bei = 'Druckerei Nord') => ({ tat: 'Einkaufen', betrag, bei });

describe('Was darf die KI allein?', () => {
  it('erlaubt, fragt und verbietet wie auf dem Blatt', () => {
    expect(pruefe(blatt, { tat: '  termine  BESTÄTIGEN ' }).antwort).toBe('ja');
    expect(pruefe(blatt, kauf(50)).antwort).toBe('ja');
    expect(pruefe(blatt, kauf(50.01))).toEqual({ antwort: 'fragen', grund: 'Allein geht es nur bis 50\u00a0€.' });
    expect(pruefe(blatt, { tat: 'Mail an neue Kunden' }).antwort).toBe('fragen');
    expect(pruefe(blatt, { tat: 'Verträge abschließen', betrag: 1 }).antwort).toBe('nein');
  });
  it('fragt bei allem, was fehlt oder unbekannt ist', () => {
    expect(pruefe(blatt, { tat: 'Konto löschen' }).antwort).toBe('fragen');
    expect(pruefe(blatt, kauf()).grund).toBe('Der Betrag fehlt.');
    expect(pruefe([], kauf(1)).antwort).toBe('fragen');
  });
  it('lässt sich mit vielen kleinen Käufen nicht austricksen', () => {
    const bisher = [{ tat: 'einkaufen', bei: 'A', cent: 9000 }, { tat: 'Einkaufen', bei: null, cent: 7000 }, { tat: 'Anderes', bei: 'A', cent: 99999 }];
    expect(pruefe(blatt, kauf(40), bisher).antwort).toBe('ja');
    expect(pruefe(blatt, kauf(40.01), bisher).antwort).toBe('fragen');
  });
  it('nimmt die genauere Regel, aber Nie gewinnt immer', () => {
    const genau: Regel[] = [...blatt, { tat: 'Einkaufen', art: 'allein', bis: 90, nur: 'Druckerei Nord' }];
    expect(pruefe(genau, kauf(84)).antwort).toBe('ja');
    expect(pruefe(genau, kauf(84, 'Woanders')).antwort).toBe('fragen');
    expect(pruefe([...genau, { tat: 'Einkaufen', art: 'nie' }], kauf(1)).antwort).toBe('nein');
    expect(pruefe([...blatt, { tat: 'Einkaufen', art: 'nie', nur: 'Shop X' }], kauf(1, 'shop x')).antwort).toBe('nein');
    expect(pruefe([...blatt, { tat: 'Einkaufen', art: 'fragen', nur: 'Shop X' }], kauf(1, 'Shop X')).antwort).toBe('fragen');
  });
});

describe('Dazulernen', () => {
  const ja = (n: number, c: number | null = 8400, ab = 1): Entschieden[] => Array.from({ length: n }, (_, i) => ({ tat: 'Einkaufen', bei: 'Druckerei Nord', cent: c, erlaubt: true, wann: new Date(Date.UTC(2027, 1, ab + i)) }));
  it('fragt erst nach zehnmal Ja und schlägt enge Grenzen vor', () => {
    expect(schlageVor(blatt, ja(9))).toBeNull();
    const v = schlageVor(blatt, ja(10))!;
    expect(v).toMatchObject({ mal: 10, regel: { tat: 'Einkaufen', art: 'allein', nur: 'Druckerei Nord', bis: 90, monat: 840 } });
    const neu = uebernimm(blatt, v.regel);
    expect(pruefe(neu, kauf(84)).antwort).toBe('ja');
    expect(schlageVor(neu, ja(10))).toBeNull();
    expect(uebernimm(neu, { ...v.regel, bis: 120 })).toHaveLength(neu.length);
  });
  it('fängt nach einem Nein oder nach dem Weglegen von vorn an', () => {
    const nein: Entschieden = { tat: 'einkaufen', bei: 'druckerei nord', cent: 100, erlaubt: false, wann: new Date(Date.UTC(2027, 1, 5, 12)) };
    expect(schlageVor(blatt, [...ja(12), nein])).toBeNull();
    const { schluessel } = schlageVor(blatt, ja(10))!;
    expect(schlageVor(blatt, ja(12), { [schluessel]: new Date(Date.UTC(2027, 1, 4)).toISOString() })).toBeNull();
  });
  it('lernt bei MÔRAs eigenen Dingen auch ohne Gegenüber, sonst nicht', () => {
    const zehn = (tat: string): Entschieden[] => ja(10, null).map((e) => ({ ...e, tat, bei: null }));
    const mora: Regel[] = [{ tat: 'Notizen ändern', art: 'fragen' }, { tat: 'Ordner anlegen', art: 'nie' }];
    const v = schlageVor(mora, zehn('Notizen ändern'))!;
    expect(uebernimm(mora, v.regel)).toEqual([mora[1], { tat: 'Notizen ändern', art: 'allein', nur: undefined }]);
    expect(schlageVor(mora, zehn('Ordner anlegen'))).toBeNull();
    expect(schlageVor(blatt, zehn('Mail an neue Kunden'))).toBeNull();
  });
  it('schlägt nie etwas Verbotenes vor', () => {
    expect(schlageVor([{ tat: 'Einkaufen', art: 'nie' }], ja(20))).toBeNull();
  });
});

it('zeigt Beträge, Sätze und Tage richtig', () => {
  expect(euro(123456)).toBe('1.234,56\u00a0€'); expect(euro(5000)).toBe('50\u00a0€'); expect(euro(5)).toBe('0,05\u00a0€');
  expect(satz(blatt[1])).toBe('Einkaufen bis 50\u00a0€, höchstens 200\u00a0€ im Monat');
  expect(tag(new Date('2027-03-31T21:59:00Z'))).toBe('2027-03-31'); expect(tag(new Date('2027-03-31T22:00:00Z'))).toBe('2027-04-01');
});
it('lässt Fragen und Zusagen nach einem Tag verfallen, Belege nicht', () => {
  const t = new Date('2027-01-01T00:00:00Z'), spaeter = t.getTime() + 25 * 3600e3, z = { createdAt: t, decidedAt: null, resultAt: null };
  expect(stand({ ...z, status: 'offen' }, t.getTime())).toBe('offen');
  expect(stand({ ...z, status: 'offen' }, spaeter)).toBe('verfallen');
  expect(stand({ ...z, status: 'erlaubt', decidedAt: new Date(spaeter) }, spaeter)).toBe('erlaubt');
  expect(stand({ ...z, status: 'erlaubt', decidedAt: t, resultAt: t }, spaeter)).toBe('erledigt');
  expect(stand({ ...z, status: 'abgelehnt' }, spaeter)).toBe('abgelehnt');
});
