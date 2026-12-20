# NY Games Bibliothek

Startseite / Spielebibliothek für alle iPad-Spiele. Ein Tipp auf ein Cover öffnet das Spiel-Artifact über seinen festen Link (`https://claude.ai/artifact/<id>` ohne Versionsangabe) – damit startet immer die neueste veröffentlichte Version.

- Artifact: https://claude.ai/artifact/Lzuxjr17RRcYHdE2N22HLu
- Quelle: `games/bibliothek/index.html`, Doku: diese Datei

## Funktionen (Release 1)

- Hero-Kachel „Weiterspielen“ (zuletzt gespielt) bzw. „Neu in der Bibliothek“, darunter Leiste mit weiteren zuletzt gespielten Spielen
- Raster aus illustrierten SVG-Covern (je Spiel eigenes Motiv und Farben), Suche, Filter (Favoriten, Arcade, Kampf, Duell, Rennen, Strategie, 2 Spieler), Sortierung (neu, zuletzt gespielt, A–Z)
- Favoriten (Herz) und „zuletzt gespielt“ in `localStorage` (`nygames.lib.v1`), nur auf dem jeweiligen Gerät
- „Neu“-Marke für Spiele, die in den letzten 3 Tagen aktualisiert wurden (Feld `up`)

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

## Release 5 (fertig): Versionen, Update-Verlauf, PR + Merge

- Katalog-Felder je Spiel: `v` (Version), `n` (Anzahl Updates), `up` (letztes Update, ISO/UTC), `log` (letzte Updates `{v, at, t}`, neuestes zuerst). `at` (nur Datum) entfällt.
- Karten zeigen „v3.9 · heute 03:12“ (Ortszeit), die Hero-Kachel ebenso. Sortierung „Neueste zuerst“ nach `up`.
- Info-Blase: Version groß, Anzahl Updates, „zuletzt TT.MM.JJJJ, HH:MM Uhr“, die letzten 3 Updates mit Version, Text, Datum und Uhrzeit, darunter „Schon eingebaut“.
- Neuer Abschnitt „Letzte Updates“ auf der Startseite: die 10 neuesten Updates aller Spiele als Leiste.
- Quellen der Startdaten: Git-Verlauf für Neonfaust (9 Updates, v3.9), Neonnatter (6, v1.8) und Krawallkommando (2, v2.0); `updated_at` der Artifacts für alle anderen (v1.0, 1 erfasstes Update – frühere Änderungen sind nicht bekannt).
- Neues Spiel aufgenommen: Krawallkommando (Pixel-Run-and-Gun, eigenes Cover-Motiv `boom`).
- Verbessern startet je Auftrag eine **neue Claude-Code-Sitzung** (Button „Claude-Code-Sitzung starten“). Die geplante Aufgabe verlangt jetzt: Version hochzählen, `log` fortschreiben, Pull Request erstellen **und mergen** (squash); bei Konflikt Standard-Branch hereinmergen und erneut versuchen.

### 5.1 Fix: Sitzungsstart
- Die geplante Aufgabe behandelt den `<routine-fire-payload>` jetzt ausdrücklich als Auftrag. Vorher beendete die Sitzung ihren ersten Zug mit „kein Auftrag angekommen“ (Push-Mitteilung) und arbeitete erst danach weiter.
- Sitzungslink: Die Antwort von `fire_trigger` liefert `cse_…`; die Bibliothek baut daraus `https://claude.ai/code/session_…`.
- Start-Hinweis nennt den Sitzungstitel „⚡ NYGames: Auftrag aus der Spielebibliothek“ und warnt vor Doppelstarts.

### 5.2 Auftrags-Dashboard
- Statt der einfachen Auftragsliste: drei Spalten **Läuft gerade / Noch offen / Schon erledigt** mit Zählern.
- **Läuft:** gestartete Aufträge, Laufzeit, Fortschrittsbalken (Gestartet → In Arbeit → Veröffentlicht → PR & Merge), Link zur Sitzung.
- **Offen:** gespeicherte Entwürfe (Weiter → Dialog) und Aufträge ohne Abschluss nach 3 Std. oder mit fehlgeschlagenem Lauf.
- **Erledigt:** Aufträge, deren Spiel in `GAMES` ein `up` nach dem Startzeitpunkt hat (neue Version + log-Text), dazu bis zu 3 weitere Updates der letzten 48 Std.
- Status kommt aus `localStorage` (Aufträge mit `sid`, `skill`, `known`), dem letzten Lauf der geplanten Aufgabe (`list_triggers`, alle 60 s solange etwas läuft) und der Bibliotheksversion. Fehlt die Sitzungs-ID, wird sie über die Startzeit (±3 Min) dem letzten Lauf zugeordnet.
- Capability: `mcp` Claude Code Remote mit `fire_trigger` und `list_triggers`.
- Sitzungen ändern die Live-Bibliothek nur noch zeilenweise (edit_version), weil sich parallele Sitzungen sonst gegenseitig überschreiben.

