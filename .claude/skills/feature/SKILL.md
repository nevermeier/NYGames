---
name: feature
description: "Baut Features, Änderungen, Balancing oder Fehlerkorrekturen in ein bestehendes NYGames-iPad-Spiel ein (Artifact + games/<id>/) und veröffentlicht dasselbe Artifact als neue Version, mit iPad-Smoke-Test, Messwerten, Projekt-Doc, Bibliothekseintrag, Pull Request und Merge. Nutzen, sobald der Nutzer ein vorhandenes Spiel verbessern, erweitern, umbauen, beschleunigen oder reparieren will, auch ohne das Wort „Skill“, und für Aufträge aus der Spielebibliothek, die mit /feature beginnen. Mit „schnell“ (/feature schnell <Spiel>) nur den Wunsch ohne Extras und Recherche umsetzen. Nicht für ein komplett neues Spiel (dafür gamecreation)."
---

# Bestehendes iPad-Spiel ausbauen

**Input:** Spielname + Wunsch (frei oder als Auftrag aus der Spielebibliothek).
**Output:** dasselbe Artifact in neuer Version, Repo `games/<id>/` identisch dazu, Projekt-Doc, Bibliothek und `PERF` nachgezogen, PR gemergt.

**Modus:** Standard ist **gründlich**. **Schnell** gilt bei `/feature schnell <Spiel>` oder „schnell“ im Auftrag: nur der Wunsch selbst, keine Extras aus anreichern.md, keine Recherche, höchstens 3 Rückfragen in einer Runde, keine „Offen“-Punkte mitnehmen. iPad-Check, Smoke-Test, Messwerte und Release laufen unverändert.

Referenzen (nur lesen, wenn der Schritt dran ist):
- [references/anreichern.md](references/anreichern.md): Extras nach Best Practice (Schritt 2)
- [references/ipad-technik.md](references/ipad-technik.md): iPad-Regeln und Optimierungs-Check (Schritte 3–4)
- [references/release.md](references/release.md): Veröffentlichen, Bibliothek, Messwerte, Git/PR (Schritt 6)

Fortschritt mit dieser Checkliste verfolgen (als Tasks oder im Kopf, nichts auslassen):

```
- [ ] 1 Spiel gefunden, Live-Stand == Repo
- [ ] 2 Wünsche + Extras geplant, Version festgelegt
- [ ] 3 Code gezielt geändert
- [ ] 4 iPad-Check bestanden
- [ ] 5 Smoke-Test sauber, jedes Feature einmal ausgelöst
- [ ] 6 Artifact, Doc, Bibliothek, PERF, Commit, PR, Merge
- [ ] 7 Zusammenfassung
```

## 1. Spiel finden, Stand abgleichen

- `<id>` bestimmen: Auftrag nennt sie meist schon (`games/<id>/…`). Sonst `ls games/` und Titel in `games/*/README.md`. Nur bei echter Mehrdeutigkeit nachfragen.
- `games/<id>/README.md` ganz lesen: Entscheidungen, Technik, geplante Punkte gelten weiter. Artifact-Slug steht dort.
- `get_artifact` → `version` und `read` merken (für `base_version`, `shared_live`).
- Live-Stand prüfen: `read_artifact` → Inhalt in den Scratchpad schreiben → `diff` gegen `games/<id>/index.html`. Live neuer → übernehmen; unklar → fragen. Nie still überschreiben.
- **Nicht im Repo** („Noch nicht im Repo“ im Auftrag): Live-Stand als `games/<id>/index.html` speichern, `games/<id>/README.md` anlegen (Artifact-Link, Kurzbeschreibung, „Release 1 (vorhanden)“), im Katalog `repo:1`.
- Große Spieldateien nicht ganz lesen: mit Grep die betroffenen Stellen suchen, dann gezielt mit `offset`/`limit` lesen.

## 2. Planen

