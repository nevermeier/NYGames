# NY Games Bibliothek

Startseite / Spielebibliothek für alle iPad-Spiele. Ein Tipp auf ein Cover öffnet das Spiel-Artifact über seinen festen Link (`https://claude.ai/artifact/<id>` ohne Versionsangabe) – damit startet immer die neueste veröffentlichte Version.

- Artifact: https://claude.ai/artifact/Lzuxjr17RRcYHdE2N22HLu
- Quelle: `games/bibliothek/index.html`

## Funktionen (Release 1)

- Hero-Kachel „Weiterspielen“ (zuletzt gespielt) bzw. „Neu in der Bibliothek“, darunter Leiste mit weiteren zuletzt gespielten Spielen
- Raster aus illustrierten SVG-Covern (je Spiel eigenes Motiv und Farben), Suche, Filter (Favoriten, Arcade, Kampf, Duell, Rennen, Strategie, 2 Spieler), Sortierung (neu, zuletzt gespielt, A–Z)
- Favoriten (Herz) und „zuletzt gespielt“ in `localStorage` (`nygames.lib.v1`), nur auf dem jeweiligen Gerät
- „Neu“-Marke für Spiele, die in den letzten 4 Tagen aktualisiert wurden (Feld `at`)

## Neues Spiel aufnehmen

Im Array `GAMES` in `games/bibliothek/index.html` einen Eintrag ergänzen:
`id, t (Titel), d (Kurzbeschreibung), g (Genre), p (Spieler), u (Artifact-ID aus dem Link), at (Datum letzter Stand), art (Cover-Motiv aus MOT oder neues), c ([Verlauf oben, unten, Motiv, Akzent])`
Danach dieselbe Bibliothek neu veröffentlichen (Slug `a1f3aaf5-ce05-4bc9-9ca8-0c2143ab4ada`).

## Ideen für später

- Spiele-Liste automatisch aus dem Repo/den Artifacts erzeugen (z. B. Skript, das `claude/*.md` ausliest)
- Eigene Cover-Screenshots je Spiel als Thumbnail-Dateien
