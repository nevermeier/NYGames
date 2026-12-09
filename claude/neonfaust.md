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

## Release 2 (geplant)

- Mehr Gegnertypen (Schildträger, Speerkämpfer, Bogenschützen), echte Bosse mit eigenen Mustern
- Waffen zum Aufheben (Bo-Stab, Nunchaku, Schwert), Würfe für alle Stile, Konter-Fenster
- Arena-Wechsel (Dojo, Bambuswald, Hafen), Hindernisse

## Release 3 (geplant)

- Upgrades zwischen den Wellen, freischaltbare Stile (z. B. Capoeira, Karate), Herausforderungen
- 2-Spieler-Modus (gegenüber an einem iPad oder zwei iPads), Feinschliff und Balancing