### 5.3 Rückfragen adaptiv
- Claude entscheidet selbst anhand des Wunsches, wie viele Rückfragen nötig sind (2–10), und nennt den Grund („Claude hält N Rückfragen für nötig: …“).
- Button „Weitere Rückfragen“: Claude prüft die Antworten und stellt Folgefragen (0–6 je Runde, insgesamt max. 16) oder meldet „Alles geklärt ✓“.
- Der Auftrag an Claude Code fordert ebenfalls, selbst zu prüfen, was offen ist, und so viele Rückfragen wie nötig zu stellen.
- Sync: Kampfkreis (neu, Motiv `versus`) und Strich-Legion v2.0 aus der Live-Bibliothek übernommen.

### 5.4 Rückfragen für neue Spiele
- „Neues Spiel“: Claude prüft eine Checkliste mit 10 Punkten (Ziel, Spieler, Steuerung, Optik, Fortschritt, Rundenlänge, Schwierigkeit, Belohnungen, Sound, Umfang erstes Release) und fragt die offenen Punkte, meist 5–12 Fragen. In Folgerunden kommen bis zu 8 Fragen dazu, insgesamt höchstens 20.
- Standardfragen ohne Claude: 8 statt 3.
- Skill `gamecreation`: dieselbe Checkliste, beliebig viele gebündelte Runden; gebaut wird erst, wenn Ziel, Spieler, Steuerung, Optik, Fortschritt und MVP-Umfang feststehen.

## Release 6 (fertig): Zwei Reiter – „Alle Spiele“ und „Cloud & Verlauf“

- Unter dem Kopf ein Umschalter mit zwei Reitern (48 px hoch, Pfeiltasten wechseln). Die Wahl wird in `nygames.lib.v1` (`tab`) gemerkt; `#cloud` im Link öffnet direkt den zweiten Reiter. Tippen in die Suche springt zurück zu „Alle Spiele“.
- **Alle Spiele** (Startseite): nur noch Hero, Weiterspielen, Filter und Raster. Die Leiste „Letzte Updates“ ist in den Verlauf gewandert. Eine schmale Hinweiszeile („1 Auftrag läuft gerade …“, „… braucht einen Blick“ oder „N Spiele in den letzten 24 Std. aktualisiert“) führt in den zweiten Reiter.
- Abzeichen am Reiter „Cloud & Verlauf“: Zahl der laufenden Aufträge (blau) bzw. offenen Aufträge (orange).
- **Cloud & Verlauf:**
  - Auftrags-Dashboard (Läuft / Offen / Erledigt, wie 5.2), jetzt immer sichtbar.
  - **Tagestipps** (3 Karten): Tipp des Tages aus einer Liste von 10 Optimierungstipps (wechselt täglich, mit passendem Spiel aus dem Repo), dazu ein Pflege-Tipp für das Spiel mit dem ältesten Update und ein Repo-Tipp (Spiele ohne Quelle im Repo) bzw. ein zweiter Optimierungstipp. Button „Als Auftrag für <Spiel>“ öffnet den Verbessern-Dialog mit vorausgefülltem Wunsch.
  - **Dashboard:** Kennzahlen (Spiele / im Repo, Updates gesamt, Updates der letzten 7 Tage, aktivstes Spiel, Ø Tage seit letztem Update + Aufträge der letzten 14 Tage), Balkendiagramm „Updates pro Tag“ (14 Tage, heute in Koralle) und „Pflegebedarf“ (Tage seit dem letzten Update je Spiel, grün ≤ 7, orange ≤ 30, rot darüber; Tippen öffnet „Verbessern“).
  - **Verlauf:** alle `log`-Einträge als Zeitleiste nach Tagen („Heute“, „Gestern“, Datum) mit Version und Uhrzeit, Filter nach Spiel, 25 Einträge und „Ältere Updates zeigen“.
- Alles wird aus `GAMES` und den lokalen Aufträgen berechnet, alle 30 s neu gezeichnet. Keine neuen Capabilities.
- Sync: Neonnatter v3.0 und Schattenwacht (neu) aus der Live-Bibliothek übernommen.

