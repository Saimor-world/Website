# OS-Angleichung: was mora-ui übernehmen muss, damit OS und Website eine Welt sind

Stand: 02.12.2026, Website-PR „Runde 2“ (Jade-Nacht + Lila/Iris). In dieser Runde wird mora-ui **nicht** geändert. Dieses Dokument ist die Liste für später.

## 1. Tokens
- `design-system/saimor-tokens.css` aus der Website 1:1 nach mora-ui kopieren und global laden (nicht nachbauen).
- Neue Kern-Tokens der Nacht: `--saimor-jade-night #07130f`, `--saimor-forest #0f2a22`, `--saimor-jade-text #9fe3c2`, `--saimor-paper-on-dark #f6f2ff`, `--saimor-lilac-light #d9d0ff`, `--saimor-fun-light #ff8fb6`.
- Bestehende Kern-Tokens bleiben: Iris `#5141ac`, Lila `#c3b6ed`, Fun `#c02e65`, Gold `#e4c78c`, Papier `#fcfaf7`, Ink `#25223e`.
- Schrift: System-Sans für Überschriften (700, Laufweite −0,06 em), Cormorant Garamond nur für Wortmarke, „fun“ und Namenszug, Mono für Eyebrows.

## 2. Grün als Partner von Lila
- Grund jeder dunklen Fläche ist Jade-Nacht (`#07130f` → `#0f2a22`), nicht mehr Violett-Nacht (`#292844`).
- Licht darauf kommt in zwei Farben: Lila/Iris (oben links, kühles Licht) und Jade (bei MÔRA, warm-grün). Gold nur als Punkt/Linie.
- Cockpit M (Universum über dem See) passt bereits; Panels, Dock und Header von Violett auf Jade-Nacht umstellen.

## 3. MÔRA
- Dieselbe Datei: `public/mora/jade-light.webp` (mora-ui) = `public/brand/worlds/mora-jade-light.webp` (Website), identischer Hash. Keine zweite Gestalt, kein Gesicht.
- Charakter wie auf der Website (`components/JadePresence.tsx`, `alive`):
  - atmende Ringe (3 Ringe, 6 s, versetzt),
  - Lichtkern, der dem Zeiger bzw. dem Scrollen folgt (maskierte Kopie der Jade, max. 7 % Versatz) und im Leerlauf langsam umherschaut,
  - Aufmerken bei Hover: Glühen wird gold (wie OS-Stimmung `thinking`), Ringe schneller,
  - Antippen: Puls + kleiner Hüpfer,
  - `prefers-reduced-motion` und `html.lite`: alles still.
- Im OS entspricht das `JadeMora` + `.jade-mora__glow`; dort die Ringe, den Lichtkern und die Hover-/Tap-Reaktion ergänzen. Das Schweben (`jade-fly`) und die Spiegelung bleiben.

## 4. Glasrand
- Karten, Panels, Bubbles: Rand `1px solid #b6a6ff55` (auf Nacht) bzw. `#b6a6ff88` (MÔRA-Bubble), Füllung `#ffffff0a`–`#343351`, Radius 16–22 px für Flächen, 8 px für kleine Bubbles, Schatten `0 40px 80px -40px #000`.
- Primärer Button auf der Nacht: Lila-Verlauf `#d9d0ff → #c3b6ed`, Schrift `#1c1838`. Fokusrahmen `#ff8fb6`, 3 px.

## 5. Signatur / MWFA
- Die echte Unterschrift liegt als Pfaddaten in `components/signature-real.ts` (Quelle: yori-raum `src/js/sig-data.js`, aufgenommen 14.10.2026). Das OS kann sie für Anmelde- oder Willkommensmoment verwenden; die Verwandlung „Make work fun again → MWFA → Unterschrift“ ist `components/SignatureMoment.tsx`.

## 6. Prüfen beim Umsetzen
- Kontrast ≥ 4,5:1 für Text auf `#07130f` (Papier `#f6f2ff`, Jade-Text `#9fe3c2`, Lila `#d9d0ff` erfüllen das).
- Vorher/Nachher-Screens 1440×900 und 390×844 wie bei der Website.

## Runde 3 (02.12.2026)
- **„MÔRA ordnet“** (Website-Hero, `components/HeroWorkStage.tsx`): lose Stücke → Fäden → ein Vorgang → Freigabe. Dieselbe Bildsprache (Glas-Chips, Goldfaden `#e4c78c`, Freigabe-Knopf in Gold) sollte das OS für „MÔRA hat etwas vorbereitet“ übernehmen.
- **„Der Faden“** (Footer, `components/FooterPromise.tsx`): Versprechen → MWFA → echtes MF-Monogramm. Im OS denkbar als Abschluss-Moment (z. B. erster Tag, erste Freigabe).
- **Unterschriften:** `signature-real.ts` ist echt (Touch-Aufnahme). `signature-drawn.ts` („Fahrländer“) ist GEZEICHNET, nicht echt (`DRAWN_NAME_IS_REAL = false`); nur im Gründerbereich. Das OS darf den gezeichneten Namen nicht als Unterschrift verwenden.
- **Telefon-Rundgang:** Bottom Sheet ohne Abdunklung, wischbare Schrittkarten, Weiter/Zurück im Daumenbereich (`MoraGuide`, `data-testid="mora-tour-sheet"`). Gutes Muster für OS-Onboarding auf dem Telefon.
- **Lite-Modus:** Stroke-Zeichnungen tragen `data-cheap-motion`, damit sie auch auf schwacher Hardware schreiben statt springen.

