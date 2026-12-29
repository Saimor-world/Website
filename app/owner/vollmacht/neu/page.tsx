import Link from 'next/link';
import { MORA_TATEN, tag } from '@/lib/vollmacht';
import Erteilen from '../Erteilen';
import Rahmen from '../Rahmen';
import { inhaber } from '../wer';

export const dynamic = 'force-dynamic';
export default async function Neu({ searchParams }: { searchParams: Promise<{ fuer?: string }> }) {
  await inhaber('/owner/vollmacht/neu');
  const { fuer } = await searchParams, gueltig = tag(new Date(Date.now() + 90 * 86400e3));
  if (fuer === 'mora') return (
    <Rahmen farbe="lila">
      <p className="hinweis">Diese vier Dinge kann MÔRA heute selbst tun. Tipp eins an und entscheide, ob sie dich vorher fragen soll.</p>
      <Erteilen fuer="mora" id={null} heute={tag()} start={{ helfer: 'MÔRA', gueltig, regeln: MORA_TATEN.map((tat, i) => ({ tat, art: i ? 'fragen' : 'allein' })) }} />
    </Rahmen>
  );
  if (fuer === 'helfer') return (
    <Rahmen farbe="lila"><Erteilen id={null} heute={tag()} start={{ helfer: 'Claude', gueltig, regeln: [
      { tat: 'Termine bestätigen', art: 'allein' }, { tat: 'Einkaufen', art: 'allein', bis: 50, monat: 200 },
      { tat: 'Mail an neue Kunden', art: 'fragen' }, { tat: 'Verträge abschließen', art: 'nie' },
    ] }} /></Rahmen>
  );
  return (
    <Rahmen farbe="lila"><h1>Für wen ist sie?</h1>
      <div className="fuer">
        <Link href="/owner/vollmacht/neu?fuer=mora"><h2>MÔRA</h2><p>Was sie im OS ohne Rückfrage tun darf. Sonst fragt sie dich gleich dort.</p></Link>
        <Link href="/owner/vollmacht/neu?fuer=helfer"><h2>Ein anderer Helfer</h2><p>Zum Beispiel Claude. Seine Fragen kommen hierher, auch aufs Handy.</p></Link>
      </div></Rahmen>
  );
}
