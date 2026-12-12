# Release: Veröffentlichen, Bibliothek, Messwerte, Git

Gilt für feature (Update) und gamecreation (neues Spiel). Reihenfolge einhalten; ohne Merge ist ein Auftrag nicht fertig.

## 1. Artifact veröffentlichen

- In dieser Sitzung zuerst einmal `guide` (topic `pages`) lesen.
- **Update:** `publish_files` mit `slug`, `base_version` (aus `get_artifact`), `shared_live` = `read`, falls nicht `owner`, `files: [{as: "index.html", path: "<absoluter Pfad zu games/<id>/index.html>"}]`, `label` = `<Version> <Stichwort>`. Bei Konflikt: neu lesen, abgleichen, erneut. Nie ein neues Artifact anlegen.
- **Neues Spiel:** `publish_files` ohne `slug`, `title` = Spielname, `icon` = `game`. Artifact-ID aus der URL merken.
- Veröffentlicht wird immer die Datei aus dem Repo, so bleiben Repo und Live gleich.

## 2. Projekt-Doc `games/<id>/README.md`

- Abschnitt „Release <Version> (fertig)“: umgesetzte Features konkret (Werte, Freischaltbedingungen, Bedienung).
- Erledigtes aus „geplant“ streichen, neue Ideen und Offenes dort ergänzen, Technik nachziehen (z. B. Speicher-Key).
- Neues Spiel: Artifact-Link, Spielkonzept (Entscheidungen aus den Rückfragen), Recherche mit Quellen, Technik, Release 1 (fertig), Release 2/3 (geplant).

## 3. Bibliothek im Repo (`games/bibliothek/index.html`)

Eintrag in `GAMES` (eine Zeile je Spiel):

| Feld | Update | Neues Spiel |
|---|---|---|
| `v` | neue Version | `"1.0"` |
| `n` | +1 | `1` |
| `up` | jetzt, ISO UTC (`date -u +%FT%TZ`) | jetzt |
| `log` | vorn `{v, at: up, t}` anfügen (`t` ≤ 12 Wörter), max. 10 behalten | `[{v:"1.0", at, t:"Erstes Release: …"}]` |
| `f` | 3–6 Punkte „schon eingebaut“, neue Features einarbeiten | 3–6 Punkte |
| `i` | Umgesetztes entfernen, 1–2 neue Ideen | 3–5 Ideen fürs nächste Release |
| sonst | `d`/`p` nur bei Änderung | `id`, `t`, `d`, `g`, `p`, `u` (Artifact-ID), `art` (Motiv aus `MOT` oder neues), `c` (4 Farben: Verlauf oben, unten, Motiv, Akzent), `repo:1` |

Neues Spiel zusätzlich: Zeile in der Spieletabelle von `README.md` (Repo-Wurzel).

## 4. Messwerte

```
node .claude/skills/feature/scripts/perf.js games/<id>/index.html --write
```

Nach dem letzten Commit der Spieldatei ausführen (`src` = Commit-Zeit), dauert etwa 15 s. Ersetzt bzw. ergänzt die Zeile des Spiels in `PERF`. Startet das Spiel über einen Knopf, das Rezept in `START` im Skript ergänzen (`<id>: ['#selektor']`). Unter 50 fps, Fehler oder Touch-Probleme in der Zusammenfassung nennen.

## 5. Live-Bibliothek (nur zeilenweise)

Parallele Sitzungen ändern dieselbe Seite, deshalb nie die ganze Seite veröffentlichen.

1. Slug aus `games/bibliothek/README.md`, `get_artifact` → `version`, `read`.
2. `edit_version` mit `old_text` = die **alte** Zeile des Spiels aus `origin/main` und `new_text` = die neue Zeile aus dem Repo. Alte Zeilen holen: `git show origin/main:games/bibliothek/index.html | grep -F "{id:'<id>'"` (GAMES) bzw. `grep -F '"<id>":{'` (PERF). Neues Spiel bzw. fehlende `PERF`-Zeile: an eine eindeutige Nachbarzeile anhängen (`old_text` = Nachbarzeile, `new_text` = Nachbarzeile + neue Zeile).
3. Schlägt ein Edit fehl (Live weicht ab), erst dann `read_artifact` und die Live-Zeile als `old_text` nehmen. So bleibt der Normalfall ohne Lesen der 120-KB-Seite.

## 6. Git

- Commit auf dem Arbeitsbranch: `<Spiel> <Version>: <Änderung kurz>`, Spiel, Doc und Bibliothek zusammen. Danach erst `perf.js --write`, dann ein zweiter kleiner Commit `<Spiel> <Version>: Messwerte`.
- Push: `git push -u origin <branch>`.
- PR gegen den Standard-Branch per `gh api repos/<owner>/<repo>/pulls` (Vorlage im Repo beachten), dann squash-mergen: `gh api -X PUT repos/<owner>/<repo>/pulls/<n>/merge -f merge_method=squash`.
- Konflikt: Standard-Branch hereinmergen, in `games/bibliothek/index.html` beide Änderungen behalten, pushen, erneut mergen.
