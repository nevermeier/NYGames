# Strichsturm

MMA-Kampfspiel mit Strichfiguren fürs iPad: allein gegen 1–3 KI-Gegner mit eigenen Kampfstilen auf schwebenden Plattformen. Du steigst vom Weißgurt zum Schwarzgurt auf und lernst dabei Boxen, Kickboxen, Muay Thai, Ringen, Judo und BJJ. Wer zuletzt steht, holt die Runde, der Führende trägt die Krone. Waffenkisten gibt es optional als Chaos-Modus.

- Artifact: https://claude.ai/artifact/HpSRSPpgg2icFngMpAJyhR
- Quelle: `games/strichsturm/index.html`
- Genre: Kampf · 1 Spieler (gegen KI)
- Version: 2.0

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
- Speicher: `localStorage` `nygames.strichsturm.v1` (`v`, Einstellungen, Matches, Kronen, Runden, Hilfe gesehen; 1.1: `coins`, `ko`, `fko`, `rw`, `hardWin`, `flaw`, `own`, `hat`, `scarf`, `newU`, `fx`, `ctl`; 2.0: `xp`, `chaos`, `helped2`). Alte Stände laden weiter.
- Test-Hooks: `window.__G`, `__step`, `__startRound`, `__save`, `__ctrl`, `__btnPos`, `__kill`, `__endMatch`, `__TECH`, `__startTech`, `__pick`.

## Release 2.0 (fertig): MMA-Karriere

Wunsch: „Der Stickman ist ein MMA-Kämpfer, der immer mehr Sportarten lernt und stärker wird, saubere Kampfabläufe, kinetische Energie, Techniken so real wie in den Sportarten.“

Rückfragen: Fortschritt **dauerhaft + im Match**, Waffen **Schalter, Standard aus**, Steuerung **Schlag + Tritt + Griff** (Stick-Richtung wählt die Technik), Gegner **eigene Stile + Rang**.

- **Karriere (dauerhaft):** EP pro Match (Siege ×25, KOs ×8, Treffer bis 60, Matchsieg 80 / sonst 20; ×0,8/1/1,3 je KI-Stärke, ×1,1 ab 2 Gegnern). 8 Gürtel: Weiß (Grundlagen, 0) → Gelb Boxen (120) → Orange Kickboxen (320) → Grün Muay Thai (600) → Blau Ringen (950) → Lila Judo (1400) → Braun BJJ (1950) → Schwarz MMA-Meister (2600). Jeder Rang: +Kraft, +Tempo, +Ausdauer, mehr Nehmerqualität. Neuer Gürtel wird auf dem Endbildschirm gezeigt.
- **Im Match:** „Siegeswille“ nach jedem Rundensieg (bis ×3, je +8 % Wucht).
- **24 Techniken:** Jab, Cross, Front-Kick, Sprungtritt, Stoß, Ground & Pound · Haken, Uppercut, Körperhaken · Low/Body/Head Kick, Drehtritt, Superman Punch · Teep, Knie, Ellbogen, Clinch, fliegendes Knie · Double-Leg-Takedown, Slam (Sprawl per Deckung) · Hüftwurf, Fußfeger · Aufgabegriff am Boden. Übersicht im Menü unter „Techniken“.
- **Kampfablauf:** jede Technik mit Ausholen / Treffer / Erholen, Eingabepuffer 0,2 s, Combos im Takt, Konter ins Ausholen (+30 %), Deckung (Stick ↓ halten, kostet Ausdauer, Deckungsbruch), Ausdauer, Gleichgewicht → Wanken, Knockdown, Aufstehen.
- **Wucht (kinetische Energie):** Wucht = Technikstärke × Kraft × Siegeswille × Körpertempo (Anlauf auf den Gegner bis +70 %, Sprungtritte mehr). Der Gegner erhält Δv = Wucht / Masse: schwere Ringer fliegen weniger weit, Ringe und Bildschirmwackeln zeigen die Wucht.
- **Griffe:** Clinch (Knie +30 %), Takedown, Würfe mit Landeschaden, Aufgabegriff; Befreien durch schnelles Tippen (Balken „TIPPEN!“).
- **KI-Stile:** Boxer, Kickboxer, Thai-Kämpfer, Ringer (schwerer), Judoka, Grappler mit Wunschdistanz und Lieblingstechniken; können, was dein Rang erlaubt; Deckung und Angriffstakt je KI-Stärke.
- **Steuerung:** 4 Tasten (Springen, Schlag, Tritt, Griff), Tastatur J/K/L/Leertaste.
- **Waffen:** Menü „Waffen: Aus / Chaos-Kisten“ (Standard Aus); Sturmzeichen „Waffenregen“ nur im Chaos-Modus, neues Sturmzeichen „Eiserne Lunge“.
- **Live-Version 1.1 übernommen:** Eine andere Sitzung hatte 1.1 (Neon-Look, Garderobe mit 6 Hüten und 6 Schals samt Boni, Münzen und Herausforderungen, Steuerungs-Seite mit Tastengröße, festem Stick, Zielhilfe, Linkshänder, Leuchten und Tasten-Editor) nur live veröffentlicht. 2.0 enthält alles davon; der Tasten-Editor verschiebt jetzt alle 4 Tasten und den Stick, ein altes 2-Tasten-Layout wird zurückgesetzt. „Faust +2“ gilt jetzt für alle Techniken, die Herausforderung zählt KOs ohne Waffe.

## Release 3 (geplant)

- 2–4 Spieler an einem iPad (je Ecke eigene Steuerung), freie Plätze per KI
- Weitere Arenen (Förderband, Teleporter, zerstörbare Wände)
- Weitere Waffen (Bumerang, Schlangenwerfer, Bärenfalle)

- Trainings-Dojo mit Kombo-Aufgaben
- Oktagon-Arena mit Käfigwand, Dojo-Arena

## Release 4 (geplant)

- Turniermodus mit Siegerehrung, Statistik pro Technik
- Arena-Auswahl, eigene Figurenfarben und Siegerposen
