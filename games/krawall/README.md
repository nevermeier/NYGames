# Krawallkommando

Pixel-Art-Run-and-Gun mit zerstörbarem Gelände, iPad quer, 1 Spieler. Idee des Nutzers: „Broforce“. Übernommen sind nur die Mechaniken. Figuren, Namen und Optik sind selbst erfunden. Gewünscht waren auch Marvel-Helden (zuletzt: alle aus Infinity War/Endgame). Die sind urheberrechtlich geschützt und dürfen nicht nachgebaut werden. Stattdessen gibt es einen großen eigenen Superhelden-Kader mit eigenen Namen, Kräften und Optik.

- Artifact: https://claude.ai/artifact/HWq4nzeJ8ymb1sTLSxZbyh (Slug `85bc68c4-2447-4289-a93c-ec6615a75d70`)
- Quelle: `games/krawall/index.html` (eine eigenständige HTML-Datei, keine externen Assets)

## Entscheidungen (Rückfragen)

- Spieler: 1 Spieler, seit Release 3 wahlweise 2 Spieler Koop an einem iPad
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

- Welt-Canvas mit 136 px logischer Höhe (R4; R2: 150, R1: 200, dadurch alles größer), Breite nach Seitenverhältnis. Gerendert mit 4-facher Überabtastung (`RS=4`, Positionen per `snap()` auf 1/4 Pixel), daher ruckelfreie Bewegung trotz Pixel-Optik. Zweites Canvas für Oberfläche und Texte, DPR auf 1,5 gedeckelt.
- Kacheln je 8 px: Erde (3 TP), Ziegel (6), Stahl (unzerstörbar), Holzkiste (2), Holzbrücke (2), Leiter (eigene Ebene `L.lad`, Oberkante trägt). Hintergrund-Kacheln für Bunker und Tunnel. Kachel-Atlas per Code erzeugt, seit R4 mit 16×16 Kunstpixeln je Kachel (doppelte Dichte, gezeichnet auf 8×8 Weltpixel).
- Figuren (seit R4): vorgerenderte Sprites mit 2 Kunstpixeln je Weltpixel (32×40, Trefferfeld ab Kunstpixel 10/16). `buildSpr` zeichnet Beine je Pose (`LEGS`: st, r0–r3, air, c0/c1), Rumpf mit Schattierung, Gesicht (Augen, Brauen, Nase, Ohr, Mund), Kopfstil und Waffe, danach 1 px dunklen Umriss per ImageData. Zwischenspeicher je Look-Objekt (`WeakMap`) und Schlüssel aus Pose, Arm (n/p/ch), Blickrichtung und Blinkbit. Porträts schneiden den Kopf-/Oberkörperbereich aus demselben Sprite (`getSpr`). Hunde haben eigene 2×-Sprites.
- Bildschleife: vergangene Zeit (max. 0,05 s) in gleich lange Teilschritte von höchstens 1/120 s zerlegt. Das ersetzt den alten Akkumulator und behebt das Haken. Zeitlupe skaliert dt. Aufräumen der Listen ohne neue Arrays (`compact`), Parallax-Ebenen vorgerendert, Kamera mit geglättetem Vorausblick, sperrt in der Boss-Arena.
- Bewegung: achsengetrennte Kollision, Wandklettern (auch aus dem Stand), automatisches Hochsteigen auf 1-Kachel-Stufen, Wandsprung, Coyote-Zeit, Sprungpuffer, variable Sprunghöhe, Leitern, Doppelsprung (Kobalt), Sprint-Stoß (Kralle).
- Einsturz: zerstörte Kacheln kommen in eine Warteschlange; zusammenhängende Ziegel/Holz-Gruppen ohne Erde, Stahl oder Boden darunter werden zu fallenden Blöcken, die Gegner erschlagen.
- Levels prozedural aus Abschnitten: flach, Stufe, Grube, Brücke, Bunker (nur linke Tür, rechte Wand trägt), Turm mit Leiter, Hügel, Fässer, Kisten, Minenfeld, Garage mit Fahrzeug, Geheimkammer (rotes X), Checkpoint, Boss-Arena (40 Kacheln) jeder 3. Einsatz, Ziel.
- Steuerung: Pointer Events mit Multi-Touch, `pointercancel`/`lostpointercapture` lösen Buttons. Stick links unter dem Daumen (nach oben wischen = springen, auf der Leiter klettern). Rechts FEUER, SPRUNG, SPEZIAL (im Fahrzeug: RAUS). Tastatur: Pfeile/WASD, Leertaste, J/X, K/C, Q, P, Enter.
- Sound per WebAudio-Synth nach dem ersten Tap.
- `localStorage` `krawallkommando.v1` (try/catch, fehlende Felder werden aufgefüllt): best, bestLevel, rescued, easy, lead/lead2 (Start-Held P1/P2), coop, seen (gezeigte Hinweise), bosses, known (für „NEU“-Markierung), camp (Sterne je Kampagnen-Einsatz 0–12), daily {date,best,done}, dailyLast, dailyStreak, dailyDone, ach (Erfolge), hk (Abschüsse je Held), skin (gewählte Farbe je Held), kills, road.
- Mehrspieler-Aufbau (seit R3): `players[]` statt eines Spielers; jeder Spieler hat eigenes Eingabe-Objekt (`inps[k]`), Touch-Zustand (`tch[k]`), Steuer-Layout (`ctrls[k]`) und eigenen Trupp (`P.squad`, `squad[0]` = aktiver Held). Gegner zielen per `targetOf(e)` auf den nächsten Spieler; Treffer über `playerAt`/`playerOverlap`. Geteilte Kamera folgt der Mitte, `leash()` hält beide Spieler im Bild.
- Modi: `mode` = endless / camp / daily, `startRun(mode,k)` baut Spieler und Trupps, `startLevel()` wendet Tagesmodifikator (`MOD`, `G` ist dafür `let`) und Kulisse an. Die Tagesmission erzeugt ihr Level mit festem Seed (`withSeed` ersetzt `Math.random` nur während `genLevel`).
- Test-Schnittstelle `window.__kk`: state, L, level, boss, player, players, squad, enemies, vehicles, mode, campK, save, start(l,coop), camp(k,coop), daily(coop), hero(id,k), warp(x,k), fire(on,k), spec(k), jump(k), move(d,k), toMap(), toAch(), toTitle().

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

