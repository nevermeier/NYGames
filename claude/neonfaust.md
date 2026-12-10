# Neonfaust

Stickman-Kampfspiel (Mixed Martial Arts) im Neon-Look, iPad quer, 1 Spieler gegen Wellen von KI-Gegnern.

- Artifact: https://claude.ai/artifact/AWPQWzmPgSavANSFJay2Gg
- Quelle: `games/neonfaust/index.html` (eine eigenständige HTML-Datei)

## Entscheidungen

- Spielform: Wellen-Brawler (Gegner kommen von beiden Seiten), keine Runden-Duelle
- Optik: Neon-Dark, nächtliche Dachterrassen-Arena mit Pagode, Laternen und Neonstadt
- Spieler: 1 Spieler zum Start
- Kampfstile statt nur Kung Fu: Kung Fu, Boxen, Muay Thai, Taekwondo, Judo; auch Gegner kämpfen in diesen Stilen
- Recherche-Vorbilder (nur Mechaniken, nichts übernommen): Stickman Death Fight, Stickman Kombat 2D, Stick Fight Arena, Shadow-Warrior-artige Spiele. Übernommen als Ideen: wenige große Buttons, Kombos, Super-Leiste durch Treffer, blockende/kontrende KI, Ragdoll-artige K.O.s, Items. Bewusst weggelassen: Energiesysteme, die das Spielen begrenzen.

## Technik

- Canvas 2D, logische Höhe 720, Breite je nach Seitenverhältnis; Strichmännchen aus Gelenkwinkel-Posen, interpoliert
- Pointer Events mit Multi-Touch (Laufen-Feld + 6 Buttons), Tastatur als Alternative
- `requestAnimationFrame` mit gedeckelter Delta-Zeit, Hitstop, Zeitlupe bei Super und K.O., Pause bei `visibilitychange`
- WebAudio-Synth-Sounds nach erstem Tap; Rekord und letzter Stil in `localStorage` (`neonfaust.v1`, mit try/catch)

## Release 1 (fertig)

- 5 Stile, je 3er-Schlagkombo, Tritt, Spezialtechnik mit Abklingzeit, Superattacke (Drachenwelle, Haken-Hagel, Acht Waffen, Tornado-Tritt, Erdbeben)
- Block, Sprung, Ausweichen (Boxen), Würfe (Judo, nicht blockbar)
- Wellen mit steigender Schwierigkeit, Meister-Gegner alle 5 Wellen, KI mit Angriffs-Tokens und Blocken
- Items: Heiltee, Chi-Kugel, Feuerhandschuhe, Windsandalen, Eisenhemd
- Kombo-Zähler, Punkte, Rekord, Titelbild mit Stilwahl, Pause, Game Over, Revanche

## Release 2 (fertig)

- Gegnertypen: Schildträger (Schild blockt Schläge von vorn, bricht nach 2 Tritten/Spezials/Schwerthieben; Würfe, Super und Angriffe von hinten gehen durch), Speerkämpfer (Reichweite 168), Bogenschützen (halten Abstand, schießen blockbare Pfeile, man kann drüberspringen). Freischaltung ab Welle 2/3/4.
- Bosse alle 5 Wellen, im Wechsel: Eisenbulle (Sturmangriff quer durch die Arena, danach benommen an der Wand), Schattenfuchs (Teleport hinter den Spieler + Kombo), Donnermönch (Stampfsprung mit Schockwelle oder 3 Energiekugeln). Boss-Leiste im HUD, unter 50 % Leben schneller, nach 5 Treffern am Stück kurz unverwundbar gegen Unterbrechung („Wut!“).
- Waffen zum Aufheben: Bo-Stab (Reichweite, Rundumschlag), Nunchaku (schnell), Schwert (stark, bricht Schilde); ersetzen die Schlag-Kombo, zerbrechen nach 24/30/18 Treffern.
- Würfe für alle Stile: Block halten + Schlag direkt am Gegner (nicht bei Bossen).
- Konter: Block innerhalb von 0,22 s vor dem Treffer betäubt den Angreifer, +15 Super-Leiste.
- 3 Arenen, Wechsel alle 3 Wellen: Dojo-Dach, Bambuswald, Hafen.
- Zerbrechliche Vasen/Kisten (ab Welle 2) mit Waffen oder Items.

## Release 3 (fertig)

