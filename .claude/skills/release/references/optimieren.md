# Optimierungs-Check fürs ganze Spiel

Ergänzt [../../feature/references/ipad-technik.md](../../feature/references/ipad-technik.md) (dort die
Grundregeln). Nur optimieren, was gemessen oder klar sichtbar ist. Kleine, sichere Funde sofort beheben,
größere als „geplant“ ins Projekt-Doc. Spielgefühl (Tempo, Trefferzonen, Balancing) nicht nebenbei ändern.

## Messen

- `perf.js` vorher und nachher (ohne `--write`, erst beim Release mit `--write`).
- Ziel: ≥ 50 fps bei 4× Drosselung, keine langen Aufgaben im Spiel, `small`/`overlap`/`clip` = 0, `err` = 0.

## Leistung

- **Schleife:** eine `requestAnimationFrame`-Schleife, Delta gedeckelt, nichts mit `setInterval` parallel.
- **Zeichnen:** statische Ebenen (Hintergrund, Arena) einmal in ein Offscreen-Canvas, dann nur kopieren.
  `shadowBlur` und Verläufe sparsam (teuer auf iPad), lieber vorgerenderte Leucht-Sprites.
- **Speicher:** keine neuen Objekte/Arrays pro Frame in heißen Schleifen; Partikel und Geschosse aus einem
  Pool; Listen mit Rückwärts-Schleife oder Swap-Remove statt `splice` in der Mitte.
- **Kollision:** bei vielen Objekten Raster oder frühes Aussortieren per Abstand.
- **DOM:** HUD nur bei Wertänderung schreiben, kein Layout-Lesen (`getBoundingClientRect`) im Frame.
- **Audio:** WebAudio-Kontext einmal, Sounds als kurze Synth-Funktionen, Anzahl gleichzeitiger Stimmen begrenzen.

## Laden und Größe

- Dateigröße (`kb`) im Blick: tote Funktionen, doppelte Daten und auskommentierte Reste entfernen.
- Erster Frame schnell: schwere Vorberechnungen nach dem Start oder schrittweise.

## Touch und Lesbarkeit

- Knöpfe ≥ 44 px, nichts überlappt oder wird abgeschnitten (beide iPad-Größen).
- Mehrfach-Touch für 2 Spieler: jeder Finger wird seinem Bereich zugeordnet, kein Hängenbleiben nach `touchcancel`.
- Texte auf dem iPad mini lesbar, Kontrast ausreichend, Pause/Zurück immer erreichbar.

## Code

- Wiederholte Sonderfälle in Tabellen ziehen, Magische Zahlen als benannte Konstanten oben.
- `localStorage` nur in `try/catch`, gelesene Werte typprüfen.
- Keine Fehler in der Konsole, auch nicht nach Game Over und Revanche.
