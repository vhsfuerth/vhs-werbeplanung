# Mögliche Verbesserungen – vhs Werbeplanung

Stand: Version 0.4 · 18.11.2026

Leitlinie: **Nichts davon macht die Software komplexer.** Jeder Punkt vereinfacht, räumt auf oder macht Bestehendes verlässlicher. Neue Bereiche, Einstellungen oder Datenfelder kommen nicht dazu.

| Nr. | Verbesserung | Art | Aufwand |
| --- | --- | --- | --- |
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

## 7. Kurzanleitung statt langem LIESMICH für Kolleg*innen

**Heute:** `LIESMICH.md` mischt Bedienung, Technik und Datenformat. Für Testpersonen ist das zu lang, und Markdown öffnet sich auf Windows-PCs nicht schön.

**Vorschlag:** Eine einseitige **Kurzanleitung** (z. B. `Kurzanleitung.html` oder PDF) mit fünf Schritten: Verknüpfung anlegen, Datenordner verbinden, Anfrage stellen, Kursstatus setzen, Rückmeldung lesen. Das LIESMICH bleibt die technische Doku.

**Gewinn:** weniger Rückfragen in der Testphase.

## 8. Druckansicht für Kalender und Kursliste

**Heute:** Wer den Monatsplan oder die „Kurse der nächsten 14 Tage“ in einer Besprechung auf Papier braucht, druckt auch Navigation, Filter und Knöpfe mit.

**Vorschlag:** Ein kurzer `@media print`-Block in `style.css`, der Navigation, Filter, Knöpfe und Hinweise ausblendet und Schraffuren durch Rahmen ersetzt. Das ist reines CSS, ohne neue Knöpfe.

**Gewinn:** Strg+P liefert eine brauchbare Seite.
