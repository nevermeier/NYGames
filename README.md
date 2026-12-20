# NY Games

Selbstgebaute Spiele fürs iPad, jedes als eigenständige HTML-Datei, veröffentlicht als Claude-Artifact. Gebaut und weiterentwickelt mit Claude Code.

**Start:** [Spielebibliothek](https://claude.ai/artifact/Lzuxjr17RRcYHdE2N22HLu) – alle Spiele, Verlauf, Aufträge an Claude Code, Tagestipps.

## Spiele

| Spiel | Genre | Spieler | Live |
|---|---|---|---|
| [Synthfunke](games/synthfunke/) | Arcade | 1 Spieler | [spielen](https://claude.ai/artifact/HGENmx7eBSKCFNrGU3ffaZ) |
| [Schattenwacht](games/schattenwacht/) | Strategie | 1 Spieler | [spielen](https://claude.ai/artifact/W6ahJmnZJSy7zH1uRJkjaK) |
| [Kampfkreis](games/kampfkreis/) | Kampf | 1–2 Spieler | [spielen](https://claude.ai/artifact/EXZKCeRA7D3GU3WhycA2wN) |
| [Krawallkommando](games/krawall/) | Kampf | 1–2 Spieler | [spielen](https://claude.ai/artifact/HWq4nzeJ8ymb1sTLSxZbyh) |
| [Neonnatter](games/neonnatter/) | Arcade | 1 Spieler | [spielen](https://claude.ai/artifact/JQtpVA2trXoYo38tJjAQDt) |
| [Neonfaust](games/neonfaust/) | Kampf | 1–2 Spieler | [spielen](https://claude.ai/artifact/AWPQWzmPgSavANSFJay2Gg) |
| [Pixel-Kart Duell](games/pixelkart/) | Rennen | 1–2 Spieler | [spielen](https://claude.ai/artifact/9AYE2rPZiNYA9CgWGptwwA) |
| [Moorvogel-Jagd](games/moorvogel/) | Duell | 1–4 Spieler | [spielen](https://claude.ai/artifact/7EArp6cQL365tBtaM8WT7Q) |
| [Strich-Legion](games/strichlegion/) | Strategie | 1 Spieler | [spielen](https://claude.ai/artifact/Pa67ops6bKcgNYgu1jS3RG) |
| [Bombenkrater](games/bombenkrater/) | Duell | 2 Spieler | [spielen](https://claude.ai/artifact/1fY9fMr2SULeGBBUm8cFcG) |
| [Blaulicht City](games/blaulicht/) | Duell | 2 Spieler | [spielen](https://claude.ai/artifact/QkYkWthG96mBm2U9MYPk4w) |
| [Hasenkrater](games/hasenkrater/) | Strategie | 1–2 Spieler | [spielen](https://claude.ai/artifact/LbLLoQTRkKpFP4iK8UAHLo) |
| [Neon Invasion](games/neoninvasion/) | Arcade | 1 Spieler | [spielen](https://claude.ai/artifact/TZZ3bb5zfXDYdMHqbrghhu) |
| [Neon Arena](games/neonarena/) | Duell | 2–4 Spieler | [spielen](https://claude.ai/artifact/KdJjTgqcWLzt9PbQKsMJVy) |
| [Neon Asteroids](games/neonasteroids/) | Arcade | 1 Spieler | [spielen](https://claude.ai/artifact/3yAEj3bt3akmNYqJXSbGn2) |
| [Neon Tic Tac Toe](games/neonttt/) | Denken | 1–2 Spieler | [spielen](https://claude.ai/artifact/Ngwcc35xQ9rXr7cFTBTs74) |
| [Neon Snake](games/neonsnake/) | Arcade | 1 Spieler | [spielen](https://claude.ai/artifact/Nh4BavYP2AMk9apm81NYN6) |
| [Strichsturm](games/strichsturm/) | Kampf | 1 Spieler | [spielen](https://claude.ai/artifact/HpSRSPpgg2icFngMpAJyhR) |

Aktuelle Versionen und der Update-Verlauf stehen in der Spielebibliothek (Katalog `GAMES` in `games/bibliothek/index.html`).

## Aufbau

```
games/
  <id>/
    index.html    Spiel – eine Datei, ohne Build-Schritt und ohne externe Abhängigkeiten außer Webfonts
    README.md     Projekt-Doku: Artifact-Link, Entscheidungen, Technik, Releases, Ideen
  bibliothek/     Startseite aller Spiele (selbst ein Artifact)
.claude/skills/   Arbeitsabläufe für Claude Code
  feature/        bestehendes Spiel ausbauen
    references/   geteilte Regeln: ipad-technik.md, release.md, anreichern.md
    scripts/      smoke.js (iPad-Smoke-Test), perf.js (Messwerte)
  gamecreation/   neues Spiel aus einer Idee, mit Recherche (oder Schnellmodus ohne)
  global/         Bibliothek, alle Spiele oder Skills auf einmal (+ scripts/libtest.js)
  release/        größeres Release mit Rückfragen, Plan, Freigabe, Optimierung (+ references/)
CLAUDE.md         Regeln für Claude Code in diesem Repo
```

`<id>` ist kurz, klein, ohne Bindestriche und gleich der `id` im Bibliotheks-Katalog (z. B. `neonfaust`, `krawall`).

## Arbeitsweise

- **Spiel verbessern:** in der Bibliothek ✎ „Verbessern“ oder in Claude Code `/feature <Spiel> <Wunsch>`.
- **Großes Release / Optimierung:** `/release <Spiel|bibliothek> <Wünsche>` – fragt nach, bis alles klar ist, legt einen Plan zur Freigabe vor, misst vorher/nachher.
- **Neues Spiel:** in der Bibliothek „Neues Spiel“ oder `/gamecreation <Idee>`.
- **Bibliothek, alle Spiele, Skills:** in der Bibliothek „Cloud & Verlauf“ → „App & globale Änderungen“ oder `/global <app|all|skills> <Wunsch>`.
- Jede Änderung: Artifact neu veröffentlichen → `games/<id>/` und Bibliothek im Repo nachziehen → Pull Request → Merge. Der Code im Repo ist die Quelle; die Artifacts sind die veröffentlichte Fassung.

## Prüfen

Voraussetzung: Node.js und Playwright mit Chromium.

```bash
# Smoke-Test auf iPad mini und iPad Pro (quer, offline, Touch)
node .claude/skills/feature/scripts/smoke.js games/<id>/index.html /tmp/smoke --tap "#start"

# Messwerte (fps bei gedrosselter CPU, Touch, Fehler) für die Tagestipps der Bibliothek
node .claude/skills/feature/scripts/perf.js games/<id>/index.html --write
```

## Konventionen

- Sprache: Deutsch (Spieltexte, Doku, Commits).
- iPad zuerst: Querformat, Touch mit Pointer Events, Knöpfe ab 44 px (im Spiel ab ~64 px), 60 fps, `localStorage` nur in `try/catch`.
- Eigene Figuren, Namen und Grafiken – keine Kopien bestehender Spiele.
- Commits: `<Spiel> <Version>: <Änderung kurz>`.

## Nicht im Repo

- **Schlängel-Duell** – mit dir geteilt, gehört jemand anderem; nur in der Bibliothek verlinkt.
