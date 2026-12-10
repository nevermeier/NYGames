# NY Games Bibliothek

Startseite / Spielebibliothek für alle iPad-Spiele. Ein Tipp auf ein Cover öffnet das Spiel-Artifact über seinen festen Link (`https://claude.ai/artifact/<id>` ohne Versionsangabe) – damit startet immer die neueste veröffentlichte Version.

- Artifact: https://claude.ai/artifact/Lzuxjr17RRcYHdE2N22HLu
- Quelle: `games/bibliothek/index.html`

## Funktionen (Release 1)

- Hero-Kachel „Weiterspielen“ (zuletzt gespielt) bzw. „Neu in der Bibliothek“, darunter Leiste mit weiteren zuletzt gespielten Spielen
- Raster aus illustrierten SVG-Covern (je Spiel eigenes Motiv und Farben), Suche, Filter (Favoriten, Arcade, Kampf, Duell, Rennen, Strategie, 2 Spieler), Sortierung (neu, zuletzt gespielt, A–Z)
- Favoriten (Herz) und „zuletzt gespielt“ in `localStorage` (`nygames.lib.v1`), nur auf dem jeweiligen Gerät
- „Neu“-Marke für Spiele, die in den letzten 4 Tagen aktualisiert wurden (Feld `at`)

## Release 2 (fertig): Spiele verbessern und neue anlegen

- Stift-Button auf jedem Cover → Dialog „<Spiel> verbessern“, Button „Neues Spiel“ oben rechts und als gestrichelte Kachel am Ende des Rasters → Dialog „Neues Spiel anlegen“.
- 3 Schritte: Wunsch/Idee eingeben (mit Vorschlags-Chips, Entwurf wird gemerkt) → bis zu 3 Rückfragen mit Antwort-Chips oder eigener Antwort → fertiger Auftrag mit „Kopieren“ und „Claude Code öffnen“.
- Rückfragen erzeugt Claude über die Artifact-Fähigkeit `sample` (schnelles Modell, Einwilligung beim ersten Mal). Ohne sie erscheinen feste Standard-Rückfragen.
- Der Auftrag beginnt mit `/feature <Spiel>` bzw. `/gamecreation <Idee>`, enthält Artifact-Link, Quellpfad (oder Hinweis „Noch nicht im Repo“), die geklärten Antworten und den Schritt, die Bibliothek nachzuziehen. Beide Skills übernehmen diese Antworten, ohne erneut zu fragen.
- Grenze: Eine Artifact-Seite kann keine Claude-Code-Sitzung selbst starten (keine Fähigkeit dafür). Darum Kopieren + in einer Sitzung mit dem Repo NYGames einfügen.

## Neues Spiel aufnehmen

Im Array `GAMES` in `games/bibliothek/index.html` einen Eintrag ergänzen:
`repo` (1, wenn die Quelle unter `games/<id>/` liegt), `id, t (Titel), d (Kurzbeschreibung), g (Genre), p (Spieler), u (Artifact-ID aus dem Link), at (Datum letzter Stand), art (Cover-Motiv aus MOT oder neues), c ([Verlauf oben, unten, Motiv, Akzent])`
Danach dieselbe Bibliothek neu veröffentlichen (Slug `a1f3aaf5-ce05-4bc9-9ca8-0c2143ab4ada`).

## Ideen für später

- Direktstart: Auftrag über einen geplanten Claude-Code-Task (Claude-Code-Remote-Connector, `fire_trigger`) senden, sobald geklärt ist, dass solche Sitzungen das Repo samt Skills auschecken
- Spiele-Liste automatisch aus dem Repo/den Artifacts erzeugen (z. B. Skript, das `claude/*.md` ausliest)
- Eigene Cover-Screenshots je Spiel als Thumbnail-Dateien
