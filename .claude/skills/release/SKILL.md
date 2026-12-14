---
name: release
description: "Plant und baut ein größeres Release für ein bestehendes NYGames-Spiel oder die Spielebibliothek End-to-End wie ein sorgfältiges Dev-Team: Bestandsaufnahme mit Vorher-Messung, Rückfragen bis alles klar ist (so viele Runden wie nötig), schriftlicher Release-Plan mit Akzeptanzkriterien und Freigabe, Umsetzung in Arbeitspaketen, Optimierung des ganzen Spiels (fps, Ladezeit, Touch, Code), Smoke-Test je Kriterium, Veröffentlichen, Bibliothek, Pull Request und Merge. Nutzen bei /release, und wenn der Nutzer mehrere Features auf einmal, ein „großes Update“, eine neue Version mit Plan oder ein Spiel bzw. die App „sauber optimieren“ will. Ein einzelner kleiner Wunsch → feature, neues Spiel → gamecreation, alle Spiele/Skills → global."
---

# Release planen und ausliefern (Spiel oder Bibliothek)

**Input:** `/release <Spiel|bibliothek> <Wünsche>` – Features, Optimierungen, Fehler, frei formuliert.
**Output:** freigegebener Release-Plan im Projekt-Doc, umgesetzt und gemessen, Artifact als neue Version,
Repo identisch, Bibliothek fortgeschrieben, PR gemergt.

Unterschied zu `feature`: keine Grenze bei den Rückfragen, ein schriftlicher Plan mit Freigabe vor dem Bau,
Messung vorher/nachher und ein Optimierungsdurchgang über das ganze Spiel statt nur über die geänderten
Stellen. Die technischen Regeln sind dieselben und stehen nur einmal in `../feature/references/`.

Referenzen:

- [references/rueckfragen.md](references/rueckfragen.md): Interview, Definition of Ready, Plan-Vorlage (Schritte 2–3)
- [references/optimieren.md](references/optimieren.md): Optimierungs-Check fürs ganze Spiel (Schritt 5)
- [../feature/references/ipad-technik.md](../feature/references/ipad-technik.md): iPad-Regeln (Schritte 4–5)
- [../feature/references/anreichern.md](../feature/references/anreichern.md): Extras je Feature (Schritt 3)
- [../feature/references/release.md](../feature/references/release.md): Veröffentlichen, Bibliothek, PERF, Git (Schritt 7)
- Bibliothek als Ziel: zusätzlich [../global/SKILL.md](../global/SKILL.md) Abschnitt „app“ und `LIB`

```
- [ ] 1 Bestandsaufnahme: Doc gelesen, Live == Repo, Vorher-Messung
- [ ] 2 Rückfragen: Definition of Ready erfüllt
- [ ] 3 Release-Plan im Projekt-Doc, freigegeben
- [ ] 4 Arbeitspakete umgesetzt, je Paket Smoke-Test und Commit
- [ ] 5 Optimiert, Nachher-Messung besser oder gleich
- [ ] 6 Jedes Akzeptanzkriterium im Smoke-Test ausgelöst
- [ ] 7 Artifact, Doc, Bibliothek, PERF, PR, Merge
- [ ] 8 Zusammenfassung
```

## 1. Bestandsaufnahme

- Ziel bestimmen: `games/<id>/` (Spiel) oder `games/bibliothek/` (App). Nur bei echter Mehrdeutigkeit fragen.
- `games/<id>/README.md` ganz lesen (Entscheidungen, Technik, „geplant“, „Offen“), Eintrag in `GAMES` lesen
  (`v`, `f`, `i`). Große HTML-Dateien nur per Grep und gezielt lesen.
- Live-Stand abgleichen wie in `feature` Schritt 1 (`get_artifact`, `read_artifact`, `diff`). Nie still überschreiben.
- **Vorher-Messung:** `node .claude/skills/feature/scripts/perf.js games/<id>/index.html` (ohne `--write`)
  und `smoke.js` mit Start-Selektor; Werte (load, fps, p95, small, overlap, clip, err, kb) notieren.
  Bibliothek: `node .claude/skills/global/scripts/libtest.js <scratchpad>/vorher`.

## 2. Rückfragen (so viele wie nötig)

