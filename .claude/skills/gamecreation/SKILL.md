---
name: "gamecreation"
description: "Baut aus einer 1–2-zeiligen Spielidee ein touchfreundliches iPad-Arcade-Spiel als Artifact – mit Web-Recherche zu ähnlichen Spielen, Release-Plan (MVP zuerst) und schrittweiser Umsetzung."
---

# Gamecreation – iPad-Arcade-Spiel als Artifact

Input: 1–2 Zeilen Spielidee (z. B. „Snake für 2 Spieler gegenüber“). Output: ein spielbares Artifact plus ein Plan in Releases, im Projekt festgehalten.

## 1. Idee verstehen und kurz nachfragen

- Idee in einem Satz zurückspiegeln: Genre, Ziel, Kernmechanik.
- Rückfragen, bis genug feststeht, um ein sauberes, gutes Spiel zu bauen. Prüfe selbst, welche dieser Punkte die Idee schon beantwortet, und frage nur die offenen, bauentscheidenden:
  1. Spielziel und Kernmechanik
  2. Spieler und Modus: allein gegen KI / 2 Spieler gegenüber an einem iPad / jeder auf eigenem iPad (online)
  3. Touch-Steuerung (Joystick + Tasten, Tippen/Wischen, Ziehen)
  4. Optik und Stimmung (Pixel-Art, flach-bunt, Neon, Comic …)
  5. Fortschritt: Level, Wellen, Kampagne oder endlos
  6. Rundenlänge
  7. Schwierigkeit und KI
  8. Belohnungen und Freischaltbares
  9. Sound und Musik
  10. MVP-Umfang: was muss ins erste Release?
- Wie viele Fragen nötig sind, entscheidest du selbst: so viele wie nötig, so wenige wie möglich (bei einer knappen Idee meist 5–10). Bündeln, je AskUserQuestion-Aufruf bis zu 4 Fragen; mehrere Runden sind ok, auch wenn sich aus Antworten Neues ergibt.
- Erst bauen, wenn die Punkte 1–5 und 10 geklärt oder bewusst per Standard entschieden sind. Die getroffenen Entscheidungen oben im Plan als kurze Spielkonzept-Liste festhalten.
- Keine Antwort oder unbeaufsichtigt: Standard nehmen (2 Spieler gegenüber an einem iPad, Querformat, Pixel-Art) und oben im Plan nennen.
- Die Rückfragen können parallel zur Recherche (Schritt 2) laufen.
- Kommt die Idee aus der Spielebibliothek mit „Schon geklärt (aus der Spielebibliothek)“: diese Antworten übernehmen, nicht erneut fragen; nur noch offene, bauentscheidende Punkte fragen.

## 2. Recherche zu ähnlichen Spielen (Pflicht)

Vor dem Plan im Internet nach ähnlichen Spielen suchen, damit das Ergebnis so gut wie möglich wird.

- 3–6 WebSearch-Anfragen, mehrere im selben Turn, z. B.:
  - das Original bzw. Vorbild der Idee und seine Kernmechanik
  - „best <Genre> games“ / bekannte Vertreter und Klassiker des Genres
  - was das Genre spaßig macht (Game-Design-Analysen, Reviews, Spielerkritik)
  - Touch-/Mobile-Umsetzungen des Genres: wie wird gesteuert, was funktioniert auf Tablets
  - lokaler Multiplayer / Couch-Coop-Varianten, falls mehrere Spieler
- Bei ergiebigen Treffern einzelne Seiten mit WebFetch lesen.
- Daraus ableiten und dem Nutzer kurz (max. 5 Punkte) per SendUserMessage zeigen:
  - Kernschleife, die das Genre ausmacht
  - 2–3 Mechaniken/Ideen, die beliebt sind und gut ins MVP passen
  - bewährte Touch-Steuerung für dieses Genre
  - typische Fehler, die Spieler nerven (z. B. unfaire Schwierigkeit, fummelige Steuerung)
  - eine eigene Idee, die das Spiel von den Vorbildern abhebt
- Nur Mechaniken übernehmen, nie Figuren, Namen, Logos, Grafiken oder Musik bekannter Spiele – alles Sichtbare wird selbst erfunden.
- Quellen kurz im Projekt-Doc vermerken.

## 3. Plan erstellen

- 3 Releases, gestützt auf die Recherche: R1 = spielbares MVP (Kernschleife, Start, Spielende, Revanche), R2 = Ausbau (mehr Inhalte, Gegner, Waffen, Level), R3 = Extras (Modi, Fortschritt, Feinschliff).
- Plan dem Nutzer per SendUserMessage zeigen (kurz, als Liste), dann ohne Warten mit R1 beginnen.
- Task-Liste (TaskCreate) für R1 anlegen: Recherche, Grundgerüst, Steuerung, Spiellogik, Grafik/Sound, Menüs, Prüfung, Veröffentlichen.

