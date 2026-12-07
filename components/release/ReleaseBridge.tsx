import Link from "next/link";
import { BridgeController } from "./ReleaseEffects";
import "./release.css";
import ReleaseHeader from "./ReleaseHeader";

export default function ReleaseBridge() {
  return (
    <div className="saimor-release os-page">
      <BridgeController />
      <ReleaseHeader current="os" />
      <section id="mora" className="system-zone" aria-labelledby="bridge-title">
        <div className="system-visual wrap">
          <div className="bridge-intro">
            <div>
              <p className="sys-label">SAIMÔR OS</p>
              <h1 id="bridge-title">Die Brücke deines OS.</h1>
            </div>
            <p>
              Die Brücke ist die Steuerleiste des SAIMÔR OS. Öffne Programme,
              ordne Fenster oder lass MÔRA die Arbeitsfläche für eine Aufgabe
              vorbereiten.
            </p>
          </div>
          <div className="workstation" id="workstation" data-mode="bridge">
            <div className="systembar">
              <div className="system-brand">
                <img src="/release/seal.webp" alt="" />
                <b>SAIMÔR</b>
                <span>OS</span>
              </div>
              <div className="system-space">
                <span className="online-dot"></span> Café Morgenrot{" "}
                <span className="system-divider">/</span>{" "}
                <span id="workspace-name">Arbeitsfläche</span>
              </div>
              <div className="system-status">
                <time
                  className="desktop-clock"
                  dateTime="09:41"
                  aria-label="Uhrzeit im Beispieldatensatz"
                >
                  09:41
                </time>
              </div>
            </div>
            <section
              id="os"
              className="os-bridge"
              aria-labelledby="bridge-label"
            >
              <div className="bridge-control-heading">
                <h2 id="bridge-label">Brücke</h2>
                <div
                  className="bridge-layout-controls"
                  role="group"
                  aria-label="Arbeitsfläche steuern"
                >
                  <button
                    type="button"
                    id="arrange-desktop"
                    aria-pressed="false"
                    aria-controls="desktop"
                  >
                    Fenster ordnen
                  </button>
                  <button type="button" id="focus-mode" aria-pressed="false">
                    Fokus
                  </button>
                  <button
                    type="button"
                    id="reset-desktop"
                    title="Arbeitsfläche zurücksetzen"
                    aria-label="Arbeitsfläche zurücksetzen"
                  >
                    Zurücksetzen
                  </button>
                </div>
              </div>
              <div className="desktop-bottom">
                <div className="dock" aria-label="Programme">
                  <button
                    type="button"
                    className="dock-item"
                    data-app="post"
                    aria-label="Post"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="1" />
                      <path d="m3 6 9 7 9-7" />
                    </svg>
                    <span>Post</span>
                    <i></i>
                  </button>
                  <button
                    type="button"
                    className="dock-item"
                    data-app="today"
                    aria-label="Heute"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="4" y="5" width="16" height="16" rx="2" />
                      <path d="M8 3v5m8-5v5M4 10h16m-12 5h3m3 0h3" />
                    </svg>
                    <span>Heute</span>
                    <i></i>
                  </button>
                  <button
                    type="button"
                    className="dock-item"
                    data-app="mora"
                    aria-label="MÔRA"
                  >
                    <img src="/release/mora.webp" alt="" />
                    <span>MÔRA</span>
                    <i></i>
                  </button>
                  <button
                    type="button"
                    className="dock-item"
                    data-app="work"
                    aria-label="Werkstatt"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="1" />
                      <path d="M3 9h18M10 9v11" />
                    </svg>
                    <span>Werkstatt</span>
                    <i></i>
                  </button>
                  <button
                    type="button"
                    className="dock-item"
                    data-app="money"
                    aria-label="Finanzen"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 19h16M6 16v-5m6 5V5m6 11V8" />
                    </svg>
                    <span>Finanzen</span>
                    <i></i>
                  </button>
                </div>
                <div className="dock-secondary">
                  <button
                    type="button"
                    data-app="core"
                    aria-label="CORE"
                    title="CORE"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <circle cx="5" cy="5" r="2" />
                      <circle cx="19" cy="5" r="2" />
                      <circle cx="12" cy="20" r="2" />
                      <path d="m7 7 3 3m4 0 3-3m-5 8v3" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-app="team"
                    aria-label="Team"
                    title="Team"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3 20v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-app="files"
                    aria-label="Dateien"
                    title="Dateien"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h7l2 2h9v12H3Z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="bridge-entry">
                <div
                  className="bridge-views"
                  role="group"
                  aria-label="Beispielaufgabe wählen"
                >
                  <button
                    type="button"
                    className="bridge-view"
                    data-bridge-mode="day"
                    aria-pressed="false"
                  >
                    Tag planen
                  </button>
                  <button
                    type="button"
                    className="bridge-view"
                    data-bridge-mode="event"
                    aria-pressed="false"
                  >
                    Sommerfest vorbereiten
                  </button>
                </div>
                <p className="bridge-example">Demo mit Beispieldaten</p>
              </div>
            </section>
            <div className="desktop" id="desktop">
              <div className="desktop-wall"></div>
              <div className="space-grid" aria-hidden="true"></div>
              <div className="desktop-nebula"></div>
              <div className="desktop-axis"></div>
              <div className="desktop-caption">
                <strong>Arbeitsfläche</strong>
                <small>Wähle eine Aufgabe oder ein Programm.</small>
              </div>
              <button
                type="button"
                className="mora-presence"
                id="mora-toggle"
                aria-label="MÔRA öffnen"
                aria-expanded="false"
              >
                <img src="/release/mora.webp" alt="" />
                <span className="mora-orbit"></span>
                <span className="mora-tag">MÔRA</span>
              </button>
              <article
                className="sys-window win-post"
                data-window="post"
                tabIndex={0}
                aria-label="Post"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="1" />
                      <path d="m3 6 9 7 9-7" />
                    </svg>{" "}
                    Post
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="post"
                      aria-label="Post minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="post"
                      aria-label="Post vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="post"
                      aria-label="Post schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <button
                    className="mail-row"
                    id="mail-open"
                    type="button"
                    aria-controls="mail-preview"
                    aria-expanded="false"
                  >
                    <span className="mail-dot"></span>
                    <span>
                      <b>Sommerfest im Café</b>
                      <small>Anna Weber · Anfrage</small>
                    </span>
                    <span>09:32</span>
                  </button>
                  <div className="mail-preview" id="mail-preview" hidden>
                    Hallo, wir würden gerne am Freitag mit 18 Personen bei euch
                    feiern. Ist das möglich?
                  </div>
                </div>
              </article>
              <article
                className="sys-window win-today"
                data-window="today"
                tabIndex={0}
                aria-label="Heute"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="4" y="5" width="16" height="16" rx="2" />
                      <path d="M8 3v5m8-5v5M4 10h16m-12 5h3m3 0h3" />
                    </svg>{" "}
                    Heute
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="today"
                      aria-label="Heute minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="today"
                      aria-label="Heute vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="today"
                      aria-label="Heute schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <div className="agenda-row">
                    <time>10:00</time>
                    <span>Teamrunde</span>
                  </div>
                  <div className="agenda-row">
                    <time>11:30</time>
                    <span>Lieferung</span>
                  </div>
                  <label className="task">
                    <input type="checkbox" id="day-task" /> Tischplanung prüfen
                  </label>
                </div>
              </article>
              <article
                className="sys-window win-core"
                data-window="core"
                tabIndex={0}
                aria-label="CORE · Zusammenhang"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <circle cx="5" cy="5" r="2" />
                      <circle cx="19" cy="5" r="2" />
                      <circle cx="12" cy="20" r="2" />
                      <path d="m7 7 3 3m4 0 3-3m-5 8v3" />
                    </svg>{" "}
                    CORE · Zusammenhang
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="core"
                      aria-label="CORE · Zusammenhang minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="core"
                      aria-label="CORE · Zusammenhang vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="core"
                      aria-label="CORE · Zusammenhang schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <div className="core-graph">
                    <span>Anna Weber</span>
                    <i></i>
                    <b>Sommerfest</b>
                    <i></i>
                    <span>Raumplanung</span>
                  </div>
                </div>
              </article>
              <article
                className="sys-window win-work"
                data-window="work"
                tabIndex={0}
                aria-label="Werkstatt"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="1" />
                      <path d="M3 9h18M10 9v11" />
                    </svg>{" "}
                    Werkstatt
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="work"
                      aria-label="Werkstatt minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="work"
                      aria-label="Werkstatt vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="work"
                      aria-label="Werkstatt schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <div className="work-title" id="work-title">
                    Veranstaltung vorbereiten
                  </div>
                  <div data-task-list="event">
                    <label className="task">
                      <input type="checkbox" /> Kapazität für 18 Gäste prüfen
                    </label>
                    <label className="task">
                      <input type="checkbox" /> Angebot vorbereiten
                    </label>
                    <button
                      className="work-source"
                      type="button"
                      data-open-request
                    >
                      Anfrage lesen ↗
                    </button>
                  </div>
                  <div data-task-list="day" hidden>
                    <label className="task">
                      <input type="checkbox" /> Teamrunde um 10 Uhr vorbereiten
                    </label>
                    <label className="task">
                      <input type="checkbox" /> Lieferung um 11:30 Uhr
                      entgegennehmen
                    </label>
                  </div>
                </div>
              </article>
              <article
                className="sys-window win-money"
                data-window="money"
                tabIndex={0}
                aria-label="Finanzen"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 19h16M6 16v-5m6 5V5m6 11V8" />
                    </svg>{" "}
                    Finanzen
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="money"
                      aria-label="Finanzen minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="money"
                      aria-label="Finanzen vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="money"
                      aria-label="Finanzen schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <div className="cash-row">
                    <span>Offene Belege</span>
                    <b>3</b>
                  </div>
                  <div className="cash-row">
                    <span>Angebotsentwurf</span>
                    <b>–</b>
                  </div>
                </div>
              </article>
              <article
                className="sys-window win-team"
                data-window="team"
                tabIndex={0}
                aria-label="Team"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3 20v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5" />
                    </svg>{" "}
                    Team
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="team"
                      aria-label="Team minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="team"
                      aria-label="Team vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="team"
                      aria-label="Team schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <div className="agenda-row">
                    <span className="avatar">L</span>
                    <span>Lena · Service</span>
                  </div>
                  <div className="agenda-row">
                    <span className="avatar">J</span>
                    <span>Jonas · Küche</span>
                  </div>
                </div>
              </article>
              <article
                className="sys-window win-files"
                data-window="files"
                tabIndex={0}
                aria-label="Dateien"
              >
                <div className="win-bar">
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h7l2 2h9v12H3Z" />
                    </svg>{" "}
                    Dateien
                  </span>
                  <div className="win-controls">
                    <button
                      type="button"
                      data-min="files"
                      aria-label="Dateien minimieren"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      data-max="files"
                      aria-label="Dateien vergrößern"
                    >
                      □
                    </button>
                    <button
                      type="button"
                      data-close="files"
                      aria-label="Dateien schließen"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="win-body">
                  <div className="agenda-row">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h7l2 2h9v12H3Z" />
                    </svg>
                    <span>Raumplan.pdf</span>
                  </div>
                  <div className="agenda-row">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h7l2 2h9v12H3Z" />
                    </svg>
                    <span>Veranstaltungen.md</span>
                  </div>
                </div>
              </article>
              <div className="mora-command" id="mora-command" hidden>
                <div className="command-head">
                  <span className="online-dot"></span>
                  <b>MÔRA</b>
                  <button
                    type="button"
                    id="mora-dismiss"
                    aria-label="MÔRA schließen"
                  >
                    ×
                  </button>
                </div>
                <p id="mora-response">
                  Ich kann die Arbeitsumgebung für deine nächste Aufgabe
                  zusammenstellen.
                </p>
                <button
                  type="button"
                  className="command-action"
                  data-context="event"
                >
                  Sommerfest vorbereiten <span>↗</span>
                </button>
                <button
                  type="button"
                  className="command-action"
                  data-context="day"
                >
                  Meinen Tag ordnen <span>↗</span>
                </button>
              </div>
            </div>
            <div className="system-bottom">
              <span id="desktop-feedback" aria-live="polite">
                Hier siehst du, was MÔRA für die Aufgabe geöffnet hat.
              </span>
            </div>
          </div>
          <div className="study-note">
            <span>Interaktive Vorschau des SAIMÔR OS.</span>
            <a href="https://hq.saimor.world">
              Zum echten OS{" "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
          </div>
        </div>
        <section
          className="os-guide wrap"
          id="mora-wirkung"
          aria-labelledby="os-guide-title"
        >
          <h2 id="os-guide-title">So arbeitet MÔRA mit dir.</h2>
          <ol className="os-guide-steps">
            <li>
              <span className="os-guide-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M9 10l13 6M10 24l12-8" />
                  <circle cx="8" cy="9" r="3" />
                  <circle cx="8" cy="25" r="3" />
                  <circle cx="24" cy="16" r="4" />
                </svg>
              </span>
              <div>
                <p className="os-guide-role">CORE</p>
                <h3>Verknüpft</h3>
                <p>
                  Aufgaben, Notizen und Entscheidungen behalten ihre Quellen.
                </p>
              </div>
            </li>
            <li>
              <span className="os-guide-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <rect x="3.5" y="6" width="18" height="14" rx="2" />
                  <path d="M3.5 10h18" />
                  <rect x="14" y="15" width="14" height="11" rx="2" />
                </svg>
              </span>
              <div>
                <p className="os-guide-role">MÔRA</p>
                <h3>Bereitet vor</h3>
                <p>
                  Sie öffnet und ordnet die Fenster, die du gerade brauchst.
                </p>
              </div>
            </li>
            <li>
              <span className="os-guide-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="11" />
                  <path d="m11 16 3 3 7-7" />
                </svg>
              </span>
              <div>
                <p className="os-guide-role">DU</p>
                <h3>Entscheidest</h3>
                <p>
                  Du kannst Quellen prüfen, die Ansicht ändern oder selbst
                  weitermachen.
                </p>
              </div>
            </li>
          </ol>
          <a href="#os" className="os-guide-link">
            Zur Brücke ↑
          </a>
          <Link className="os-guide-link" href="/mora">
            MÔRA entdecken ↗
          </Link>
        </section>
      </section>{" "}
    </div>
  );
}
