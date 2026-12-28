# Speisekammer

Die Einkaufsliste fürs Handy, die weiß, in welchem Laden es am günstigsten ist.
Kostenlos, ohne Werbung und ohne Anmeldung.

**[App öffnen](https://pmgamer123.github.io/speisekammer/)**

Auf dem iPhone: Link in Safari öffnen, auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.
Auf Android: Link in Chrome öffnen, im Menü „App installieren“ wählen.

![Vorschau der App](bilder/vorschau.png)

- **Liste:** sortiert nach Abteilung, Laden, Preis oder Alphabet, mit Vorschlägen beim Tippen, Barcode-Scanner und Spracheingabe.
- **Bester Laden:** zeigt, was die ganze Liste in welchem Laden kostet, und teilt den Einkauf auf Wunsch auf mehrere Läden auf.
- **Prospekte:** Ladenvergleich, Preissuche für einzelne Artikel und Links zu den aktuellen Prospekten.
- **Rezept-Screenshot:** die App liest die Zutaten und setzt auf die Liste, was du kaufen musst.
- **Im Laden:** große Einkaufsliste mit passender Kundenkarte.
- **Karten:** Kundenkarten und Coupons mit Barcode oder QR-Code, auch ohne Netz.
- **Eigene Preise:** vom Kassenzettel fotografieren oder eintragen.
- **Vorlagen und Teilen:** häufige Einkäufe speichern, die Liste als Link verschicken. Die Liste steckt im Link selbst, nicht auf einem Server.

Die Daten bleiben auf dem Gerät. Unter „Einstellungen“ gibt es eine Sicherung.
Nach dem ersten Öffnen läuft die App auch offline.

Neue Barcodes sucht die App bei [Open Food Facts](https://world.openfoodfacts.org) (Daten unter ODbL),
übertragen wird nur die Nummer. Beim Einsprechen arbeitet die Spracherkennung des Handys.

## Einstellungen

Läden, Weg durch den Laden, Preise, Hell und Dunkel, zehn Designs, Akzentfarben, Schriftgröße, Aufbau der Startseite und Sicherung.

## Woher die Preise kommen

`preise.json` enthält Ladenpreise der letzten zwölf Monate aus [Open Prices](https://prices.openfoodfacts.org),
gemeldet von Freiwilligen. Quelle und Datei stehen unter der
[Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
`tools/preise.mjs` erstellt die Datei, `.github/workflows/preise.yml` erneuert sie jede Woche.

Mehr zu Datenschutz und Quellen: [rechtliches.html](https://pmgamer123.github.io/speisekammer/rechtliches.html)

## Aufbau

Kein Build-Schritt: `index.html` (Aufbau und Design), `app.js` (Logik), `sw.js` (offline).
In `ocr/` liegt die Texterkennung [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 (Apache 2.0),
die erst beim ersten Screenshot geladen wird.
In `codes/` liegen [bwip-js](https://github.com/metafloor/bwip-js) 4.11.4 (MIT) zum Zeichnen
und [ZXing](https://github.com/zxing-js/library) 0.23.0 (Apache 2.0) zum Lesen der Codes.
Die Laden-Logos in `logos.js` stammen aus [Simple Icons](https://simpleicons.org) (CC0).
Marken und Logos gehören den jeweiligen Firmen, die App steht in keiner Verbindung zu ihnen.
Weitere Logos in `logos/` und das von Norma stammen aus
[simplebanking](https://github.com/klotzbrocken/simplebanking) (MIT, Lizenz in `logos/LICENSE`).
