# Features nach Best Practice anreichern

Ein Feature wird so gebaut, wie es ein gutes, fertiges Spiel hätte. Zu jedem Wunsch 2–4 Extras, ohne dass der Nutzer sie nennen muss.

## Woher

Wie lösen gute Spiele desselben Genres das? Bei Unsicherheit 1–2 WebSearch-Anfragen (mode `standard`, im selben Zug). Nur Mechaniken übernehmen, nie Figuren, Namen, Grafiken oder Musik.

## Checkliste je Feature

| Bereich | Typische Extras |
|---|---|
| Rückmeldung („Juice“) | Auslöse-Animation, Partikel/Leuchten im Spielstil, WebAudio-Sound, Hitstop/Kamerawackeln/Zeitlupe, wo es Gewicht gibt |
| Erklären | Banner beim ersten Auftauchen, Eintrag in Hilfe-/Kombo-Liste, klare Beschriftung |
| Fortschritt | Freischaltung, Rekord, Herausforderung oder Erfolg; „NEU“-Marke; im bestehenden localStorage-Objekt speichern |
| Einbindung | wirkt mit vorhandenen Systemen (Stile, Upgrades, Schwierigkeit, 2-Spieler-Modus, Bosse) |
| Komfort | große Touch-Ziele, Abbrechen/Zurück, gute Standardwerte, auf beiden iPad-Größen lesbar |

## Qualität und Grenzen

- Optik folgt der Sprache des Spiels (Farben, Schriften, Leuchteffekte). Lieber wenige, sauber animierte Effekte. Was auf dem Screenshot nicht hochwertig wirkt: nachbessern oder weglassen.
- Extras ändern den Kern des Wunsches nicht, bringen kein neues großes System und kosten keine spürbare Leistung. Größere Ideen gehören als „geplant“ ins Projekt-Doc und als Idee in `i` der Bibliothek.
- In der Zusammenfassung getrennt aufführen („Zusätzlich eingebaut: …“).