- Upgrades nach jeder Welle: 3 Karten zur Wahl (Leben, Schaden, Tempo, Super-Ladung, Abklingzeit, Lebensraub, Kritisch, Item-Glück, Konter-Fenster).
- Freischaltbare Stile: Karate (Welle 4 erreichen), Capoeira (ersten Boss besiegen). Insgesamt 7 Stile.
- Herausforderungen pro Welle (z. B. 12er-Kombo, 2 Würfe, 2 Konter, 5 Luft-Treffer, 3 Finisher, 2 Waffentreffer, max. 3 Treffer kassieren) mit Bonus.
- 2-Spieler-Koop an einem iPad: eigene Buttons links/rechts, eigene Leisten; Wiederbeleben nach der Welle mit 40 % Leben; Gegner ×1,3 stärker/zahlreicher.
- Flüssigere Bewegung: Beschleunigung statt Sofort-Tempo, Rutschstaub, Landung mit Abfedern, Kampfhaltung mit Atmen, Lauf-Neigung, geglättete Posen und Drehungen.
- Mehr Kombos: je Stil Finisher nach PPK und PPPK, Doppeltritt (KK), Luftschläge und Sturztritt, Sprung-Abbruch nach Launcher, Jonglieren in der Luft; Kombo-Liste im Pausenmenü.
- Offen: Gegenüber-Modus / zwei iPads, Balancing auf echtem Gerät.

## Release 3.5 (fertig)

- 3 neue freischaltbare Champions (insgesamt 10):
  - Ninjutsu (3 Herausforderungen schaffen): Doppelsprung, Shuriken-Fächer, Rauchschritt-Teleport, Super „Schattenklone“ springt zwischen Gegnern.
  - Sumo (Welle 8 erreichen): 160 Leben, nur halber Rückstoß, Würfe, Tachi-Ai-Ansturm, Super „Yokozuna-Sturm“ mit Schockwelle.
  - Wing Chun (25er-Kombo schaffen): Kettenfäuste, Einzoll-Schlag, Spezial „Bong-Sau-Konter“ fängt Angriffe ab und kontert.
- Neue Kombos für alle Stile: Tritt·Schlag, Tritt·Tritt·Schlag (Finisher), Laufen+Schlag (Sturmangriff), Block+Tritt (Fußfeger).
- Kombo-Wertungen bei 10/20/30/50/75/100 Treffern mit Punkte- und Super-Bonus.
- Schwierigkeitsstufen Leicht / Normal / Meister (Gegnerstärke, Leben, Punkte-Multiplikator).
- Beste Kombo wird gespeichert, „NEU“-Marke für frisch freigeschaltete Champions, kompaktere Champion-Auswahl.

## Release 3.6 (fertig): Strecken-Modus und Startschwert

- Neuer Spielmodus „Strecke“ (neben „Wellen“): seitlich scrollende Route von START bis ZIEL-Tor.
  - Pro Strecke 4–7 Gegnerzonen („Hinterhalt!“): Die Kamera sperrt, bis alle Gegner besiegt sind. Vor dem Ziel wartet ein Boss.
  - Die Strecken werden länger, die Arena wechselt pro Strecke.
  - Vasen/Kisten und Items liegen am Weg; Laternen zeigen die Meter bis zum Ziel.
  - Ziel: Punkte- und Zeitbonus, dann Upgrade-Wahl und nächste Strecke.
  - Karte oben in der Mitte: Start, Zonen (Boss gold, erledigt grün), Ziel, Spieler, sichtbarer Ausschnitt.
  - Freischalten zählt auch über Strecken (Karate: Strecke 2, Sumo: Strecke 4); bester Strecken-Rekord wird gespeichert.
- Startwaffe: Jeder Kämpfer hat immer ein Schwert über den neuen Button „Waffe“ (Taste U / 6). Bo-Stab und Nunchaku ersetzen es bis zum Zerbrechen. Die Schlag-Kombos des Stils bleiben erhalten.
  - Waffe ×3, Waffe·Waffe·Tritt (Klingenwirbel / Stab-Heber / Nunchaku-Sturm), Waffe in der Luft (Fallschnitt).
- Größere Oberfläche: größere Leisten, Schrift und Buttons; Button-Feld mit 7 Tasten.

## Release 4 (geplant)

- Story-Modus „Weg der Neonfaust“: Karte mit 12 Stationen über alle Arenen, kurze Dialogtafeln vor den Bossen, eigene Siegbedingungen je Station (z. B. „nur Würfe“, „überlebe 60 s“, „besiege den Meister ohne Super“)
- Trainings-Dojo: Bewegungsliste je Stil, Kombo-Aufgaben mit Anzeige der Eingaben, Trainingspuppe mit einstellbarem Verhalten (stehen, blocken, angreifen)
- Tägliche Herausforderung: jeden Tag dieselbe zufällige Wellenfolge für alle (Seed aus dem Datum), eigener Tagesrekord
- Kämpfer-Garderobe: Farben, Stirnbänder, Gürtel, Siegerposen und Treffer-Effekte, freigeschaltet durch Erfolge
- Erfolge (z. B. „100er-Kombo“, „Boss ohne Treffer“, „5 Konter in einer Welle“) mit Übersichtsseite
- Dynamische Musik per WebAudio: eigener Loop je Arena, wird bei Bossen und hoher Kombo intensiver
- Bedienung: Linkshänder-Layout, einstellbare Button-Größe und -Transparenz, Schwierigkeitsstufen (Leicht/Normal/Meister)
