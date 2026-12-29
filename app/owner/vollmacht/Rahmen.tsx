import Link from 'next/link';

export default function Rahmen({ farbe = 'weiss', hier, children }: { farbe?: string; hier?: 'uebersicht' | 'belege'; children: React.ReactNode }) {
  return (
    <div className={`vm ${farbe}`}>
      <header><Link href="/owner">Owner</Link><nav aria-label="Vollmacht"><Link href="/owner/vollmacht" aria-current={hier === 'uebersicht' ? 'page' : undefined}>Vollmachten</Link><Link href="/owner/vollmacht/belege" aria-current={hier === 'belege' ? 'page' : undefined}>Belege</Link></nav></header>
      <main>{children}</main>
    </div>
  );
}
