# SAIMÔR – Marken- und Produktgedächtnis

Stand der ersten Bestandsaufnahme: 2. Dezember 2026. Geltungsbereich: Website, Markenauftritt und öffentlich dargestellte Beziehungen zu CORE, OS, MÔRA, YORI und Studio. Für technische Fähigkeiten und Rechte gelten die Implementierungen der jeweiligen Produkte. Marius verantwortet die Produktentscheidungen.

## Markenbasis

| Rolle | Entscheidung von Marius | Bedeutung für den Auftritt |
|---|---|---|
| Haltung | Klarheit im Wandel. | Bei Veränderungen soll verständlich bleiben, wie Wissen und Entscheidungen zusammenhängen. |
| Mission | Make work fun again. | Menschen sollen wieder gerne gestalten und arbeiten. Die Buchstaben MWFA verbinden das Statement mit der persönlichen Signatur. |
| Produktvision | Der lebende Zwilling deiner Arbeit. | Menschen, Wissen, Zeit, Rechte und Entscheidungen bilden eine zusammenhängende Arbeitswelt. Die Vision ist kein Nachweis für ausgelieferte Funktionen. |

Im Sommer und Herbst 2025 begann SAIMÔR als Raum für Orientierung zwischen Menschen, Daten, Technologie und Veränderung. MÔRA, Gedächtnis und Myzel gaben dieser Idee eine Form. 2026 bekamen Arbeit und Zusammenarbeit mit OS und YORI eigene Orte. Im November verdichtete sich die Idee zum lebenden Zwilling. Die Mission vom Dezember benennt den menschlichen Zweck dieser Entwicklung. Diese Chronologie beruht auf der von Marius übergebenen Markengeschichte.

## Inventar mit Absicht

| Bestand | Warum er existiert | Bei Änderungen beachten |
|---|---|---|
| Originales Siegel, Erde und Orbit | Der erste Blick gehört SAIMÔR. Die Erde eröffnet den Maßstab der Welt. | Siegel aus dem Originalbestand nutzen. Die Erde ist im bestehenden Startseitentest unbeschriftet und nicht anklickbar. Produktnavigation hat eigene Zugänge. |
| Waldschwelle und MÔRA | Die Reise wechselt vom Überblick zur Begegnung. MÔRA macht Wissen im jeweiligen Arbeitskontext zugänglich. | Die Erscheinung darf sich entwickeln. Ihre Rolle über Quellen, Zusammenhang und Freigabe erlebbar machen. |
| Erdmyzel und YORI-Pfad | Das wachsende Geflecht macht Zusammenhänge und einen verborgenen Übergang erfahrbar. | Den entdeckbaren Weg und den regulären YORI-Einstieg berücksichtigen. Bewegungsreduktion und Lite-Modus mitprüfen. |
| „Überzeugend. Aber wahr?“, Deep View und Security Check | Herkunft, Zusammenhang und Freigabe werden greifbar. Eine eigene Domain eröffnet einen konkreten Einstieg ins OS. | Inszenierung, Produktvorschau und tatsächlichen Vorgang klar kennzeichnen. Von einer Marketingaussage keine zusätzlichen Zugriffsrechte oder Produktfähigkeiten ableiten. |
| OS, CORE, MÔRA, YORI, Studio | OS ist der Arbeitsplatz, CORE trägt Kontext, Zeit und Rechte, MÔRA erschließt Zusammenhänge. YORI gibt kreativer Arbeit Räume. Studio führt zu Beratung, Workshops und Umsetzung. | Produktwege in DE und EN erhalten. Den Pilotstatus von YORI und den tatsächlichen Funktionsstand berücksichtigen. |
| Klang, Bewegung, Achievements, Konami-Code | Die Welt lässt sich freiwillig erkunden. Klang und Bewegung sind steuerbar. | Bedienelemente, Tastaturwege und Entdeckungen nachvollziehen. Hauptinhalte bleiben auch bei ruhender Darstellung erreichbar. |
| Kontakt, Zugang, Gründer, System und Rechtliches | Nach der Reise müssen Besucher handeln, Herkunft verstehen und Pflichtinformationen erreichen können. | Einen gestalterisch überzeugenden Abschluss mit auffindbaren Links verbinden. |

