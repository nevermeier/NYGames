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

## Release 3 (geplant)

- Upgrades zwischen den Wellen, freischaltbare Stile (z. B. Capoeira, Karate), Herausforderungen
- 2-Spieler-Modus (gegenüber an einem iPad oder zwei iPads), Feinschliff und Balancing

## Release 4 (geplant)

- Story-Modus „Weg der Neonfaust“: Karte mit 12 Stationen über alle Arenen, kurze Dialogtafeln vor den Bossen, eigene Siegbedingungen je Station (z. B. „nur Würfe“, „überlebe 60 s“, „besiege den Meister ohne Super“)
- Trainings-Dojo: Bewegungsliste je Stil, Kombo-Aufgaben mit Anzeige der Eingaben, Trainingspuppe mit einstellbarem Verhalten (stehen, blocken, angreifen)
- Tägliche Herausforderung: jeden Tag dieselbe zufällige Wellenfolge für alle (Seed aus dem Datum), eigener Tagesrekord
- Kämpfer-Garderobe: Farben, Stirnbänder, Gürtel, Siegerposen und Treffer-Effekte, freigeschaltet durch Erfolge
- Erfolge (z. B. „100er-Kombo“, „Boss ohne Treffer“, „5 Konter in einer Welle“) mit Übersichtsseite
- Dynamische Musik per WebAudio: eigener Loop je Arena, wird bei Bossen und hoher Kombo intensiver
- Bedienung: Linkshänder-Layout, einstellbare Button-Größe und -Transparenz, Schwierigkeitsstufen (Leicht/Normal/Meister)
