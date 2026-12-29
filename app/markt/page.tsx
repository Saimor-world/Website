import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DOMAINS, marktOffen } from '@/lib/domain-markt';
import { aufraeumen, vergeben } from '@/lib/domain-markt-server';
import Rahmen from './Rahmen';

export const dynamic = 'force-dynamic';

export default async function Markt() {
  if (!marktOffen()) notFound();
  await aufraeumen();
  const weg = await vergeben();
  return (
    <Rahmen alle={false}>
      <h1>Welche nimmst du?</h1>
      <p className="satz">Such dir eine aus und nenn deinen Preis.</p>
      <ul className="wahl">
        {DOMAINS.map((d) => (
          <li key={d} className={d}>
            {weg.includes(d) ? <span>{d}.xyz<small>vergeben</small></span> : <Link href={`/markt/${d}`} prefetch={false}>{d}.xyz</Link>}
          </li>
        ))}
      </ul>
    </Rahmen>
  );
}
