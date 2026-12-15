# Strichsturm

Strichfiguren-Brawler fürs iPad: allein gegen 1–3 KI-Gegner auf schwebenden Plattformen. Waffenkisten fallen vom Himmel, wer zuletzt steht, holt die Runde, der Führende trägt die Krone und wird von der KI bevorzugt gejagt.

- Artifact: https://claude.ai/artifact/HpSRSPpgg2icFngMpAJyhR
- Quelle: `games/strichsturm/index.html`
- Genre: Kampf · 1 Spieler (gegen KI)
- Version: 1.0

## Spielkonzept (aus den Rückfragen)

- **Ziel:** Last Man Standing pro Runde, Match bis 3/5/7 Rundensiege (Standard 5). Krone über dem Kopf des alleinigen Führenden.
- **Spieler:** 1 Spieler gegen 1–3 KI-Gegner (Leicht/Normal/Schwer).
- **Steuerung:** linke Bildschirmhälfte = schwebender Stick (laufen, zielen, nach unten = durch dünne Plattformen fallen), rechts zwei große Tasten: Springen (Doppelsprung) und Angriff. Zielhilfe für Schusswaffen. Tastatur zum Testen: A/D/W/S, Leertaste, J.
- **Optik:** dunkler Nachthimmel mit Mond und Hügeln, leuchtende Strichfiguren (Türkis = Du, Koralle, Limette, Violett) mit Visier-Kopf und flatterndem Schal, Farbspritzer-Partikel, Ragdoll beim Tod.
- **Umfang R1 (groß):** 8 Arenen mit Gefahren, 8 Waffen, bewegliche Plattformen.
- Eigenständige Figuren, Namen und Grafik; nur die Genre-Mechanik (Plattform-Brawler mit Waffen-Drops) ist übernommen.

## Recherche

1. Kernschleife: kurze Runden, Letzter gewinnt, sofort nächste Arena – Spaß aus Physik-Chaos ([PC Gamer – Gang Beasts](https://pcgamer.com/gang-beasts-review), [Steam](https://store.steampowered.com/app/674940)).
2. MVP-Mechaniken: zufällige Waffen-Drops, schlaffe Ragdolls, interaktive Arenen mit Abgründen ([TrueAchievements](https://www.trueachievements.com/game/Stick-Fight-The-Game/reviews)).
3. Touch: schwebender Stick links, wenige große Tasten, Präzision nicht erzwingen → Zielhilfe ([Apple HIG Game Controls](https://developer.apple.com/design/human-interface-guidelines/game-controls.md), [Mikey Shorts Fallstudie](https://gamedeveloper.com/design/mikey-shorts-a-case-study-of-optimizing-controls-for-mobile-platformers)).
4. Ärgernisse im Genre: Bugs, kein Tutorial, wenig Abwechslung ([Nintendo World Report](https://www.nintendoworldreport.com/review/56733), [Vaporlens](https://vaporlens.app/app/674940/stick_fight_the_game)) → Hilfe-Einblendung beim ersten Spiel, 8 Arenen, 8 Waffen.
5. Eigene Idee: „Sturmzeichen“ (zufälliger Rundenmodifikator) und Kronenjagd der KI.

## Release 1.0 (fertig)

- **Arenen (8):** Klippenbrücke (Abgrund), Glutgrube (Lava + fahrende Plattform), Aufzugsturm (2 Aufzüge), Blocksturz (fallende Blöcke mit Warnstreifen, werden kurz zu Plattformen), Sägewerk (3 wandernde Sägen, 34 Schaden), Sturmgipfel (Sturmböen ±1500 px/s² mit Vorwarnung), Bröselinseln (Inseln zerbröseln nach 2,4 s Belastung, wachsen nach 4,5 s nach), Schwebedeck (bewegliche Plattformen über dem Abgrund). Zufällige Reihenfolge, nie zweimal hintereinander.
- **Waffen (8 + Faust):** Faust (8 Schaden, starker Rückstoß), Pistole (10 Schuss, 13), Schrotflinte (5×, 7 Kugeln à 8, Rückstoß auf den Schützen), Maschinengewehr (34, Dauerfeuer), Schwert (14 Hiebe, 30, lenkt Kugeln zurück), Granaten (3, Abprall, Explosion), Raketenwerfer (3, Explosion beim Aufprall), Blitzstab (4, Strahl, 48), Stoßkanone (5, Kegel-Schockwelle, kaum Schaden, schleudert weit). Leere Waffen werden als Wurfgeschoss weggeworfen. Kisten schweben am Ballon herab (alle 3–6 s, max. 4).
- **Kampf:** 100 LP, Rückstoß + Feder-Wackeln, Treffer-Stopp, Bildschirmwackeln, Tod durch LP, Absturz oder Lava → Ragdoll (Verlet). Nach 50 s „Sturm“: alle verlieren 6 LP/s.
- **Sturmzeichen (45 % der Runden):** Mondschwerkraft, Waffenregen, Glaskinn (×1,6 Schaden), Rückstoß ×2.
- **KI:** wählt Ziel (Kronenträger, Spieler, letzter Angreifer bevorzugt), holt Waffen, hält Waffen-Distanz, springt über Lücken/Wände, Doppelsprung zur Rettung, weicht Sägen, Blöcken und Bröselinseln aus, gegen Wind. Stärke steuert Reaktionszeit, Zielfehler und Angriffstakt.
- **Menüs:** Titel mit Live-Demo im Hintergrund, Gegnerzahl/Stärke/Siegziel, Pause (II), Rundenbanner, Endbildschirm mit Revanche.
- **Kantenhilfe:** Landung zählt bis 8 px neben der Kante.

## Technik

- Eine HTML-Datei, Canvas 2D, Welt 1600×900 skaliert mit Letterbox, Hintergrund vorgerendert, DPR ≤ 2.
- Physik mit 2 Teilschritten pro Frame, Pools für Projektile (160), Partikel (500), Gegenstände, Strahlen, Blöcke, Explosionen; Ragdolls max. 6.
- Sound per WebAudio (synthetisiert), pausiert bei `visibilitychange`.
- Speicher: `localStorage` `nygames.strichsturm.v1` (`v`, Einstellungen, Matches, Kronen, Runden, Hilfe gesehen).
- Test-Hooks: `window.__G`, `__step`, `__startRound`.

## Release 2 (geplant)

- 2–4 Spieler an einem iPad (je Ecke eigene Steuerung), freie Plätze per KI
- Weitere Arenen (Förderband, Teleporter, zerstörbare Wände)
- Weitere Waffen (Bumerang, Schlangenwerfer, Bärenfalle)

## Release 3 (geplant)

- Freischaltbare Schals/Hüte und Farben
- Statistik pro Waffe, Turniermodus mit Siegerehrung
- Arena-Auswahl und eigene Waffen-Mischung