## Release 3 (fertig)

- **2-Spieler-Koop an einem iPad** (Titel: Knopf „1 SPIELER / 2 SPIELER (KOOP)“):
  - Linke Bildschirmhälfte steuert Spieler 1 (gelb), rechte Spieler 2 (blau): je eigener Stick und eigene FEUER/SPRUNG/SPEZIAL-Knöpfe (80 % Größe).
  - Jeder hat einen eigenen Trupp (3 Helden, max. 6) und eine eigene Heldenkarte (P1 links, P2 rechts gespiegelt). Startheld je Spieler im Titel wählbar („WAHL FÜR P1/P2“).
  - Wer keine Helden mehr hat, ist „RAUS“. Der nächste befreite Gefangene holt ihn zurück; neue Helden landen beim Partner. Game Over erst, wenn beide raus sind.
  - Geteilte Kamera mit Leine, Gegner greifen den nächsten Spieler an, Bosse haben im Koop 40 % mehr Leben.
  - Tastatur Koop: P1 WASD, Leertaste, F, G, Q · P2 Pfeile, L, K, O.
- **Kampagnen-Karte** (Titel: KAMPAGNE): 4 Gebiete mit je 3 Einsätzen (3. = Boss) plus Endkampf.
  - Dschungel, Wüste, Schneebasis (neu: Schnee auf dem Boden, Tannen, Schneefall), Stadt (neu: Skyline mit Fenstern, Asphalt) und die Festung bei Nacht.
  - Bis zu 3 Sterne je Einsatz: geschafft · alle Gefangenen befreit · kein Held verloren. Einsätze werden der Reihe nach freigeschaltet und sind wiederholbar.
  - Endboss MAMMUTWERK (210 TP, 15 000 Punkte): wandelnde Festung mit Granatsalven, Raketen, MG im Nahbereich und Stampfwelle (springt hoch, dann laufen Explosionen über den Boden – drüberspringen). Ab 50 % ruft er Nachschub.
- **Tagesmission** (Titel: TAGESMISSION): jeden Tag dasselbe Level aus dem Datums-Seed (Einsatzstärke 3–7, Kulisse zufällig), fester Trupp aus allen 14 Helden (auch gesperrte zum Ausprobieren) und ein Tagesmodifikator: Mondschwerkraft, Großkaliber, Schnellfeuer oder Hundestaffel. Tagesrekord und Tagesserie (Tage in Folge geschafft) werden gespeichert.
- **Erfolge & Heldenfarben** (Titel: ERFOLGE): 14 Erfolge mit Meldung beim Freischalten (z. B. Bossjäger, Unverwundbar, Waffenbrüder, Kriegsende, Pflichtbewusst). Abschüsse werden pro Held gezählt: ab 50 die Farbe „Nacht“, ab 200 „Gold“; im Erfolge-Bildschirm Held antippen = Farbe wechseln.
- **Siegerpose**: Helden reißen beim Heli-Abflug den Arm hoch; die Auswertung zeigt die aktiven Helden jubelnd.
- **Neuer Titel**: Heldenraster, drei Modus-Knöpfe mit Fortschritt (Sterne, Rekord, Tagesmodifikator) und eine Optionszeile (Spielerzahl, Schwierigkeit, Erfolge).
- **Behoben**: Stirbt man im Bosskampf, landet der nächste Held am Arena-Eingang statt am Checkpoint (vorher sperrte die Kamera die Arena und der Held war unsichtbar). Alte Meldungen werden beim Einsatzstart geleert.

