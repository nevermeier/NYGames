# Krawallkommando

Pixel-Art-Run-and-Gun mit zerstörbarem Gelände, iPad quer, 1 Spieler. Idee des Nutzers: „Broforce“. Übernommen sind nur die Mechaniken. Figuren, Namen und Optik sind selbst erfunden. Auch Marvel-Helden wurden gewünscht, die gehen aus Urheberrechtsgründen nicht; stattdessen gibt es eigene Superhelden-Typen.

- Artifact: https://claude.ai/artifact/HWq4nzeJ8ymb1sTLSxZbyh (Slug `85bc68c4-2447-4289-a93c-ec6615a75d70`)
- Quelle: `games/krawallkommando/index.html` (eine eigenständige HTML-Datei, keine externen Assets)

## Entscheidungen (Rückfragen)

- Spieler: 1 Spieler (Koop später)
- Optik: Pixel-Art
- Thema: Action-Söldner und Superhelden. Wunsch „Marvel-Helden“, umgesetzt als eigene Helden ohne geschützte Namen oder Kostüme.

## Recherche-Erkenntnisse

- **Kernschleife des Vorbilds:** nach rechts kämpfen, jedes Gelände ist zerstörbar, Gefangene befreien. Jeder Befreite ist ein Extra-Leben und ein neuer Held. Am Ende Flagge und Heli.
- **Was Spaß macht:** Tunnel graben und Gegner umgehen, Kettenexplosionen, verschiedene Helden, die durch das zerstörbare Gelände alle brauchbar bleiben.
- **Kritik am Vorbild:** steile Schwierigkeit, unklare Tode im Explosions-Chaos, Friendly Fire, Pech mit schwachen Zufallshelden, Wiederholung.
- **Touch-Steuerung:** Stick, der unter dem Daumen erscheint, mit großer Totzone. Rechts große Aktionsbuttons. Steuerelemente dürfen die Spielfigur nicht verdecken.
- **Daraus umgesetzt:**
  - Gegner zeigen „!“, bevor sie schießen, und haben gut sichtbare, langsame Kugeln.
  - Eigene Explosionen schaden nicht (sie schubsen nur, das erlaubt Raketensprünge).
  - Modus „Leicht“ mit 3 Treffern pro Held.
  - Eigene Idee: ein sichtbarer Trupp. Der Spieler tauscht Helden selbst per Tipp, statt einen Zufallswechsel zu bekommen.
- Quellen: Wikipedia „Broforce“, Reviews von PC Gamer, Destructoid, Game Informer, The Skinny und We Got This Covered; Game Developer „Mikey Shorts: optimizing controls for mobile platformers“ und „Virtual dual-stick usability“; Apple HIG „Game controls“.

## Technik

- Welt-Canvas mit 200 px logischer Höhe, Breite nach Seitenverhältnis, `image-rendering: pixelated`. Zweites Canvas in voller Auflösung für Oberfläche und Texte.
- Kacheln je 8 px. Typen: Erde (3 TP), Ziegel (6), Stahl (unzerstörbar), Holzkiste (2, kann Spezial-Munition fallen lassen), Holzbrücke (2). Hintergrund-Kacheln für Bunker und gegrabene Tunnel. Kachel-Atlas wird per Code erzeugt.
- Feste Physik-Schrittweite von 1/120 s, achsengetrennte Kachel-Kollision, Wandklettern (gegen die Wand drücken), Wandsprung, Coyote-Zeit, Sprungpuffer, variable Sprunghöhe.
- Levels werden prozedural aus Abschnitten gebaut: flach, Stufe, Grube, Brücke, Bunker, Turm, Hügel, Fässer, Kisten, Geheimkammer (rotes X), Checkpoint, Ziel. Länge 150 + 28 × Einsatz Kacheln.
- Steuerung:
  - Pointer Events mit Multi-Touch. Der Stick erscheint links unter dem Daumen; Stick nach oben = springen.
  - Rechts FEUER, SPRUNG und SPEZIAL; der Daumen kann zwischen den Buttons gleiten. Tausch per Tipp auf ein Porträt.
  - Tastatur: Pfeile/WASD, Leertaste, J/X, K/C, Q, P.
- Sound per WebAudio-Synth nach dem ersten Tap.
- `localStorage` (`krawallkommando.v1`, mit try/catch) speichert Rekord, besten Einsatz, Befreite gesamt und Modus.

## Release 1 (fertig)

- **6 Helden:**
  - Donner: Sturmgewehr, Spezial Granate
  - Hagel: Schrotflinte, Spezial Luftschlag
  - Volt: Kettenblitz, Spezial Gewitter
  - Mörser-Marta: Raketenwerfer, Spezial Raketenfächer; frei ab 5 Befreiten
  - Sirra: zurückkehrende Sägescheibe, Spezial Scheibenwirbel; frei ab 12
  - Granit: Felsfaust, Spezial Bodenstampfer; frei ab 20
- **3 Gegner:**
  - Soldat: 3er-Salven
  - Schwerer: MG-Salven, 7 TP, ab Einsatz 2
  - Bomber: rennt auf dich zu und explodiert
- **Gegner-KI:** Patrouille, „!“-Warnung, Alarm für Gegner in der Nähe, Sichtlinie, schießt nur, wenn er auf dem Bildschirm ist.
- **Spielwelt:** Explosive Fässer mit Kettenreaktion, Käfige, Spezial-Munition aus Kisten.
- **Fortschritt:** Checkpoint, Ziel-Flagge mit Heli-Abholung, Auswertung mit Zeitbonus, Kettenbonus für mehrere Abschüsse hintereinander.
- **3 Kulissen im Wechsel:** Dschungel, Wüstenbasis, Nachtangriff.
- **Ablauf:** Titel mit Truppübersicht und Freischalt-Hinweisen, Pause, Game Over mit Rekord und Revanche.

## Release 2 (geplant)

- Boss am Ende jedes 3. Einsatzes (Panzer, Kampfhubschrauber, Bunker-Kanone)
- Neue Gegner: Schildträger, Hunde, Raketenschütze, Scharfschütze
- Einstürzende Bauten (Kacheln ohne Halt fallen), Gas-Kanister, Minen, Leitern
- Fahrzeuge zum Kapern (Jeep, Mech)
- 2 weitere Helden (Flammenwerfer, Hammer-Held mit Blitzsprung)

## Release 3 (geplant)

- 2-Spieler-Koop an einem iPad
- Kampagnen-Karte mit Gebieten und Endboss
- Tagesmission mit Seed aus dem Datum, Helden-Erfolge
