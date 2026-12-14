import Link from 'next/link';
import { ArrowUpRight, CircleHelp, Fingerprint, ShieldAlert } from 'lucide-react';
import styles from './AiRealityTeaser.module.css';

const COPY = {
  de: {
    eyebrow: 'KI / Einordnung',
    introduction: 'Drei Fragen, die eine überzeugende Antwort offenlässt.',
    layers: [
      { number: '01', Icon: CircleHelp, question: 'Klingt sicher.', counterpoint: 'Ist es auch belegt?' },
      { number: '02', Icon: Fingerprint, question: 'Wirkt verbunden.', counterpoint: 'Gehört es wirklich zusammen?' },
      { number: '03', Icon: ShieldAlert, question: 'Kann etwas auslösen.', counterpoint: 'Wer gibt es frei?' },
    ],
    step: 'Inszenierte Begegnung · keine Live-Analyse',
    action: 'Deep View öffnen',
    exampleToggle: 'An einem Auftrag ansehen',
    example: [
      ['Ausgangslage', 'Eine Kundin möchte ihren Auftrag morgen statt Freitag bekommen.'],
      ['Was MÔRA zusammenführt', 'Die Werkstatt meldet: fertig. Der Kurier hat morgen Platz, die Buchung muss bis 16 Uhr raus. In der Kundenakte fehlt die Versandfreigabe.'],
      ['Was du noch entscheidest', 'Wer kann den Versand rechtzeitig freigeben? Davon hängt ab, welchen Liefertermin du zusagen kannst.'],
    ],
  },
  en: {
    eyebrow: 'AI / In context',
    introduction: 'Three questions a convincing answer may leave unanswered.',
    layers: [
      { number: '01', Icon: CircleHelp, question: 'Sounds certain.', counterpoint: 'Is there evidence?' },
      { number: '02', Icon: Fingerprint, question: 'Looks connected.', counterpoint: 'Does it really belong together?' },
      { number: '03', Icon: ShieldAlert, question: 'Could trigger an action.', counterpoint: 'Who approved it?' },
    ],
    step: 'Staged encounter · no live analysis',
    action: 'Open Deep View',
    exampleToggle: 'See it on a real-world task',
    example: [
      ['What changed', 'A client asks to receive an order tomorrow instead of Friday.'],
      ['What MÔRA connects', 'The workshop reports it is ready. A courier has space tomorrow, but needs the booking by 4 pm. The customer record shows that shipping approval is still missing.'],
      ['What you still decide', 'Who can approve shipping in time? That determines which delivery date you can promise.'],
    ],
  },
} as const;

/** A hint of the risky / fascinating AI landscape. The page beyond supplies clarity. */
export default function AiRealityTeaser({ locale }: { locale: 'de' | 'en' }) {
  const c = COPY[locale];
  return (
    <aside className={styles.world} aria-label={c.eyebrow}>
      <div className={styles.glow} aria-hidden="true" />
      <p className={styles.eyebrow}>{c.eyebrow}</p>
      <p className={styles.intro}>{c.introduction}</p>
      <div className={styles.signals}>
        {c.layers.map(({ number, Icon, question, counterpoint }) => (
          <div className={styles.signal} key={number}>
            <span className={styles.number}>{number}</span>
            <Icon size={20} strokeWidth={1.2} aria-hidden="true" className={styles.icon} />
            <div className={styles.signalText}>
              <strong>{question}</strong>
              <span>{counterpoint}</span>
            </div>
          </div>
        ))}
      </div>
      <details className={styles.workflow}>
        <summary>{c.exampleToggle}</summary>
        <dl>{c.example.map(([label, detail]) => <div key={label}>
          <dt>{label}</dt>
          <dd>{detail}</dd>
        </div>)}</dl>
      </details>
      <div className={styles.ending}>
        <span className={styles.disclaimer}>{c.step}</span>
        <Link href={locale === 'de' ? '/mora/deep-view' : '/en/mora/deep-view'} className={styles.link}>
          {c.action}<ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
