# Krawallkommando

Pixel-Art-Run-and-Gun mit zerstörbarem Gelände, iPad quer, 1 Spieler. Idee des Nutzers: „Broforce“. Übernommen sind nur die Mechaniken. Figuren, Namen und Optik sind selbst erfunden. Gewünscht waren auch Marvel-Helden (zuletzt: alle aus Infinity War/Endgame). Die sind urheberrechtlich geschützt und dürfen nicht nachgebaut werden. Stattdessen gibt es einen großen eigenen Superhelden-Kader mit eigenen Namen, Kräften und Optik.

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

- Welt-Canvas mit 150 px logischer Höhe (seit R2, vorher 200, dadurch alles größer), Breite nach Seitenverhältnis. Gerendert mit 4-facher Überabtastung (`RS=4`, Positionen per `snap()` auf 1/4 Pixel), daher ruckelfreie Bewegung trotz Pixel-Optik. Zweites Canvas für Oberfläche und Texte, DPR auf 1,5 gedeckelt.
- Kacheln je 8 px: Erde (3 TP), Ziegel (6), Stahl (unzerstörbar), Holzkiste (2), Holzbrücke (2), Leiter (eigene Ebene `L.lad`, Oberkante trägt). Hintergrund-Kacheln für Bunker und Tunnel. Kachel-Atlas per Code erzeugt.
- Bildschleife: vergangene Zeit (max. 0,05 s) in gleich lange Teilschritte von höchstens 1/120 s zerlegt. Das ersetzt den alten Akkumulator und behebt das Haken. Zeitlupe skaliert dt. Aufräumen der Listen ohne neue Arrays (`compact`), Parallax-Ebenen vorgerendert, Kamera mit geglättetem Vorausblick, sperrt in der Boss-Arena.
- Bewegung: achsengetrennte Kollision, Wandklettern (auch aus dem Stand), automatisches Hochsteigen auf 1-Kachel-Stufen, Wandsprung, Coyote-Zeit, Sprungpuffer, variable Sprunghöhe, Leitern, Doppelsprung (Kobalt), Sprint-Stoß (Kralle).
- Einsturz: zerstörte Kacheln kommen in eine Warteschlange; zusammenhängende Ziegel/Holz-Gruppen ohne Erde, Stahl oder Boden darunter werden zu fallenden Blöcken, die Gegner erschlagen.
- Levels prozedural aus Abschnitten: flach, Stufe, Grube, Brücke, Bunker (nur linke Tür, rechte Wand trägt), Turm mit Leiter, Hügel, Fässer, Kisten, Minenfeld, Garage mit Fahrzeug, Geheimkammer (rotes X), Checkpoint, Boss-Arena (40 Kacheln) jeder 3. Einsatz, Ziel.
- Steuerung: Pointer Events mit Multi-Touch, `pointercancel`/`lostpointercapture` lösen Buttons. Stick links unter dem Daumen (nach oben wischen = springen, auf der Leiter klettern). Rechts FEUER, SPRUNG, SPEZIAL (im Fahrzeug: RAUS). Tastatur: Pfeile/WASD, Leertaste, J/X, K/C, Q, P, Enter.
- Sound per WebAudio-Synth nach dem ersten Tap.
- `localStorage` `krawallkommando.v1` (try/catch, fehlende Felder werden aufgefüllt): best, bestLevel, rescued, easy, lead (Start-Held), seen (gezeigte Hinweise), bosses, known (für „NEU“-Markierung).
- Test-Schnittstelle `window.__kk`: state, L, level, boss, player, squad, enemies, vehicles, start(l), hero(id), warp(x), fire(on), spec(), jump(), move(d).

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

## Release 2 (fertig)

