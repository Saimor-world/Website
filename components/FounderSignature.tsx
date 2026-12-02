'use client';

import { useState } from 'react';
import styles from './FounderSignature.module.css';

export default function FounderSignature({ locale }: { locale: 'de' | 'en' }) {
  const de = locale === 'de';
  const [play, setPlay] = useState(0);
  return (
    <section id="signature" className={styles.section} aria-labelledby="signature-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{de ? 'EIN PERSÖNLICHES VERSPRECHEN' : 'A PERSONAL PROMISE'}</p>
        <h2 id="signature-title" className={styles.heading} lang="en">Make work fun again.</h2>
        <p className={styles.copy}>{de ? 'Arbeit soll wieder Raum für Neugier, Kreativität und das Wesentliche lassen. Dafür bauen wir SAIMÔR.' : 'Work should leave room for curiosity, creativity and what matters. That is why we are building SAIMÔR.'}</p>
        <div className={styles.canvas}>
          <svg key={play} className={play ? styles.play : styles.still} viewBox="0 0 640 230" aria-hidden="true">
            <g className={styles.statement} fill="currentColor" textAnchor="middle" fontFamily="Georgia, serif" fontSize="49">
              <text x="320" y="92">Make work</text><text x="320" y="153">fun again.</text>
            </g>
            <g className={styles.fusion} transform="translate(165 34)" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 80 L24 0 L58 54 L92 0 L116 80 L92 160 L58 106 L24 160 Z M0 80 H116"/>
              <path d="M116 80 C155 80 165 80 183 80 M187 145 L187 20 Q187 0 212 9 M164 70 H225 M224 111 C232 71 274 69 275 96 C275 123 231 130 224 111 M275 83 L275 120 Q280 128 307 109"/>
            </g>
            <g className={styles.name} fill="currentColor" textAnchor="middle" fontFamily="Georgia, serif">
              <text x="320" y="125" fontSize="37">Marius Fahrländer</text>
            </g>
            <g className={styles.signature} fill="currentColor" textAnchor="middle">
              <text x="320" y="124" fontFamily="'Snell Roundhand', 'Segoe Script', 'Brush Script MT', cursive" fontStyle="italic" fontSize="44">Marius Fahrländer</text>
              <path d="M130 153 Q290 138 513 145" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </g>
          </svg>
          <p className={styles.signed}>Marius Fahrländer · SAIMÔR</p>
        </div>
        <button type="button" className={styles.button} onClick={() => setPlay(n => n + 1)}>
          {de ? 'Verwandlung ansehen' : 'Watch the transformation'}
        </button>
      </div>
    </section>
  );
}
