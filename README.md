# Speisekammer

Rezepte, Wochenplan, Einkaufsliste und Vorrat in einer App fürs iPhone.

- **Rezepte:** aus Screenshots, aus kopiertem Text oder selbst eingetippt. Die App zeigt, was mit dem Vorrat kochbar ist.
- **Kochmodus:** ein Schritt pro Seite, mit Timern. Danach wird das Verbrauchte vom Vorrat abgezogen.
- **Plan:** sieben Tage planen und alles Fehlende auf einmal auf die Liste setzen.
- **Einkauf:** sortiert sich nach Supermarkt-Abteilung.
- **Vorrat:** mit Ablaufdaten und Ideen zum Verbrauchen.

Die Daten bleiben auf dem Gerät. Unter „Einstellungen“ gibt es eine Sicherung.
Nach dem ersten Öffnen läuft die App auch offline.

## Aufbau

Kein Build-Schritt: `index.html` (Aufbau und Design), `app.js` (Logik), `sw.js` (offline).
In `ocr/` liegt die Texterkennung [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 (Apache 2.0),
die erst beim ersten Screenshot geladen wird.
