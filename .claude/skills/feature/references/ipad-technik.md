# iPad-Technik: Regeln beim Bauen, Check beim Ändern

Gilt für neue Spiele (gamecreation) und Änderungen (feature). Beim Bauen einhalten, beim Ändern die betroffenen Bereiche dagegen prüfen.

## Aufbau

- Eine selbst-enthaltene HTML-Datei, keine externen Assets außer optionalen Webfonts. Grafik per Canvas (Pixel-Art: niedrige interne Auflösung, `image-rendering: pixelated`), Sound per WebAudio.
- Spielschleife mit `requestAnimationFrame`, Delta-Zeit gedeckelt (z. B. max. 50 ms).
- `localStorage` nur in `try/catch`, ein Objekt je Spiel mit Versionsfeld.

## Layout

- Querformat, Vollbild mit `100dvh` und `env(safe-area-inset-*)`, Hochformat-Hinweis.
- Kein Überlappen auf 1024×768 (iPad mini/9,7") und 1366×1024 (iPad Pro 12,9").
- Viewport-Meta ohne Zoom; `touch-action: none`, `user-select: none`, `-webkit-touch-callout: none`.
- Offline-fest: Texte passen auch mit der Fallback-Schrift (`clamp()` oder kürzer).

## Touch

- Pointer Events, jede `pointerId` einzeln (Multi-Touch, mehrere Spieler gleichzeitig).
- `pointercancel` und `lostpointercapture` lösen gedrückte Knöpfe. Kein Hover-abhängiges UI, sofortiges Feedback.
- Knöpfe ab 44 px, im Spiel ab ~64 px, nicht über anderen Bedienelementen.
- 2 Spieler an einem iPad: jede Seite eigene Steuerung und Anzeige, die Hälfte gegenüber um 180° gedreht.

## Leistung (60 fps)

- In heißen Schleifen keine Objekte/Arrays je Frame erzeugen; Partikel, Projektile, Effekte mit Obergrenze (Pool).
- Statische Hintergründe in ein Offscreen-Canvas vorrendern; `shadowBlur` sparsam (teuer in Safari); `devicePixelRatio` auf 2 deckeln.
- DOM nur ändern, wenn sich der Wert ändert.

## Safari und Zustände

- Audio-Kontext erst nach dem ersten Tap, bei `visibilitychange` pausieren und `resume()`.
- Zustandswechsel Menü → Spiel → Pause → Game Over → Revanche setzen alles zurück, auch neue Felder.
- Neue Funktionen im Spiel erklärt (Banner, Hilfe), nicht nur im Doc.

## Mehrere iPads (online)

Vor dem Bauen `describe_capabilities` lesen und die room-Capability nutzen: Raum-Code, Host-iPad ist Autorität, Zustand per presence, Aktionen als Events. Mitspieler brauchen Zugriff auf das Artifact.