- Jeden Wunsch in einem Satz zurückspiegeln: was sieht der Spieler anders?
- **Rückfragen:** Antworten unter „Schon geklärt (aus der Spielebibliothek)“ gelten, nicht noch einmal fragen. Sonst nur fragen, wenn die Antwort den Bau ändert: gebündelt, bis 4 je AskUserQuestion, höchstens 2 Runden (schnell: höchstens 3 Fragen, 1 Runde). Alles andere mit sinnvollem Standard entscheiden und in der Zusammenfassung nennen.
- **Version:** Korrektur/Balancing → letzte Stelle (3.9 → 3.9.1); Feature-Gruppe → nächstes Release (3.9 → 4.0). Dieselbe Nummer überall (Doc, Bibliothek, Commit, Artifact-Label).
- Passt ein Wunsch zu einem geplanten Punkt im Doc, diesen umsetzen statt etwas Paralleles. Kleine passende „Offen“-Punkte mitnehmen.
- Je Feature 2–4 Extras nach [references/anreichern.md](references/anreichern.md) einplanen (schnell: entfällt).

## 3. Code gezielt ändern

- Mit Edit an den gefundenen Stellen ändern. Die Datei nie neu generieren, Bestehendes muss unverändert weiterlaufen.
- Vorhandene Muster erweitern (Tabellen für Stile/Gegner/Items statt Sonderfälle, gleiche Benennung, VOICE/IDEA-Kommentar im CSS beachten).
- Speicherstand abwärtskompatibel: neue Felder mit Standardwert, alte Stände laden weiter; Key nur bei Formatbruch ändern und migrieren.
- Eigene Figuren, Namen, Grafiken, keine Kopien bekannter Spiele.

## 4. iPad-Check

Geänderte Bereiche (und offensichtliche Probleme im Rest) gegen [references/ipad-technik.md](references/ipad-technik.md) prüfen, Funde gleich beheben.

## 5. Prüfen (Rückkopplung bis sauber)

1. Start-Selektor finden (Grep nach `id="go"`, `start`, `play`; bekannt: Neonfaust `#go`, Neonnatter `#play`).
2. Smoke-Test, prüft Syntax- und Laufzeitfehler mit:
   ```
   node .claude/skills/feature/scripts/smoke.js games/<id>/index.html <scratchpad>/smoke --tap "<start>" --seconds 6
   ```
   iPad mini (1024×768) und iPad Pro 12,9" (1366×1024) quer, Touch, offline. Meldet JS-Fehler, fps, zu kleine, überlappende und abgeschnittene Knöpfe und legt Screenshots ab. Screenshots selbst mit Read ansehen, nicht an den Nutzer schicken.
3. Jedes neue Feature gezielt auslösen: `--tap` nacheinander, `--hold "<sel>" --hold-ms 400`, `--eval "<js>"` (z. B. Welle überspringen). Kernschleife Start → Spiel → Game Over → Revanche muss weiter laufen.
4. Fehler beheben, erneut testen, bis der Lauf sauber ist. Was offen bleibt, ehrlich nennen.

## 6. Veröffentlichen und sichern

Genau nach [references/release.md](references/release.md): Artifact → Projekt-Doc → Bibliothek (`v`, `n`, `up`, `log`, `f`, `i`) → `perf.js --write` → Live-Bibliothek zeilenweise → Commit `<Spiel> <Version>: <kurz>` → PR → Merge.

## 7. Zusammenfassung (Deutsch, kurz)

- Neu: was und wie man es im Spiel auslöst
- „Zusätzlich eingebaut:“ Extras, je eine Zeile (leicht zurücknehmbar); schnell: „Schnellmodus, keine Extras“
- Optimiert: Funde aus Schritt 4
- Test: fps, Fehler ja/nein, Messwerte unter 50 fps oder mit Touch-Problemen; was nur am echten iPad prüfbar ist
- Artifact-Link, PR-Link
- Vorschlag für den nächsten Schritt (nächster geplanter Punkt aus dem Doc)
