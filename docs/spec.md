# Spezifikation

_Entsteht im Dialog zwischen Auftraggeber und Claude (`/start-project`). Danach ändert Claude es nur auf ausdrücklichen Wunsch._

## Ziel und Nutzer
Ein Lernspiel für Klavier und Keyboard, das im Browser läuft. Das Smartphone liegt auf dem Keyboard; die App hört über das Mikrofon, welche Töne gespielt werden. Die Prinzipien stammen aus dem Projekt „zehnfinger“.

- **Zielgruppe:** alle Altersgruppen ohne Vorkenntnisse. Einfache Sprache, aber nicht kindlich.
- **Instrument:** beliebiges Keyboard, Klang „Piano“, hörbar über Lautsprecher.

## Funktionen
Erste Version:
- Mikrofon-Test: zeigt den gerade gespielten Ton an.
- Etwa fünf kurze Lektionen, rechte Hand, C bis G, einzelne Töne.
- Die App zeigt den nächsten Ton als Note und als Taste und wartet, bis er richtig gespielt wird. Sofortige Rückmeldung pro Ton.
- Die nächste Lektion wird ab etwa 90 % Genauigkeit frei; Sterne pro Lektion; Fortschritt wird gespeichert.
- Tonnamen deutsch (H statt B).
- Haltungsseite beim ersten Start, später jederzeit aufrufbar. Die Lektionen zeigen die Fingernummern der rechten Hand (1 = Daumen auf C bis 5 auf G); überprüfen kann die App sie nicht.
- Kurze Lieder aus den gelernten Tönen, nur gemeinfreie Melodien.

Später:
- Rhythmus, größerer Tonumfang, linke Hand, Akkorde.
- Statistik und „Schwachstellen üben“, Rekorde und Meisterung.

Belohnt wird Können: keine Streaks, keine Tagesziele, kein Zufall, kein Vergleich mit anderen.

## Abgrenzung (nicht bauen)
- Kein Server, keine Benutzerkonten, keine Werbung, kein Tracking.
- Tonaufnahmen werden weder gespeichert noch übertragen.
- Kein Klavierspielen auf dem Touch-Bildschirm.

## Technische Vorgaben
- Web-App, offline nutzbar, installierbar. Zielgerät: iPhone mit Safari; andere aktuelle Handys sollen möglichst auch funktionieren.
- Anzeige nur im Querformat und nur hell, kein Dunkelmodus.
- JavaScript als ES6-Module mit Vue, ohne Build-Schritt und ohne TypeScript. Vue liegt der App bei und wird nicht nachgeladen.
- Fortschritt nur lokal im Browser; Export und Import als Datei.
- Veröffentlichung über GitHub Pages; das Mikrofon braucht eine HTTPS-Adresse.
- Während die App auf Töne wartet, spielt sie selbst keine Töne ab, damit sie sich nicht selbst hört.
- Risiko: Das iPhone kann den Mikrofonton wie Sprache filtern. Deshalb wird die Tonerkennung vor allem anderen auf dem echten Gerät geprüft.

## Ausbaustufen
Jede Stufe endet mit etwas Benutzbarem. Vor der Umsetzung jeder Stufe gibt der Auftraggeber Mockups frei. Stand der Arbeit: `docs/status.md`.
1. Mikrofon-Test auf dem iPhone: gespielten Ton anzeigen.
2. Erste spielbare Lektion C bis G mit Rückmeldung.
3. Fünf Lektionen mit Freischalten, Sternen und gespeichertem Fortschritt.
4. Erste Lieder.
