import Link from "next/link";
import ReleaseHeader from "./ReleaseHeader";
import { HomeDaylight } from "./ReleaseEffects";
import "./release.css";

export default function ReleaseHome() {
  return (
    <div id="home" className="saimor-release">
      <HomeDaylight />
      <section className="hero" aria-labelledby="headline">
        <img
          className="hero-photo"
          src="/release/orbit.webp"
          alt=""
          fetchPriority="high"
        />
        <div className="hero-nebula"></div>
        <img
          className="stars"
          src="/release/stars.svg"
          alt=""
          aria-hidden="true"
        />
        <div className="hero-shade"></div>
        <ReleaseHeader />
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <h1 id="headline">
              One founder. <em>A whole company.</em>
            </h1>
          </div>
        </div>
        <div className="hero-foot wrap">
          <span></span>
          <a href="#story" aria-label="Zur Geschichte" className="down">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4v15m-6-6 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </section>
      <section
        className="orbital-chapter"
        id="story"
        aria-labelledby="chapter-title"
      >
        <div className="wrap chapter-opening">
          <h2 id="chapter-title">
            Build your business. <em>Not your overhead.</em>
          </h2>
        </div>
        <div className="core-scene">
          <img
            className="ring-plate"
            src="/release/rings-at-daybreak.webp"
            alt=""
            loading="eager"
            decoding="async"
            width="1500"
            height="1000"
          />
          <span className="core-daylight" aria-hidden="true"></span>
          <div className="wrap core-frame">
            <div className="core-caption">
              <span className="core-name">CORE</span>
              <p className="core-explain">
                CORE hält Quellen, Zusagen und Entscheidungen zusammen. MÔRA
                greift den Zusammenhang auf und bringt ihn an den Arbeitsplatz.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="os"
        className="home-orbit"
        aria-labelledby="home-orbit-title"
        data-home-orbit
      >
        <figure className="orbit-vision">
          <div className="orbit-plate">
            <picture className="orbit-picture">
              <source
                media="(max-width:620px)"
                srcSet="/release/orbit-thread-960.webp"
              />
              <img
                src="/release/orbit-thread.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width="1536"
                height="1024"
              />
            </picture>
            <Link
              className="orbit-planet"
              tabIndex={-1}
              href="/os?demo=tag#os"
              aria-label="Über den Planeten zur Tagesplanung"
            ></Link>
            <div className="orbit-moon orbit-moon-next">Als Nächstes</div>
            <div className="orbit-moon orbit-moon-urgent">Was heute drängt</div>
          </div>
          <span className="orbit-atmosphere" aria-hidden="true"></span>
        </figure>
        <div className="orbit-proof wrap">
          <p className="orbit-proof-brand">SAIMÔR OS</p>
          <h2 id="home-orbit-title">
            Your business. <em>Your world.</em>
          </h2>
          <p className="orbit-proof-context">Im OS liegen der nächste Termin und offene Arbeit dort, wo du sie brauchst.</p>
          <Link
            className="orbit-proof-link"
            href="/os?demo=tag#os"
            aria-describedby="orbit-proof-demo"
          >
            Tagesplanung ausprobieren <span aria-hidden="true">→</span>
          </Link>
          <p id="orbit-proof-demo" className="orbit-proof-demo">
            Demo mit Beispieldaten
          </p>
        </div>
      </section>
      <section className="yori" id="yori">
        <div className="yori-art">
          <img
            src="/release/atelier.webp"
            alt="Atelier mit Blick ins Grüne"
            loading="lazy"
          />
        </div>
        <div className="wrap yori-copy">
          <span className="eyebrow">YORI · Creative House</span>
          <h2>
            Ein Haus für dein <em>kreatives Studio.</em>
          </h2>
          <p>Von der ersten Idee bis zum fertigen Auftrag.</p>
          <Link href="/yori" className="line-link">
            YORI entdecken{" "}
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 19 19 5M6 5h13v13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </section>
      <section className="studio" id="studio">
        <div className="wrap">
          <span className="eyebrow">SAIMÔR Studio</span>
          <h2>Was hast du vor?</h2>
          <p>Wir entwickeln mit dir Lösungen für deine Arbeitswelt.</p>
          <Link href="/de/kontakt" className="line-link">
            Gemeinsam anfangen{" "}
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 19 19 5M6 5h13v13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
        <img
          src="/release/court.webp"
          alt="Heller gezeichneter Innenhof"
          loading="lazy"
        />
      </section>
      <footer className="beta-footer">
        <div className="wrap footer-main">
          <div>
            <Link className="brand" href="/de">
              <img src="/release/seal.webp" alt="" />
              <span>SAIMÔR</span>
            </Link>
            <p>
              Make work <em>fun</em> again.
            </p>
          </div>
          <div className="footer-group">
            <strong>Arbeitswelten</strong>
            <Link href="/os">SAIMÔR OS &amp; MÔRA</Link>
            <Link href="/yori">YORI</Link>
            <Link href="/studio">Studio</Link>
          </div>
          <div className="footer-group">
            <strong>SAIMÔR</strong>
            <Link href="/de/ueber">Über uns</Link>
            <Link href="/de/kontakt">Kontakt</Link>
            <Link href="/de/einstieg/security-check">Security Check</Link>
            <Link href="/login?callbackUrl=%2Faccount%2Fbridge">Konto</Link>
            <Link href="/en" lang="en">
              English
            </Link>
            <a href="mailto:contact@saimor.world">contact@saimor.world</a>
          </div>
          <div className="footer-signature">
            <span className="signature">Marius Fahrländer</span>
            <Link
              className="quiet-secret"
              href="/de/trust"
              title="Wie nachvollziehbar ist eine Antwort?"
            >
              Überzeugend. Aber wahr?
            </Link>
          </div>
        </div>
        <div className="wrap footer-legal">
          <span>© 2026 SAIMÔR</span>
          <nav aria-label="Rechtliches">
            <Link href="/de/rechtliches/impressum">Impressum</Link>
            <Link href="/de/rechtliches/datenschutz">Datenschutz</Link>
            <Link href="/de/rechtliches/agb">AGB</Link>
            <Link href="/de/rechtliches/widerruf">Widerruf</Link>
          </nav>
        </div>
      </footer>{" "}
    </div>
  );
}
