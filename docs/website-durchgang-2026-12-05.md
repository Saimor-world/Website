# Website-Durchgang 05.12.2026 (Grok Bot)

Ausgangsstand: `grok/website-neu` @ e70a3f7. Das ist der Kopf von PR #140 und die letzte geschützte Vercel-Vorschau (03.12., 16:56 Berlin).
Er enthält die drei Commits von Work (NCgrmny): Wortmarke in der Kopfzeile, pastellige Kopfzeile und Cookie-Hinweis, `public/orbit.html`.

Nicht angefasst, weil Work dort arbeitet: Navbar, PublicMobile.css, CookieBanner, HeroWorkStage, der Startseiten-Hero, `public/orbit.html`. Auch YORI und Ripple Rider sind unverändert.
Überschneidung: `SystemWorldHome.tsx/.module.css`. Dort habe ich nur den OS-Erklärsatz gestrichen und den Kontakt-Abschluss (`.gift`) angepasst, beides am Dateiende markiert.

Änderungen:
- Weltseiten-Hero (`[data-world-hero]` in `design-system/saimor-tokens.css`) im Morgenlicht der Startseite: Flieder, Salbei und Papier, Tinte als Schrift. Gilt für Studio, Kontakt, Über uns und Vertrauen.
- MÔRA: kein Nachtviolett mehr. Der Himmel gehört nur zum Hero. Die Szene „Drei Signale“ ist hell.
- Deep View ist kein eigener Abschnitt mehr. Man erreicht ihn über eine kleine Tür im Beispiel der Szene: „Woher weiß MÔRA das?“ (`#deep-view` bleibt als Rücksprung-Anker).
- Footer-Abschluss (FooterPromise): kein dunkles Band mehr, sondern hell und nahtlos zwischen dem letzten Abschnitt und dem Footer.
- Studio hat einen Abschluss statt zwei. „Der richtige Anfang …“ ist entfallen, weil derselbe Gedanke schon unter „Was brauchst du gerade?“ steht.
- Kontakt: Die Karte „Schreib uns“ ist hell (`ContactForm tone="day"`).
- Gestrichene Erklärtexte: Startseite „So sieht der Arbeitsplatz aus …“, MÔRA „In der Mitte des Arbeitsplatzes …“ (die Datentrennung steht jetzt in der Bildunterschrift), MÔRA-Szene auf einen Satz gekürzt.