Nach [references/rueckfragen.md](references/rueckfragen.md): jeden Wunsch zurückspiegeln, dann Runden mit
AskUserQuestion (bis 4 Fragen, Empfehlung zuerst), bis die Definition of Ready für jeden Wunsch erfüllt
ist. Keine Rundenbegrenzung, aber nur Fragen, die den Bau verändern. Antworten aus „Schon geklärt“ gelten.
Messprobleme aus Schritt 1 (z. B. unter 50 fps, zu kleine Knöpfe) als Frage „gleich mit beheben?“ anbieten.

## 3. Release-Plan und Freigabe

- **Version:** Feature-Gruppe → nächstes Release (3.9 → 4.0); nur Korrekturen/Optimierung → letzte Stelle
  (3.9 → 3.9.1). Dieselbe Nummer überall.
- Plan nach der Vorlage in [references/rueckfragen.md](references/rueckfragen.md) als Abschnitt
  „Release <Version> (geplant)“ ins Projekt-Doc: Ziel, Features mit Akzeptanzkriterien und Auslöser im Test,
  Extras (2–4 je Feature nach anreichern.md), Arbeitspakete, Annahmen, Nicht-Ziele, Risiken.
- Zu groß (mehr als ~5 Features oder ein neues großes System)? In zwei Releases schneiden und anbieten.
- Plan kurz im Chat zeigen, Freigabe per AskUserQuestion („Freigeben“, „Ändern“, „Schneiden“). Erst danach bauen.

## 4. Umsetzen

Je Arbeitspaket in der Reihenfolge des Plans:

1. Stellen per Grep finden, mit Edit gezielt ändern, Datei nie neu generieren. Vorhandene Muster erweitern
   (Tabellen statt Sonderfälle, gleiche Benennung).
2. Speicherstand abwärtskompatibel (neue Felder mit Standardwert, Key nur bei Formatbruch mit Migration).
3. Regeln aus ipad-technik.md beim Bauen einhalten.
4. Smoke-Test des Pakets (`smoke.js`, neues Feature per `--tap`/`--hold`/`--eval` auslösen), Screenshots selbst ansehen.
5. Commit `<Spiel> <Version>: <Paket>` und push – so geht bei Abbruch nichts verloren.

Abweichung vom Plan, die der Spieler sieht → kurz fragen; sonst entscheiden und im Plan unter „Abweichungen“ notieren.

## 5. Optimieren

Ganzes Spiel gegen [references/optimieren.md](references/optimieren.md) und ipad-technik.md prüfen. Kleine,
sichere Funde beheben (eigener Commit `<Spiel> <Version>: Optimierung`), größere als „geplant“ ins Doc und
als Idee in `i`. Nachher-Messung mit `perf.js` (ohne `--write`): fps und load dürfen nicht schlechter
werden; sonst Ursache suchen.

## 6. Prüfen (Rückkopplung bis sauber)

- Jedes Akzeptanzkriterium im Smoke-Test auslösen, beide iPad-Größen, Kernschleife Start → Spiel → Ende →
  Revanche. Alte Speicherstände laden (per `--eval` einen alten Stand in `localStorage` schreiben).
- Fehler beheben, erneut testen, bis der Lauf sauber ist. Was nur am echten iPad prüfbar ist, notieren.

## 7. Veröffentlichen und sichern

Genau nach [../feature/references/release.md](../feature/references/release.md): Artifact → Projekt-Doc
(Abschnitt auf „Release <Version> (fertig)“, Kriterien abgehakt, Abweichungen) → `GAMES` (`v`, `n`, `up`,
`log`, `f`, `i`) → `perf.js --write` → Live-Bibliothek zeilenweise → Commit → PR → Merge.
Bibliothek als Ziel: stattdessen `global` Schritt 4–5 (zeilenweise veröffentlichen, `LIB` mit neuer `v`).

## 8. Zusammenfassung (Deutsch, kurz)

- Neu: je Feature eine Zeile, wie man es im Spiel auslöst
- „Zusätzlich eingebaut:“ Extras; Optimiert: Funde
- Messung vorher → nachher (fps, load, kb, Touch-Probleme)
- Annahmen und Abweichungen; was nur am echten iPad prüfbar ist
- Artifact-Link, PR-Link, nächster geplanter Punkt aus dem Doc
