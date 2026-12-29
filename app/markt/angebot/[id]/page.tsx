import { notFound } from 'next/navigation';
import { IDEEN, euro, istDomain, marktOffen, type Stand } from '@/lib/domain-markt';
import { zeigAngebot } from '@/lib/domain-markt-server';
import Rahmen, { Name } from '../../Rahmen';
import Nachsehen from './Nachsehen';

export const dynamic = 'force-dynamic';
const SCHRITT: Partial<Record<Stand, number>> = { offen: 1, zugesagt: 2, bezahlt: 3, uebergeben: 4, fertig: 5 };

// Bleibt auch erreichbar, wenn der Markt wieder zu ist: Laufende Käufe müssen zu Ende gehen.
export default async function Angebot({ params }: { params: Promise<{ id: string }> }) {
  const a = await zeigAngebot((await params).id);
  if (!a || !istDomain(a.domain)) notFound();
  const n = SCHRITT[a.status as Stand] ?? 0;
  const schritte: [string, React.ReactNode][] = [
    [`Dein Angebot: ${euro(a.price)}`, null],
    ['SAIMÔR sagt zu', n === 1 && 'Heb dir den Link zu dieser Seite auf. Hier siehst du, wie es weitergeht.'],
    ['Du bezahlst bei Escrow.com', n === 2 && <>Der Treuhänder schreibt dir. Mit seiner Gebühr sind es etwa {euro(a.price + a.fee)}. Bezahle nur auf <a href="https://www.escrow.com" target="_blank" rel="noopener noreferrer">www.escrow.com</a>, nie an uns direkt.</>],
    ['Die Adresse zieht zu dir um', n === 3 && 'Dein Geld liegt beim Treuhänder. Wir übergeben sie jetzt.'],
    ['Du schaust nach, dann bekommen wir das Geld', n === 4 && 'Ist die Adresse in deinem Konto? Dann bestätige es bei Escrow.com.'],
  ];
  return (
    <Rahmen farbe={a.domain} alle={marktOffen()}>
      <Name domain={a.domain} />
      {n === 0 ? (
        <p className="satz">{a.status === 'abgelehnt' ? `Diesmal nicht. Dein Angebot über ${euro(a.price)} wurde abgelehnt.` : 'Dieser Verkauf wurde abgebrochen. Hast du schon bezahlt, liegt dein Geld bei Escrow.com. Melde dich dort.'}</p>
      ) : (
        <>
          <p className="satz">{n === 5 ? 'Sie gehört dir. Mach was draus.' : IDEEN[a.domain]}</p>
          <ol className="weg">
            {schritte.map(([titel, text], i) => (
              <li key={titel} className={i < n ? 'da' : i === n ? 'jetzt' : ''} aria-current={i === n ? 'step' : undefined}><b>{titel}</b>{text}</li>
            ))}
          </ol>
        </>
      )}
      {n > 0 && n < 5 && <Nachsehen />}
    </Rahmen>
  );
}
