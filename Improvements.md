# Mögliche Verbesserungen – vhs Werbeplanung

Stand: Version 0.4.1 · 18.11.2026

Leitlinie: **Nichts davon macht die Software komplexer.** Jeder Punkt vereinfacht, räumt auf oder macht Bestehendes verlässlicher. Neue Bereiche, Einstellungen oder Datenfelder kommen nicht dazu.

| Nr. | Verbesserung | Art | Aufwand |
|---|---|---|---|
| 1 | Web-App-Teile entfernen (Service Worker, Manifeste) | weglassen | klein |
| 2 | Daten automatisch auffrischen, wenn das Fenster wieder aktiv wird | verlässlicher | klein |
| 3 | Namen aus einer Liste wählen statt frei eintippen | verlässlicher | klein |
| 4 | Vergangene Kurse in „Abschließen“ anbieten | aufräumen | klein |
| 5 | Selten genutzte Felder prüfen und streichen | weglassen | klein |
| 6 | Reiter „Offen“ in „Zu tun“ umbenennen | klarer | sehr klein |
| 7 | Kurzanleitung (1 Seite) statt langem LIESMICH für Kolleg*innen | klarer | klein |
| 8 | Druckansicht für Kalender und Kursliste (nur CSS) | nützlicher | klein |
| 9 | Datensicherung des Ordners `daten\` mit der IT klären | verlässlicher | organisatorisch |
| 10 | Nach der Testphase: ungenutzte Funktionen ausbauen | weglassen | mittel |

---

## 1. Web-App-Teile entfernen

**Heute:** `sw.js`, `werbeanfragen.webmanifest` und `marketing-planung.webmanifest` greifen nur über `https` oder `localhost`. Auf dem Netzlaufwerk (`file://`) sind sie wirkungslos. Die Desktop-Verknüpfungen übernehmen die Aufgabe bereits.

**Vorschlag:** Die drei Dateien und den Code, der sie einbindet (`core.js`), entfernen. Die Desktop-Verknüpfungen per `.cmd` bleiben.

**Gewinn:** drei Dateien weniger, keine Cache-Fragen („warum sehe ich die alte Version?“), einfacheres Aktualisieren auf dem Laufwerk.

## 2. Daten automatisch auffrischen, wenn das Fenster wieder aktiv wird

**Heute:** Neue Einträge der Kolleg*innen erscheinen erst nach „Aktualisieren“. Wer das Fenster lange offen hat, arbeitet mit altem Stand und bekommt eher Speicherkonflikte.

**Vorschlag:** Beim Zurückkehren ins Fenster (Ereignis `visibilitychange`) still neu laden, wenn der letzte Stand älter als z. B. 5 Minuten ist und nichts Ungespeichertes offen ist. Der Knopf „Aktualisieren“ bleibt.

**Gewinn:** weniger Konflikt-Dialoge, weniger „Ich sehe das nicht“.

## 3. Namen aus einer Liste wählen statt frei eintippen

**Heute:** Jede Person tippt ihren Namen beim ersten Start frei ein. Aus „Evelyn“, „evelyn“ und „Evelyn S.“ werden im Verlauf („Zuletzt bearbeitet“, „erledigt von“) drei verschiedene Personen.

**Vorschlag:** In der Marketing-Planung den Namen aus der vorhandenen Stammdaten-Liste **Personen** wählen. Im Fachbereichs-Tool bleibt die freie Eingabe, aber mit Vorschlägen aus bereits verwendeten Namen (`<datalist>`).

**Gewinn:** sauberer Verlauf, ohne neue Funktion. Die Liste gibt es bereits.

## 4. Vergangene Kurse in „Abschließen“ anbieten

**Heute:** Eine Anfrage mit Status „eingeplant“ bleibt auch nach Kursbeginn im Reiter „Offen“, solange nicht alle Werbemittel abgehakt sind. Mit der Zeit sammeln sich dort alte Kurse.

**Vorschlag:** In Schritt ③ der Übersicht zusätzlich „Kurs hat bereits begonnen“ auflisten, mit demselben Knopf „Abschließen“. Das ist kein neuer Bereich, nur eine weitere Bedingung im bestehenden Schritt.

