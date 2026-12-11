---
name: "feature"
description: "Baut neue Features in ein bestehendes iPad-Spiel-Artifact ein (z. B. Neonfaust) und optimiert es dabei für das iPad: bestehendes Spiel finden, Live-Stand abgleichen, Features als nächstes Release planen und nach Best Practice um passende, hochwertig aussehende Zusatzfunktionen anreichern, gezielt im Code ändern, iPad-Smoke-Test, dasselbe Artifact neu veröffentlichen, Projekt-Doc pflegen. Immer nutzen, wenn der Nutzer für ein schon vorhandenes Spiel neue Features, Änderungen, Verbesserungen, Balancing oder Fehlerkorrekturen nennt – auch ohne das Wort „Skill“. Für ein komplett neues Spiel stattdessen ipad-arcade-spiel."
---

# Bestehendes iPad-Spiel ausbauen und optimieren

Input: eine oder mehrere Feature-Wünsche für ein Spiel, das schon als Artifact existiert.
Output: dasselbe Artifact in einer neuen Version, geprüft auf dem iPad-Viewport, plus aktualisiertes Projekt-Doc und Commit.

Projektaufbau (so liegen alle Spiele):
- Quelle: `games/<spiel>/index.html` – eine eigenständige HTML-Datei
- Projekt-Doc: `games/<spiel>/README.md` – Artifact-Link, Entscheidungen, Technik, Releases (fertig/geplant)
- Smoke-Test: `.claude/skills/feature/scripts/smoke.js`

## 1. Spiel finden und Stand abgleichen

- Spiel aus der Anfrage bestimmen (`ls games/`, Titel in `games/*/README.md`, Katalog `GAMES` in `games/bibliothek/index.html`). Ist nur ein Spiel da oder der Name eindeutig: nicht nachfragen. Sonst eine Rückfrage per AskUserQuestion.
- Liegt das Spiel noch nicht im Repo (nur als Artifact, z. B. Auftrag aus der Spielebibliothek mit „Noch nicht im Repo“): Artifact komplett mit `read_artifact` lesen, als `games/<id>/index.html` speichern (id wie im Bibliotheks-Katalog), `games/<id>/README.md` mit Artifact-Link, kurzer Beschreibung und „Release 1 (vorhanden)“ anlegen, im Katalog `repo:1` setzen.
- `games/<spiel>/README.md` komplett lesen: Entscheidungen, Technik, bisherige Releases und geplante Punkte gelten weiter.
- Slug aus dem Artifact-Link im Doc nehmen, `get_artifact` aufrufen → Version und `read`-Modus merken (für `base_version` und `shared_live`).
- Live-Stand mit der Datei im Repo vergleichen (`read_artifact` → in den Scratchpad schreiben → `diff`). Weicht er ab, wurde das Artifact außerhalb des Repos geändert: Live-Stand übernehmen, wenn er neuer ist; bei Unklarheit nachfragen. Niemals still überschreiben.

## 2. Features verstehen und einplanen

- Jeden Wunsch in einem Satz zurückspiegeln: was ändert sich für den Spieler sichtbar?
- Rückfragen nur, wenn ein Wunsch mehrdeutig ist und die Antwort den Bau verändert (selbst einschätzen, wie viele Fragen für ein gutes Ergebnis nötig sind; gebündelt, je AskUserQuestion-Aufruf bis zu 4, bei Bedarf eine weitere Runde). Sonst sinnvollen Standard wählen und in der Zusammenfassung nennen.
- Enthält der Auftrag „Schon geklärt (aus der Spielebibliothek)“, gelten diese Antworten: nicht noch einmal fragen, nur wirklich offene Punkte.
- Einordnen:
  - kleine Korrektur/Balancing → Zwischenversion (z. B. 3.5 → 3.6)
  - größere Feature-Gruppe → nächstes Release; passt ein Wunsch zu einem geplanten Punkt im Doc, diesen Punkt umsetzen statt etwas Paralleles zu bauen
