# NYGames

iPad-Spiele als Claude-Artifacts. Quelle je Spiel: `games/<spiel>/index.html`, Projekt-Doc: `claude/<spiel>.md`.

- Neue Features, Änderungen, Balancing oder Fehler für ein **bestehendes** Spiel → immer den Skill `feature` nutzen.
- Ein **neues** Spiel aus einer Idee → Skill `gamecreation` (`/gamecreation`, mit Web-Recherche zu ähnlichen Spielen). `ipad-arcade-spiel` ist die ältere Variante ohne Recherche.
- Antworten und Doku auf Deutsch.
- Spielebibliothek (Startseite aller Spiele): `games/bibliothek/index.html`, Doc `claude/bibliothek.md`. Nach einem **neuen** Spiel dort einen Eintrag ergänzen, nach jedem Update Version `v`, Anzahl `n`, Zeit `up` und `log` fortschreiben und die Bibliothek neu veröffentlichen. Aufträge aus der Bibliothek (Buttons „Verbessern“ / „Neues Spiel“) beginnen mit `/feature` bzw. `/gamecreation` und enthalten schon geklärte Rückfragen. Sie kommen per „Claude-Code-Sitzung starten“ über die geplante Aufgabe „NYGames: Auftrag aus der Spielebibliothek“ (je Auftrag eine neue Sitzung): Skill ausführen, Spiel und Bibliothek veröffentlichen, committen, Pull Request erstellen **und mergen**.
