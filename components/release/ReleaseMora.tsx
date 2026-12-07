import Link from "next/link";
import ReleaseHeader from "./ReleaseHeader";
import "./release.css";

export default function ReleaseMora() {
  return (
    <div className="saimor-release mora-page">
      <ReleaseHeader current="mora" />
      <section className="mora-intro wrap" aria-labelledby="mora-title">
        <div className="mora-copy">
          <p className="sys-label">MÔRA · SAIMÔR OS</p>
          <h1 id="mora-title">
            Sie hält den <em>Zusammenhang.</em>
          </h1>
          <p>
            MÔRA wirkt im ganzen OS. Sie verbindet die Anfrage mit dem Projekt,
            legt die passenden Quellen bereit und öffnet die Fenster, die du zum
            Weiterarbeiten brauchst.
          </p>
          <Link className="mora-cta" href="/os?demo=mora#os">
            MÔRA auf der Brücke öffnen <span aria-hidden="true">↗</span>
          </Link>
          <p className="bridge-example">Demo mit Beispieldaten</p>
        </div>
        <div className="mora-celestial" aria-hidden="true">
          <div className="mora-track" />
          <img src="/release/mora.webp" alt="" width="512" height="512" />
        </div>
      </section>

      <section className="mora-story wrap" aria-labelledby="mora-story-title">
        <div>
          <p className="sys-label">Eine Anfrage im Café Morgenrot</p>
          <h2 id="mora-story-title">18 Gäste. Was ist schon geklärt?</h2>
          <p>
            MÔRA öffnet die ursprüngliche Anfrage, die Verknüpfungen in CORE und
            die offenen Aufgaben. Du kannst direkt nachsehen, was bereits
            zugesagt wurde, und entscheiden, was als Nächstes passiert.
          </p>
        </div>
        <div className="mora-story-links">
          <Link href="/os?demo=mora#os">Beispiel ausprobieren ↗</Link>
          <Link href="/de/trust">Quellen und Zugriffsrechte ↗</Link>
          <Link href="/demo">Separaten Demo-Arbeitsraum öffnen ↗</Link>
          <Link href="/mora/deep-view">Deep View entdecken ↗</Link>
        </div>
      </section>
    </div>
  );
}
