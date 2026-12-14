# Rückfragen und Release-Plan

Ziel: Nach dem Interview könnte jemand anderes das Release ohne weitere Fragen bauen.

## Regeln fürs Interview

- **Erst selbst nachsehen:** Projekt-Doc, Code, `GAMES`-Eintrag, Messwerte. Was dort steht, nicht fragen.
- **AskUserQuestion:** bis 4 Fragen je Aufruf, 2–4 Optionen, jede mit kurzer Folge („mehr Tempo, aber …“),
  Empfehlung zuerst mit „(Empfohlen)“. Für Layout oder Steuerung `preview` mit kleiner ASCII-Skizze.
- **Runden nach Themen:** Ziel und Umfang → Spielgefühl und Bedienung → Balancing und Fortschritt →
  Randfälle und Abschluss. Nach jeder Runde prüfen, was neu offen ist; das kommt in die nächste Runde.
  Keine feste Obergrenze, aber jede Frage muss den Bau verändern.
- **Freitext-Antworten** in einem Satz zurückspiegeln, bei Mehrdeutigkeit nachhaken.
- **Kleinigkeiten** mit sinnvollem Standard selbst entscheiden und im Plan unter „Annahmen“ nennen.

## Definition of Ready (je Feature beantwortet oder bewusst als Annahme entschieden)

1. **Spielerlebnis:** Was sieht und fühlt der Spieler anders? Für wen (allein, 2 Spieler, Kinder)?
2. **Auslöser und Bedienung:** Wann taucht es auf, wie wird es per Touch bedient, wo sitzt der Knopf?
3. **Regeln und Werte:** Zahlen (Schaden, Dauer, Preis, Häufigkeit) oder Richtwert + „ich balanciere“
4. **Einbindung:** Wirkt es mit Schwierigkeit, 2-Spieler-Modus, Upgrades, Bossen, Rekorden?
5. **Fortschritt:** Freischaltung? Wird es gespeichert? Was passiert mit alten Spielständen?
6. **Rückmeldung:** Sound, Effekte, Erklär-Banner beim ersten Mal
7. **Randfälle:** Pause, Spielende mitten im Effekt, beide Spieler gleichzeitig, Hochformat
8. **Akzeptanzkriterien:** 2–5 prüfbare Sätze, jeweils mit Auslöser im Smoke-Test
9. **Umfang und Reihenfolge:** Was kommt ausdrücklich nicht? Ein Release oder zwei?

**Optimierung:** Was stört konkret (ruckelt wo, welches iPad, Ladezeit, Knöpfe)? Darf sich Aussehen oder
Spielgefühl ändern? Zielwert (z. B. 60 fps auf dem iPad mini)?

**Fehler:** Schritte zum Nachstellen, erwartet vs. tatsächlich, welches iPad, seit welcher Version.

## Vorlage: Abschnitt im Projekt-Doc `games/<id>/README.md`

```markdown
## Release <Version> (geplant)

**Ziel:** zwei Sätze aus Spielersicht.

### Features

1. **<Name>** – was der Spieler erlebt.
   - Werte: …
   - Akzeptanz: [ ] … (Test: `--tap "#…"` / `--eval "…"`)
   - Extras: …

### Optimierung

- Vorher: load … ms, fps …, Touch-Probleme … · Ziel: …

### Arbeitspakete

1. … 2. … 3. Optimierung

### Annahmen

- …

### Nicht in diesem Release

- …

### Risiken

- … → Gegenmaßnahme

### Abweichungen

- –
```

Beim Abschluss Überschrift auf „(fertig)“, Kriterien abhaken, Nachher-Messung ergänzen. Bibliothek als
Ziel: derselbe Abschnitt in `games/bibliothek/README.md`.
