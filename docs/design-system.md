# SAIMÔR Designsystem (Stand 10)

Stand: 2. Dezember 2026.
Die Grundlage ist die Website auf Stand 10 (62c889c, PR #136) mit den neuen, bewusst freigegebenen Farben.
Tokens: `design-system/saimor-tokens.css`.
Die Datei ist reines CSS und kann in mora-ui und yori kopiert werden.
In der Website wird sie noch nicht global geladen. Sie beschreibt den Stand und ändert ihn nicht.

## Palette

| Token | Wert | Einsatz |
|---|---|---|
| `--saimor-ink` | `#25223e` | Überschriften und Text auf Papier |
| `--saimor-night` / `--saimor-night-deep` | `#28243f` / `#292844` | dunkle Flächen, Horizont, Unterseiten |
| `--saimor-paper` | `#fcfaf7` | helle Flächen |
| `--saimor-iris` | `#5141ac` | Primärfarbe: Links, Buttons, Fokus |
| `--saimor-iris-ink` | `#5344b3` | Claim-Akzent |
| `--saimor-fun` | `#c02e65` | das „fun“ in „Make work fun again.“ |
| `--saimor-lilac` | `#c3b6ed` | Himmel, ruhige Flächen |
| `--saimor-rose` / `--saimor-blush` | `#f3b1c8` / `#ffd0dd` | warme Akzente, Buttons auf Nacht |
| `--saimor-gold` | `#e4c78c` | Linien, Signatur |
| `--saimor-muted` | `#51485e` | Text zweiter Ordnung |

## Schrift

- Wortmarke, das „fun“ und die Signatur stehen in **Cormorant Garamond** (`--saimor-font-display`).
- Headlines und UI stehen in der Systemgroteske (`--saimor-font-ui`).
- Eyebrows und Statuszeilen sind Mono (`--saimor-font-mono`).

## MÔRA

MÔRA ist die gesichtslose **Jade-Lichtkugel** (`jade-light.webp`), auf der Website, im OS-Login und im Cockpit.

Auf der Website ist MÔRA optional und wird erst aktiv, wenn jemand mit ihr interagiert.

- Beim Begrüßen ist sie 188 px groß, angedockt 96 px.
- Angedockt sitzt sie **rechts unten** über dem Entdeckungen-Knopf. Ihre Karte verdeckt dadurch keine links ausgerichteten Überschriften.

## Glas

Glas hat einen feinen Rand `1px solid #b6a6ff88`, Füllung `#343351` und einen weichen Schatten (`.saimor-glass`).

## Lesbarkeit

Links auf dunklem Grund sind `#e9e4fb`, beim Hover `#ffd0dd`. Das ergibt mindestens 4,5:1.
Das gilt auch für den Footer der Startseite auf dem Desktop, wo er in die Nacht übergeht.

## Welten

| Welt | Attribut | Was sie übernimmt |
|---|---|---|
| Website | `data-saimor-world="website"` | alles |
| SAIMÔR OS (Flaggschiff) | `data-saimor-world="os"` | Iris, Fun, Ink, Schrift, MÔRA und Glas. Die Szene bleibt Universum und See (Cockpit M). |
| YORI | `data-saimor-world="yori"` | nur Schrift, MÔRA und die Glas-Regeln |

YORI **behält den Charakter seines Hauses**: Holz, Papier und Garten (`#16120e`, `#fcf6ee`, `#e5c4a4`, `#b7e5d6`).

## Nutzung in mora-ui und yori

1. `saimor-tokens.css` ins Repo kopieren und global einbinden.
2. Am Wurzelelement die Welt setzen.
3. Farben nur über die Tokens verwenden.
