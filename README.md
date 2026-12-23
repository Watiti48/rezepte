# Rezepte

Statische Seite ohne Build: `index.html` (Aussehen und Logik) + `rezepte.js` (alle Rezepte). Läuft auf jedem kostenlosen Static-Hoster und per Doppelklick.

`sw.js` macht die Seite offline nutzbar (Netz zuerst, sonst letzte Fassung). Aussehen wie eine iPhone-App: Systemschrift, iOS-Systemfarben, keine eigenen Schriftdateien.
`icon/` und `manifest.webmanifest`: App-Icon und Name für den Home-Bildschirm.

## Neues Rezept hinzufügen
1. `rezepte.js` frisch lesen und ein Objekt ans Ende von `window.REZEPTE` hängen. `index.html` bleibt unverändert.
2. `node pruefen.mjs` muss „in Ordnung“ melden.
3. Auf `main` pushen, GitHub Pages stellt die neue Fassung automatisch online.

## Felder
- `id`: a-z, 0-9, `-`. Nie ändern, daran hängen gespeicherte Haken und Links.
- `titel`, `neu` (Datum JJJJ-MM-TT), `tags` (Suchwörter)
- `arten`: Küche oder Hauptzutat, z. B. `["Italienisch", "Pasta"]`, `["Steak", "Amerikanisch"]`. Jeder Eintrag ist eine Kachel in der Bibliothek, das Rezept steht in allen. Vorhandene Namen wiederverwenden.
- `kost`: `fleisch`, `fisch`, `vegetarisch` oder `vegan`
- `personen`: für wie viele die Mengen gelten; `ergibt: [12, "Crêpes"]` optional
- `minuten`: Zahl zum Sortieren; `zeiten`: `[["Am Herd", "ca. 12 Min."]]`
- `tuch`: kräftige Farbe, tönt die Fläche hinter dem Teller, möglichst je Rezept anders
- `zutaten`: `{ id, menge, einheit, name, plural, notiz, optional, gruppe, oder }`. `id` nur a-z. Einheiten g, ml, TL, EL, Prise, Päckchen …, bei Stückzahl weglassen und `plural` setzen. `oder: { menge, einheit, name }` für Alternativen.
- `schritte`: `{ titel, text, timer }`. Zutaten im Text als `{id}` schreiben: Die Seite setzt dort Menge und Name passend zur Personenzahl ein und listet sie im Kochmodus. Mengen nie fest in den Text schreiben. `timer` in Sekunden bei jedem Schritt mit Zeitangabe.
- `dauer: { fest, jePerson }`: Minuten vom Anfangen bis zum Essen, also `fest + jePerson * Personen`, inklusive Vorbereitung und Ruhezeiten, Paralleles nicht doppelt. Daraus rechnet „Essen um …“ die Startzeit. Pflicht, bei abweichender Zeit auch in der `variante`.
- `ersatz` an einer Zutat: `[{ menge, einheit, name, notiz }]`, Mengen für dieselben `personen` wie das Rezept. Erscheint über das Tausch-Symbol neben der Zutat („Hab ich nicht“). Für alles angeben, was sich sinnvoll ersetzen lässt, auch in der `variante` (dort nur passend vegetarisch oder vegan).
- `naehrwerte: { kcal, eiweiss, kohlenhydrate, fett }`: Schätzung je Portion (ganze Zahlen, g). Pflicht, auch in der `variante`. Aus den Zutaten geteilt durch `personen` rechnen, bei Markenprodukten die Packungswerte nachschlagen.
- `mehr: { ab, bei: [Schritt-Titel], text }`: Hinweis ab so vielen Personen, z. B. portionsweise braten
- `listen`: `[{ titel: "Tipps", punkte: [...] }]`
- `variante`: vegetarische oder vegane Fassung als Schalter, nie als eigenes Rezept. Braucht `schalter` (Beschriftung) und `kost`, dazu alle abweichenden Felder komplett (`titel`, `arten`, `zutaten`, `schritte`, `bild`, …). Nicht genannte Felder gelten weiter.
- `foto`: optional, z. B. `"fotos/bratreis.jpg"`. Ersetzt die Zeichnung. Fotos auf höchstens 1400 px Breite als JPEG ohne Metadaten (GPS!) in `fotos/` ablegen. Die Variante braucht ihr eigenes `foto`, sonst zeigt sie ihre Zeichnung.
- `bild`: `{ besteck: "staebchen" | "gabel", lagen: [{ form, farbe, x, y, r, n }] }`. Teller mit Mitte 0/0, Innenradius 74. Formen: reis, sauce, stuecke, ringe, punkte, crepes, scheiben, faeden, blaetter, ei, speck. Fehlt eine Form, in `teller()` in `index.html` und in `pruefen.mjs` ergänzen.

Aufbau: Leiste unten mit Rezepte, Ideen (Vorschlag, Zeitfilter, Resteküche), Wochenplan, Einkauf, Mehr (Aussehen, Sicherung), siehe `REITER` und `SEITEN`. Gleiche Zutaten werden auf der Einkaufsliste über ihren `name` zusammengezählt, deshalb vorhandene Zutatennamen wiederverwenden. Eigene Daten liegen nur im Browser; neue Felder in `S` auch in `TEILE` und `pruefeSicherung()` aufnehmen.

Beim Zurückkehren aus dem Hintergrund vergleicht `nachsehen()` die offene Seite mit der veröffentlichten und lädt bei Unterschieden neu, außer im Kochmodus oder bei laufendem Timer.