## 4. Technische Regeln (iPad)

- Eine selbst-enthaltene HTML-Datei, keine externen Assets; Grafik per Canvas (Pixel-Art: niedrige interne Auflösung, mit `image-rendering: pixelated` hochskalieren), Sound per WebAudio (erst nach erstem Tap starten).
- Querformat, Vollbild-Layout mit `env(safe-area-inset-*)`; Zoom, Scrollen, Textauswahl und Long-Press-Menü unterbinden (`touch-action: none`, `user-select: none`, `-webkit-touch-callout: none`, passende Viewport-Meta).
- Pointer Events mit Multi-Touch (jede `pointerId` einzeln verfolgen) – mehrere Spieler drücken gleichzeitig.
- Große Buttons (min. ~64 px), klar beschriftet, Feedback bei Berührung.
- 2 Spieler gegenüber an einem iPad: jede Seite bekommt eigene Steuerung, eigene Anzeige und eigenen Schuss-Button auf ihrer Bildschirmseite; die Hälfte des Gegenübers um 180° drehen.
- Spielschleife mit `requestAnimationFrame` und Delta-Zeit (gedeckelt), Pause bei `visibilitychange`.
- Highscores/Einstellungen in localStorage nur in try/catch.
- Jeder auf eigenem iPad: vor dem Bauen `describe_capabilities` lesen und die room-Capability nutzen (Raum-Code, ein Host-iPad ist Autorität, Zustand per presence, Aktionen als Events). Hinweis: Mitspieler braucht Zugriff auf das Artifact.

## 5. Bauen

- Vor der ersten Veröffentlichung `guide` (topic: pages) lesen; `list_types` aufrufen – passt kein Typ, wird es eine handgebaute Seite.
- In Stufen bauen: Grundgerüst + Steuerung → Kernmechanik → Menüs (Titel, Spielerwahl, Spielende, Revanche) → Grafik/Sound.
- Zwischenstände nicht einzeln schicken; erst das spielbare R1 veröffentlichen.

## 6. Prüfen

- JavaScript auf Syntax prüfen (z. B. Script extrahieren und mit `node --check`).
- Logik gegen den Plan abhaken: Start, Steuerung für jeden Spieler, Sieg/Niederlage, Revanche, die übernommenen Recherche-Erkenntnisse.
- Optische Prüfung mit artifact-emulator nur, wenn der Nutzer sie will.

## 7. Veröffentlichen und festhalten

- Mit `publish_files` als Artifact veröffentlichen (Titel = Spielname, Icon z. B. „game“). Spätere Releases: dasselbe Artifact neu veröffentlichen.
- In die Spielebibliothek eintragen: im Array `GAMES` in `games/bibliothek/index.html` einen Eintrag ergänzen (`id` = Ordnername, `t`, `d`, `g`, `p`, `u` = ID aus dem Artifact-Link, `up` = jetzt (ISO, UTC), `v` = "1.0", `n` = 1, `log` = [{v:"1.0", at: wie up, t: "Erstes Release: …"}], `art` = passendes oder neues Cover-Motiv in `MOT`, `c` = 4 Farben aus dem Spiel, `repo:1`, `f` = 3–6 kurze Punkte „schon eingebaut“, `i` = 3–5 Ideen für das nächste Release) und die Bibliothek mit `edit_version` neu veröffentlichen (Slug in `games/bibliothek/README.md`).
- Live-Bibliothek nur gezielt ändern: Live-Stand lesen und die neue Zeile mit `edit_version` in `GAMES` einfügen – nie die ganze Seite aus dem Repo veröffentlichen.
- Quelle im Repo ablegen: das Spiel als `games/<id>/index.html` speichern (`<id>` kurz, klein, ohne Bindestriche, gleich der `id` im Bibliotheks-Katalog) und in `README.md` eine Zeile in der Spieletabelle ergänzen. Danach committen, pushen, Pull Request erstellen und mergen – ohne Push ist das Spiel nicht fertig.
- Projekt-Doc `games/<id>/README.md` schreiben/aktualisieren: Artifact-Link, Entscheidungen aus den Rückfragen, Recherche-Erkenntnisse mit Quellen, Technik, Release 1 (fertig), Release 2/3 (geplant).

## 8. Abschluss

- Arbeits-Branch pushen, Pull Request gegen den Standard-Branch erstellen und mergen (squash); bei Konflikt den Standard-Branch hereinmergen, beide Änderungen behalten, erneut mergen.


Kurz: was spielbar ist, wie man startet (z. B. „iPad quer halten, jeder nimmt eine Seite“), und als nächster Schritt das Angebot, Release 2 zu bauen.