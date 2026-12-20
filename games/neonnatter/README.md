# Neonnatter

Schlangen-Arena-Spiel im Neon-Look, iPad quer, 1 Spieler gegen KI-Schlangen. Vorbild für die Mechanik: Slither.io (Name, Figuren und Grafik sind eigen).

- Artifact: https://claude.ai/artifact/JQtpVA2trXoYo38tJjAQDt
- Quelle: `games/neonnatter/index.html` (eine eigenständige HTML-Datei)
- Version: 8.0 (Stand der Spielebibliothek, 13 Updates)

## Entscheidungen

- Spieler: allein gegen 14 KI-Schlangen
- Optik: Neon-Leuchten auf dunkler Arena mit Gitter, pinker Leuchtrand
- Steuerung: schwebender Joystick (erscheint unter dem linken Daumen), Boost mit dem rechten Daumen (ganze rechte Hälfte); Tastatur (Pfeile/A-D, Leertaste) und Maus als Alternative

## Recherche (nur Mechaniken übernommen)

- Kernschleife: Futter fressen, wachsen, andere abschneiden; Kopf in fremden Körper = Tod, Körper zerfällt zu Futter
- Boost kostet Masse und hinterlässt eine Futterspur; Einkreisen und Abschneiden als Taktiken
- Feste Joysticks in der Ecke gelten als fummelig und schlecht für enge Kurven → schwebender Joystick
- Live-Bestenliste als Motivation; Kritik an Trägheit und Lag → direkte Lenkung, lokal ohne Netz
- Eigene Idee: Krone für die längste KI-Schlange, Kopfgeld (+500) und größere Futterwolke, wenn man sie erledigt
- Quellen: [iMore Tipps](https://www.imore.com/slitherio-tips-tricks-and-cheats), [Boost-Guide](https://iogameguide.pages.dev/guides/slither-io-boost), [Game Developer Analyse](https://gamedeveloper.com/design/what-can-teach-us-slither-io-about-game-design-and-what-would-i-change-), [Pocket Gamer Kritik](https://www.pocketgamer.com/slither-io/7-reasons-why-slither-io-sucks), [Pocket Gamer Steuerung](https://www.pocketgamer.com/slither-io/which-control-scheme-is-the-best-in-slither-io), [148Apps Steuerung](https://www.148apps.com/news/which-of-the-three-slitherio-control-schemes-is-best/), [AlternativeTo](https://alternativeto.net/software/slither-io/)

## Technik

- Canvas 2D, Arena-Radius 2800, Kamera zoomt mit wachsender Schlange heraus
- Schlangenkörper als Punktpfad (Abstand 8), gezeichnet als Leuchtstrich mit Streifen; Kollision über Raster (Zellen 80)
- KI: Futtersuche (Wert/Abstand, bevorzugt voraus), Jagd auf kleinere Schlangen (vor den Kopf schneiden), Ausweichen per Strahlen-Vorausschau, Randmeidung
- Pointer Events mit Multi-Touch, `requestAnimationFrame` mit gedeckelter Delta-Zeit, Pause bei `visibilitychange`
- WebAudio-Töne nach erstem Tap; Rekord und Farbe in `localStorage` (`neonnatter.v1`, mit try/catch)

## Release 1 (fertig)

- Arena mit 14 KI-Schlangen (4 große zum Start), Nachrücken nach 2–4,5 s
- Futter, Magnet-Sog, Boost mit Massenverlust, Tod an Rand oder fremdem Körper, Zerfall zu Futter
- Krone + Kopfgeld, Meldungen bei erledigten Schlangen
- HUD: Länge, erledigt, Bestenliste (Top 8 + eigener Platz), Minikarte, Boost-Knopf, Pause
- Titel mit 8 Farben und Rekord, Game-over mit Länge/erledigt/bestem Platz/Zeit, Nochmal

## Release 1.5 (fertig): Wachstum ohne Grenze + Entwicklungen

- Kein Größenlimit: Dicke `8 + 6·ln(1 + m/12)`, Länge linear bis Masse 600, danach `m^0.85`; Kamera zoomt weiter heraus; Arena wächst mit der Spielerlänge (ab Länge 2500, max. 150 Einheiten/s), Futtermenge wächst mit der Fläche (max. 4500)
- Kollisionsraster mit dynamischer Suchweite für sehr dicke Schlangen
- Entwicklungen (Liste `EVOS` im Code, weitere Stufen einfach anhängen); gelten auch für KI-Schlangen, Stufe geht beim Boosten nicht verloren:
  - Stufe 0 Glühwurm (Start)
  - Stufe 1 Leuchtnatter ab Länge 1000: Flossen, Futter-Sog +50 %
  - Stufe 2 Blitzviper ab 3000: Hörner, Blitze, Boost kostet die Hälfte
  - Stufe 3 Sternendrache ab 8000: Flügel, Goldrand, Sternfunkeln, Drachenpanzer (übersteht alle 15 s einen Zusammenstoß oder den Rand, 1,5 s unverwundbar; goldener Ring = bereit)
- HUD mit Stufe und Fortschrittsbalken, Entwicklungs-Meldung mit Fanfare und Lichtring; Titel zeigt die Kette (unbekannte Stufen als ???), Game-over zeigt erreichte Stufe; beste Stufe in `localStorage`
## Release 1.6 (fertig): 10 Drachenformen + Finale

- `EVOS` hat jetzt 10 Stufen (0–9). Jede Stufe hat Formmerkmale (`l`: fins, horns, bolts, wings, wings4, stars, spikes, flames, heads, aura, rays, galaxy), eine Randfarbe (`rim`) und Werte, die von der vorigen Stufe geerbt werden (`sog`, `boost`, `shield`, `food`):
  - 0 Glühwurm (0) · 1 Leuchtnatter (1000): Sog ×1,5 · 2 Blitzviper (3000): Boost ½ · 3 Sternendrache (8000): Panzer alle 15 s
  - 4 Kristallwyrm (14000): Kristallzacken, natürliches Futter ×1,25
  - 5 Flammenlindwurm (22000): Feuerschweif, Boost ¼
  - 6 Sturmhydra (32000): drei Köpfe, Panzer alle 10 s
  - 7 Schattendrache (45000): Schattenaura, 4 Flügel, Sog ×2,2
  - 8 Sonnendrache (60000): Sonnenkranz, Futter ×1,5
  - 9 Weltendrache (80000): Galaxie-Körper (Regenbogen), drei Köpfe, Panzer alle 6 s, Futter ×2
- Futter-Bonus gilt nur für natürliche Lichtpunkte (keine Boost-Spur-Schleife)
- Wachstum bleibt unbegrenzt. Mit Stufe 9 startet das **Finale**: 2 Minuten Countdown (HUD oben mittig, letzte 10 s pink pulsierend mit Ticks), man wächst weiter; danach Sieg-Bildschirm „Weltendrache!“. Tod im Finale = normales Game over
- Entwicklung: Zeitlupe 0,6 s, Lichtblitz in der Randfarbe, doppelter Lichtring, „NEU!“ bei erstmals erreichter Form, Fanfare steigt mit der Stufe
- Ab Stufe 4 spawnen gelegentlich Riesen-KI (20–50 % der Spielermasse, max. 3500 Masse) mit hohen Formen als Beute
- Drachenbuch (Titel): alle 10 Formen als animierte Vorschau in der eigenen Farbe, unbekannte als Silhouette, Schwellen und Perks
- `localStorage`: neues Feld `wins` (Finale geschafft), Titel zeigt entdeckte Formen x/10
- Test-Zugang `window.__nn` (player, state, finalT, EVOS) für den Smoke-Test

## Release 1.7 (fertig): Sechs Schlangenarten

- Tabelle `LINES` (je Art `name`, `tag`, `col`, `evos` mit 10 Stufen); gemeinsame Schwellen `AT` (Masse 0/100/300/800/1400/2200/3200/4500/6000/8000). `EV(s)` liefert die aktuelle Stufe einer Schlange (`s.L` = Art). Neue Werte: `speed`, `turn`, `loot` (Anteil der Beute sofort als Masse beim Erledigen); `gal` = Farbverlauf der Endform
- Arten und Schwerpunkt:
  - **Drache** (Panzer & Flügel): unverändert, Glühwurm → Weltendrache
  - **Gift** (Jäger, bis +60 % Beute): Giftlarve, Sumpfnatter, Säurezahn, Nebelkobra, Dornotter, Giftbasilisk, Pestwyrm, Nachtschattenkobra, Toxinhydra, Giftkaiserin – Giftzähne, Tropfen, Kobraschild
  - **Sand** (Flitzer, bis +30 % Tempo, 30 % schärfer lenken): Sandwurm, Dünenotter, Klapperviper, Hornotter, Skarabäusnatter, Sturmläufer, Sonnenotter, Wüstenkönig, Glutsandwyrm, Sandsturmtitan – Klapperschwanz, Staub, Nackenkamm, Platten
  - **Meer** (Sammler, Sog bis ×3): Wasserwurm, Riffnatter, Quallennatter, Tiefseeaal, Korallenschlange, Krakennatter, Sturmflutviper, Abgrunddrache, Gezeitenhydra, Leviathan – Blasen, Leuchtköder, Fangarme
  - **Ranke** (Wachstum, Lichtpunkte bis ×2,6): Keimling, Rankennatter, Dornranke, Blütenviper, Mooswyrm, Lianenpython, Mondblütennatter, Hainwächter, Ewigdorn, Weltenbaumschlange – Blätter, Blüten, Dornen
  - **Techno** (Panzer bis alle 5 s, Boost bis 20 %): Bitwurm, Pixelnatter, Servoviper, Chromotter, Laserkobra, Turbowurm, Drohnenhydra, Plasmadrache, Quantenwyrm, Omega-Mech – LED-Leiste, Antennen, Visier, Düsen
- Neue Zeichenmerkmale: fangs, hood, drips, rattle, plates, dust, crest, bubbles, lure, tentacles, leaves, flowers, lights, antenna, visor
- Titel: Artenwahl (6 Knöpfe mit Schwerpunkt und bester Stufe), Hinweistext gekürzt; KI-Schlangen bekommen zufällige Arten
- Schlangenbuch (vorher Drachenbuch) mit Reitern je Art; Finale und Siegbildschirm nennen die Endform der gewählten Art
- `localStorage`: neue Felder `type` (gewählte Art) und `st` (beste Stufe je Art); alte Stände übernehmen `stage` als Drachen-Stufe

## Release 1.8 (fertig): Neue Schlangen-Grafik, Hintergrund, Spielgefühl

- **Zeichen-Engine neu** (`samples`, `band`, `drawSnake`, `drawHead`, `wing`): Körper als verjüngte Fläche aus Stützpunkten (Abstand ≈ r·0,5–0,65) mit Röhren-Schattierung (dunkler Rand, Grundfarbe, Glanzstreifen), Schwanz läuft je Art unterschiedlich spitz aus (`SHAPE`: ts/te); kurze Startkörper verjüngen sich weniger
- **Arttypische Grundmuster**, die mit der Stufe deutlicher werden (Stufe 0 blass, ab 2 voll): Drache Schuppen + Rückenkamm, Gift Warnringe (ab 2 gelb gerändert, ab 4 Punkte), Sand Rautenmuster (ab 3 Seitenflecken), Meer Seitenlinie, Leuchtpunkte und Flossensaum, Ranke gedrehte Rinde mit Knoten, Techno Gliedersegmente mit Nieten
- **Köpfe je Art**: Drache lange Schnauze mit Nüstern, Brauen (ab 2), Schlitzaugen (ab 3), Barteln (ab 5); Gift dreieckiger Vipernkopf mit Pfeilzeichnung und züngelnder Zunge; Sand runder Kopf mit Grubenorganen und Zunge; Meer Aalkopf mit Kiemen (ab 2); Ranke Knospenkopf mit Blattkappe, Blütenkranz (ab 3); Techno kantiger Kopf mit LED-Augen
- **Schwanzenden**: Drachenspitze (ab 3), Klapper, Ruderschwanz (Meer), Rankenlocke, Düse (Techno, glüht beim Boost)
- **Flügel je Art**: Fledermausflügel mit Fingerknochen (Drache), Federflügel (Sand), Mantaflosse mit Strahlen (Meer), Blattflügel mit Adern (Ranke), kantige Plasmaflügel (Techno); Hörner geschwungen, Ranke mit Geweihzacken, Sand als Augenhörnchen
- **Detailstufen (LOD)** nach Bildschirmgröße: kleine/ferne Schlangen ohne Feinheiten; Schlangen außerhalb des Bildes werden nicht gezeichnet
- **Hintergrund**: dunkelblaue Arena mit feinen Waben (nur im Sichtbereich gezeichnet, blendet beim Herauszoomen aus), Nebelwolken als eine vorgerenderte Textur, dunkler Randsaum, Rand mit Leuchtband und wandernden Lichtern, Sternenfeld mit Parallaxe außerhalb der Arena, Vignette per CSS
- **Spielgefühl**: Kamera schaut in Fahrtrichtung voraus und zoomt beim Boost leicht heraus; Richtungspfeil vor dem Kopf beim Lenken; 2,5 s Startschutz als Schutzblase (Unverwundbarkeit allgemein als Blase statt Flackern); Panzer-bereit-Ring gestrichelt und rotierend; Krone ohne teures shadowBlur; Namen nur bei ausreichendem Zoom

## Release 1.9 (fertig): Fähigkeiten wachsen mit, mehr Körperdetails, schnelleres Wachstum

- **Grundfähigkeiten je Stufe** (`GROW`, zusätzlich zum Art-Vorteil, zweiter Durchgang nach dem Erben): Tempo +1,2 %, Wendigkeit +2 %, Futter-Sog +5 %, Wachstum (natürliche Lichtpunkte) +8 %, Boost-Kosten −2,5 % je Stufe
- **Sichtbar**: Karte „Fähigkeiten verbessert“ unten mittig bei jeder Entwicklung (Balken alt grün → neu gelb, Zuwachs in %, 4,2 s); Pause zeigt alle Fähigkeiten der aktuellen Form (`ABIL`, `abilRows`); gestrichelter Ring um den Spielerkopf zeigt die Sog-Reichweite; Hinweis im Schlangenbuch
- **Schneller größer**: Dicke `rad = 8 + 6,6·ln(1 + m/11)`, je Stufe zusätzlich +3,5 % (`radOf`), Dicke passt sich schneller an (dt·4); Länge `m<600: 50 + 3,8·m`, sonst `2330 + 3,8·(m−600)^0,86`; natürliche Lichtpunkte ×1,25 für alle
- **Mehr Körperdetails**: Drache mit laufenden Beinen und Krallen (ab 2: ein Paar, ab 4: zwei, ab 7: drei), Mähne am Hals (ab 5, ab 8 golden), Randschuppen (ab 3), helle Bauchwinkel (ab 4), Leuchtkristalle auf dem Rücken (ab 6); Gift: Randschuppen (ab 5), leuchtende Giftdrüsen (ab 3); Sand: Randschuppen (ab 2); Ranke: Moosflecken (ab 4); Techno: leuchtende Kernleitung (ab 5); alle Arten ab Stufe 4: Energiepuls läuft vom Kopf zum Schwanz, schneller je Stufe

## Release 2.0 (fertig): Spezialfähigkeiten + vier neue Arten

- **Spezialfähigkeit je Art** (Tabelle `AB`, Funktion `useAb`): runder Knopf über dem Boost (100 px, Abklingring, pulsiert und klingt, wenn bereit); Tastatur E oder Umschalt. Jede Stufe: +10 % Kraft (Reichweite/Dauer), −3,5 % Abklingzeit; neue Zeile „Spezialkraft“ in der Fähigkeitenkarte
  - Drache **Feueratem** (9 s, 1,3 s Dauer): Kegel verbrennt fremde Körper zu Futter (Spieler nimmt halben Schaden, nie unter Masse 10)
  - Gift **Giftwolke** (10 s): Wolke 4,5 s, bremst auf 55 %, saugt Masse ab (60 % an den Verursacher)
  - Sand **Sandsturm** (8 s, 2,2 s): Tempo ×1,55 ohne Boost-Kosten, Sog ×1,6
  - Meer **Strudel** (9 s, 2,6 s): zieht Lichtpunkte im Umkreis 320 + 3·r schnell heran
  - Ranke **Dornenwand** (12 s): Körperspur wird für 4,5 s+ zur tödlichen Hecke (Kills zählen für den Verursacher)
  - Techno **Laserschnitt** (9 s): Strahl schneidet Gegner ab dem Treffpunkt ab, Rest wird Futter; Kopftreffer erledigt
  - Frost **Frostnova** (11 s): Eiswelle friert Gegner im Umkreis ein (Tempo 22 %, kaum lenkbar; Spieler nur 0,9 s)
  - Glut **Lavasprint** (10 s, 1,4 s): Tempo ×1,9, tödliche Lavaspur (3,2 s)
  - Krabbler **Sprungbiss** (6 s): Satz nach vorn, beißt 16 % Masse am Landepunkt ab
  - Geist **Phasengang** (12 s, 2,4 s): durch Körper gleiten, Jäger-KI ignoriert dich
- KI nutzt Fähigkeiten ab Stufe 1 (nicht Dornenwand und Laser); Zustände sichtbar (gefroren eisblau, vergiftet grün, brennt orange)
- **Neue Arten** (je 10 Stufen, gleiche Schwellen):
  - **Frost** (Eisdrache, Panzer & Wendigkeit): Frostwurm … Ewigfrostdrache – Eisfacetten, Eiszapfen-Kamm, Kristallflügel, Schneeflocken, Polarlicht
  - **Glut** (Lavadrache, Turbo): Glutwurm … Weltenbrand – Basaltkörper mit glühenden Lavarissen, Funken, Feuerschweif
  - **Krabbler** (Tausendfüßler, Wendigkeit & Beute): Larvling … Krabbelkaiser – runde Segmente, Beinpaar je Segment, Fühler, Beißzangen, Leuchtsegmente, Insektenflügel, Schwanzstachel
  - **Geist** (Phantom, Sog & Wachstum): Irrlicht … Ewiges Phantom – halbdurchsichtig, Schleier, Nebelfetzen, kreisende Seelenlichter, leuchtende Augen
- Drachen-Arten (Drache, Frost, Glut, `DRG`) teilen Beine, Mähne, Schuppen, Bauchwinkel, Kristalle und Schwanzspitze; neue Flügelstile `crystal` und `bug`
- Titel: 10 Arten in 5×2-Raster mit Fähigkeit, „NEU“-Schild für noch nicht gespielte Arten (`save.tried`); Startmeldung erklärt die Fähigkeit; Schlangenbuch und Pause beschreiben sie; Kamerawackeln bei Laser, Nova, Biss

## Release 2.1 (fertig): KI-Persönlichkeiten + Power-ups

- **KI-Persönlichkeiten** (Tabelle `PERS`, Feld `s.pk`, Verhalten in `ai()`); Symbol vor dem Namen in der Arena und in der Bestenliste:
  - 🎯 **Jäger** (25 %, große Bots 40 %): jagt Schlangen bis 1,7× eigener Masse im Umkreis 460 + 5·r, zielt weit voraus (130 + 4·r), boostet oft, denkt schneller
  - 🍀 **Sammler** (35 %): kämpft nie, sucht Futter im größeren Umkreis (650), holt sich gezielt Power-ups
  - ⭕ **Einkreiser** (20 %): umkreist kleinere Schlangen (bis 1,25×) in enger Spirale (`s.cw` = Drehrichtung)
  - 💨 **Feigling** (20 %): flieht vor Schlangen ab 1,15× seiner Masse, boostet bei Nähe
- **Power-ups** (Tabelle `PU`, Kugeln `pups`, Timer `s.pu[0..4]`): 5 + bis 2 zusätzliche bei größerer Arena (max. 12), erscheinen nach und nach, leben 45 s; gelten für Spieler und KI
  - 🧲 Magnet 10 s (Sog ×3) · 🛡️ Schild 6 s (unverwundbar) · ⭐ Doppelfutter 12 s (jeder Lichtpunkt ×2) · 🚀 Turbo 10 s (Boost kostenlos) · 🔋 Energie 12 s (Spezialfähigkeit sofort bereit, lädt doppelt)
- Anzeige: Chips mit Restzeit-Balken links unter der Minikarte, farbige Zeitbögen um den Kopf (auch bei KI), Power-ups als Quadrate auf der Minikarte; Aufheben mit Lichtring, Ton und Meldung („NEU!“ beim ersten Mal)
- Game over nennt, wer dich erwischt hat (z. B. „erwischt von 🎯 Flackerfred (Jäger)“) oder „am Rand zerplatzt“
- Legende (Gegner + Power-ups) in Pause und Schlangenbuch; Overlays scrollen, wenn sie höher als der Bildschirm sind
- `localStorage`: `puN` (gesammelte Power-ups), `pus` (schon gefundene Arten)

## Release 3.0 und 4.0 (live, Doku unvollständig)

Diese Releases wurden aus der Spielebibliothek gebaut und veröffentlicht, der Code kam aber nicht ins Repo. Am 11.12.2026 aus dem Live-Artifact übernommen; Details laut Bibliothek:

- 3.0: Erfolge, Ruhmeshalle, Kopfschmuck, neue Muster, 15 Power-up-Kombos, Zoom-Kamera
- 4.0: Wetterzonen mit Nebel, Sturm und Blitzen, Fusionen zu 45 Hybridformen

## Release 5.0 bis 8.0 (live, Doku unvollständig)

Übernommen am 20.12.2026 aus der Live-Fassung des Artifacts; die Releases ab 5.0 lagen nur live und kamen ohne eigene Release-Doku ins Repo. Angaben laut Spielebibliothek.

- 5.0 (2026-12-11): 24 Megaformen, Farb-Werkstatt für eigene Muster, Leuchtspur verwirrt Gegner
- 6.0 (2026-12-12): Körpertreffer halbiert Schlangen, Fressen nur Kopf an Kopf, Sippen-Beute
- 7.0 (2026-12-12): Riesensturz: Kleinere besiegen Größere am Körper, Zufallsmodus für Startwurm und Fusion
- 8.0 (2026-12-20): Attacken je Art mit Lebensleiste, Fressen nur Kleinere, KI-Schwierigkeit

## Release 2 (geplant)

- Skins/Muster zum Freischalten
- Balancing der Spezialfähigkeiten und Power-ups nach Spieltest auf dem iPad

## Release 3 (geplant)

- Modi: Zeitrennen (3 min), Überleben, 2 Spieler gegenüber
- Erfolge, Schwierigkeitsstufen, Feinschliff (Partikel, Kamera-Wackeln, Musik)
