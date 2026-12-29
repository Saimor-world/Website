import Link from 'next/link';

export default function Rahmen({ farbe = '', alle = true, children }: { farbe?: string; alle?: boolean; children: React.ReactNode }) {
  return (
    <div className={`markt ${farbe}`}>
      <header><a href="/xyz">SAIMÔR .xyz</a>{alle && <Link href="/markt">Alle Adressen</Link>}</header>
      <div className="buehne">{children}</div>
      <footer><a href="/de/rechtliches/impressum">Impressum</a><a href="/de/rechtliches/datenschutz#domain-markt">Datenschutz</a></footer>
    </div>
  );
}
export function Name({ domain }: { domain: string }) {
  return <h1 className={domain.length > 12 ? 'lang' : ''}>{domain}<i>.xyz</i></h1>;
}
