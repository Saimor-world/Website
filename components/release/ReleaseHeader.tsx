"use client";

import { useRef, useState } from "react";

const links = [
  ["#story", "Die Idee"],
  ["/os", "OS & MÔRA"],
  ["/yori", "YORI"],
  ["/studio", "Studio"],
  ["/de/ueber", "Über uns"],
];

export default function ReleaseHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  return (
    <header
      className={open ? "open" : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <a href="#home" className="brand" aria-label="SAIMÔR Startseite">
        <img src="/release/goldkordel.webp" alt="" width="58" height="58" />
      </a>
      <nav id="release-nav" aria-label="Hauptnavigation">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-access" href="https://hq.saimor.world">
        Zum OS <span aria-hidden="true">↗</span>
      </a>
      <button
        ref={menu}
        className="menu"
        type="button"
        aria-controls="release-nav"
        aria-expanded={open}
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
        >
          <path d="M4 8h16M4 16h16" strokeWidth="1.5" />
        </svg>
      </button>
    </header>
  );
}
