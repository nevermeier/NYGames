---
name: gamecreation
description: "Baut aus einer kurzen Spielidee ein neues, touchfreundliches iPad-Spiel für NYGames: Rückfragen nach Checkliste, Web-Recherche zu ähnlichen Spielen, Release-Plan mit MVP, Umsetzung als eine HTML-Datei, iPad-Smoke-Test, Veröffentlichung als Artifact, Eintrag in die Spielebibliothek, Pull Request und Merge. Nutzen, wenn der Nutzer ein neues Spiel will („mach ein Spiel …“, „neue Spielidee“) und für Aufträge aus der Spielebibliothek, die mit /gamecreation beginnen. Mit „schnell“ oder „ohne Recherche“ im Auftrag läuft der Schnellmodus (ohne Recherche, max. 3 Rückfragen). Für ein vorhandenes Spiel stattdessen feature."
---

# Neues iPad-Spiel aus einer Idee

**Input:** 1–2 Zeilen Idee (z. B. „Snake für 2 Spieler gegenüber“), ggf. mit „Schon geklärt (aus der Spielebibliothek)“.
**Output:** spielbares R1 als Artifact, Quelle in `games/<id>/`, Projekt-Doc mit Plan, Eintrag in der Bibliothek, PR gemergt.

**Modus:** Standard ist **gründlich** (mit Recherche). **Schnell** gilt, wenn der Auftrag „schnell“, „ohne Recherche“ oder `/gamecreation schnell <Idee>` sagt. Abweichungen im Schnellmodus stehen bei den Schritten 1–3, alles andere gilt in beiden Modi.

Referenzen (geteilt mit feature):
- [../feature/references/ipad-technik.md](../feature/references/ipad-technik.md): Regeln beim Bauen
- [../feature/references/release.md](../feature/references/release.md): Veröffentlichen, Bibliothek, Messwerte, Git/PR

```
- [ ] 1 Konzept geklärt (Punkte 1–5 und 10)
- [ ] 2 Recherche: 5 Erkenntnisse (schnell: entfällt)
- [ ] 3 Plan R1–R3
- [ ] 4 R1 gebaut
- [ ] 5 Smoke-Test sauber
- [ ] 6 Artifact, Doc, Bibliothek, PERF, Commit, PR, Merge
- [ ] 7 Zusammenfassung
```

## 1. Konzept klären

Idee in einem Satz zurückspiegeln (Genre, Ziel, Kernmechanik). Dann gegen diese Checkliste prüfen, was die Idee und „Schon geklärt“ schon beantworten:

1. Ziel und Kernmechanik
2. Spieler: allein gegen KI / 2 gegenüber an einem iPad / jeder am eigenen iPad (online)
3. Touch-Steuerung (Joystick + Tasten, Tippen/Wischen, Ziehen)
4. Optik und Stimmung (Pixel-Art, flach-bunt, Neon, Comic …)
5. Fortschritt: Level, Wellen, Kampagne, endlos
6. Rundenlänge
7. Schwierigkeit und KI
8. Belohnungen, Freischaltbares
9. Sound und Musik
10. MVP-Umfang: was muss in R1?

- Nur offene, bauentscheidende Punkte fragen: gebündelt, bis 4 je AskUserQuestion, so wenige Runden wie möglich (knappe Idee meist 5–10 Fragen). Die erste Fragerunde schon im selben Zug wie die Recherche-Suchen abschicken.
- Gebaut wird erst, wenn 1–5 und 10 geklärt oder bewusst per Standard entschieden sind. Standard ohne Antwort: 2 Spieler gegenüber an einem iPad, Querformat, Pixel-Art, endlos mit steigender Schwierigkeit.
- **Schnell:** höchstens 3 Rückfragen in einem AskUserQuestion-Aufruf (Spieler, Optik, MVP-Umfang), alles andere per Standard.
- Entscheidungen als Liste „Spielkonzept“ festhalten (kommt ins Projekt-Doc).

## 2. Recherche (gründlich: Pflicht · schnell: entfällt)

**Schnell:** überspringen, im Projekt-Doc „Recherche: keine (Schnellmodus)“ vermerken.


- 3–5 WebSearch-Anfragen (mode `standard`) **in einem Zug**: Vorbild und Kernmechanik, beste Spiele des Genres, was das Genre spaßig macht (Analysen, Kritiken), Touch-/Tablet-Steuerung des Genres, bei mehreren Spielern lokaler Multiplayer. Einzelne ergiebige Seiten nur bei Bedarf lesen.
- Ergebnis in genau 5 Punkten an den Nutzer: Kernschleife · 2–3 Mechaniken fürs MVP · bewährte Touch-Steuerung · typische Ärgernisse · eigene Idee, die das Spiel abhebt.
- Nur Mechaniken übernehmen, alles Sichtbare (Figuren, Namen, Logos, Grafik, Musik) selbst erfinden. Quellen ins Projekt-Doc.

## 3. Plan

- R1 = spielbares MVP (Kernschleife, Start, Spielende, Revanche), R2 = Ausbau (Inhalte, Gegner, Level), R3 = Extras (Modi, Fortschritt, Feinschliff), jeweils gestützt auf die Recherche (schnell: auf eigenes Genre-Wissen).
- Plan kurz als Liste zeigen, dann ohne Warten mit R1 beginnen.
- `<id>` festlegen: kurz, klein, ohne Bindestriche, noch nicht in `games/` vergeben.

## 4. R1 bauen

- Regeln aus [ipad-technik.md](../feature/references/ipad-technik.md) von Anfang an einhalten.
- Direkt nach `games/<id>/index.html` schreiben, in Stufen: Grundgerüst + Steuerung → Kernmechanik → Menüs (Titel, Spielerwahl, Spielende, Revanche) → Grafik und Sound. Start-Knopf mit `id="go"`, damit Tests ihn finden.
- Zwischenstände nicht veröffentlichen.

## 5. Prüfen (Rückkopplung bis sauber)

```
node .claude/skills/feature/scripts/smoke.js games/<id>/index.html <scratchpad>/smoke --tap "#go" --seconds 6
```

- JS-Fehler, fps, Knopf-Probleme beheben und erneut testen. Screenshots selbst ansehen.
- Gegen den Plan abhaken: Start, Steuerung jedes Spielers (`--tap`, `--hold`), Sieg/Niederlage, Revanche, die Recherche-Erkenntnisse.

## 6. Veröffentlichen und sichern

Nach [release.md](../feature/references/release.md) (Variante „Neues Spiel“): Artifact anlegen → Projekt-Doc → `GAMES`-Eintrag + Zeile in `README.md` → `START` in `perf.js` ergänzen (`<id>: ['#go']`) → `perf.js --write` → Live-Bibliothek zeilenweise → Commit `<Spiel> 1.0: Erstes Release` → PR → Merge.

## 7. Zusammenfassung (Deutsch, kurz)

Was spielbar ist, wie man startet („iPad quer halten, jeder nimmt eine Seite“), Testergebnis, Artifact- und PR-Link, Angebot: Release 2 bauen.