### 6.1 Tagestipps aus echten Messwerten
- Neues Skript `.claude/skills/feature/scripts/perf.js`: startet jedes Spiel aus `games/*/` auf iPad mini und iPad Pro 12,9" quer (offline, Touch), misst 5 s bei 4× gedrosselter CPU und schreibt mit `--write` je Spiel eine Zeile in `PERF` in `games/bibliothek/index.html`: `fps` (schlechtester Viewport), `p95` (Frame-Zeit in ms), `long` (Aufgaben > 50 ms), `small`/`overlap`/`clip` (Knöpfe), `err`, `kb`, `at` (Messzeit), `src` (letzter Commit der gemessenen Datei), `via` (Start über Knopf oder Bildschirmmitte). Start-Rezepte je Spiel in `START` (Neonfaust `#go`, Neonnatter `#play`; Krawallkommando ohne Knopf → Mitte antippen).
- Tagestipps: zuerst bis zu 2 gemessene Befunde, sortiert nach Dringlichkeit (JS-Fehler > unter 50 fps > Touch-Probleme > über 400 KB), mit Kennzahl-Chips und „gemessen heute 23:16“. Ist das Live-Spiel neuer als der gemessene Quellstand (`up` > `src` + 5 Min), steht „alter Stand“ dabei und der Befund zählt weniger. Danach der tägliche Optimierungstipp. Der Auftrags-Button übernimmt die Messwerte in den Wunsch.
- Dashboard: Tabelle „Messwerte“ (fps, p95, Ruckler, Touch, Fehler, Größe, Messzeit; langsamstes Spiel oben, Tippen öffnet „Verbessern“) mit Hinweis, wie viele Spiele gemessen sind.
- Skill `feature` misst nach jedem Spiel-Update neu und ersetzt die `PERF`-Zeile auch live. Der Auftrag aus der Bibliothek nennt diesen Schritt.
- Messstand 10.12.2026: Neonfaust 56 fps, Krawallkommando 27 fps (p95 50 ms), Neonnatter 11 fps (p95 133 ms, 69 lange Aufgaben; gemessen am Repo-Stand vor v3.0). Headless-Werte schwanken um etwa ±20 %: gut für die Reihenfolge, keine exakten iPad-Zahlen.

### 6.2 Spracheingabe, Mehrfachauswahl, Würfel, Aufgabenliste
- **Mehrfachauswahl bei Rückfragen:** Jede Antwort-Option lässt sich einzeln an- und abwählen (✓), dazu eine eigene Antwort. Im Auftrag stehen alle gewählten Antworten kommagetrennt („Endlos, Koop, …“). Zustand je Dialog in `sh.sel[i]` (Liste) und `sh.own[i]`.
- **Spracheingabe:** Fähigkeit `dictation` (neu deklariert). Knopf „Sprechen“ im Wunschfeld und neben jeder eigenen Antwort; Live-Text erscheint direkt im Feld, „Hört zu …“ pulsiert rot. Ohne Fähigkeit (z. B. Safari-Webansicht außerhalb von claude.ai) sind die Knöpfe verborgen, bei „nicht erlaubt“ erscheint ein Hinweis. Diktat stoppt beim Schrittwechsel und beim Schließen.
- **Neu würfeln:** im Reiter „Cloud & Verlauf“ neben „Tagestipps“ – zieht 3 Zufallstipps aus allen geladenen Tipps (Messbefunde, 10 Best-Practice-Tipps, Ideen `i` aller Spiele), je Kategorie höchstens einer. Im Dialog „Verbessern“ neben „Vorschläge passend zu …“ – mischt die notierten Ideen und holt 3 neue, noch nicht gezeigte Ideen von Claude.
- **Aufgaben nach Kritikalität:** sortierte, nummerierte Liste aller Befunde mit Stufen Kritisch (≥ 90), Hoch (≥ 60), Mittel (≥ 35), Niedrig:
  - Kritisch: JS-Fehler im Test, hängende oder fehlgeschlagene Aufträge
  - Hoch: Live-Update ohne Quellcode im Repo (85), unter 30 fps (80+), Repo hinkt der Live-Version hinterher (75), unter 50 fps (65+), Spiel liegt nur als Artifact vor (55–65 je nach Alter)
  - Mittel/Niedrig: keine Messwerte (50), Touch-Probleme (45), lange ohne Update, Dateigröße, nächste Idee
