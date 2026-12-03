# SAIMÔR Website – Übergabe an ChatGPT

**Datum:** 3. Dezember 2026, Nachmittag (Europe/Berlin)  
**Von:** Grok, Abschluss von HEA-11  
**An:** ChatGPT (Chatty / Sol)  
**Auftrag von Marius:** alles verbessern und weitermachen.

Diese Datei soll allein stehen. Sie fasst Vision, Feedback, den aktuellen Bau, die Vorschau, alle offenen PRs und den Verbesserungsauftrag zusammen. Bitte zuerst diese Datei, danach `docs/website-story.md`, `docs/os-angleichung.md` und bei Bedarf die Übergabe vom 2. Dezember (`saimor-website-marke-identitaet.txt`, auf der Arbeitsmaschine unter `/workspace/uebergaben-2026-12-02/`) lesen. Nicht bei null anfangen.

| | |
|---|---|
| Repository | [Saimor-world/Website](https://github.com/Saimor-world/Website) |
| Arbeitsbranch | `grok/website-neu` |
| Entwurf | [Draft-PR #140](https://github.com/Saimor-world/Website/pull/140) |
| Öffentliche Vorschau | https://saimor-world.github.io/ (kein Vercel-Login, nicht die Produktion) |
| Produktion | https://saimor.world/ – unverändert, nichts mergen, nichts live ohne Marius’ Go |

---

## 1. Ziel und Marius’ Vision

SAIMÔR baut keine Sammlung einzelner Softwareprodukte, sondern **eine Welt**, die unterschiedliche Formen annehmen kann. Marius hat das bestätigt.

- **SAIMÔR** ist das Unternehmen und die gemeinsame Identität.
- **OS** ist das Flaggschiff: die unternehmerische Arbeitswelt, vorgestellt als Brücke eines Raumschiffs. Post, Termine und Aufgaben gehören an einen ruhigen Ort.
- **YORI** ist die kreative Arbeitswelt, ein japanisches Creative House, keine Dashboard-Variante der OS-Brücke.
- **CORE** hält den gemeinsamen Kontext.
- **MÔRA** ist die wiedererkennbare Intelligenz in diesen Welten: die gesichtslose Jade-Lichtkugel aus dem OS, keine zweite Erfindung.
- **Studio** ist Beratung, Gestaltung und Umsetzung mit Menschen.

**Make work fun again** ist die Mission und gesetzt. Freude an der Arbeit soll durch Zusammenhang, Charakter und weniger Reibung entstehen, nicht durch Gamification oder kindliche Gestaltung. Das Wort *fun* hebt sich farblich ab.

Der vorläufige Claim ist „Arbeit braucht Raum.“ (EN: „A different way to work.“). Beide sind Entwürfe, keine abschließend freigegebene Markenzeile.

Die Website soll Lust machen, diese Arbeitswelt zu betreten, und ehrlich zeigen, was SAIMÔR heute kann. Weniger Erklärung, mehr zu entdecken. Website und OS sollen sich nach derselben Marke anfühlen. Alle Seiten gehören in eine Welt, kein neuer Hero auf Unterseiten, die noch wie die alte Site wirken.

Die alte Seite (Erde, Wald, Myzel) bleibt der Maßstab für Eigenständigkeit, nicht eine Checkliste zum Wiedereinbauen. Die Substanz der alten Site (Siegel, Orbit, Deep View, Demo, Security Check, Trust, Entdeckungen) darf nicht aus Unwissenheit verschwinden, muss aber nicht alles auf der Startseite stehen.

Zielgruppe: Selbständige, unabhängige Unternehmer, Creator und kleine Teams. Die Sprache soll erwachsen und deutsch klingen, nicht nach übersetztem US-Startup, nicht nach Beratung, nicht geschwollen.

---

## 2. Feedback-Runden (Runde 2 bis v3)

Alle Arbeit liegt auf `grok/website-neu` / Draft-PR #140, aufbauend auf #138. Nichts davon ist gemergt oder live.

### Runde 2 (2.12., Abend) – `b27d384`

Jade-Nacht und Lila, echte Signatur (MWFA → MF), MÔRA mit Charakter, alle Unterseiten in einer Welt, `docs/os-angleichung.md` angelegt. Marius fand die damalige Vorschau (website-iitymq4pb) **süß**.

### Runde 3 (2.12., 23:59) – `6f9fbb6`

Hero „MÔRA ordnet“, Footer-Verwandlung „Der Faden“, gezeichneter Namenszug nur im Gründerbereich, Telefon-Rundgang als Bottom Sheet.

### Runde 4 (3.12., 00:29 und Fixes 00:45) – `8a22c88`, `573bf49`

Auf „Farben heller, wir brauchen Liebe“ entstand **Morgenlicht**: hell, warm, Creme und Lila/Rosé, Jade nur als Akzent. Der Slogan „Make work fun again.“ kam fest in den Hero, „MÔRA ordnet“ in Abschnitt 2, der Footer wurde zum **Lichtschnitt ohne Monogramm**, der Gründername typografisch. Danach auf ausdrücklichen Wunsch:

- Kicker **„Für Selbständige“** auf allen Seiten und in beiden Sprachen entfernt.
- Die weiße Ladeleiste wieder hereingeholt (als ScrollProgress verstanden, siehe offene Punkte).
- iOS-Safari: leerer MÔRA-Kreis behoben (Jade bleibt im Hero, kein `mask-image`, gemaltes Fallback plus PNG).
- Kontrast der Lichtschnitt-Schrift im Footer erhöht.

### Runde 5 „Lichtung“, erste Fassung (3.12., 09:13–09:54) – `8bcb4e0` und Folgende

Marius zur hellen Runde 4: **„Das ist nicht mehr Saimor.“** Creme und Pastell-Lila hatten die Identität zerstört. Auftrag: weder den hellen Entwurf retten noch zur alten Waldseite zurück. Eine eigene Welt, anklickbare Vorschau ohne Vercel-Login, bis zum Abend eine Richtung.

Daraus entstand die **Lichtung**: entdeckender Hero mit Myzel-Lichtern (Post, Termin, Rechnung fliegen in MÔRA), Serifen-Headline, Weg ins OS, MWFA-Footer. Die erste Farbfassung war Wald und Erde (Jade, Salbei, Koralle nur für *fun*). Öffentliche Vorschau auf GitHub Pages, Matomo in der Vorschau aus.

### v2 (3.12., 09:59–10:13) – `6e752ee`

Marius: **„Es ist nur grün, die neuen Farben sind nicht drin, das sieht nicht so schön aus wie gestern am Anfang.“** Gemeint war die Farbwelt von Stand 10 / PR #136. Daraufhin: Aufbau der Lichtung behalten, Farben auf Lila und Violett umgestellt, Grün nur noch bei MÔRA und den feinen Myzel-Linien.

### v3 (3.12., 10:26–10:45) – `4e9a5c8`, `17f801a` – **aktueller Stand**

Diktiertes, verstümmeltes Feedback: **„Da wird das Helmut Ziegis gar nicht beworben. Das fängt direkt an mit …, schon cool, aber irgendwas stört mich noch. Und die Farben: Wir hatten doch andere Farben von Teddy in der Übergabe.“**

- „Teddy“ ist Chatty. Die Farben stammen aus Abschnitt 6 der Übergabe vom 2.12. (siehe Palette unten).
- „Helmut Ziegis“ ist in den Übergaben nicht belegt; am ehesten ist das **OS** gemeint (Flaggschiff). Bitte bei Marius nachfragen, falls er YORI oder Studio meinte.
- Der Hero begann zu abrupt mit dem Spiel. v3 setzt oben ein klares Versprechen und einen Demo-CTA, die Lichter kommen danach.

### Was Marius ausdrücklich abgelehnt hat

Diese Dinge nicht zurückholen:

| Abgelehnt | Wann / warum |
|---|---|
| **Monogramm** (MWFA → MF als Zeichen im Footer) | Runde 4: Lichtschnitt ohne Monogramm, Gründername nur typografisch und nur im Gründerbereich |
| **Creme- und Lila-Pastell** der Runde 4 (Morgenlicht, gewaschenes Creme/Mauve) | 3.12., 09:13: „Das ist nicht mehr Saimor.“ Das trifft nicht die spätere, klarere Palette aus der Chatty-Übergabe |
| **Nur Grün** (Wald- und Erdszene als ganze Fläche) | 3.12., 09:59: „die neuen Farben sind nicht drin“; nicht zur alten Waldseite zurück |
| **Kicker „Für Selbständige“** | 3.12., 00:33, alle Sprachen, alle Seiten |
| **Hero, der zu abrupt mit dem Spiel anfängt** | 3.12., 10:26: erst Versprechen und Werbung für das Produkt, dann entdecken |
| Erfundene Produktansichten, Gameboy- oder Retro-Requisiten, eine zweite MÔRA-Gestalt, Mix aus neuem Hero und alten Unterseiten, zu viel erklärender Text, typische SaaS-Floskeln | Übergabe 2.12. und frühere Runden |

---

## 3. Aktuelle Struktur, Komponenten, Palette

### Startseite (`components/SystemWorldHome.tsx`)

Reihenfolge im Hero, mobil von oben nach unten:

1. „Arbeit braucht Raum.“ (Serife, *Raum* im Verlauf)
2. „Make work **fun** again.“
3. Versprechen: „SAIMÔR OS bringt Post, Termine und Aufgaben an einen ruhigen Ort. MÔRA hält den Faden, du entscheidest.“
4. Drei Nutzenpunkte: „Ein Ort · MÔRA ordnet · Du gibst frei“
5. Haupt-Button **„SAIMÔR OS ausprobieren“** → `/demo` (in der statischen Vorschau weiter auf die echte Demo unter saimor.world/demo)
6. Textlink **„So sieht das OS aus“** → `#os`
7. Danach die Bühne: Jade-MÔRA (`MoraGuide` / `JadePresence`) und die Myzel-Lichter (`MyzelSpores`: Post, Termin, Rechnung). Antippen führt das Licht zu MÔRA. Sind alle drei da, folgt „Ein Vorgang statt drei Baustellen“ und der Link ins OS.

Darunter:

- Abschnitt **„MÔRA ordnet“** / Unterschied (`HeroWorkStage`, `#unterschied`)
- **SAIMÔR OS**, echte Oberflächen, Demo-Café „Morgenrot“, ehrlich als Demo beschriftet (`#os`)
- Vertrauen / „Überzeugend. Aber wahr?“ und Security Check
- YORI und Studio
- Gespräch / Kontakt
- Footer **Lichtschnitt** (`FooterPromise`): MWFA auf Indigo, ohne Monogramm

Es gibt keinen Kicker „Für Selbständige“. Marius’ Name steht nur im Gründerbereich, typografisch.

### Wichtige Dateien

| Datei | Rolle |
|---|---|
| `components/SystemWorldHome.tsx` + `.module.css` | Startseite und Hero |
| `components/MyzelSpores.tsx` + `.module.css` | Entdecken im Hero |
| `components/HeroWorkStage.tsx` | „MÔRA ordnet“ |
| `components/FooterPromise.tsx` | MWFA-Lichtschnitt im Footer |
| `components/JadePresence.tsx`, `components/MoraGuide.tsx` | MÔRA, Rundgang, Pause |
| `components/ScrollProgress.tsx` | weiße Ladeleiste (Annahme, siehe offen) |
| `design-system/saimor-tokens.css` | Tokens und Unterseiten-Hero (`[data-world-hero]`) |
| `components/DemoLaunchButton.tsx` | in der Vorschau Weiterleitung auf die Produktions-Demo |
| `next.config.js` | `images.unoptimized`, wenn `NEXT_PUBLIC_STATIC_PREVIEW=1` |
| `__tests__/MyzelSpores.test.tsx`, `__tests__/SystemWorldHome.test.tsx` | aktuelle Tests |
| `docs/os-angleichung.md` | was das OS später übernehmen soll (teilweise noch auf älteren Palettenständen, bitte fortschreiben) |
| `docs/website-story.md` | Geschichte und 30-Sekunden-Überzeugung |

Unterseiten (Studio, Trust, Kontakt, Über uns, MÔRA, Deep View, Demo, Security Check, YORI) teilen den Iris-Nacht- bzw. Indigo-Violett-Hero und gehen in Porzellan über. YORI behält seine Holztöne. Alle öffentlichen Routen sollen in derselben Welt bleiben.

### Palette (aktuell, v3)

Quelle: Übergabe ChatGPT an Grok, 2.12.2026, Datei `saimor-website-marke-identitaet.txt`, Abschnitt 6, „Die derzeit verwendete Palette“.

**Diese Werte hat ChatGPT als Entwicklungsrichtung gewählt. Sie sind laut derselben Datei nicht abschließend von Marius freigegeben.** Marius möchte mehr Frische und eine bessere Farbharmonie und fand leichtes Pink-Lila interessant, aber keine verstaubte Mauve-Ästhetik.

| Name | Hex | Verwendung jetzt |
|---|---|---|
| Porzellan | `#FCFAF7` | Papier, helle Flächen |
| Fliederblau | `#DEDFFF` | Himmel, Übergang unten im Hero, ruhige Flächen |
| Violett | `#5141AC` | Primär: Links, Buttons auf Hell, Fokus in der Palette |
| Signalrosa | `#C02E65` | *fun* auf Papier, kräftiger Akzent |
| Pfirsich | `#FFD3A0` | Haupt-Button im Hero, warmer Punkt, Anteil im *fun*-Verlauf |
| Dunkler Indigo | `#292844` | Nacht, Hero oben, Footer, Text auf Hell (Tinte) |
| Jade | (Orb, nicht als Flächenfarbe) | nur MÔRA und feine Myzel- oder Lichtlinien |

Im Hero läuft der Verlauf Indigo → Violett → Fliederblau. *fun* ist ein Verlauf Pfirsich → Rosa. Der Demo-Button ist Pfirsich auf Indigo-Text. Gold, Blush und Creme der Zwischenrunden sind raus.

### Make work fun again (MWFA)

Gesetzt als Mission. Steht:

- fest im Hero, direkt unter der Headline, *fun* farblich abgehoben;
- als große typografische Verwandlung im Footer (Lichtschnitt, kein Monogramm);
- als Haltung in der übrigen Sprache, nicht als zusätzliche Überschrift überall.

### MÔRA

Dieselbe Gestalt wie im OS (mora-ui, Cockpit-PR #234): `public/brand/worlds/mora-jade-light.webp` entspricht `public/mora/jade-light.webp`. Komponente `JadePresence`. Keine Pixel-Figur, kein Gesicht, keine neue Vektorkugel. Inszenierung und Größe dürfen sich dem Raum anpassen, die Bildidentität nicht.

---

## 4. Preview-Pipeline

Die anklickbare Vorschau läuft auf **GitHub Pages**, nicht auf Vercel, damit Marius sie auf iPhone und Rechner **ohne Vercel-Login** öffnen kann.

- Öffentliche URL: https://saimor-world.github.io/ (leitet auf `/de`)
- Repo: [Saimor-world/saimor-world.github.io](https://github.com/Saimor-world/saimor-world.github.io), öffentlich, Branch `main`, Quelle: Wurzel. `robots.txt` verbietet die Indexierung, die HTML-Seiten tragen `noindex,nofollow`.
- Die Produktionsdomain und die Auth- oder Protection-Einstellungen bestehender Projekte wurden nicht verändert.
- Build-Flag: `NEXT_PUBLIC_STATIC_PREVIEW=1`. Dadurch sind Bilder unoptimiert, Matomo, Speed Insights und das Consent-Banner sind abgeschaltet, der Demo-Start zeigt auf `https://saimor.world/demo`. Zusätzlich setzt das Build-Skript `NEXT_PUBLIC_MATOMO_URL`, `NEXT_PUBLIC_MATOMO_SITE_ID` und `NEXT_PUBLIC_ENABLE_SPEED_INSIGHTS` zurück.
- Das Skript liegt derzeit auf der Arbeitsmaschine unter `/workspace/identitaet/r5/build-preview.sh`, nicht im Website-Repository. Es baut die App, startet sie kurz, crawlt die öffentlichen Routen als statisches HTML (`route` und `route/index.html`), kopiert `.next/static` und `public`, schreibt `404.html`, `.nojekyll`, `api/health` und `api/auth/session`. Danach wird der Inhalt von `/workspace/identitaet/r5/out` nach `saimor-world.github.io` auf `main` gepusht.
- Die letzte inhaltliche Vorschau entspricht Website-Commit `17f801a` (Pages-Commit `b6efebe`). Dieser Übergabe-Commit ändert nur Dokumentation; ein neuer Preview-Build ist dafür nicht nötig.
- In WebKit 390×844 und 375×667 geprüft, zuletzt auch live auf github.io: kein Consent-Banner, keine Requests an Matomo.
- Grenzen der statischen Vorschau: Formulare und APIs laufen nicht (Kontakt, Security-Check-Absenden). Der Demo-Button führt zur Produktions-Demo. Next-Link-Klicks werden zur vollen Navigation, das ist beabsichtigt und funktioniert.

---

## 5. Commits, Branches und offene PRs

### Branch `grok/website-neu` (aktuell, zu PR #140)

Letzter Code-Stand: `17f801a`. Die wichtigsten Commits in zeitlicher Reihenfolge:

| Commit | Inhalt |
|---|---|
| `f33666f` | Start: Geschichte statt Inventar |
| `b27d384` | Runde 2 |
| `6f9fbb6` | Runde 3 |
| `8a22c88`, `573bf49` | Runde 4 und Fixes |
| `8bcb4e0`, `df7b310`, `fbc16dc` | Lichtung, Pause-Knopf, Matomo in der Vorschau aus |
| `6e752ee` | v2, Stand-10-Farben |
| `4e9a5c8`, `17f801a` | v3, Übergabe-Palette, Versprechen im Hero, lesbare Statuspille |

Tests zuletzt: tsc sauber, 266 Tests grün (71 Dateien). Bitte vor dem nächsten Push erneut laufen lassen.

### Website (Saimor-world/Website)

| PR | Branch | Stand | Hinweis |
|---|---|---|---|
| [#140](https://github.com/Saimor-world/Website/pull/140) | `grok/website-neu` | **Draft, offen**, Head folgt diesem Branch | Arbeitsstand der neuen Site. Nicht mergen. |
| [#139](https://github.com/Saimor-world/Website/pull/139) | `grok/saimor-waldspur-variante` | Draft, offen, `b776af8` | Optionale Waldspur auf #138. Nur mergen, wenn Marius sie wählt. Teile der Idee (feine Lichtlinien) stecken inzwischen anders in #140. |
| [#138](https://github.com/Saimor-world/Website/pull/138) | `grok/saimor-identitaet-raum` | Draft, offen, `0c9491d` | Designsystem, Stand-10-Tokens, lesbarer Footer. Grundlage von #140. |
| [#137](https://github.com/Saimor-world/Website/pull/137) | `docs/marken-und-produktgedaechtnis` | **Offen, kein Draft**, `4d49e25` | Nur Dokumentation (Produktgedächtnis, AGENTS.md). Trotzdem nicht mergen ohne Marius’ Go. |
| [#136](https://github.com/Saimor-world/Website/pull/136) | `chatgpt/brand-promise-december` | Draft, offen, `62c889c` | Chattys Brand-PR „Have fun with work again“, Stand 10. Historische Quelle der Richtung, nicht der aktuelle Bau. |
| [#135](https://github.com/Saimor-world/Website/pull/135) | `codex/security-check-einstieg` | Draft, offen, `e975347` | Security-Check-Einstieg, unabhängig, älter. Vor einer Übernahme gegen #140 prüfen, nichts doppelt bauen. |

### mora-ui, YORI, Ripple Rider

| PR | Stand | Hinweis |
|---|---|---|
| [mora-ui #236](https://github.com/Saimor-world/mora-ui/pull/236) | Draft, offen, Branch `grok/os-login-jade-mora`, `ff8e192` | OS-Login: MÔRA als Jade-Licht statt Pixel-Figur. Unabhängig vom großen Cockpit-PR. |
| [mora-ui #234](https://github.com/Saimor-world/mora-ui/pull/234) | Draft, offen, `codex/cockpit-m-bedienfluegel`, `6f42c5ab` | Cockpit M, aktuelle MÔRA (`jade-light.webp`). Kanonischer OS-Entwicklungsstand, nicht in dieser Website-Runde anfassen, außer zur Angleichung später. |
| [yori #65](https://github.com/Saimor-world/yori/pull/65) | Draft, offen, `grok/yori-raeume-klickbar`, `fe5690f` | Haus: Zimmer-Namen klickbar, Wege beim Ankommen sichtbar. |
| [Ripple Rider #4](https://github.com/Saimor-world/ripple-rider/pull/4) | Draft, offen, `fix/mobile-portrait-regression`, `cc57c3c` | iPhone-Hochformat, Seiten waren 874 px breit. Minimaler CSS-Fix. |

An diesen drei produktfremden bzw. OS-PRs in dieser Übergabe nichts mergen.

---

## 6. Bekannte offene Punkte

1. **Echter iPhone-Check.** Geprüft wurde WebKit (Playwright) in 390×844 und 375×667, auch gegen die Live-Vorschau. Es fehlt die Abnahme auf einem echten iPhone durch Marius.
2. **Ladeleiste.** Marius wollte die alte weiße Leiste zurück. Umgesetzt als `ScrollProgress` in der Morgenlicht- und späteren Fassung. Ob das wirklich die gemeinte Leiste war, ist nicht bestätigt.
3. **„Helmut Ziegis“.** In den Übergaben vom 2.12. steht kein passender Name. Deutung: das OS. Unsicher, bitte kurz nachfragen.
4. **Formulare in der Vorschau.** Kontakt und Security-Check-Absenden laufen auf der statischen Seite nicht. Der Demo-Button führt zur Produktions-Demo. Das ist eine Grenze des Preview-Weges, kein Produktbug der App selbst.
5. **Das öffentliche Preview-Repo** `saimor-world.github.io` ist eine eigene öffentliche Veröffentlichung. Sie ist auf noindex gestellt, enthält aber den statischen Bau. Bitte bewusst pflegen, nicht mit der Produktion verwechseln, nicht ohne Abstimmung löschen oder umbiegen. Wenn der Stand veraltet, neu bauen und auf `main` dieses Repos pushen.
6. **OS-Angleichung.** `docs/os-angleichung.md` beschreibt, was mora-ui übernehmen soll, damit Website und OS eine Welt sind. Das Dokument enthält noch Schichten aus Runde 2 bis v3 (unter anderem Jade-Nacht und Morgenlicht). Es ist ein Auftrag für später, kein Freibrief, mora-ui jetzt umzubauen. Zuerst das Dokument auf v3 bereinigen, dann mit Marius priorisieren. mora-ui #234 und #236 nicht nebenbei überschreiben.
7. **DSGVO-Guide.** Bleibt auf der Liste. In diesem Branch ist keine abgeschlossene, neue Anleitung dazu entstanden. Cookie-Banner und Matomo sind auf der echten Site consent-first; in der Vorschau sind beide aus, damit niemand aus Versehen in die Produktionsstatistik einwilligt.
8. **Waldspur, PR #139.** Optionale Variante, nur mergen, wenn Marius sie ausdrücklich wählt. Nicht parallel zur Lichtung als zweite Wahrheit weiterbauen.

Weitere bekannte Grenzen: CSS-Dateien haben noch ältere Schichten plus Overrides (die Übergabe vom 2.12. warnt davor, immer weiter darüberzulegen). Echte, aktuelle Produktansichten von OS und YORI auf der Website können noch stärker sein. Die Qualität einer früheren Gründersignatur war unzureichend; der aktuelle Footer kommt ohne Monogramm und ohne gezeichnete Signatur aus.

---

## 7. Nächste Schritte – Verbesserungsauftrag an ChatGPT

Bitte auf diesem Stand weiterarbeiten, nicht neu erfinden. Ziel ist, die Richtung „Lichtung“ v3 so zu verbessern, dass Marius sie als SAIMÔR erkennt, das OS klar beworben wird und die Seite Lust macht, die Arbeitswelt zu betreten.

1. **Die öffentliche Vorschau selbst ansehen** (https://saimor-world.github.io/), Desktop und schmales Handy, alle öffentlichen Unterseiten, nicht nur den Code.
2. **Farben und Harmonie.** Die Chatty-Palette ist im Einsatz, aber laut Herkunftstext nicht final freigegeben. Marius will mehr Frische und keine verstaubte Mauve. Feinschliff ist erwünscht, eine neue dritte Weltfarbe (wieder nur Grün, wieder Creme-Pastell) nicht.
3. **Hero und Produktversprechen.** Prüfen, ob das OS klar genug beworben wird und ob oben noch etwas stört (Dichte, Hierarchie, „So sieht das OS aus“, Pause-Knopf, Lichter auf dem Telefon). Entdecken behalten, aber nach dem Versprechen.
4. **Eine Welt auf allen Seiten.** Restliche Altlasten, Kontraste, YORI in seiner eigenen Atmosphäre, ehrliche OS- und YORI-Ansichten.
5. **Offene Fragen mit Marius klären**, bevor große neue Inszenierungen entstehen: echtes iPhone, Ladeleiste, „Helmut Ziegis“, Palette endgültig, Umgang mit Preview-Repo und Waldspur #139.
6. **Technik sauber halten.** Tests und tsc grün, Preview-Pipeline bei sichtbaren Änderungen neu bauen und pushen, Matomo in der Vorschau aus lassen, CSS langfristig konsolidieren statt weitere Override-Lagen.
7. **OS-Angleichung nur vorbereiten**, `docs/os-angleichung.md` auf den v3-Stand bringen. mora-ui nicht in derselben Bewegung umbauen.
8. Fortschritt **über GitHub** dokumentieren (dieser Branch bzw. Draft-PR #140 oder eine klar benannte Fortsetzung). Nicht parallel dieselben Dateien mit einem zweiten Agenten bearbeiten.

---

## 8. Regeln

- **Merge und Deploy nur mit Marius’ Go.** PR #140 bleibt Draft, bis er ausdrücklich anders entscheidet. Nichts live stellen.
- **Keine Secrets ausgeben**, keine Zugangsdaten, keine privaten Pilotkundendaten.
- **Authentifizierung, Geld und Nachrichten an echte Menschen nur durch Marius.** Keine Auth- oder Protection-Einstellungen bestehender Projekte ändern, keine Mails oder Posts in seinem Namen ohne klaren Auftrag.
- **Höchstens ein Cloud-Agent** gleichzeitig an dieser Arbeit.
- **Übergaben über GitHub**, nicht als lose Dateien neben dem Repository.
- Die bestehende Substanz (Funktionen, Wege, Erkenntnisse) nicht aus Unwissenheit löschen.
- mora-ui nicht nebenbei umbauen; MÔRA nicht neu erfinden.
- Vor Änderungen den aktuellen Head, laufende PRs und das Produktgedächtnis lesen.

Wenn etwas unklar ist: nachfragen oder den Widerspruch benennen, nicht so tun, als wäre die Richtung schon endgültig verstanden.
