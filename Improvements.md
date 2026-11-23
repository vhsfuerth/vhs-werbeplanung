# Mögliche Verbesserungen – vhs Werbeplanung

Stand: 23.11.2026

Leitlinie: **Nichts davon macht die Software komplexer.** Jeder Punkt erleichtert den Arbeitsalltag, schafft Überblick oder macht Bestehendes verlässlicher. Neue Bereiche, Einstellungen oder Datenfelder kommen nicht dazu. Bewusste Ausnahme: die Stammdaten-Liste „Fachbereichs-Personen“ (Namensauswahl im Werbeanfragen-Tool), auf ausdrücklichen Wunsch – sie nutzt denselben Aufbau wie die vorhandene Liste „Marketing-Personen“.

## Schwerpunkt: eleganteres, professionelleres Erscheinungsbild

Ziel: Die Werbeplanung soll ruhiger, hochwertiger und „aus einem Guss“ wirken – wie eine moderne Fachanwendung, nicht wie ein Formular. Es ändert sich nur das Aussehen; Bedienung, Abläufe und Daten bleiben gleich. Alle Punkte gelten für beide Tools und für hellen wie dunklen Modus (dank der Farbvariablen meist nur an einer Stelle zu ändern). WCAG 2.2 AA bleibt die Untergrenze: Kontraste ≥ 4,5 : 1 für Text und ≥ 3 : 1 für Bedienelemente, Status nie nur über Farbe.

Wo ein Punkt vom vhs-Styleguide (DVV-Markenpaket) abweicht, steht es dabei.

### 1. Ruhigere Schrift: Systemschrift statt Verdana

**Heute:** Verdana ist sehr breit und wirkt „büroartig“. Deshalb läuft die ganze Seite mit 15 statt 16 Pixel, Tabellen werden schnell eng, lange Titel brechen oft um.
**Vorschlag:** Für die Oberfläche „Segoe UI“ (auf jedem Windows-PC vorhanden, keine Schrift-Datei nötig), Verdana als Ersatz. Grundgröße wieder 16 Pixel, Zahlen in Tabellen und Kalender mit gleich breiten Ziffern (`font-variant-numeric: tabular-nums`), damit Daten und Uhrzeiten sauber untereinander stehen.
**Styleguide:** leichte Abweichung – Verdana ist die Ersatzschrift für Office/Web; die Logo- und Titelschrift bleibt unverändert.
**Nutzen:** Deutlich moderneres Schriftbild, mehr Platz in Tabellen, weniger Zeilenumbrüche.

### 2. Weniger Fettdruck, klarere Hierarchie

**Heute:** Titel, Knöpfe, Beschriftungen, Status-Marken, Spaltenköpfe und Hinweise sind fast alle fett. Dadurch sticht nichts mehr hervor.
**Vorschlag:** Fett nur noch für Überschriften und den Titel einer Anfrage. Beschriftungen, Knöpfe und Marken halbfett (600), Spaltenköpfe in kleiner Schrift mit etwas Buchstabenabstand in Text-Grau. Hierarchie über Größe und Farbe statt über Gewicht.
**Nutzen:** Ruhigeres Gesamtbild; das Auge findet sofort den Titel und die Überschrift.

### 3. Einheitliche Rundungen, feinere Rahmen

**Heute:** Gemischte Formen: eckige Felder (4 px), Pillen-Knöpfe (Ablaufleiste, Status-Reiter, Umschalter), 2-Pixel-Rahmen an vielen Knöpfen und Kacheln.
**Vorschlag:** Zwei feste Rundungen: 8 px für Karten, Felder und Knöpfe, „Pille“ nur für Status-Marken und Filter-Chips. Rahmen auf 1 px; Eingabefelder behalten einen klar sichtbaren Rahmen (≥ 3 : 1). Als feste Werte (`--radius`, `--radius-gross`) in den Variablen.
**Nutzen:** Alles sieht nach demselben System aus – der wichtigste Schritt zu „professionell“.

### 4. Karten mit Schatten statt Rahmen, mehr Weißraum

**Heute:** Jeder Bereich ist ein weißer Kasten mit grauem Rahmen auf hellgrauem Grund; Abstände sind teils knapp.
**Vorschlag:** Bereiche ohne Rahmen, dafür ein sehr weicher Schatten (`0 1px 2px` + `0 4px 12px` in Blau mit 6–8 % Deckkraft) und etwas mehr Innenabstand (24 statt 20 Pixel). Abstände nach einem festen 4/8-Pixel-Raster (Variablen `--abstand-1 … -6`). Im dunklen Modus statt Schatten eine etwas hellere Fläche.
**Nutzen:** Leichter, „luftiger“ Eindruck; die Seite wirkt geordneter.

### 5. Ein einheitlicher Symbolsatz statt Unicode-Zeichen

**Heute:** Für die Werbemittel gibt es saubere Linien-Symbole (SVG). Daneben stehen viele Textzeichen: ▶ ▾ › ⚠ ★ ● ◆ ✓ ✕ ⊘ ▣ ↩ ☀ ☾. Diese sehen je nach Schrift unterschiedlich groß aus und passen stilistisch nicht zu den SVG-Symbolen.
**Vorschlag:** Die vorhandene Symbol-Sammlung (`symbole.js`, gleiche Linienstärke) um rund 15 Oberflächen-Symbole ergänzen (Pfeile, Warnung, Stern, Haken, Status) und die Textzeichen ersetzen. Bedeutung bleibt gleich, die Symbole bleiben `aria-hidden` mit Text daneben.
**Nutzen:** Sehr sichtbarer Qualitätssprung – Symbole wirken wie aus einem Guss und sind überall gleich groß.

