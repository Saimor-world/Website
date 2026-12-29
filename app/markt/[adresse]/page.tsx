import { notFound } from 'next/navigation';
import { IDEEN, istDomain, marktOffen } from '@/lib/domain-markt';
import { vergeben } from '@/lib/domain-markt-server';
import Rahmen, { Name } from '../Rahmen';
import Bieten from './Bieten';

export const dynamic = 'force-dynamic';

export default async function Adresse({ params }: { params: Promise<{ adresse: string }> }) {
  const { adresse } = await params;
  if (!marktOffen() || !istDomain(adresse)) notFound();
  const weg = (await vergeben()).includes(adresse);
  return (
    <Rahmen farbe={adresse}>
      <Name domain={adresse} />
      <p className="satz">{weg ? 'Diese Adresse ist schon vergeben.' : IDEEN[adresse]}</p>
      {!weg && <Bieten domain={adresse} />}
    </Rahmen>
  );
}
