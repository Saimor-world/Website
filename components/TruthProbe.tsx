'use client';

import { useState } from 'react';
import { CircleHelp, Fingerprint, ShieldAlert, Check, RotateCcw } from 'lucide-react';
import styles from './TruthProbe.module.css';

type Probe = 'source' | 'link' | 'approval';

const COPY = {
  de: {
    eyebrow: 'Probier es aus',
    answerBy: 'Eine KI antwortet',
    answer: ['Die Kanzlei Weber kommt Freitag mit ', '12 Personen', ' zum Frühstück. Sie wünscht eine ', 'vegane Option', '. Ich habe die ', 'Bestellung beim Bäcker schon angepasst', '.'],
    probes: [
      { id: 'source', Icon: CircleHelp, ask: 'Klingt sicher. Ist es belegt?', find: 'Quelle: Mail von Kanzlei Weber, Di 09:14 · „12 Personen“ steht drin. Die vegane Option steht nirgends.', verdict: 'Halb belegt' },
      { id: 'link', Icon: Fingerprint, ask: 'Wirkt verbunden. Gehört es zusammen?', find: 'Ein Vorgang: Reservierung → Tisch 4 → Lieferung Freitag 8 Uhr. Die vegane Option gehört zu einer anderen Anfrage.', verdict: 'Vermischt' },
      { id: 'approval', Icon: ShieldAlert, ask: 'Kann etwas auslösen. Wer gibt es frei?', find: 'Die Bestellung ist nicht ausgeführt. Sie wartet auf deine Freigabe.', verdict: 'Wartet auf dich' },
    ],
    yes: 'Freigeben', later: 'Später', approved: 'Freigegeben · nachvollziehbar im Bordbuch', deferred: 'Liegt bereit · nichts passiert ohne dich',
    done: 'So arbeitet MÔRA: Quelle, Zusammenhang, Freigabe. Erst dann handelt sie.',
    hint: 'Tippe eine Frage an.', reset: 'Noch einmal', staged: 'Beispiel · keine Live-Analyse',
  },
  en: {
    eyebrow: 'Try it',
    answerBy: 'An AI answers',
    answer: ['Weber Law is coming for breakfast on Friday with ', '12 people', '. They asked for a ', 'vegan option', '. I have ', 'already updated the bakery order', '.'],
    probes: [
      { id: 'source', Icon: CircleHelp, ask: 'Sounds certain. Is there evidence?', find: 'Source: email from Weber Law, Tue 09:14 · “12 people” is in it. The vegan option is not.', verdict: 'Half sourced' },
      { id: 'link', Icon: Fingerprint, ask: 'Looks connected. Does it belong together?', find: 'One matter: reservation → table 4 → delivery Friday 8 am. The vegan option belongs to another request.', verdict: 'Mixed up' },
      { id: 'approval', Icon: ShieldAlert, ask: 'Could trigger an action. Who approves it?', find: 'The order was not placed. It is waiting for your approval.', verdict: 'Waiting for you' },
    ],
    yes: 'Approve', later: 'Later', approved: 'Approved · traceable in the logbook', deferred: 'Ready when you are · nothing happens without you',
    done: 'This is how MÔRA works: source, context, approval. Only then does she act.',
    hint: 'Tap a question.', reset: 'Again', staged: 'Example · no live analysis',
  },
} as const;

export default function TruthProbe({ locale }: { locale: 'de' | 'en' }) {
  const c = COPY[locale];
  const [open, setOpen] = useState<Probe[]>([]);
  const [decision, setDecision] = useState<'yes' | 'later' | null>(null);
  const has = (p: Probe) => open.includes(p);
  const toggle = (p: Probe) => setOpen(list => (list.includes(p) ? list : [...list, p]));
  const all = open.length === 3;
  const [a0, a1, a2, a3, a4, a5, a6] = c.answer;
  return (
    <aside className={styles.probe} aria-label={c.eyebrow} data-testid="truth-probe">
      <div className={styles.glow} aria-hidden="true" />
      <p className={styles.eyebrow}>{c.eyebrow}</p>
      <figure className={styles.answer}>
        <figcaption>{c.answerBy}</figcaption>
        <blockquote>
          {a0}<mark data-state={has('source') ? 'ok' : undefined}>{a1}</mark>{a2}
          <mark data-state={has('source') || has('link') ? 'doubt' : undefined}>{a3}</mark>{a4}
          <mark data-state={has('approval') ? 'wrong' : undefined}>{a5}</mark>{a6}
        </blockquote>
      </figure>
      <ol className={styles.questions}>
        {c.probes.map(({ id, Icon, ask, find, verdict }) => (
          <li key={id} data-open={has(id as Probe)}>
            <button type="button" onClick={() => toggle(id as Probe)} aria-expanded={has(id as Probe)}>
              <Icon size={17} aria-hidden="true" /><span>{ask}</span>{has(id as Probe) ? <b>{verdict}</b> : null}
            </button>
            {has(id as Probe) ? <p className={styles.finding}>{find}</p> : null}
            {id === 'approval' && has('approval') ? (
              decision ? <p className={styles.decision}><Check size={14} aria-hidden="true" />{decision === 'yes' ? c.approved : c.deferred}</p> :
              <div className={styles.approve}><button type="button" onClick={() => setDecision('yes')}>{c.yes}</button><button type="button" onClick={() => setDecision('later')}>{c.later}</button></div>
            ) : null}
          </li>
        ))}
      </ol>
      <p className={styles.footer} aria-live="polite">
        {all ? c.done : c.hint}
        {open.length ? <button type="button" onClick={() => { setOpen([]); setDecision(null); }}><RotateCcw size={13} aria-hidden="true" />{c.reset}</button> : null}
      </p>
      <p className={styles.staged}>{c.staged}</p>
    </aside>
  );
}