### 6. Klare Knopf-Hierarchie: weniger Kästen in den Listen

**Heute:** Viele Knöpfe sind umrandete Kästen mit fettem Text – z. B. „Bearbeiten“ in jeder Zeile, „Abschließen“, „Weitere Filter“. In langen Listen entsteht eine Wand aus Rahmen.
**Vorschlag:** Drei Stufen: *Hauptaktion* gefüllt (ein Knopf je Bereich), *Nebenaktion* hell hinterlegt ohne Rahmen (blaues 10 %-Feld, „tonal“), *Zeilenaktion* als schlichter Textknopf, der erst beim Überfahren einen Hintergrund bekommt. Größe und Klickfläche bleiben (≥ 24 × 24 px, WCAG 2.5.8).
**Nutzen:** Listen wirken aufgeräumt; die eine wichtige Aktion je Ansicht fällt sofort auf.

### 7. Status-Marken als „weiche Pillen“

**Heute:** Status-Marken haben Rahmen, Hintergrund, Symbol und fetten Text zugleich – sie sind lauter als der Titel daneben.
**Vorschlag:** Ohne Rahmen, Hintergrund etwas zarter, Schrift halbfett, einheitliche Höhe (22 px), Symbol als SVG (Punkt 5). Ausnahme bleiben die bewusst auffälligen Marken „dringend“ und gestoppte Kurse.
**Nutzen:** Status ist weiter auf einen Blick erkennbar, drängt sich aber nicht vor.

### 8. Kompakter Kopfbereich in einer Leiste

**Heute:** Oben zwei Leisten übereinander (weiß mit Logo und Titel, darunter das blaue Band mit Navigation) – zusammen rund 120 Pixel Höhe auf jeder Seite.
**Vorschlag:** Eine weiße Kopfleiste von ca. 64 Pixeln: Logo, Tool-Name klein daneben, Navigation als Reiter mit blauer Unterstreichung, rechts Stand, Aktualisieren, Name und Hell/Dunkel als dezente Symbol-Knöpfe. Ein schmaler blauer Streifen (4 px) unter der Leiste hält die Markenfarbe.
**Styleguide:** Abweichung – das vollflächige blaue Band entfällt; Logo steht weiterhin mit Schutzzone auf Weiß.
**Nutzen:** Mehr Platz für Inhalte, wirkt wie eine moderne Web-Anwendung.

### 9. Tabellen: mehr Luft, feinere Linien, Hover

**Heute:** Tabellenköpfe mit blauer Fläche, kräftige Trennlinien, Zeilen dicht.
**Vorschlag:** Kopf ohne Fläche (nur kleine graue Schrift und eine feine Linie darunter), Zeilenhöhe etwas größer, Trennlinien in 1 px Hellgrau, beim Überfahren ein zarter Hintergrund. Zahlen und Daten rechtsbündig bzw. mit gleich breiten Ziffern (Punkt 1).
**Nutzen:** Lesbarer, hochwertiger, typisch für professionelle Software.

### 10. Farbakzente sparsamer einsetzen

**Heute:** Gelb erscheint an vielen Stellen gleichzeitig (Navigation, Zähler, „Neu“, Hinweise, Termin), Orange und Rot ebenfalls häufig.
**Vorschlag:** Klare Rollen: Blau = Bedienung und Auswahl, Gelb = nur „neu/aktuell“ (z. B. aktiver Reiter, „★ Neu“), Orange = nur „dringend“, Rot = nur Fehler und gestoppt. Zähler in Navigation und Reitern neutral (Blau statt Gelb).
**Styleguide:** innerhalb der Markenfarben, nur deren Verwendung wird strenger.
**Nutzen:** Farbe bekommt wieder Bedeutung – Auffälliges ist wirklich wichtig.

### 11. Sanfte Übergänge

**Heute:** Hover-Farben, aufklappende Bereiche und Menüs wechseln schlagartig (Ausnahme: Details der Anfrage seit 0.8).
**Vorschlag:** Einheitlich 120–150 ms Übergang für Hintergründe, Rahmen und Pfeile; Menüs und Meldungen blenden kurz ein. Bei „Bewegung reduzieren“ (Windows) entfällt alles.
**Nutzen:** Die Oberfläche fühlt sich „hochwertig“ und weniger hart an.

### 12. Leere Zustände mit Symbol und klarem nächsten Schritt

**Heute:** Leere Listen zeigen meist nur einen grauen Satz („Keine Anfragen für diese Filter gefunden.“).
**Vorschlag:** Einheitlicher Leer-Baustein: großes, blasses Symbol, kurzer Satz und – wo sinnvoll – ein Knopf („Filter zurücksetzen“, „Neue Anfrage“). Kein neuer Inhalt, nur einheitliche Gestaltung.
**Nutzen:** Wirkt gestaltet statt „leer“, und man weiß sofort, wie es weitergeht.

### Empfohlene Reihenfolge

1. Punkte 1–4 (Schrift, Gewichte, Rundungen, Flächen) – zentral in `style.css`, größte Wirkung bei kleinstem Risiko.
2. Punkte 5–7 (Symbole, Knöpfe, Status-Marken).
3. Punkt 8 (Kopfbereich) – größter sichtbarer Umbau, mit dem Styleguide abstimmen.
4. Punkte 9–12 als Feinschliff.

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
