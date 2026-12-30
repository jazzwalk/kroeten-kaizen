# Kröten-Kaizen

Budget-App für den Browser, jeden Tag ein kleiner Schritt zu mehr Kröten: Ausgaben und Einnahmen erfassen, Monats- und Jahresbudgets, Umschlagmethode, Übertrag und Spartöpfe. Import von Budgets, Ausgaben und Sparzielen aus Excel (.xlsx, .xls, .ods) und CSV.

- Eine Datei (`index.html`), kein Build-Schritt. Läuft über GitHub Pages und lässt sich als Web-App installieren.
- Excel-Import nutzt SheetJS (xlsx 0.18.5), das erst beim Import vom CDN geladen wird.

## Wo die Daten liegen

- In der App auf claude.ai: privat im eigenen Claude-Konto, mit Kopie im Browser.
- Außerhalb von claude.ai: nur lokal im Browser (localStorage). Die Ideenliste gibt es dort nicht.
- Backup per JSON, Ausgaben als CSV.

In dieses Repository gehören nur der Code und Beispieldaten, keine echten Backups oder Kontodaten. Das Repository ist öffentlich.

## Auf dem iPhone nutzen

Seite in Safari öffnen, Teilen, „Zum Home-Bildschirm“.

## Beispieldateien

Beide Dateien enthalten erfundene Zahlen.

- `Beispiel-Budget.xlsx`: Kategorie/Zeitraum/Betrag mit Formelspalte und Summenzeile, Monatsplan Jan–Dez, Ausgabenliste, Sparziele.
- `Beispiel-Formeln.xlsx`: Formeln mit Blattbezügen, WENN, RUNDEN und Summen.

## Schriften

Eingebettet sind [Fredoka](https://fonts.google.com/specimen/Fredoka) und [Nunito](https://fonts.google.com/specimen/Nunito), beide unter der SIL Open Font License 1.1.