- **Direktstart:** „Ausführen“ je Aufgabe und „Nächste Aufgabe starten: Nr. 1“ oben; erster Tipp → „Wirklich starten?“ (5 s), zweiter Tipp startet über `fire_trigger` eine neue Claude-Code-Sitzung mit `/feature` und dem Aufräum- bzw. Optimierungsauftrag. Läuft schon ein Auftrag für das Spiel, steht „läuft“ statt des Knopfs.
- Katalog korrigiert: Krawallkommando `repo:1` mit neuem Feld `dir:"krawallkommando"` (Ordnername ≠ ID). Kampfkreis, Moorvogel-Jagd, Strich-Legion und Schattenwacht hatten `repo:1`, ihr Quellcode ist aber in keinem Branch – Markierung entfernt, sie stehen jetzt oben in der Aufgabenliste. Sync: Krawallkommando 5.0 und Neonnatter 4.0 aus der Live-Bibliothek.

### 6.3 Alle Spiele im Repo
- Alle 16 eigenen Spiele liegen jetzt unter `games/<id>/` (Live-Stand vom 11.12.2026, Hülle der Artifact-Ansicht entfernt), je mit `README.md`. Projekt-Docs aus `claude/` sind nach `games/<id>/README.md` umgezogen; `games/krawallkommando` heißt jetzt `games/krawall` (Ordner = Katalog-`id`, Feld `dir` entfällt). Alle Einträge außer Schlängel-Duell haben `repo:1`.
- `PERF` für alle 16 Spiele gemessen; keines wirft JS-Fehler. Die meisten Spiele startet das Messskript nur per Tipp in die Bildschirmmitte, gemessen wird dann oft das Menü.
- Aufträge nennen als Doku `games/<id>/README.md`.

### 6.4 Schlankere Aufträge, Skills nach Best Practice
- Der Auftragstext („Verbessern“, „Neues Spiel“, Direktstart) wiederholt keine Einzelschritte mehr, sondern verweist für den Abschluss auf `.claude/skills/feature/references/release.md`. Version, Spiel-ID, Wunsch und geklärte Antworten stehen weiter drin.
- Skills umgebaut: kurze `SKILL.md` mit Checkliste, Details in `references/` (iPad-Technik, Release/Bibliothek/Git, Anreichern), von `feature` und `gamecreation` gemeinsam genutzt. `ipad-arcade-spiel` ist als Schnellmodus in `gamecreation` aufgegangen („schnell“ bzw. „ohne Recherche“ im Auftrag) und als eigener Skill entfernt. `gamecreation` testet jetzt auch mit `smoke.js` und misst mit `perf.js`.
- Prompt der geplanten Aufgabe gekürzt: nur noch Payload-Regeln, Repo/Branch, Sitzungs-Ausweichwege und Abschlussmeldung; alles andere regelt der Skill.

### 6.5 Schalter „Schnellmodus“ für neue Spiele
- Im Dialog „Neues Spiel anlegen“ (Schritt 1) ein Schalter **Schnellmodus** (`role="switch"`, 56 px hoch). Die Wahl wird gemerkt (`nygames.lib.draft.v1`, Feld `_fast`).
- An: Claude stellt höchstens 3 Rückfragen (bevorzugt Spieler, Optik, Umfang; ohne Claude die 3 passenden Standardfragen), „Weitere Rückfragen“ entfällt. Der Auftrag beginnt mit `/gamecreation schnell <Idee>`, `gamecreation` läuft dann ohne Web-Recherche. Der Auftrag heißt in der Liste „Neues Spiel (schnell): …“.
- Umschalten setzt bereits geholte Rückfragen zurück.

### 6.6 Schnellmodus auch beim Verbessern
- Derselbe Schalter im Dialog „<Spiel> verbessern“, eigene Merkung (`_fastEdit`, unabhängig von „Neues Spiel“).
- An: höchstens 3 Rückfragen (bei klarem Wunsch 0–1), „Weitere Rückfragen“ entfällt, Auftrag `/feature schnell <Spiel>`, Name „<Spiel> verbessern (schnell)“. Skill `feature` setzt dann nur den Wunsch um – ohne Extras, Recherche und „Offen“-Punkte; Test, Messwerte, Release und Merge bleiben.

## Release 6.7: App & globale Änderungen

