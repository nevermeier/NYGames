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

## Release 3 (fertig): Direktstart in Claude Code

- Im letzten Schritt des Dialogs startet „Jetzt starten“ den Auftrag direkt, ohne Kopieren.
- Technik: geplante Aufgabe „NYGames: Auftrag aus der Spielebibliothek“ (`trig_0118cWGpvnJREXDMi9aPpNs3`, ohne Zeitplan, nur auf Abruf). Sie startet pro Aufruf eine neue Sitzung in der Umgebung „NYGames“ mit dem Repo. Die Seite ruft über die Fähigkeit `mcp` den Connector „Claude Code Remote“ mit dem Werkzeug `fire_trigger` auf und hängt den Auftrag als Nachricht an.
- Die Sitzung ruft den Skill `feature` bzw. `gamecreation` auf, stellt Rückfragen in der Sitzung (der Nutzer antwortet in Claude Code), veröffentlicht das Spiel, zieht die Bibliothek nach, committet und legt einen Pull Request an. Am Ende kommt eine Push-Mitteilung.
- „Deine Aufträge an Claude Code“ unter der Hero-Kachel listet die Aufträge der letzten 7 Tage (`localStorage` `nygames.lib.jobs.v1`).
- Ohne Connector bzw. außerhalb von claude.ai zeigt die Seite einen Hinweis. „Kopieren“ bleibt als Ausweg.
- Bekannte Grenze: An die geplante Aufgabe lassen sich in dieser Organisation keine Connectoren hängen. Die Sitzung veröffentlicht deshalb mit dem eingebauten Artifact-Werkzeug. Klappt das nicht, steht es in der Zusammenfassung und im Pull Request.
- Wer den Prompt der Aufgabe ändern will: `update_trigger` mit der ID oben. Wird die Aufgabe neu angelegt, die ID in `TRIGGER` in `games/bibliothek/index.html` anpassen.

## Release 4 (fertig): Info-Blase und passende Vorschläge

- Jedes Cover hat drei Knöpfe; ganz links ⓘ öffnet eine Info-Blase „Schon eingebaut“ (Feld `f`, 3–6 Punkte) mit Button „Verbessern“.
- Im Dialog „Verbessern“: aufklappbare Liste „Schon eingebaut“, darunter „Vorschläge passend zu <Spiel>“ aus dem Feld `i` (meist die geplanten Releases aus dem Projekt-Doc). Dazu holt die Seite über `sample` 3 weitere Ideen von Claude, die auf den vorhandenen Features aufbauen (mit ✦ markiert). Allgemeine Chips bleiben darunter.
- Die Feature-Liste geht in die Rückfragen an Claude und in den Auftrag ein („Schon eingebaut (laut Bibliothek)“).
- Quellen für `f`: Projekt-Docs (Neonfaust, Neonnatter), `claude:search`-Beschreibungen und Menütexte der Artifacts (Stand 10.12.2026). Schlängel-Duell ist nur geteilt, Details unbekannt.

## Release 4.1 (fertig): Dark Mode

- Standard ist dunkel. Der Mond-Knopf im Kopf schaltet Dunkel → Hell → Wie das System; die Wahl wird gespeichert (`localStorage` `nygames.lib.theme`).
- Das Theme wird schon im `<head>` gesetzt (kein Aufblitzen) und gegen das `data-theme` des Viewers gehalten; bei „Wie das System“ gilt wieder die Vorgabe des Viewers bzw. des Geräts.
- Farben in Blau: dunkel Nachtblau (Grund #0a1222, Karten #142039, Linien #2a3a5a), hell kühles Blaugrau (#eef2f8). Akzent bleibt Koralle #ff6b4a, Text darauf #0b1630. Schatten über `--shadow` je Theme, `theme-color` passend.

## Neues Spiel aufnehmen

Im Array `GAMES` in `games/bibliothek/index.html` einen Eintrag ergänzen:
`repo` (1, wenn die Quelle unter `games/<id>/` liegt), `f` (schon eingebaut), `i` (Ideen), `id, t (Titel), d (Kurzbeschreibung), g (Genre), p (Spieler), u (Artifact-ID aus dem Link), at (Datum letzter Stand), art (Cover-Motiv aus MOT oder neues), c ([Verlauf oben, unten, Motiv, Akzent])`
Danach dieselbe Bibliothek neu veröffentlichen (Slug `a1f3aaf5-ce05-4bc9-9ca8-0c2143ab4ada`).

## Ideen für später

- Status der Aufträge live anzeigen (läuft / fertig / Pull Request), z. B. über `list_triggers` → `last_run`
- Spiele-Liste automatisch aus dem Repo/den Artifacts erzeugen (z. B. Skript, das `claude/*.md` ausliest)
- Eigene Cover-Screenshots je Spiel als Thumbnail-Dateien
