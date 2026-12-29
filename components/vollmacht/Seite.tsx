import type { Metadata } from 'next';
import Link from 'next/link';

const SEITEN = [['vollmacht', 'lila'], ['agentpolicy', 'rot'], ['cosigners', 'blau'], ['belege', 'gelb']] as const;
export type Name = (typeof SEITEN)[number][0];
const TEXT: Record<Name, [string, string]> = {
  vollmacht: ['Was darf deine KI allein?', 'Schreib es auf ein Blatt. Bei allem anderen muss sie dich fragen.'],
  agentpolicy: ['Bis hierhin allein.', 'Darüber bleibt die Schranke zu, bis du Ja sagst.'],
  cosigners: ['Sie schlägt vor. Du unterschreibst.', 'Die Frage kommt mit Preis und Grund. Ohne dein Ja passiert nichts.'],
  belege: ['Deine KI kauft ein. Hier ist der Zettel.', 'Darauf steht, was sie getan hat und wer es erlaubt hat.'],
};
const WEITER: Record<Name, string> = { vollmacht: 'Das ganze Blatt', agentpolicy: 'Die Grenze', cosigners: 'Die Frage', belege: 'Der Beleg' };
export const kopf = (n: Name): Metadata => ({ title: { absolute: `${TEXT[n][0]} ${n}.xyz` }, description: TEXT[n].join(' '), alternates: { canonical: `/${n}` }, openGraph: { title: TEXT[n][0], description: TEXT[n][1] } });

export default function Seite({ name, children }: { name: Name; children: React.ReactNode }) {
  const farbe = SEITEN.find(([n]) => n === name)![1];
  return (
    <div className={`vm ${farbe}`}>
      <header><a href="/xyz">SAIMÔR .xyz</a><a href="/de/kontakt">Mitmachen</a></header>
      <main className="probe">
        <div className="wort"><p className="adresse">{name}<i>.xyz</i></p><h1>{TEXT[name][0].split(/(?<=\.) /).map((s) => <span key={s}>{s} </span>)}</h1><p className="satz">{TEXT[name][1]}</p></div>
        {children}
      </main>
      <nav className="teile" aria-label="Die vier Teile">{SEITEN.filter(([n]) => n !== name).map(([n, f]) => <Link key={n} href={`/${n}`} className={f}><b>{WEITER[n]}</b><span>{n}.xyz</span></Link>)}</nav>
      <footer><p>Zum Ausprobieren. Hier wird nichts gespeichert, gekauft oder verschickt. Die echte Vollmacht gibt es noch nicht für alle. Willst du sie haben, <a href="/de/kontakt">schreib uns</a>.</p><p><a href="/de/rechtliches/impressum">Impressum</a> <a href="/de/rechtliches/datenschutz">Datenschutz</a></p></footer>
    </div>
  );
}