- Steht im Doc ein „Offen“-Punkt, der zur Anfrage passt (z. B. Balancing), mitnehmen, wenn er klein ist.
- Jedes Feature nach Abschnitt 2a anreichern und die Extras mit einplanen.
- Task-Liste (TaskCreate) anlegen: je Feature ein Task (inkl. Extras), dazu „Optimierungs-Check“, „Smoke-Test“, „Veröffentlichen + Doc + Commit“.

## 2a. Features nach Best Practice anreichern

Ein Feature wird nicht nur nackt umgesetzt, sondern so, wie es ein gutes, fertiges Spiel hätte. Zu jedem Wunsch 2–4 passende Zusatzfunktionen ergänzen, ohne dass der Nutzer sie einzeln nennen muss.

- **Woher die Ideen kommen:** Wie lösen gute Spiele desselben Genres dieses Feature? Bei Unsicherheit kurz recherchieren (WebSearch, standard), dabei nur Mechaniken übernehmen, nie Figuren, Namen oder Grafiken.
- **Was dazugehört (Checkliste je Feature):**
  - *Rückmeldung/„Juice“:* Animation beim Auslösen, Partikel/Leuchten im Stil des Spiels, passender WebAudio-Sound, kurzer Hitstop/Kamerawackeln oder Zeitlupe, wo es Gewicht gibt.
  - *Erklären:* erstes Auftauchen mit Banner/Hinweis, Eintrag in Hilfe-/Kombo-Liste, verständliche Beschriftung.
  - *Fortschritt und Belohnung:* Freischaltung, Rekord, Herausforderung oder Erfolg, wenn es sich anbietet; „NEU“-Markierung für Neues; Speicherung im bestehenden localStorage-Objekt.
  - *Einbindung ins Spiel:* Feature wirkt mit vorhandenen Systemen zusammen (Stile, Upgrades, Schwierigkeitsstufen, 2-Spieler-Modus, Bosse) statt isoliert daneben zu stehen.
  - *Bedienkomfort:* große Touch-Ziele, Abbrechen/Zurück, sinnvolle Standardwerte, auf beiden iPad-Größen gut lesbar.
- **Optik:** Extras übernehmen die visuelle Sprache des Spiels (Farben, Schriften, Leuchteffekte, VOICE/IDEA-Kommentar). Lieber wenige, sauber animierte Effekte als viele unruhige. Jedes Extra muss auf dem Screenshot hochwertig wirken, sonst nachbessern oder weglassen.
- **Grenzen:** Extras dürfen den Kern des Wunsches nicht verändern, kein neues großes System einführen (das wäre ein eigenes Feature für den Plan) und die Leistung nicht spürbar belasten. Größere Ideen stattdessen im Doc unter „geplant“ notieren.
- In der Zusammenfassung die Extras getrennt vom eigentlichen Wunsch aufführen („Zusätzlich eingebaut: …“), damit der Nutzer sie leicht zurücknehmen kann.

## 3. Code gezielt ändern (nicht neu schreiben)

- Erst die betroffenen Stellen suchen (Grep nach Funktionsnamen, IDs, Datenobjekten wie Stil-/Gegner-Tabellen), dann mit Edit ändern. Die Datei nie komplett neu generieren – Bestehendes muss unverändert weiterlaufen.
- Bestehende Muster übernehmen: gleiche Datenstrukturen (Tabellen für Stile/Gegner/Items erweitern statt Sonderfälle), gleiche Benennung, gleicher Stil (VOICE/IDEA-Kommentar im CSS beachten).
- Speicherstände erhalten: neue Felder im localStorage-Objekt mit Standardwerten ergänzen, alte Stände müssen weiter laden (fehlende Felder auffüllen, nichts löschen). Key nur bei echtem Formatbruch ändern und dann migrieren.
- Neue Buttons/Menüs: min. ~64 px, nicht über bestehenden Bedienelementen, im 2-Spieler-Modus für beide Seiten bedacht.
- Eigene Figuren und Namen erfinden – keine bekannten Spielfiguren, Logos oder Markennamen.

## 4. Optimierungs-Check für das iPad

