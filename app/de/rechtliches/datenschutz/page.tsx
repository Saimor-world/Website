export const metadata = { alternates: { canonical: '/de/rechtliches/datenschutz', languages: { de: '/de/rechtliches/datenschutz', en: '/en/legal/privacy' } }, title: { absolute: 'Datenschutz – Saimôr' } };

export default function Page() {
  return (
    <div className="section">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-[28px] md:text-[34px] font-medium mb-8">Datenschutz</h1>

        {/* Poetic Introduction */}
        <div className="mb-12 p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl border border-yellow-200">
          <blockquote className="font-serif text-xl italic text-slate-700 leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            &ldquo;Klarheit braucht Vertrauen. Vertrauen braucht Transparenz.
            Transparenz über das, was wir sammeln, warum wir es tun und wie wir es schützen.&rdquo;
          </blockquote>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Verantwortlicher</h2>
          <p className="mb-6 text-slate-700">
            Saimôr / NextChapter<br />
            Wallmerstraße 30<br />
            70327 Stuttgart<br />
            E-Mail: contact@saimor.world
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Hosting & Infrastruktur</h2>
          <p className="mb-6 text-slate-700">
            Diese Website wird gehostet von <strong>Vercel Inc.</strong> (USA).
            Vercel verarbeitet technische Daten wie IP-Adressen und Zugriffszeiten zur Bereitstellung der Website.
            Weitere Informationen finden Sie in der <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">Datenschutzerklärung von Vercel</a>.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Analyse & Statistiken</h2>
          <p className="mb-6 text-slate-700">
            Wir verwenden <strong>Matomo</strong> (self-hosted, anonymisiert) für Website-Analysen.
            Dabei werden keine personenbezogenen Profile erstellt, sondern nur aggregierte Statistiken zur Verbesserung unserer Website erfasst.
            IP-Adressen werden anonymisiert und Cookies werden nicht für Tracking verwendet.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Kontaktformular & Buchungen</h2>
          <p className="mb-6 text-slate-700">
            Bei der Nutzung unseres Kontaktformulars oder bei Buchungen über Cal.com werden die von Ihnen eingegebenen Daten
            (Name, E-Mail-Adresse, Nachricht) ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht an Dritte weitergegeben.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Security-Check & Trial-Arbeitsbereich</h2>
          <p className="mb-4 text-slate-700">
            Wenn Sie unseren Security-Check nutzen, verarbeiten wir die von Ihnen angegebene Domain sowie
            öffentlich abrufbare technische Signale dieser Domain (z. B. DNS- und E-Mail-Authentifizierung,
            TLS-Zertifikat, Sicherheits-Header). Es handelt sich um eine passive Analyse öffentlich
            zugänglicher Informationen, ohne Eingriff in Ihre Systeme. Geben Sie eine E-Mail-Adresse an,
            verwenden wir diese, um Ihnen den Zugang zu Ihrem Ergebnis zu senden.
          </p>
          <p className="mb-6 text-slate-700">
            Aus dem Ergebnis entsteht ein <strong>befristeter Trial-Arbeitsbereich</strong> in unserem
            EU-System (Hetzner, Deutschland), in dem die Befunde gespeichert werden. Dieser Arbeitsbereich
            ist auf <strong>20 Tage</strong> befristet. Übernehmen Sie ihn in dieser Zeit nicht in ein
            dauerhaftes Konto, verliert er seine Gültigkeit und die zugehörigen Trial-Daten werden gelöscht.
            Sie können jederzeit unter contact@saimor.world Auskunft oder die sofortige Löschung verlangen.
          </p>

          <h2 id="mora-faenger" className="text-2xl font-semibold mb-4 text-slate-800">MÔRA-Fängerliste</h2>
          <p className="mb-6 text-slate-700">
            Wenn Sie MÔRA auf einer Seite des .xyz-Universums fangen, speichern wir den Zeitpunkt des Fangs,
            die Domain, auf der er passiert ist, und einen gekürzten, mit einem Geheimnis gehashten Wert Ihrer
            IP-Adresse (nur zur Missbrauchsbegrenzung, keine Klar-IP). Tragen Sie sich freiwillig in die
            öffentliche Fängerliste ein, speichern und veröffentlichen wir zusätzlich den angegebenen Namen
            (bzw. ein Pseudonym, max. 32 Zeichen) und Ihre optionale Notiz (max. 140 Zeichen). Eine E-Mail-Adresse
            wird nicht erhoben. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) bzw. für die
            Missbrauchsbegrenzung unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO). Die Daten liegen in
            unserer Datenbank (Neon Postgres). Einträge mit Links oder beleidigenden Inhalten werden
            automatisch zurückgehalten. Löschung oder Ausblenden Ihres Eintrags erhalten Sie jederzeit über
            contact@saimor.world.
          </p>

          <h2 id="domain-markt" className="scroll-mt-28 text-2xl font-semibold mb-4 text-slate-800">Angebote für .xyz-Adressen</h2>
          <p className="mb-6 text-slate-700">
            Bieten Sie unter saimor.world/markt auf eine unserer .xyz-Adressen, speichern wir Ihre E-Mail-Adresse, den
            gebotenen Betrag, den Stand des Verkaufs und Ihren freiwilligen Text, um Ihr Angebot zu beantworten und den
            Verkauf abzuwickeln (Art. 6 Abs. 1 lit. b DSGVO). Zum Schutz vor Massenanfragen speichern wir für einen Tag
            einen mit einem Geheimnis gehashten Wert Ihrer IP-Adresse, keine Klar-IP (Art. 6 Abs. 1 lit. f DSGVO). Die Daten
            liegen in unserer Datenbank (Neon Postgres). Kommt kein Verkauf zustande, löschen wir das Angebot nach 90 Tagen.
            Nach einem Verkauf bewahren wir es so lange auf, wie es das Steuer- und Handelsrecht verlangt. Bezahlt wird
            über den Treuhänder Escrow.com, dem wir dafür Ihre E-Mail-Adresse und die Angaben zum Verkauf nennen. Es gilt
            dessen <a href="https://www.escrow.com/escrow-101/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">Datenschutzerklärung</a>.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Externe Dienste</h2>
          <ul className="mb-6 text-slate-700 list-disc pl-6">
            <li><strong>Cal.com:</strong> Für Terminbuchungen. <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">Datenschutzerklärung von Cal.com</a></li>
            <li><strong>Fonts:</strong> Alle Schriftarten werden lokal gehostet, es erfolgt keine Verbindung zu Google Fonts oder anderen externen Diensten.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Ihre Rechte (DSGVO)</h2>
          <p className="mb-4 text-slate-700">Sie haben das Recht auf:</p>
          <ul className="mb-6 text-slate-700 list-disc pl-6">
            <li>Auskunft über die Verarbeitung Ihrer personenbezogenen Daten</li>
            <li>Berichtigung unrichtiger Daten</li>
            <li>Löschung Ihrer Daten</li>
            <li>Einschränkung der Verarbeitung</li>
            <li>Datenübertragbarkeit</li>
            <li>Widerspruch gegen die Verarbeitung</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-slate-800">Kontakt</h2>
          <p className="mb-6 text-slate-700">
            Bei Fragen zum Datenschutz oder zur Ausübung Ihrer Rechte wenden Sie sich bitte an:
            <strong> contact@saimor.world</strong>
          </p>

          <div className="mt-8 p-4 bg-slate-100 rounded-xl">
            <p className="text-sm text-slate-600">
              Stand: Juli 2026 | Diese Datenschutzerklärung wird regelmäßig überprüft und bei Bedarf aktualisiert.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
