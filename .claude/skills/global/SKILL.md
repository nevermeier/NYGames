---
name: global
description: "Setzt globale Aufträge für NYGames um, die nicht nur ein Spiel betreffen: die Spielebibliothek (App) verbessern, eine Änderung an allen oder mehreren Spielen auf einmal, oder Skills, Tests und Abläufe im Repo verbessern. Mit Test, Veröffentlichen, Fortschreiben von LIB in der Bibliothek, Pull Request und Merge. Nutzen für Aufträge, die mit /global beginnen, und wenn der Nutzer die Bibliothek selbst, „alle Spiele“ oder die Skills ändern will. Ein einzelnes Spiel → feature, neues Spiel → gamecreation."
---

# Globaler Auftrag: Bibliothek, alle Spiele, Skills

**Input:** `/global [schnell] <bereich>` mit Wunsch und ggf. „Schon geklärt (aus der Spielebibliothek)“. Bereiche: `app`, `all`, `skills`.
**Output:** Änderung umgesetzt, getestet, veröffentlicht, `LIB` in der Bibliothek fortgeschrieben, PR gemergt.

**Modus:** Standard gründlich: 2–4 passende Extras im Sinne von [../feature/references/anreichern.md](../feature/references/anreichern.md). **Schnell:** nur der Wunsch, höchstens 3 Rückfragen in einer Runde.

```
- [ ] 1 Bereich und Umfang geklärt
- [ ] 2 Umgesetzt
- [ ] 3 Getestet (Rückkopplung bis sauber)
- [ ] 4 Veröffentlicht, LIB fortgeschrieben, Doku
- [ ] 5 Commit, PR, Merge, Zusammenfassung
```

## 1. Klären

- Geklärtes aus dem Auftrag gilt. Sonst nur bauentscheidende Fragen, gebündelt (bis 4 je AskUserQuestion).
- **all:** betroffene Spiele festlegen (alle mit `repo:1` in `GAMES`, oder die genannten). Bei mehr als 5 Spielen und unklarem Umfang einmal bestätigen lassen, sonst alle.

## 2. Umsetzen je Bereich

### app – Spielebibliothek
- Datei `games/bibliothek/index.html` (≈ 120 KB): nur mit Grep suchen und gezielt lesen, mit Edit ändern, nie neu schreiben.
- Bestehende Muster nutzen: Dialog `openSheet(mode,g,scope)` mit `step1/2/3`, `promptFor`, `SCOPE`, `SUGG`, `FALLBACK`, Spracheingabe per `micBtn(id)` an jedem neuen Textfeld, Status `jobState`, Reiter `renderCloud`. Farben über CSS-Variablen (`--acc`, `--card`, `--line`), Knöpfe ab 44 px.
- Neue Daten im `localStorage` mit `try/catch`, gespeicherte Werte typprüfen (z. B. `drafts` enthält Texte und Schalter).

### all – mehrere Spiele
- Je Spiel wie `feature` im Schnellmodus: Stelle suchen, gezielt ändern, Speicherstände erhalten, Regeln aus [../feature/references/ipad-technik.md](../feature/references/ipad-technik.md).
- Gleiche Lösung in allen Spielen gleich benennen; Spiele nacheinander abarbeiten und nach jedem Spiel committen und pushen, damit bei Abbruch nichts verloren geht.
- Je Spiel Version letzte Stelle hoch (Feature-Gruppe: nächste Stufe), Release-Schritte aus [../feature/references/release.md](../feature/references/release.md): Artifact, Projekt-Doc, `GAMES`-Zeile, `perf.js --write`.

### skills – Skills und Abläufe
- Best Practice: `SKILL.md` kurz mit Checkliste, Beschreibung sagt was + wann, Details in `references/`, gemeinsame Regeln nur einmal (in `.claude/skills/feature/references/`), deterministische Schritte als Skript.
- Ändert sich der Auftragsweg, auch `promptFor` in der Bibliothek und den Prompt der geplanten Aufgabe (`update_trigger`, ID in `TRIGGER`) anpassen.

## 3. Testen

- **app:** `node .claude/skills/global/scripts/libtest.js <scratchpad>/libtest` – beide iPad-Größen, beide Reiter, jeder Dialog bis zum Auftrag, JS-Fehler. Für neue Funktionen eigenes kleines Playwright-Skript im Scratchpad. Screenshots selbst ansehen.
- **all:** je Spiel `smoke.js` (siehe feature, Schritt 5).
- **skills:** Skripte einmal ausführen; geänderte Abläufe gegen einen echten Fall gedanklich durchspielen.

## 4. Veröffentlichen und festhalten

- **Bibliothek live nur zeilenweise:** `get_artifact` (Slug in `games/bibliothek/README.md`), dann `edit_version` mit jeder geänderten Stelle als `old_text` (Stand `origin/main`) → `new_text`. Nie die ganze Seite veröffentlichen, parallele Sitzungen ändern `GAMES` und `PERF`.
- **LIB fortschreiben** (immer, auch bei `all` und `skills`, daran erkennt das Dashboard „erledigt“): Zeile `const LIB={…}` in `games/bibliothek/index.html` und live: `up` = jetzt (UTC), vorn in `log` `{v, at, k, t}` (`k` = Bereich, `t` ≤ 12 Wörter, max. 10 Einträge). `v` nur bei `app` erhöhen (6.7 → 6.8).
- Doku: `app` → Abschnitt in `games/bibliothek/README.md`; `all` → je Spiel Projekt-Doc; `skills` → `CLAUDE.md`/`README.md`, wenn sich Regeln ändern.

## 5. Abschluss

- Commit `Global <Bereich>: <kurz>` (bei `all` vorher je Spiel `<Spiel> <Version>: <kurz>`), PR und Merge nach [release.md](../feature/references/release.md) Abschnitt 6.
- Zusammenfassung: was geändert ist (je Spiel eine Zeile), Extras, Testergebnis, Links zu Artifacts und PR, nächster sinnvoller Schritt.