## Release 4 (fertig)

- **Grafik mit doppelter Pixeldichte**: Alle Figuren (Helden, Gegner, Gefangene, Leichen, Porträts) haben ein erkennbares Gesicht mit Augen, Pupillen, Brauen, Nase, Ohr und Mund, schattierte Kleidung, Gürtel mit Schnalle, 4 Laufbilder und einen dunklen Umriss. Waffen sind detaillierter (Magazin, Visier, Patronengurt, Zielfernrohr usw.).
- **Kacheln** mit 16×16 Details: Erde mit Steinen, Grasdecke, versetzte Steinziegel mit Licht/Schatten, Stahlplatte mit Nieten und Fase, Kiste mit Kreuzstrebe, Holzbohlen, Leiter. Risse feiner (halbe Pixel).
- **Leicht größere Darstellung**: Sichthöhe 150 → 136 Weltpixel.
- **4 neue eigene Helden** (die gewünschten Anime-/Marvel-Figuren sind geschützt und wurden nicht übernommen):
  - Klang (befreie 62): Schallwelle (Nahkampf-Kegel, schiebt weg, zerstört Holz) · Schallschrei (Schaden + 1,5 s Betäubung im Umkreis 110, bricht Ziegel/Holz/Kisten).
  - Ranke (70): Dornensamen (Schuss, 0,9 s gefesselt) · Wurzelfalle (alle Gegner im Umkreis 130 für 3 s gefesselt, Wurzeln sichtbar).
  - Splitter (78): Kristallsplitter (3 Pfeile im Fächer) · Kristallspitzen (6 Spitzen schießen nacheinander aus dem Boden).
  - Spektra (86): Prismastrahl (durchschlägt bis zu 3 Gegner) · Blendblitz (weißer Blitz, alle Gegner im Bild 2,5 s geblendet, Bosse nehmen Schaden).
- Zusätzlich: Erfolge-Raster mit 5 Spalten, Erfolg „Voller Kader“ zählt jetzt alle Helden, eigene Effekte für die neuen Kräfte (Schallringe, Wurzeln, Kristallspitzen, Prisma-Strahl, Blendung).

## Release 4.1 (fertig)

- **Fahrzeuge und Bosse in doppelter Pixeldichte**: Jeep, Kampfroboter, Panzer STAHLKOLOSS, Kampfhubschrauber HORNISSE, Bunker-Kanone und Endboss MAMMUTWERK werden einmal je Zustand (Laufbild, Mündungsfeuer, Warnblinken, Trefferblitz, Fahrer) als 2×-Sprite mit Licht-/Schattenkante und dunklem Umriss vorgerendert (`bake`, Zwischenspeicher `bakeCache`, max. 400 Einträge). Neue Details: Scheinwerfer, Rücklicht, Felgen, Kettenglieder, Nieten, Sehschlitze, Fensterreflexe.
- Der Fahrer sitzt sichtbar im Fahrzeug: sein Kopf wird aus seinem eigenen Figuren-Sprite (mit Gesicht und Farbvariante) übernommen.
- Hubschrauber-Rotor mit Bewegungsunschärfe, Kanonenrohr mit Umriss und Bändern.

## Release 5.0 (live, Doku unvollständig)

Aus der Spielebibliothek gebaut und veröffentlicht, der Code kam aber nicht ins Repo. Am 11.12.2026 aus dem Live-Artifact übernommen. Laut Bibliothek: Zielhilfe, bessere Touch-Steuerung (analoger Stick, große Knöpfe), Leuchteffekte, leichterer fester Schwierigkeitsgrad, 3 Herzen mit Regeneration.

## Geplant / Ideen


- Weitere Fahrzeuge (Boot, steuerbarer Heli)
- Koop-Kombos (z. B. Gravita + Granit), Online-Rangliste für die Tagesmission ist ohne Server nicht möglich
- Gefangenen-Rettung unter Zeitdruck, Geheimlevel in der Kampagne
