# Piano

Ein Lernspiel für Klavier und Keyboard, für alle Altersgruppen und ohne Vorkenntnisse. Das Smartphone liegt auf dem Keyboard, und die App erkennt über das Mikrofon, welche Töne gespielt werden.

Das Projekt steht am Anfang. Bisher gibt es fünf Lektionen mit den Tönen C bis G, mit Sternen, Fingersatz und gespeichertem Fortschritt: https://hilderonny.github.io/piano/

Daraus wird eine Web-App, die offline funktioniert, ohne Anmeldung, Werbung und Tracking. Tonaufnahmen werden weder gespeichert noch übertragen.

Die fachliche Beschreibung steht in [`docs/spec.md`](docs/spec.md), der Stand in [`docs/status.md`](docs/status.md).

## Entwicklung

Entwickelt mit [Claude Code](https://claude.com/claude-code) nach dem Ablauf aus `CLAUDE.md`. Prüfen:

```bash
npm run check
```

## Lizenz

[0BSD](LICENSE). Vue liegt unter der [MIT-Lizenz](app/src/vendor/vue-LICENSE.txt) bei.