- **14 Helden** (Freischaltung nach Befreiten gesamt):
  - Donner, Hagel, Volt (Start)
  - Sperber (3): Bogen, Spezial Pfeilregen
  - Mörser-Marta (5)
  - Frostine (8): Eisstrahl, Spezial Frost-Nova (friert ein, gefrorene Gegner zerspringen)
  - Sirra (12)
  - Kralle (15): Klauen, Spezial Klingen-Sprint
  - Granit (20)
  - Glut (22): Flammenwerfer (setzt in Brand), Spezial Napalm-Feuerzone
  - Kobalt (30): Blaster, Spezial Zielsuch-Raketen, Doppelsprung
  - Gravita (38): Schwerkraft-Kugel (hebt an, betäubt), Spezial Schwerkraft-Senke
  - Amboss (46): Vorschlaghammer, Spezial Erdwelle
  - Wirbel (55): schnelle Fausthiebe, 1,5-fache Laufgeschwindigkeit, Spezial Tornado
- **Neue Gegner:**
  - Schildträger: blockt Kugeln, Pfeile, Eis, Scheiben und Blitze von vorn (ab Einsatz 2)
  - Hund: klein und schnell, beißt (ab Einsatz 1)
  - Raketenschütze: 0,8 s zielen, dann Rakete, die Gelände zerstört (ab Einsatz 3)
  - Scharfschütze: 1,2 s Ziellaser als Warnung, dann schneller Schuss (ab Einsatz 2)
- **Bosse** jeder 3. Einsatz mit Lebensleiste, Banner und Arena; die Ziel-Flagge ist bis zum Sieg gesperrt:
  - STAHLKOLOSS (Panzer, 75 TP): Granaten im Bogen, MG, unter 50 % Rammangriff
  - HORNISSE (Kampfhubschrauber, 75 TP): Schwebe-Beschuss, Bombenflug, tiefer Überflug; Stahlplattformen in der Arena
  - DONNERBÜCHSE (Bunker-Kanone, 110 TP): auf Ziegelturm, Granatsalven, ruft Verstärkung
  - Sieg: Zeitlupe, +5000 Punkte, +2 Spezial für den Trupp
- **Spielwelt:** einstürzende Bauten, Gas-Kanister (fliegen getroffen wie Raketen), Minen (blinken, lösen beim Betreten aus), Leitern in Türmen und Bunkern.
- **Fahrzeuge** (hineinlaufen zum Einsteigen, RAUS zum Aussteigen), eine Garage pro Einsatz:
  - Jeep (ungerade Einsätze): Bord-MG, überfährt Gegner, 30 TP
  - Mech (gerade Einsätze): bricht durch Wände, Raketen, Stampfer, 50 TP
- **Flüssiger und größer:** Figuren etwa 1,33-mal größer (150 statt 200 px Sichthöhe), Teilschritt-Physik statt Akkumulator, 4-fache Überabtastung, weniger Speicherarbeit pro Bild.
- **Neue Oberfläche:**
  - Heldenkarte mit Name, Waffe, Spezial-Punkten und Herzen (Leicht)
  - Reserve-Porträts zum Tauschen, Fahrzeug-Leiste, Fortschrittsbalken mit Boss-Markierung, Boss-Leiste
  - Button-Symbole, Stick-Schatten, roter Rand bei Treffern
  - Pause-Menü mit HILFE-Seite
  - Auswertung mit Boss-Zeile und Vorschau „NÄCHSTER EINSATZ: BOSS!“
  - Titel mit 14er-Heldenraster: antippen = Start-Held, „NEU“-Markierung, Info-Box
- **Extras:** Hinweise beim ersten Auftauchen von Gegnern, Fahrzeugen und Bossen; Abschussserien-Meldungen; Zeitlupe bei Bosssieg.

## Release 3 (geplant)

- 2-Spieler-Koop an einem iPad
- Kampagnen-Karte mit Gebieten (Dschungel, Wüste, Schneebasis, Stadt) und Endboss
- Tagesmission mit Seed aus dem Datum, Helden-Erfolge mit Farbvarianten
- Ideen: weitere Fahrzeuge (Boot, Heli zum Fliegen), Helden-Kombos im Koop, Gefangenen-Rettung unter Zeitdruck
