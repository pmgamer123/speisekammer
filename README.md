# Speisekammer

Einkaufsliste mit Ladenpreisen, Rezepte, Vorrat und Kundenkarten in einer App fürs Handy.
Kostenlos, ohne Werbung und ohne Anmeldung.

**[App öffnen](https://pmgamer123.github.io/speisekammer/)**

Auf dem iPhone: Link in Safari öffnen, auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.
Auf Android: Link in Chrome öffnen, im Menü „App installieren“ wählen.

![Vorschau der App](bilder/vorschau.png)

- **Rezepte:** aus Screenshots, aus kopiertem Text oder selbst eingetippt. Die App zeigt, was mit dem Vorrat kochbar ist.
- **Kochmodus:** ein Schritt pro Seite, mit Timern. Danach wird das Verbrauchte vom Vorrat abgezogen.
- **Einkauf:** sortiert sich nach Supermarkt-Abteilung.
- **Vorrat:** mit Ablaufdaten und Ideen zum Verbrauchen.
- **Preise:** an jedem Artikel steht, was er in welchem Laden kostet und wo er am günstigsten ist. Der Einkauf lässt sich auf Läden aufteilen.
- **Küchen-Helfer:** Mengen umrechnen, Umluft, Kochzeiten mit Timer.
- **Angebote:** Läden auswählen, Preise vom Kassenzettel fotografieren oder eintragen, sehen wo sich die Liste am meisten lohnt.
- **Im Laden:** große Einkaufsliste mit passender Kundenkarte.
- **Ausgaben:** Einkäufe pro Monat und Laden, mit Budget.
- **Scannen und Sprechen:** Barcode vom Produkt scannen oder Artikel einsprechen.
- **Vorlagen und Teilen:** häufige Einkäufe speichern, die Liste als Link verschicken. Die Liste steckt im Link selbst, nicht auf einem Server.
- **Müll und Pfand:** was weggeworfen wurde und was es gekostet hat, dazu ein Pfand-Rechner.
- **Karten:** Kundenkarten und Coupons mit Barcode oder QR-Code, auch ohne Netz.

Die Daten bleiben auf dem Gerät. Unter „Einstellungen“ gibt es eine Sicherung.
Nach dem ersten Öffnen läuft die App auch offline.

Neue Barcodes sucht die App bei [Open Food Facts](https://world.openfoodfacts.org) (Daten unter ODbL),
übertragen wird nur die Nummer. Beim Einsprechen arbeitet die Spracherkennung des Handys.

## Einstellungen

Läden, Budget, Portionen, Vorlesen, Warnung vor dem Ablauf, Farben, Schriftgröße, Startbereich und Sicherung.

## Woher die Preise kommen

`preise.json` enthält Ladenpreise der letzten zwölf Monate aus [Open Prices](https://prices.openfoodfacts.org),
gemeldet von Freiwilligen. Quelle und Datei stehen unter der
[Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
`tools/preise.mjs` erstellt die Datei, `.github/workflows/preise.yml` erneuert sie jede Woche.

Mehr zu Datenschutz und Quellen: [rechtliches.html](https://pmgamer123.github.io/speisekammer/rechtliches.html)

## Aufbau

Kein Build-Schritt: `index.html` (Aufbau und Design), `app.js` (Logik), `rezepte.js` (fertige Rezepte), `sw.js` (offline).
In `ocr/` liegt die Texterkennung [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 (Apache 2.0),
die erst beim ersten Screenshot geladen wird.
In `codes/` liegen [bwip-js](https://github.com/metafloor/bwip-js) 4.11.4 (MIT) zum Zeichnen
und [ZXing](https://github.com/zxing-js/library) 0.23.0 (Apache 2.0) zum Lesen der Codes.
Die Laden-Logos in `logos.js` stammen aus [Simple Icons](https://simpleicons.org) (CC0).
Marken und Logos gehören den jeweiligen Firmen, die App steht in keiner Verbindung zu ihnen.
Weitere Logos in `logos/` und das von Norma stammen aus
[simplebanking](https://github.com/klotzbrocken/simplebanking) (MIT, Lizenz in `logos/LICENSE`).