**Gewinn:** Der Eingang bleibt kurz, und „Offen“ zeigt wirklich nur noch Offenes.

## 5. Selten genutzte Felder prüfen und streichen

**Heute:** Das Anfrageformular hat u. a. **Priorität**, **Bild vorhanden** und **Bildpfad**. Seit es „dringend“ (nach Kursbeginn) gibt, ist die Priorität teils doppelt.

**Vorschlag:** Nach der Testphase in den Daten zählen, wie oft die Felder sinnvoll gefüllt sind. Kaum Genutztes aus dem Formular nehmen. Alte Werte bleiben in den Dateien und stören nicht.

**Gewinn:** ein kürzeres Formular für die Fachbereiche, also schnelleres Anfragen.

## 6. Reiter „Offen“ in „Zu tun“ umbenennen

**Heute:** „Offen“ bedeutet „neu oder eingeplant“. Das erschließt sich nicht sofort, und „offen“ steht auch bei den Werbemitteln („3 offen“).

**Vorschlag:** Den Reiter in **„Zu tun“** umbenennen. Es ändert sich nur der Text.

**Gewinn:** eindeutige Sprache, keine Verwechslung mit offenen Werbemitteln.

## 7. Kurzanleitung statt langem LIESMICH für Kolleg*innen

**Heute:** `LIESMICH.md` mischt Bedienung, Technik und Datenformat. Für Testpersonen ist das zu lang, und Markdown öffnet sich auf Windows-PCs nicht schön.

**Vorschlag:** Eine einseitige **Kurzanleitung** (z. B. `Kurzanleitung.html` oder PDF) mit fünf Schritten: Verknüpfung anlegen, Datenordner verbinden, Anfrage stellen, Kursstatus setzen, Rückmeldung lesen. Das LIESMICH bleibt die technische Doku.

**Gewinn:** weniger Rückfragen in der Testphase.

## 8. Druckansicht für Kalender und Kursliste

**Heute:** Wer den Monatsplan oder die „Kurse der nächsten 14 Tage“ in einer Besprechung auf Papier braucht, druckt auch Navigation, Filter und Knöpfe mit.

**Vorschlag:** Ein kurzer `@media print`-Block in `style.css`, der Navigation, Filter, Knöpfe und Hinweise ausblendet und Schraffuren durch Rahmen ersetzt. Das ist reines CSS, ohne neue Knöpfe.

**Gewinn:** Strg+P liefert eine brauchbare Seite.

## 9. Datensicherung des Ordners `daten\` mit der IT klären

**Heute:** Alle Anfragen liegen als einzelne Dateien auf dem Netzlaufwerk. Das Tool löscht nie wirklich (`geloescht: true`), aber gegen versehentliches Löschen des Ordners oder Überschreiben beim Update schützt nur die Sicherung des Laufwerks.

**Vorschlag:** Mit der IT klären, ob das Laufwerk Schattenkopien bzw. „Vorgängerversionen“ hat und wie lange sie aufbewahrt werden. Das Ergebnis in zwei Sätzen ins LIESMICH schreiben. Im Programm ändert sich nichts.

**Gewinn:** Sicherheit, ohne Code.

## 10. Nach der Testphase ungenutzte Funktionen ausbauen

**Heute:** Einige Funktionen sind „auf Verdacht“ entstanden, z. B. der **Ideen**-Speicher, der **CSV-Export**, die **Tastaturkürzel** und **„Verantwortlich“** bei Posts.

**Vorschlag:** Nach 4–6 Wochen Test die Kolleg*innen kurz fragen (oder in den Daten nachsehen), was tatsächlich genutzt wurde. Was niemand braucht, kommt weg, samt Code, Hilfetext und LIESMICH-Abschnitt.

**Gewinn:** Jede entfernte Funktion macht das Tool leichter zu verstehen und zu pflegen. Das ist die wirksamste Vereinfachung.

---

### Bewusst nicht vorgeschlagen

- **E-Mail-Benachrichtigungen, Server, Datenbank, Benutzerkonten:** Das würde das einfache „Ordner auf dem Laufwerk“-Prinzip aufgeben.
- **Weitere Status, Felder oder Filter:** Die letzten Änderungen haben die Status gerade erst vereinfacht. Das sollte so bleiben.
