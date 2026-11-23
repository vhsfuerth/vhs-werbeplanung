# Mögliche Verbesserungen – vhs Werbeplanung

Stand: 23.11.2026

Leitlinie: **Nichts davon macht die Software komplexer.** Jeder Punkt erleichtert den Arbeitsalltag, schafft Überblick oder macht Bestehendes verlässlicher. Neue Bereiche, Einstellungen oder Datenfelder kommen nicht dazu. Bewusste Ausnahme: die Stammdaten-Liste „Fachbereichs-Personen“ (Namensauswahl im Werbeanfragen-Tool), auf ausdrücklichen Wunsch – sie nutzt denselben Aufbau wie die vorhandene Liste „Marketing-Personen“.

## Schwerpunkt: eleganteres, professionelleres Erscheinungsbild

Ziel: Die Werbeplanung soll ruhiger, hochwertiger und „aus einem Guss“ wirken – wie eine moderne Fachanwendung, nicht wie ein Formular. Es ändert sich nur das Aussehen; Bedienung, Abläufe und Daten bleiben gleich. Alle Punkte gelten für beide Tools und für hellen wie dunklen Modus (dank der Farbvariablen meist nur an einer Stelle zu ändern). WCAG 2.2 AA bleibt die Untergrenze: Kontraste ≥ 4,5 : 1 für Text und ≥ 3 : 1 für Bedienelemente, Status nie nur über Farbe.

Wo ein Punkt vom vhs-Styleguide (DVV-Markenpaket) abweicht, steht es dabei.

> **Punkte 1–4 sind umgesetzt** (Schrift Segoe UI mit 16 px und gleich breiten Ziffern, Fett nur für Überschriften und Titel, 8-px-Rundungen und 1-px-Rahmen, Karten mit weichem Schatten und Abstandsraster). Die Liste im Werbeanfragen-Tool schaltet dafür erst unter 1200 statt 1100 Pixel Fensterbreite auf die gestapelte Ansicht um.

> **Punkte 5–7 sind umgesetzt:** Textzeichen wie ▶ ⚠ ★ ● ◆ ✓ sind durch Linien-Symbole im Lucide-Stil ersetzt (CSS-Klassen `ik ik-…`, zeichnen in der Textfarbe, auch im Darkmode). Nebenaktionen sind „tonal“ (hell hinterlegt, ohne Rahmen), „Bearbeiten“ in der Fachbereichs-Liste ist ein schlichter Textknopf. Status-Marken sind weiche Pillen ohne Rahmen, 22 px hoch. Ausnahme: In Auswahllisten (z. B. „Dein Kursstatus“) bleiben Textzeichen, weil Auswahllisten keine Grafiken anzeigen können.

> **Punkt 8 ist umgesetzt:** Eine weiße Kopfleiste über die volle Fensterbreite (ca. 73 statt 120 Pixel): Logo, Tool-Name, Reiter mit gelber Unterstreichung auf einem 4-px-Streifen in Markenblau, rechts Stand, Aktualisieren, Name und ein Symbol-Knopf für Hell/Dunkel. Damit die Marketing-Planung mit ihren sechs Reitern einzeilig bleibt, werden unter 1600 Pixel der Tool-Name und unter 1360 Pixel „Stand“ nur optisch ausgeblendet (für Screenreader bleiben sie). Unter ca. 1260 Pixel bricht die Leiste in zwei Zeilen um.

> **Punkte 9–12 sind umgesetzt:** Tabellenköpfe ohne Fläche mit feiner Linie und mehr Zeilenhöhe; feste Farbrollen (Zähler und Menüs blau, „geändert“ blau, „keine Kapazität“ grau – Gelb nur noch für aktiv/aktuell/neu, Orange nur für dringend); sanfte Übergänge von 120–150 ms, Menüs und Meldungen blenden kurz ein (bei „Bewegung reduzieren“ ohne); einheitlicher Leer-Baustein mit Symbol, Satz und – wo sinnvoll – Knopf (z. B. „Alle Filter zurücksetzen“ unter „Anfragen“).

### Empfohlene Reihenfolge

1. ~~Punkte 1–4 (Schrift, Gewichte, Rundungen, Flächen)~~ – erledigt.
2. ~~Punkte 5–7 (Symbole, Knöpfe, Status-Marken)~~ – erledigt.
3. ~~Punkt 8 (Kopfbereich)~~ – erledigt; Abweichung vom Styleguide (blaues Band entfällt) bitte mit dem Marketing abstimmen.
4. ~~Punkte 9–12 als Feinschliff~~ – erledigt.

---

Zuletzt umgesetzt (Seite „Übersicht“ der Marketing-Planung):

- Ablaufleiste „① Sichten → ② Umsetzen → ③ Abschließen“ mit Stand und Sprunglinks
- Schritte als verbundene Zeitleiste: ✓ bei leeren Schritten, „hier weitermachen“ hervorgehoben
- Kopfbereich kompakter (Hilfe-Link neben Datum und Begrüßung)
- Einheitliche Datumsspalte und Fachbereichsfarbe in allen Listen
- Werbemittel-Fortschritt als Balken; Abgeschlossenes in „Kurse der nächsten 14 Tage“ abgeschwächt
- Posts der nächsten 7 Tage nach Heute, Morgen, Wochentag gegliedert
- „Zuletzt bearbeitet“: „★ Neu“ seit dem letzten Besuch, eigene Einträge als „du“
- Schritt ③ „Abschließen“ standardmäßig zugeklappt; Warnung zu gestoppten Kursen bleibt sichtbar
- „… und n weitere“ bei Dringend anklickbar; Werbemittel-Kacheln mit „davon n dringend“

Davor umgesetzt (Version 0.6.8):

- Tabellenkopf im Eingang und in der Werbemittel-Arbeitsliste bleibt beim Scrollen stehen (ab etwa 1100 Pixel Fensterbreite)
- Abgeschlossene Anfragen und „keine Kapazität“ in beiden Listen dezent abgeschwächt
- Fachbereichs-Liste: bereits begonnene Kurse eingeklappt am Ende („Bereits begonnen“)
- Anzahl der Anfragen in den Auswahlfeldern Semester und Fachbereich
- Kursstart im SM-Kalender markiert (beide Tools)
- Werbemittel-Arbeitsliste nach Fälligkeit gegliedert
- Kalender-Listenansicht nach Kalenderwochen gegliedert
- „Zuletzt bearbeitet (Team)“ nach Heute, Gestern und Früher gegliedert