## Runde 4 · Morgenlicht: hellere, wärmere Palette (auch fürs OS)

Marius: „Farben HELLER überall … Wir brauchen Liebe.“ Die Website ist umgestellt, das OS zieht später nach (mora-ui in dieser Runde nicht angefasst).

- **Grundton hell und warm** statt Jade-Nacht: Creme `#fffaf2`/`#fff8ef`, Pfirsich `#fff3e8`, Blush `#ffe9f0`/`#ffd0dd`, helles Lila `#f1ebff`/`#e6ddff`, Goldlicht `#fff1d2`/`#f3dcaa`.
- **Tiefe Jade nur als Akzent** (`#0f2a22` → `#07130f`): MÔRA selbst, das OS-Fenster („MÔRA ordnet“), einzelne Karten (Direktkontakt, Gründer-Kasten). Keine Flächen mehr in Nacht.
- **Text** dunkle Tinte `#28243f`, Fließtext `#4c4560`; Iris `#5141ac` für Aktionen (Primärbuttons iris auf hell), Rosé `#c02e65` als „fun“-Farbe und Fokusring.
- **Produktwelten MÔRA/Deep View**: Dämmerung in Lila (`#8a7cd2` → `#54479a`) mit Pfirsichglow statt Nacht; Primärbutton creme `#fff8ef` mit Iris-Text.
- **Footer** hell (Creme → Lila). Die Verwandlung „Lichtschnitt“ läuft auf heller Bühne: Schrift erst als Schatten, MÔRAs Licht färbt sie Iris → Rosé → Gold, dann MWFA als Wortmarke (Iris → Jade) mit Goldglanz. Kein Monogramm mehr.
- **Gründername** typografisch (Marius · *Fahrländer* in Gold-Verlauf), keine gezeichnete Signatur.
- Für das OS heißt das: Hintergründe der Räume auf Morgenlicht-Töne heben, Jade für MÔRA, Fokus und aktive Zustände reservieren, Kontraste (AA) neu prüfen.

## Runde 5 · „Lichtung“ in den Stand-10-Farben (03.12., Korrektur 10:00)

Marius: „nur grün, die neuen Farben sind nicht drin“. Aufbau, Interaktion und Struktur von „Lichtung“ bleiben (Hero mit Myzel-Lichtern, MÔRA ordnet, Weg ins OS, MWFA-Footer, Serifen-Headline). Die Farbwelt ist wieder die freigegebene von Stand 10 (PR #136, `design-system/saimor-tokens.css`).

- **Basis Lila und Violett:** Nacht-Iris `#1c1838` → `#2b2561` → `#4637a6` → `#6a58cf`, nach unten Flieder `#ddd5f7`; Ink `#25223e`, Papier `#fcfaf7`, Iris `#5141ac` für Buttons und Links, Blush `#ffd0dd` für Buttons auf Nacht.
- **Buntes „fun“:** Verlauf Rosa `#ff7eb3` → Pfirsich `#ff9d8a` → Gold `#ffd98a`; auf Papier Magenta `#c02e65`.
- **Grün nur als Akzent:** der Jade-Orb von MÔRA, die feinen Myzel-Fäden im Hero und am Boden der Unterseiten, die Jade-Schrift „MÔRA.“. Keine grünen Flächen mehr.
- **Alle Unterseiten** haben denselben Iris-Nacht-Hero mit Serifen-Headline und gehen danach in Papier über. Kein Creme, kein Salbei.
- Statische Vorschau: `NEXT_PUBLIC_STATIC_PREVIEW=1` schaltet zusätzlich Matomo, Speed Insights und Consent-Banner ab (nur im Preview-Build).

## Runde 5 · v3 (03.12., 10:30): Palette aus der Chatty-Übergabe, Versprechen im Hero

Quelle: `uebergaben-2026-12-02/saimor-website-marke-identitaet.txt`, Abschnitt 6 („Die derzeit verwendete Palette“, Entwicklungsrichtung, nicht final freigegeben): Porzellan `#FCFAF7`, Fliederblau `#DEDFFF`, Violett `#5141AC`, Signalrosa `#C02E65`, Pfirsich `#FFD3A0`, Dunkler Indigo `#292844`, Jade nur als Identitätsfarbe von MÔRA.

- Hero: Verlauf Indigo → Violett → Fliederblau, Pfirsich für den Haupt-Button und als warmer Punkt, Signalrosa/Pfirsich-Verlauf im „fun“. Gold, Blush und Creme sind raus.
- Hero-Reihenfolge: Überschrift, „Make work fun again.“, Versprechen (was das OS ist), drei Nutzenpunkte, Einstieg (Demo) – danach die Lichter zum Entdecken.
