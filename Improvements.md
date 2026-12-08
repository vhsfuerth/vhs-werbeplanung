# Mögliche Verbesserungen – vhs Fürth AdPlanner

Stand: 08.12.2026 · Version 1.2.2

Leitlinie: **Nichts davon macht die Software komplexer.** Jeder Punkt erleichtert den Arbeitsalltag, schafft Überblick oder macht Bestehendes verlässlicher. Neue Bereiche, Einstellungen oder Datenfelder kommen nur auf ausdrücklichen Wunsch dazu. WCAG 2.2 AA bleibt die Untergrenze.

Alle bisher gesammelten Punkte (Erscheinungsbild, Übersicht, Listen) sind umgesetzt; Einzelheiten stehen in der Git-Historie und in der LIESMICH.

## Offen

Ergebnis der Usability-Prüfung vom 08.12.2026 (Version 1.2.1). Geprüft wurde am Code: Abläufe, Texte, Knöpfe, Meldungen, Tastaturbedienung. Die Oberfläche mit verbundenem Datenordner konnte dabei nicht im Browser angesehen werden – ein kurzer Test mit je einer Person aus Marketing und Fachbereich würde die Liste gut ergänzen.

Insgesamt ist die Bedienung schon sehr ausgereift (geführtes Sichten mit „Nächster Schritt“, Rückgängig, Konfliktschutz, gemerkte Filter, Textbausteine, Sammel-Abhaken). Die Punkte unten sind deshalb Feinschliff, nach Nutzen sortiert.

Die Punkte 1–4 (Rückfrage beim Schließen von Dialogen, „Pfad kopieren“, Kurzanleitung, „neu“ in den Details) sind mit Version 1.2.2 umgesetzt.

### Niedrig

5. **Widersprüchlicher Hinweis im Anfrage-Formular.**
   Oben steht „Pflicht sind nur Titel und Fachbereich“, beim Bild „Bitte immer angeben, sofern möglich“. Das ist richtig gemeint, liest sich aber uneinheitlich.
   *Vorschlag:* Oben „Pflicht sind nur Titel und Fachbereich – je mehr Angaben, desto schneller kann das Marketing loslegen.“ und beim Bild „Wenn möglich angeben“.

## Bewusst so belassen

Damit diese Punkte nicht erneut vorgeschlagen werden:

- **Sichtung (Schritt 1):** Nur das Marketing sichtet. Setzt das Marketing direkt ein Werbemittel-Häkchen oder einen Kommentar, gilt eine neue Anfrage ebenfalls als gesichtet – das ist gewollt. Fachbereiche können die Sichtung nicht übernehmen.
- **Social-Media-Posts:** werden nie automatisch angelegt. „SM planen“ schlägt nur ein Datum vor (Kursbeginn − 14 Tage); geplant wird von Hand.
- **Stammdaten-Passwort:** nur Schutz vor versehentlichen Änderungen, keine echte Zugriffssperre.
- **Werbemittel-Zähler:** grobe Jahresinfo; Häkchen zu Anfragen älterer Semester erscheinen erst nach „Aktualisieren“.