- Neuer Bereich im Reiter „Cloud & Verlauf“ (unter den Aufträgen): drei Karten **Bibliothek verbessern**, **Alle Spiele ändern**, **Skills & Abläufe**, je mit Kurzbeschreibung, 4 Ideen-Chips und „Auftrag formulieren“. Ein Ideen-Chip öffnet den Dialog mit dem Wunsch vorausgefüllt.
- Dialog-Modus `global` (`openSheet('global',null,scope)`): Bereich oben umschaltbar (gemerkt in `drafts._gscope`), Ideen je Bereich (`SCOPE[...].ideas`), eigene Standardfragen (`FALLBACK.global`), Spracheingabe im Wunschfeld und bei jeder Rückfrage wie in den anderen Dialogen, Schnellmodus (`_fastGlobal`), Entwurf `_global`. Auftrag beginnt mit `/global [schnell] <app|all|skills>`.
- Neuer Skill `global` (`.claude/skills/global/`) mit Testskript `scripts/libtest.js` (beide iPad-Größen, beide Reiter, alle Dialoge bis zum Auftrag, JS-Fehler).
- `LIB` (Version, Zeit, Verlauf der Bibliothek und globaler Aufträge): globale Aufträge gelten im Dashboard als erledigt, sobald `LIB.up` nach dem Start liegt. Der Skill schreibt `LIB` am Ende fort, live nur diese Zeile.
- Fix: Die Schnellmodus-Schalter liegen als `true` in `drafts`; die Entwurfsliste prüft jetzt den Typ (vorher Fehler `v.trim is not a function` im Dashboard).
- Geplante Aufgabe nimmt jetzt auch `/global` an.

## Release 6.8 (fertig): Logo und Homebildschirm-Icon

- Neues Logo passend zum Repo-Titel „NY Games“ (README): Schriftzug „NY“ in einem dunklen Gamepad auf korallrotem Grund, mit drei Knopf-Punkten. Gleiches Motiv im Kopf der Seite, als Favicon (SVG) und als `apple-touch-icon`.
- Das Homebildschirm-Icon zeichnet ein kleines Skript im `<head>` beim Laden auf ein Canvas (180 px, randlos, iOS rundet selbst) und hängt es als PNG ein, ohne zusätzliche Datei. Dazu `apple-mobile-web-app-title` „NY Games“.
- Grenze: Fügt man die Seite über claude.ai zum Homebildschirm hinzu, kann iOS das Icon der umgebenden claude.ai-Seite nehmen statt des Artifacts.

## Release 6.9 (fertig): Icon „Glanz-Gamepad“

- Aus 5 Entwürfen (Neon-Synthwave, Glanz-Gamepad, Pixel-Retro, Spielmodul, Arcade-Joystick) gewählt: weißes Gamepad mit pinkem „NY“, Steuerkreuz und zwei Knöpfen auf einem Verlauf von Koralle zu Pink.
- Ein SVG (viewBox 180) für Kopf-Logo und Favicon. Das `apple-touch-icon` entsteht beim Laden aus dem Favicon-SVG (Canvas, 180-px-PNG).

## Release 7.0 (fertig): Release-Notizen, Spielzeit, Messverlauf, Warteschlange

- Laut Verlauf (`LIB.log`): Release-Notizen je Spiel als Markdown kopieren, Spielzeit & Daumen-Bewertung je iPad, Messverlauf je Version (Ladezeit, fps, Speicher; Feld `h` in `PERF`), Auftrags-Warteschlange im Reiter „Cloud & Verlauf“.

## Release 7.1 (fertig): Spracheingabe, Sortierung, Sterne

- Laut Verlauf: Spracheingabe (Mikrofon) in der Suche, Sortierung nach Spielzeit, Sterne-Bewertung; dazu Darstellung dunkel, hell oder wie das System (`nygames.lib.theme`).

Hinweis: 7.0 und 7.1 wurden zuerst nur live veröffentlicht und am 20.12.2026 aus der Live-Fassung (Version `1797786255-2929`) ins Repo übernommen. Die Beschreibungen oben stammen aus dem Verlauf der Seite, nicht aus einem eigenen Release-Plan.

## Neues Spiel aufnehmen

Im Array `GAMES` in `games/bibliothek/index.html` einen Eintrag ergänzen:
`repo` (1, wenn die Quelle unter `games/<id>/` liegt), `f` (schon eingebaut), `i` (Ideen), `id, t (Titel), d (Kurzbeschreibung), g (Genre), p (Spieler), u (Artifact-ID aus dem Link), up, v, n, log (siehe Release 5), art (Cover-Motiv aus MOT oder neues), c ([Verlauf oben, unten, Motiv, Akzent])`
Danach dieselbe Bibliothek neu veröffentlichen (Slug `a1f3aaf5-ce05-4bc9-9ca8-0c2143ab4ada`).

## Ideen für später

- Messwerte für Spiele, die nur als Artifact existieren (Live-Stand messen)
- Verlauf als Export (Kopieren-Button) für Release-Notizen
- Spiele-Liste automatisch aus dem Repo/den Artifacts erzeugen (z. B. Skript, das `games/*/README.md` ausliest)
- Eigene Cover-Screenshots je Spiel als Thumbnail-Dateien