Bei jedem Durchlauf die geänderten Bereiche (und offensichtliche Probleme im Rest) gegen diese Liste prüfen und Funde gleich beheben:

- **Leistung (60 fps auf iPad):** keine Objekt-/Array-Erzeugung pro Frame in heißen Schleifen, wo vermeidbar; Partikel, Projektile, Effekte mit Obergrenze; statische Hintergründe in ein Offscreen-Canvas vorrendern; `shadowBlur` sparsam (teuer auf Safari); `devicePixelRatio` auf 2 deckeln; keine DOM-Änderungen pro Frame, wenn sich der Wert nicht geändert hat.
- **Touch:** Pointer Events, jede `pointerId` einzeln; `pointercancel` und `lostpointercapture` lösen gedrückte Buttons; kein Hover-abhängiges UI; sofortiges visuelles Feedback.
- **Offline-fest:** Webfonts dürfen fehlen – Button-Texte müssen auch mit der Fallback-Schrift passen (Schriftgröße/`clamp()` oder kürzere Beschriftung).
- **Layout:** Querformat, `env(safe-area-inset-*)`, `100dvh`; Elemente überlappen auf 1024×768 (iPad mini/9,7") wie auf 1366×1024 (iPad Pro 12,9") nicht; Hochformat-Hinweis bleibt intakt.
- **Safari-Eigenheiten:** Audio-Kontext erst nach Tap starten und bei `visibilitychange`/Rückkehr `resume()`; kein Zoom/Scroll/Textauswahl/Long-Press; Pause bei `visibilitychange`.
- **Robustheit:** Delta-Zeit gedeckelt; localStorage nur in try/catch; Zustandswechsel (Menü → Spiel → Pause → Game Over → Revanche) setzen alles zurück, auch neue Felder.
- **Bedienbarkeit:** Neue Funktionen im Spiel erklärt (kurzer Hinweis, Kombo-/Hilfeliste, Banner), nicht nur im Doc.

## 5. Prüfen

1. Syntax: Script-Blöcke extrahieren und `node --check` (oder den Smoke-Test, der Seitenfehler meldet).
2. Smoke-Test auf iPad-Viewports:
   ```
   node .claude/skills/feature/scripts/smoke.js games/<spiel>/index.html <scratchpad>/smoke --tap "#go" --seconds 6
   ```
   Lädt das Spiel als iPad mini (1024×768) und iPad Pro 12,9" (1366×1024) quer mit Touch und ohne Internet (externe Fonts blockiert = iPad offline), tippt die angegebenen Selektoren nacheinander an (z. B. Startbutton, dann Spielbuttons), lässt das Spiel laufen und meldet JS-Fehler, ungefangene Ausnahmen, gemessene fps, überlappende/zu kleine Buttons und abgeschnittene Button-Texte. Screenshots landen im angegebenen Ordner – selbst ansehen (Read), nicht dem Nutzer schicken.
   Mit `--hold "#btnP" --hold-ms 400` lässt sich ein Button gedrückt halten; `--eval "<js>"` führt nach dem Start Code aus (z. B. eine Welle überspringen), um das neue Feature direkt zu erreichen.
3. Feature-Logik abhaken: Für jedes neue Feature einmal gezielt auslösen (per `--eval` oder Tap-Folge) und prüfen, dass es wirkt und das Spiel danach weiterläuft. Alte Kernschleife (Start, Kampf, Game Over, Revanche) muss weiter funktionieren.
4. Fehler beheben und erneut testen, bis der Lauf sauber ist. Bleibt etwas offen, ehrlich in der Zusammenfassung nennen.

## 6. Veröffentlichen, dokumentieren, sichern

