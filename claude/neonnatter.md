# Neonnatter

Schlangen-Arena-Spiel im Neon-Look, iPad quer, 1 Spieler gegen KI-Schlangen. Vorbild für die Mechanik: Slither.io (Name, Figuren und Grafik sind eigen).

- Artifact: https://claude.ai/artifact/JQtpVA2trXoYo38tJjAQDt
- Quelle: `games/neonnatter/index.html` (eine eigenständige HTML-Datei)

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

## Release 2 (geplant)

- KI-Charaktere: Jäger, Sammler, Einkreiser, Feigling
- Power-ups: Magnet, Geist (kurz durch Körper fahren), Schild, Doppelfutter
- Skins/Muster zum Freischalten

## Release 3 (geplant)

- Modi: Zeitrennen (3 min), Überleben, 2 Spieler gegenüber
- Erfolge, Schwierigkeitsstufen, Feinschliff (Partikel, Kamera-Wackeln, Musik)