Belege im Repository: [Startseite](../components/SystemWorldHome.tsx), [bestehende Startseitentests](../__tests__/SystemWorldHome.test.tsx), [Erdmyzel](../components/EarthMycelium.tsx), [YORI-Pfad](../components/YoriPath.tsx), [Entdeckungen](../components/EasterEggs.tsx). Öffentliche Referenzen: [Deutsch](https://www.saimor.world/de), [Englisch](https://www.saimor.world/en). Die [frühere Projektdokumentation](README.md) enthält zusätzlichen historischen Kontext.

## Entscheidungsbuch

| Datum | Entscheidung | Anlass und Wirkung |
|---|---|---|
| 02.12.2026 | „Make work fun again.“ ist die Mission. „Great“ war eine untersuchte Variante. | „Fun“ benennt die Freude an der Tätigkeit und ergibt MWFA für die Signatur. „Klarheit im Wandel“ trägt weiterhin die Haltung. |
| 02.12.2026 | Eine zusammenhängende Weiterentwicklung auf Basis der bestehenden Website. | Isolierte Vorschauen hatten Schwelle, Myzel, Vertrauensfragen und Entdeckungen verloren. Das Wiederverwenden des Hintergrundbildes allein hat die Dramaturgie nicht zurückgebracht. |
| 02.12.2026 | Vier beschriftete Kästen im Orbit und die Anrede „Dein Gegenüber“ verwerfen. | Auf dem Telefon konkurrierten die Kästen mit dem Siegel. Die Anrede schrieb MÔRA eine persönliche Beziehung zu, bevor eine Begegnung stattgefunden hatte. |
| 02.12.2026 | Header und Abschluss gemeinsam beurteilen. | Beim Ankommen führt die Marke. Am Ende darf die Mission in Marius’ Signatur übergehen. Material, Licht und Typografie sollen beide Momente verbinden. |
| 02.12.2026 | Startseite neu aus einer Geschichte gebaut (docs/website-story.md): Hero → Unterschied → echter OS-Beleg → Aber wahr? + Security Check → YORI/Studio → Gabe mit einem CTA. | Marius: „viel zu wenig geändert, volle Autonomie“. Bildherkunfts-Beschriftungen, Schwelle, Erdhorizont, Showcase und doppelte Studio-/Kontaktblöcke entfallen. Unterseiten bekommen den gemeinsamen Himmel-Hero aus design-system/saimor-tokens.css, das jetzt global geladen wird. Farben, MWFA und Signatur bleiben. |
| 03.12.2026 | Im öffentlichen Header führt die ausgeschriebene Wortmarke SAIMÔR neben dem bestehenden Siegel, auch auf kleinen Bildschirmen. | Der Entwurf „Lichtung“ bleibt erhalten. Der Header bleibt als Einstieg in SAIMÔR erkennbar; der Produktlink führt zum OS-Beleg statt zum entfallenen Abschnitt #products. |
| 03.12.2026 | „Lichtung“ ruhiger abstimmen: heller Lavendel und Salbei, Jade bleibt MÔRA. | Schriftzug, Ton, Menü und Datenschutz teilen dieselbe Materialwelt. Im Hero fassen Text und Slogan das Versprechen zusammen; in der zweiten Szene steht die Verknüpfung im Mittelpunkt statt einer zweiten MÔRA. Datenschutzwahl, OS-Beleg und Produktwege bleiben. |

## Entwicklungsstand und offene Prüfung

- **Öffentlicher Bestand:** Die Startseite und die oben genannten Produktübergänge waren bei der Bestandsaufnahme öffentlich sichtbar. Verlinkter Quellcode belegt das Vorhandensein der Implementierungen.
- **Entwurf:** [Website-PR #136](https://github.com/Saimor-world/Website/pull/136) enthält die Markenentwicklung. Die [Signatur am geprüften Commit](https://github.com/Saimor-world/Website/blob/665a21a785f9888af0337dc1784eccd3c858a4fb/components/FounderSignature.tsx) unterstützt Wiederholung und eine ruhende Fassung. Der PR-Titel dokumentiert einen früheren Wortlaut. Aktuellen Stand beim PR nachsehen.
- **Offen:** Visueller Vergleich von Header und Signatur auf iPhone und Desktop, Qualität der Signaturstriche, Übergänge auf dem iPad sowie ein zusammenhängender Funktionstest der Entdeckungen und Unterseiten. Frühere Handyaufnahmen zeigen den separaten Vorschauentwurf.
- **Gestaltungsspielraum:** Helles Lila, Elfenbein, Grün, Gold und Jade sind eine Richtung. Exakte Farbwerte, Schriften, neue Gestalt von MÔRA und Signaturbewegung sind gestaltbar.

## Pflege und Abnahme

Wer eine Änderung umsetzt, liest zuerst den betroffenen Eintrag, den aktuellen Code und den laufenden PR. Im Änderungstext die fünf Fragen beantworten. Kurze konkrete Angaben genügen.

1. Welcher Bestand und welche Absicht sind betroffen?
2. Was möchte Marius ergänzen oder ändern?
3. Was bleibt erhalten und woran lässt sich das prüfen?
4. Was verbessert sich konkret?
5. Was wird bewusst ersetzt und warum? Falls nichts entfällt, das kurz angeben.

Bei einer neuen Produktentscheidung den Grund mit Datum und PR im Entscheidungsbuch ergänzen. Bei Umsetzung den Inventareintrag und den Entwicklungsstand aktualisieren. Für frühere Entscheidungen den historischen Eintrag stehen lassen und die Ablösung verknüpfen. Offene Punkte erst mit Prüfergebnis, Gerät beziehungsweise Ansichtsgröße, Sprache und geprüftem Stand abschließen. Renderings, Quellcode und funktionierende Live-Abläufe liefern unterschiedliche Nachweise.

Für die Abnahme den betroffenen Weg durchspielen: Einstieg und Rückweg, Sprache und Produktziel, Bedienung per Tastatur und Touch, ruhende Darstellung sowie Quellen und Freigaben, soweit betroffen. Bei visuellen Änderungen den tatsächlichen Umbruch auf Mobilgerät und Desktop prüfen. CI-Status und visuelles Ergebnis getrennt festhalten. Die Person, die die Änderung ausführt, pflegt diese Einträge im selben PR.

## Weiterentwicklung im Marken-PR #136

- Bestand: Erd-Horizont, Schwelle, Myzel, YORI-Pfad, Vertrauensfrage, Security Check, OS-/YORI-Demos, Original-Siegel, Signaturmorph und rechtliche Links.
- Wunsch: zusammenhängendes helleres Erscheinungsbild, stärkerer Footer, kein weiterer isolierter Entwurf.
- Erhalt: alle vorhandenen Produktwege und Signaturpfade. Reihenfolge der ursprünglichen Reise wiederhergestellt; Waldmotiv als Übergang neben dem neuen ConnectionField. Erde bleibt unbeschriftet und nicht anklickbar. Health-Status und Teilen bleiben im Footer.
- Verbesserung: Lila als Licht, Grün als Handlung, Gold als Verbindung; helle Signatur und Footer als zusammengehöriger Abschluss. Direkte OS-, YORI- und Kontaktlinks ergänzt.
- Bewusster Ersatz: frühe MÔRA-Atlas-Inszenierung durch unbeschriftete Orbitlinien, damit die erste Begegnung wieder nach dem Horizont stattfindet. Keine Änderung an der zugrunde liegenden Funktion.
- Prüfstand: Regressionstests zur Reihenfolge und zum erhaltenen Waldmotiv angepasst; visuelle iPhone/iPad/Desktop-Abnahme, Signaturstrichführung und tatsächliche Browserfunktion offen. Keine Freigabe für Produktion.

### Folgeprüfung

CI am Stand fed664a: 260/263 Tests bestanden; Preview HTTP 200. Der alte Orbit-Test deckte einen echten Verlust auf: ursprüngliche OrbitalScene mit drei animierten Umlaufbahnen und Originalsiegel wieder eingebunden. MÔRA bleibt aus dem Header und erscheint an der Schwelle; bisherige Pixel-Führung wird durch Jade-Begegnung und Deep-View-Zugang ersetzt (optionale geführte Tour bleibt eine offene Produktentscheidung, nicht als erhalten behauptet). Tageszeit-Schalter erhalten eindeutige zugängliche Namen; interaktive Demo bleibt geprüft. Überschriftentest auf aktuelle sichtbare Formulierung angepasst und illustrative Darstellung semantisch gekennzeichnet. Visuelle Abnahme weiterhin offen.

### Korrektur der Produktpositionierung (02.12.2026)

Nutzerfeedback: Alte Formensprache nicht mit neuer vermischen. Semantisches Betriebssystem für Organisationen wieder ausdrücklich benennen. YORI bleibt ein japanisches Creative House, keine generische Zimmerillustration und kein Creator OS. Die Café-Morgenrot-Website-Nachbildung entspricht nicht dem tatsächlichen OS. Quelle: mora-ui PR #234 (6f42c5a, BridgeConcept), yori main 407593a, docs/HANDOFF_CREATIVE_HOUSE.md. Die Marketing-Prototypen bleiben im Repository und separat getestet, werden jedoch nicht mehr als Produktansichten auf der Startseite gezeigt. Die echten Produktzugänge bleiben; keine nicht geprüften Screenshots oder privaten Pilotbilder. Der semantische Zusammenhang wird beschrieben, nicht als fiktive Oberfläche inszeniert. Neue echte Produktansichten, vollständiges neues visuelles Designsystem und Header-Farbabnahme bleiben offen. Das japanische Original-Raumbild konnte gelesen, aber nicht in das Website-Repository übertragen werden.

### Gemeinsame Handschrift · 02.12.2026

SAIMÔR als zusammenhängende Familie digitaler Arbeitsräume für Menschen und KI. OS als Flaggschiff, YORI als japanisches Creative House, CORE und MÔRA als gemeinsame Grundlage. MWFA bleibt Mission und Signatur. DE und EN werden eigenständig formuliert; deutsche Sprache erwachsen und konkret, keine wörtlichen Startup-Claims. „Arbeit braucht Raum.“ ist eine zu prüfende Headline, keine endgültige Freigabe. Nostalgie über charaktervolle Typografie, Material, Pixel-Signale, Interaktionsdetails; keine Retro-Geräte als Dekoration. Lavendel/Rosé und tiefes Violett tragen den Markenauftritt, Jade bleibt vor allem MÔRA, Original-Siegel bleibt unangetastet. Startseitenreihenfolge, Schwelle, Erdmyzel/YORI-Pfad, Deep View, Security Check, Demos, Signatur, Footer, Unterseiten und Zugang bleiben. Tatsächliche Produktassets: OS universe-lake.webp aus mora-ui main 4c74481; YORI cash-kyoto-room.jpg aus yori main 407593a, Fotografin Anele Ludaviciute, Pexels License, https://www.pexels.com/photo/sunlit-traditional-japanese-tea-house-interior-31218428/. Beide ausdrücklich keine UI-Screenshots. Keine Änderungen an CORE/OS/YORI oder Produktion. Neue Unterseiten-Gestaltung und visuelle Abnahme offen.

### Gemeinsame visuelle Identität · nächste Runde

MÔRA auf der Website verwendet exakt das OS-Bildasset `public/mora/jade-01.png` (mora-ui main 4c74481; Blob 43b95801f3ed4adf2641ac4592f6117276a659ba), unverändert als `/brand/worlds/mora-jade-01.png`. Keine neue Figur. MWFA: ausschließlich fun in Signal-Rosé, auch bei den drei f-u-n-Morph-Pfaden und statischer Signatur. Frisches Periwinkle, warmes Weiß, Signal-Rosé, Pfirsichdetails, tiefer Indigo; Jade bleibt MÔRA. Schwellenlink wieder sichtbar. Die vorangegangene CI hatte 264 Unit-Tests grün, aber zehn Browserfehler (teils veraltete Text-/Figur-Erwartungen, teils fehlende Führung und sichtbare Mobilwege). Vollständige Browserabnahme und optionale Tour noch offen. Keine visuelle Abnahme behauptet. Keine Änderung der Produkt- oder Authlogik, kein Merge/Prod.

Folgecommit: gemeinsame Farbwelt auch in Navigation, Footer, Kontext, MÔRA-Landing, MÔRA-Produkt, Deep View und Studio. Deep View passt den Abschluss und Fokusdialog an kurze Viewports an. Browser-Verifikation ausstehend; andere Unterseiten bleiben erhalten, YORI behält seinen japanischen Charakter. Kein Eingriff in Auth, Produktzugänge oder rechtliche Inhalte.

### Redaktionelle Straffung

Hauptseite: Doppelungen bewusst entfernt. MÔRA einmal als originales OS-Jade im ConnectionField; detaillierte KI-Fragen auf DE/EN Trust verschoben, KontextExplorer auf /mora#kontext verschoben (weiter erreichbar und interaktiv), Studio nur einmal als kompakter Zugang. Erde, Wald, Myzel, YORI-Pfad, alle Hauptanker und Produkt-/Login-/Security-/Kontaktwege erhalten. Produktgalerie als zwei kompakte, eigenständige Welten. Signatur bleibt. Keine Löschung der verschobenen Inhalte. Unit-Tests an die neue Inhaltsverteilung angepasst; Browserabnahme offen.

Korrektur zur MÔRA-Identität: Der offene Cockpit-PR mora-ui #234 (6f42c5a, BridgeConcept → JadeMora) verwendet bereits /mora/jade-light.webp, nicht die ältere jade-01.png aus main. Website nutzt nun exakt dieses quadratische Original (Blob e0384e8fc31f39e4b1424b6cf51254c6754f0978). YORI-öffentliche Marketingvorschau nutzt drei lizenzierte Original-Raumfotos aus dem YORI-Repository statt Luana-Pilotpfaden. Quellen siehe CREDITS.md im Brand-Asset-Ordner. Auch Entry, Security Check, Trust, Earth, Legal, Demo, Kontakt und Über-uns erhalten Palette/Typografie, ohne die fachlichen Inhalte oder Zugangsfunktionen umzuschreiben. Über-uns verbindet Medientechnik mit digitalen Räumen; Altersangabe entfernt. Mobiler alter Footer-Hintergrund entfernt. Optische Browserabnahme weiterhin offen.

Optionale MÔRA-Führung wieder auf der Startseite integriert: vorhandene Guide-Mechanik mit neuem Jade-Asset, bewusst erst auf Besucherinteraktion. Kein automatisch aufspringender Text und keine zweite Figur; Tiefenkarte bleibt über die Schwelle/Deep View. Alte Pixel-Guide-Komponente bleibt als isolierter Bestand; Browser-Tests auf die aktuelle Beschriftung, explizite Tour und das neue Originalasset angepasst, nicht abgeschaltet. Abnahme noch ausstehend.

Designsystem (2. Dezember 2026): Grundlage ist Stand 10 mit den neuen Farben. Marius hat sie bewusst freigegeben („wir haben das ja neu geformt, mit den neuen Farben“). Die Waldwelt und das Siegel-Hero aus den Ständen 01 bis 03 werden nicht zurückgeholt.
Tokens: design-system/saimor-tokens.css. Doku: docs/design-system.md.
Außerdem: Die Footer-Links der Startseite sind auf dem Desktop lesbar. MÔRA ist größer (188/96 px) und dockt rechts an, damit ihre Karte keine Überschriften mehr verdeckt.
