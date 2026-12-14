# NYGames

iPad-Spiele als Claude-Artifacts. Je Spiel ein Ordner `games/<id>/` mit `index.html` (Quelle) und `README.md` (Projekt-Doc). `<id>` = `id` im Bibliotheks-Katalog. Überblick: `README.md`.

- Neue Features, Änderungen, Balancing oder Fehler für ein **bestehendes** Spiel → immer den Skill `feature` nutzen (größeres Release mit Plan und Freigabe → `release`, siehe unten).
- Globale Aufträge (Bibliothek selbst, alle Spiele auf einmal, Skills/Abläufe) → Skill `global` (`/global <app|all|skills>`), in der Bibliothek im Reiter „Cloud & Verlauf“ unter „App & globale Änderungen“. Er schreibt am Ende die Zeile `LIB` (Version und Verlauf der Bibliothek) fort.
- Alle Skills haben einen Schnellmodus (`/feature schnell <Spiel>`, `/gamecreation schnell <Idee>`, `/global schnell <Bereich>`, in der Bibliothek per Schalter): ohne Recherche bzw. Extras, höchstens 3 Rückfragen.
- Größeres Release (mehrere Features, „großes Update“, Spiel oder Bibliothek sauber optimieren) → Skill `release` (`/release <Spiel|bibliothek> <Wünsche>`): Rückfragen ohne Rundenlimit bis alles klar ist, Release-Plan im Projekt-Doc mit Freigabe, Vorher-/Nachher-Messung, dann wie `feature` veröffentlichen, PR und Merge.
- Ein **neues** Spiel aus einer Idee → Skill `gamecreation` (`/gamecreation`, mit Web-Recherche zu ähnlichen Spielen). Mit „schnell“ bzw. „ohne Recherche“ läuft derselbe Skill im Schnellmodus (max. 3 Rückfragen).
- Antworten und Doku auf Deutsch.
- Spielebibliothek (Startseite aller Spiele): `games/bibliothek/index.html`, Doc `games/bibliothek/README.md`. Nach einem **neuen** Spiel dort einen Eintrag ergänzen (und eine Zeile in der Spieletabelle von `README.md`), nach jedem Update Version `v`, Anzahl `n`, Zeit `up` und `log` fortschreiben und die Bibliothek neu veröffentlichen. Aufträge aus der Bibliothek (Buttons „Verbessern“ / „Neues Spiel“) beginnen mit `/feature` bzw. `/gamecreation` und enthalten schon geklärte Rückfragen. Sie kommen per „Claude-Code-Sitzung starten“ über die geplante Aufgabe „NYGames: Auftrag aus der Spielebibliothek“ (je Auftrag eine neue Sitzung): Skill ausführen, Spiel und Bibliothek veröffentlichen, committen, Pull Request erstellen **und mergen**.
- Gemeinsame Regeln der Skills (iPad-Technik, Veröffentlichen/Bibliothek/PR) stehen nur einmal in `.claude/skills/feature/references/`. Dort ändern, nicht in die SKILL.md kopieren.
- Code im Repo ist die Quelle: jede veröffentlichte Änderung an einem Spiel wird im selben Auftrag nach `games/<id>/` übernommen, committet und gemergt. Ohne Push gilt ein Auftrag nicht als fertig.