- Dasselbe Artifact neu veröffentlichen: `publish_files` mit `slug`, `base_version` (aus Schritt 1, bei Konflikt neu lesen) und `shared_live`, falls `read` nicht `owner` ist; `files: [{as: "index.html", path: <absoluter Pfad>}]`; `label` = Release-Nummer + Stichwort. Vorher `guide` (topic: pages) lesen, falls in dieser Sitzung noch nicht geschehen. Nie ein neues Artifact anlegen.
- `games/<spiel>/README.md` aktualisieren: neuen Abschnitt „Release X (fertig)“ mit den umgesetzten Features (konkret: Werte, Freischaltbedingungen, Bedienung), erledigte Punkte aus „geplant“ entfernen, neue Ideen/Offenes unter „geplant“ ergänzen, Technik-Abschnitt nachziehen, wenn sich z. B. der Speicher-Key ändert.
- Die veröffentlichte Fassung muss mit `games/<spiel>/index.html` übereinstimmen (bei Änderungen per `edit_version` das Ergebnis per `read_file` mit `paths` zurückholen).
- Commit auf dem Arbeitsbranch: `<Spiel> <Release>: <Features kurz>` und pushen.

## 7. Abschluss

Kurz auf Deutsch:
- was neu ist und wie man es im Spiel findet/auslöst,
- „Zusätzlich eingebaut:“ die Extras aus 2a, je eine Zeile,
- was optimiert wurde (falls Funde aus Schritt 4),
- Testergebnis (fps, Fehler: ja/nein) und was nur auf dem echten iPad prüfbar ist (Gefühl, Balancing),
- Link zum Artifact,
- Angebot für den nächsten Schritt (z. B. nächsten geplanten Punkt aus dem Doc).

## Spielebibliothek nachziehen

- Nach dem Veröffentlichen in `games/bibliothek/index.html` beim Eintrag des Spiels:
  - `v` (Version) erhöhen: kleine Änderung oder Fehler → letzte Stelle (3.9 → 3.9.1, 1.0 → 1.1), neues Release → nächste Stufe (3.9 → 4.0); dieselbe Nummer wie im Projekt-Doc und in der Commit-Nachricht
  - `n` (Anzahl Updates) um 1 erhöhen, `up` auf die aktuelle Zeit setzen (ISO, UTC, z. B. `2026-12-10T14:05:00Z`)
  - vorn in `log` einen Eintrag `{v, at, t}` anfügen (`t` = kurze Zusammenfassung, max. 12 Wörter); höchstens 10 Einträge behalten
  - `d`/`p` anpassen, falls sich Beschreibung oder Spielerzahl geändert haben
- `f` (schon eingebaut, 3–6 kurze Punkte für die Info-Blase) um die neuen Features ergänzen bzw. zusammenfassen; umgesetzte Punkte aus `i` (Verbesserungsideen) entfernen und 1–2 neue, darauf aufbauende Ideen ergänzen (z. B. aus „Release N (geplant)“ im Projekt-Doc).
- Messwerte für die Tagestipps: `node .claude/skills/feature/scripts/perf.js games/<spiel>/index.html --write` (nach dem letzten Commit der Spiel-Datei, ca. 15 s). Das Skript misst fps und Frame-Zeit bei 4× gedrosselter CPU, Ruckler, Touch-Probleme, JS-Fehler und Größe und ersetzt die Zeile des Spiels in `PERF` (Katalog-ID wie in `GAMES`). Diese Zeile ebenfalls in die Live-Bibliothek übernehmen. Startet das Spiel nicht über einen Knopf, das Start-Rezept in `START` im Skript ergänzen. Zeigt die Messung weniger als 50 fps, Fehler oder Touch-Probleme, in der Zusammenfassung erwähnen.
- Live-Bibliothek nur gezielt ändern: direkt vorher den Live-Stand lesen (`read_artifact`, Slug in `games/bibliothek/README.md`) und mit `edit_version` **nur die Zeilen des Spiels** in `GAMES` und `PERF` ersetzen (fehlt die `PERF`-Zeile, nach der letzten Zeile in `PERF` einfügen). Nie die ganze Seite aus dem Repo veröffentlichen, weil andere Sitzungen parallel daran arbeiten. Dieselbe Änderung im Repo committen.
- Abschluss: Arbeits-Branch pushen, Pull Request gegen den Standard-Branch erstellen und mergen (squash). Bei Konflikt den Standard-Branch hereinmergen, in `games/bibliothek/index.html` beide Änderungen behalten, erneut pushen und mergen.
