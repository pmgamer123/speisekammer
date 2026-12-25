# Speisekammer

Rezepte, Einkaufsliste, Vorrat und Kundenkarten in einer App fürs iPhone.

- **Rezepte:** aus Screenshots, aus kopiertem Text oder selbst eingetippt. Die App zeigt, was mit dem Vorrat kochbar ist.
- **Kochmodus:** ein Schritt pro Seite, mit Timern. Danach wird das Verbrauchte vom Vorrat abgezogen.
- **Einkauf:** sortiert sich nach Supermarkt-Abteilung.
- **Vorrat:** mit Ablaufdaten und Ideen zum Verbrauchen.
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
