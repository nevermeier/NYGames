---
name: "ipad-arcade-spiel"
description: "Baut aus einer 1–2-zeiligen Spielidee ein touchfreundliches iPad-Arcade-Spiel als Artifact, mit Release-Plan (MVP zuerst) und schrittweiser Umsetzung."
---

# iPad-Arcade-Spiel als Artifact

Input: 1–2 Zeilen Spielidee (z. B. „Snake für 2 Spieler gegenüber“). Output: ein spielbares Artifact plus ein Plan in Releases, im Projekt festgehalten.

## 1. Idee verstehen und kurz nachfragen

- Idee in einem Satz zurückspiegeln: Genre, Ziel, Kernmechanik.
- Höchstens 3 Rückfragen in EINEM AskUserQuestion-Aufruf, nur wenn sie das Spiel wirklich verändern:
  - Spieler: allein / 2 Spieler gegenüber an einem iPad / jeder auf eigenem iPad im selben WLAN
  - Optik: Pixel-Art, flach-bunt, Neon …
  - MVP-Umfang: was muss im ersten Release drin sein?
- Keine Antwort oder unbeaufsichtigt: Standard nehmen (2 Spieler gegenüber an einem iPad, Querformat, Pixel-Art) und oben im Plan nennen.

## 2. Plan erstellen

- 3 Releases: R1 = spielbares MVP (Kernschleife, Start, Spielende, Revanche), R2 = Ausbau (mehr Inhalte, Gegner, Waffen, Level), R3 = Extras (Modi, Fortschritt, Feinschliff).
- Plan dem Nutzer per SendUserMessage zeigen (kurz, als Liste), dann ohne Warten mit R1 beginnen.
- Task-Liste (TaskCreate) für R1 anlegen: Grundgerüst, Steuerung, Spiellogik, Grafik/Sound, Menüs, Prüfung, Veröffentlichen.

## 3. Technische Regeln (iPad)

- Eine selbst-enthaltene HTML-Datei, keine externen Assets; Grafik per Canvas (Pixel-Art: niedrige interne Auflösung, mit `image-rendering: pixelated` hochskalieren), Sound per WebAudio (erst nach erstem Tap starten).
- Querformat, Vollbild-Layout mit `env(safe-area-inset-*)`; Zoom, Scrollen, Textauswahl und Long-Press-Menü unterbinden (`touch-action: none`, `user-select: none`, `-webkit-touch-callout: none`, passende Viewport-Meta).
- Pointer Events mit Multi-Touch (jede `pointerId` einzeln verfolgen) – mehrere Spieler drücken gleichzeitig.
- Große Buttons (min. ~64 px), klar beschriftet, Feedback bei Berührung.
- 2 Spieler gegenüber an einem iPad: jede Seite bekommt eigene Steuerung, eigene Anzeige und eigenen Schuss-Button auf ihrer Bildschirmseite; die Hälfte des Gegenübers um 180° drehen.
- Spielschleife mit `requestAnimationFrame` und Delta-Zeit (gedeckelt), Pause bei `visibilitychange`.
- Highscores/Einstellungen in localStorage nur in try/catch.
- Eigene Figuren und Namen erfinden – keine bekannten Spielfiguren, Logos oder Markennamen nachbauen.
- Jeder auf eigenem iPad: vor dem Bauen `describe_capabilities` lesen und die room-Capability nutzen (Raum-Code, ein Host-iPad ist Autorität, Zustand per presence, Aktionen als Events). Hinweis: Mitspieler braucht Zugriff auf das Artifact.

## 4. Bauen

- Vor der ersten Veröffentlichung `guide` (topic: pages) lesen; `list_types` aufrufen – passt kein Typ, wird es eine handgebaute Seite.
- In Stufen bauen: Grundgerüst + Steuerung → Kernmechanik → Menüs (Titel, Spielerwahl, Spielende, Revanche) → Grafik/Sound.
- Zwischenstände nicht einzeln schicken; erst das spielbare R1 veröffentlichen.

## 5. Prüfen

- JavaScript auf Syntax prüfen (z. B. Script extrahieren und mit `node --check`).
- Logik gegen den Plan abhaken: Start, Steuerung für jeden Spieler, Sieg/Niederlage, Revanche.
- Optische Prüfung mit artifact-emulator nur, wenn der Nutzer sie will.

## 6. Veröffentlichen und festhalten

- Mit `publish_files` als Artifact veröffentlichen (Titel = Spielname, Icon z. B. „game“). Spätere Releases: dasselbe Artifact neu veröffentlichen.
- Quelle im Repo ablegen: das Spiel als `games/<id>/index.html` speichern (`<id>` kurz, klein, ohne Bindestriche, gleich der `id` im Bibliotheks-Katalog) und in `README.md` eine Zeile in der Spieletabelle ergänzen. Danach committen, pushen, Pull Request erstellen und mergen – ohne Push ist das Spiel nicht fertig.
- Projekt-Doc `games/<id>/README.md` schreiben/aktualisieren: Artifact-Link, Entscheidungen aus den Rückfragen, Technik, Release 1 (fertig), Release 2/3 (geplant).

## 7. Abschluss

Kurz: was spielbar ist, wie man startet (z. B. „iPad quer halten, jeder nimmt eine Seite“), und als nächster Schritt das Angebot, Release 2 zu bauen.