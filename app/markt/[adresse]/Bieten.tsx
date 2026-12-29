'use client';

import { useRef, useState } from 'react';
import { VON, euro, gebuehr, preisGueltig, type Domain } from '@/lib/domain-markt';

export default function Bieten({ domain }: { domain: Domain }) {
  const [preis, setPreis] = useState('');
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const preisFeld = useRef<HTMLInputElement>(null);
  const mailFeld = useRef<HTMLInputElement>(null);
  const zahl = preis === '' ? NaN : Number(preis);

  async function senden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLaeuft(true);
    setFehler('');
    try {
      const r = await fetch('/api/markt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, preis: zahl, mail: f.get('mail'), idee: f.get('idee'), fax: f.get('fax') || undefined }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.id) { window.location.assign(`/markt/angebot/${j.id}`); return; }
      setFehler(j.fehler || 'Das hat nicht geklappt. Versuch es gleich noch einmal.');
      (/Mail/.test(j.fehler) ? mailFeld : preisFeld).current?.focus();
    } catch {
      setFehler('Keine Verbindung. Versuch es gleich noch einmal.');
    }
    setLaeuft(false);
  }

  return (
    <form onSubmit={senden} noValidate>
      <label htmlFor="preis">Was ist sie dir wert?</label>
      <div className="preis">
        <input ref={preisFeld} id="preis" type="number" inputMode="numeric" step={1} placeholder="0" value={preis} onChange={(e) => setPreis(e.target.value)} aria-describedby="dazu" />
        <span>€</span>
      </div>
      <p id="dazu" className="dazu">
        {preisGueltig(zahl) ? `Dazu kommen etwa ${euro(gebuehr(zahl))} für den Treuhänder Escrow.com.` : `Ab ${euro(VON)}. Bezahlt wird erst nach unserer Zusage.`}
      </p>
      <label htmlFor="mail">Deine Mailadresse</label>
      <input ref={mailFeld} id="mail" name="mail" className="zeile" type="email" autoComplete="email" maxLength={200} />
      <label htmlFor="idee">Was hast du damit vor? <small>(freiwillig)</small></label>
      <textarea id="idee" name="idee" rows={3} maxLength={300} />
      <div className="falle" aria-hidden="true"><label htmlFor="fax">Bitte leer lassen</label><input id="fax" name="fax" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={laeuft}>{laeuft ? 'Schicke ab …' : 'Angebot machen'}</button>
      <p className="fehler" role="alert">{fehler}</p>
      <p className="klein">Wir speichern deine Angaben, um dir zu antworten. <a href="/de/rechtliches/datenschutz#domain-markt" target="_blank">Datenschutz</a></p>
    </form>
  );
}
