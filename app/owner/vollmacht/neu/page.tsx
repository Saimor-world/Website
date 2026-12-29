import { tag } from '@/lib/vollmacht';
import Erteilen from '../Erteilen';
import Rahmen from '../Rahmen';
import { inhaber } from '../wer';

export const dynamic = 'force-dynamic';
export default async function Neu() {
  await inhaber('/owner/vollmacht/neu');
  return (
    <Rahmen farbe="lila"><Erteilen id={null} heute={tag()} start={{ helfer: 'Claude', gueltig: tag(new Date(Date.now() + 90 * 86400e3)), regeln: [
      { tat: 'Termine bestätigen', art: 'allein' }, { tat: 'Einkaufen', art: 'allein', bis: 50, monat: 200 },
      { tat: 'Mail an neue Kunden', art: 'fragen' }, { tat: 'Verträge abschließen', art: 'nie' },
    ] }} /></Rahmen>
  );
}
