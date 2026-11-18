# vhs Fürth – Werbeplanung

| | |
|---|---|
| **Autor** | Tobias Götz |
| **Version** | 0.4.1 |
| **Entstehung** | Entwickelt mit Unterstützung von [Claude Code](https://claude.com/claude-code) (Anthropic) |
| **Lizenz** | MIT (siehe [`LICENSE`](LICENSE), deutsche Übersetzung: [`LIZENZ.md`](LIZENZ.md)) |

Zwei Anwendungen ersetzen die Excel-Datei „Social-Media_Redaktionsplan.xlsx“:

| Datei | Für wen | Wofür |
|---|---|---|
| **Werbeanfragen.html** | Fachbereiche | Kurse und Veranstaltungen zur Bewerbung anmelden, Bearbeitungsstand sehen |
| **Marketing-Planung.html** | Marketing | Anfragen sichten, Rückmeldung geben, Posts im Redaktionskalender planen |

Beide Tools arbeiten mit demselben Datenordner. Sie laufen **nur in Google Chrome**, brauchen keine Installation und keine Internetverbindung.

---

## 1. Einrichtung auf dem Laufwerk (einmalig, durch die Administration)

1. Den kompletten Ordner auf das Netzlaufwerk kopieren, z. B. nach `O:\Marketing\Werbeplanung\`:

   ```
   Werbeplanung\
     Werbeanfragen.html
     Marketing-Planung.html
     LIESMICH.md
     App-Verknuepfungen-anlegen.cmd   (Desktop-Symbole anlegen, siehe Schritt 3)
     App-Verknuepfungen-entfernen.cmd (Desktop-Symbole wieder entfernen)
     sw.js, *.webmanifest             (nur für den Betrieb als installierte Web-App über einen Webserver)
     app\            (Programmdateien, Logo und App-Symbole – nicht verändern)
     daten\          (gemeinsamer Datenordner)
       stammdaten.json
       termine\2026\ und termine\2027\   (bayerische Schulferien als Beispiel)
   ```

2. Alle Nutzer*innen brauchen **Lese- und Schreibrechte** auf den Ordner `daten` und alle Unterordner.
3. **Als App auf den Desktop bringen** (empfohlen) – zwei Wege:
   - **Ohne Webserver (Normalfall, Laufwerk):** Jede Person führt einmal `App-Verknuepfungen-anlegen.cmd` per Doppelklick aus. Das legt auf dem Desktop „Werbeanfragen (vhs)“ und „Marketing-Planung (vhs)“ mit eigenem Symbol an. Sie öffnen die Tools in einem eigenen Chrome-Fenster ohne Adressleiste – wie ein installiertes Programm. Per Rechtsklick → „An Taskleiste anheften“ landen sie in der Taskleiste. Wer nur eines der Tools braucht, löscht das andere Symbol einfach wieder. **Deinstallieren:** `App-Verknuepfungen-entfernen.cmd` per Doppelklick entfernt beide Symbole vom Desktop, aus dem Startmenü und aus der Taskleiste. Daten und Programmdateien bleiben unberührt.
   - **Mit Webserver (nur über `https` oder `localhost`):** Wird der Ordner so bereitgestellt, sind beide Tools echte installierbare Web-Apps: In Chrome erscheint in der Adressleiste das Symbol „App installieren“. Der Datenordner wird trotzdem wie gewohnt über „Datenordner verbinden“ gewählt.
   - Hintergrund: Über `file://` erlaubt Chrome keine Web-App-Installation. Deshalb gibt es für den Laufwerksbetrieb die Verknüpfungen, die dasselbe Ergebnis liefern.
   - Ohne Verknüpfung gilt: Die HTML-Dateien müssen sich mit **Chrome** öffnen. Ist ein anderer Browser Standard, die Datei per Rechtsklick → „Öffnen mit“ → Google Chrome öffnen.
4. **Bitte prüfen:** Die eingetragenen Schulferien (Bayern, Weihnachten 2026/27 bis Weihnachten 2027/28) sind Beispieldaten. Bitte mit dem offiziellen Ferienkalender abgleichen und im Marketing-Tool unter *Redaktionskalender* anpassen.
5. **Bitte prüfen:** Die Semesterzeiträume (262: 01.09.2026–31.01.2027, 271: 01.02.–31.08.2027, 272: 01.09.2027–31.01.2028, 281: 01.02.–31.08.2028) im Marketing-Tool unter *Stammdaten* kontrollieren.

Sicherung: Der Ordner `daten` sollte in die normale Laufwerkssicherung aufgenommen werden. Zusätzlich kann das Marketing jederzeit eine *Gesamtsicherung* herunterladen (siehe unten).

## 2. Erster Start (jede Person, einmalig)

1. Die passende HTML-Datei per Doppelklick in Chrome öffnen.
2. Auf **„Datenordner verbinden“** klicken und den Ordner **`daten`** auswählen.
   (Wird versehentlich der übergeordnete Ordner `Werbeplanung` gewählt, findet das Tool den Unterordner `daten` selbst.)
3. Chrome fragt, ob die Seite Dateien bearbeiten darf → **„Dateien bearbeiten“** bzw. **„Bei jedem Besuch zulassen“** wählen.
4. Den eigenen **Namen** eingeben (im Fachbereichs-Tool zusätzlich den **eigenen Fachbereich**). Beides wird nur in diesem Browser gemerkt und ist jederzeit über das Menü **⚙ (dein Name)** oben rechts änderbar. Dort lässt sich auch der Datenordner wechseln.

Beim nächsten Öffnen merkt sich Chrome den Ordner. Manchmal fragt Chrome nach einem Neustart kurz nach – dann genügt ein Klick auf „Weiter mit Ordner „daten““.

## 3. Bedienung für Fachbereiche (Werbeanfragen.html)

- **Neue Anfrage:** Knopf „Neue Anfrage“. Das Formular führt in vier Schritten durch die Angaben: *Was – Wann – Welche Werbung – Text und Bild*. Pflicht sind nur Titel, Fachbereich (ist vorausgewählt) und mindestens ein Werbemittel.
  - **Kursnummern:** mehrere mit Komma oder Schrägstrich trennen. `271-10019/10025` wird zu `271-10019, 271-10025`.
  - **Semester** wird aus der ersten Kursnummer übernommen und unter der Kursnummer angezeigt. Über „ändern“ lässt es sich anders wählen.
  - **Termin:** „Einzeltermin“, „Zeitraum“ (von–bis, z. B. „zwischen 19.01. und 15.02.“) oder „Ohne festes Datum“ (Freitext wie „ganzes Semester“).
  - **Werbemittel** wählst du per Klick auf die Kacheln (mehrere möglich), die **Priorität** über die drei Knöpfe.
  - Der **Bildpfad** erscheint, sobald „Bild vorhanden: ja“ gewählt ist. Eine **Anmerkung** steht unter „Weitere Angaben“.
  - **Als Vorlage kopieren:** In den Details einer Anfrage öffnet dieser Knopf eine neue Anfrage mit denselben Werten – nur Kursnummer und Termin bleiben leer. Praktisch für Reihen.
- **Semester:** Die Auswahl „Semester“ (262, 271, … oder „Alle“) zeigt immer genau ein Semester – beim Start das aktuelle. Bei „Alle“ ist die Liste nach Semester gegliedert. Ältere Semester stehen unten in der Auswahl und werden nachgeladen.
- **Liste:** Standardmäßig sieht man den eigenen Fachbereich. Über die Filter (Fachbereich, Status, Werbemittel, Suche) sind alle Anfragen aller Fachbereiche sichtbar und bearbeitbar.
- **Status-Reiter:** Über der Liste filtern „Alle · neu · eingeplant · abgeschlossen“ mit Anzahl. Aktive Filter erscheinen als Chips („Fachbereich: Kultur ×“) und lassen sich einzeln entfernen.
- **Kompakte Liste:** Jede Anfrage ist eine Zeile mit Status, Kursbeginn, Fachbereich, Werbemittel-Symbolen und Anzahl der Posts. Ein Klick auf den Titel klappt Details, den Kommentar des Marketings und die geplanten Posts auf.
- **Bearbeiten:** jederzeit möglich. Ist die Anfrage schon in Arbeit, erscheint vor dem Speichern ein Hinweis – das Marketing sieht deine Änderung markiert.
- **Zwei Status:** „Status Marketing“ (neu, eingeplant, abgeschlossen, keine Kapazität) setzt das Marketing. **„Dein Kursstatus“** setzt der Fachbereich direkt in der Liste – ohne Formular, wird sofort gespeichert: *bitte bewerben* (Normalfall), *Kurs bereits voll*, *Kurs ausgefallen* oder *Anfrage zurückgezogen*. Ein gesetzter Kursstatus stoppt die Werbung: Die Zeile wird grau schraffiert, und das Marketing sieht die Anfrage deutlich als „nichts mehr zu tun“ markiert. Zurück auf „bitte bewerben“ macht das rückgängig.
- **Umsetzung der Werbemittel:** In den Details jeder Anfrage siehst du, welche Werbemittel das Marketing schon erledigt hat – grün mit Haken ✓ und Datum, offene ohne Haken. Dazu gehört auch die **Standardwerbung**, die das Marketing bei jeder Anfrage erstellt (z. B. VA-Kalender), gekennzeichnet mit „(Standard)“. In der Liste sind erledigte Werbemittel-Symbole ebenfalls grün mit Haken.
- **Neu seit deinem letzten Besuch:** Anfragen mit neuer Rückmeldung oder neuen Posts sind gelb umrandet. „Als gesehen markieren“ blendet die Hervorhebung aus.

- **SM-Planungskalender (zweiter Reiter oben):** Zeigt den Redaktionskalender des Marketings – dieselbe Monats- und Listenansicht mit Ferien und vhs-Terminen, aber **nur zum Ansehen**. Filter: Fachbereich (nur Posts zu Anfragen dieses Fachbereichs), Kanal, Status. Ein Klick auf einen Post zeigt Datum, Status, Kanäle und Text; „Zur Anfrage“ springt zur zugehörigen Anfrage und klappt sie auf. Ändern können Posts nur Marketing-Mitarbeitende in der Marketing-Planung.

## 4. Bedienung für das Marketing (Marketing-Planung.html)

Die Navigation oben: **Übersicht · Eingang · Kalender · Werbemittel · Ideen** für die tägliche Arbeit, dazu **⚙ Verwaltung** (Stammdaten, Export, Papierkorb).

- **Übersicht (Startseite) – der Arbeitsablauf in drei Schritten:**
  1. **Sichten:** neue und vom Fachbereich geänderte Anfragen. **„Sichten starten“** öffnet die erste direkt unter ihrer Tabellenzeile; „Einplanen“ führt zur nächsten, bis „Alles gesichtet“ erscheint.
  2. **Umsetzen:** dringende Anfragen und alle offenen Werbemittel; „Werbemittel abhaken ›“ führt zur Arbeitsliste.
  3. **Abschließen:** Anfragen, bei denen alle Werbemittel erledigt sind (Knopf „Abschließen“), und vergangene Posts, die noch nicht auf „veröffentlicht“ stehen (Knopf ▾).

  Darunter über die volle Breite **„Kurse der nächsten 14 Tage“** (Kursbeginn, Kurs, Fachbereich, Status, Stand der Werbemittel – ein Klick auf den Namen öffnet die Anfrage im Eingang), dann Posts der nächsten 7 Tage und **„Zuletzt bearbeitet (Team)“**. Alle drei Bereiche lassen sich einklappen; das Tool merkt sich das pro PC.
  – so siehst du, woran Kolleg*innen gerade gearbeitet haben, und vermeidest Doppelarbeit. Die Kurzanleitung „So funktioniert die Werbeplanung“ ist beim ersten Besuch aufgeklappt.
- **Nächster Schritt:** Oben in den Details jeder Anfrage steht, was als Nächstes ansteht (z. B. „Einplanen“, „Gesehen“, „SM planen“, „Abschließen“) – mit passendem Knopf.
- **Dringend:** Eine Anfrage ist dringend, wenn sie noch „neu“ (nicht eingeplant) ist und der Kurs innerhalb von 14 Tagen beginnt. Die Frist lässt sich unter Verwaltung › Stammdaten › Einstellungen ändern. Der Eingang sortiert standardmäßig nach Dringlichkeit und zeigt bei jedem Kurs „in 9 Tagen“ o. Ä.
- **Eingang:** startet mit dem Reiter **„Offen“** (alles, was noch nicht abgeschlossen ist). Hat der Fachbereich einen Kursstatus gesetzt (voll, ausgefallen, zurückgezogen), steht in der Statusspalte statt der Auswahl ein deutliches Kennzeichen „vom Fachbereich – nichts mehr zu tun“, die Zeile ist grau schraffiert, und noch geplante Posts werden als „prüfen“ gemeldet. Die Übersicht zeigt neu gestoppte Anfragen unter ① Sichten und ihre noch geplanten Posts unter ③ Abschließen; im Kalender sind solche Posts mit ⚠ markiert. Tabelle mit Anfrage, Status, Kursbeginn, Werbemittel (Symbole + Fortschritt) und Priorität. Häufige Filter stehen oben, weitere (Priorität, Kursbeginn, „Nur …“) unter **„Weitere Filter“**. Die Auswahl **Semester** steht vorne in der Filterzeile (Start: aktuelles Semester); bei „Alle“ trennen Zwischenzeilen die Semester. Status-Reiter (u. a. „Offen“) und Filter-Chips helfen beim Eingrenzen.
  - Markierungen: **★ Neu** (noch keine Rückmeldung), **✎ nach Rückmeldung geändert** (Klick zeigt die geänderten Felder; „Gesehen“ entfernt die Markierung), **⚠ dringend**.
- **Details unter der Zeile:** Ein Klick auf den Titel klappt die Details direkt unter der Tabellenzeile auf. Mit **‹ Vorherige / Nächste ›** blätterst du durch die gefilterte Liste. Hast du etwas eingetragen und nicht gespeichert, fragt das Tool vor dem Wechseln nach. Esc schließt die Details.
  - **Textbausteine** über dem Kommentarfeld fügen häufige Antworten ein („…“ wird markiert, damit du es gleich überschreibst). Pflege unter Verwaltung › Stammdaten › Textbausteine.
  - **Werbemittel abhaken:** Unter „Umsetzung der Werbemittel“ steht jedes gewünschte Werbemittel plus die **Standardwerbung**. Ein Haken wird sofort gespeichert; der Fachbereich sieht es grün. Sind alle abgehakt, schlägt das Tool „abgeschlossen“ vor.
- **Werbemittel (Arbeitsliste):** Wähle oben ein Werbemittel, z. B. „Flyer“, markiere die passenden Anfragen (Häkchen links, „alle auswählen“ im Tabellenkopf) und klicke auf **„Als erledigt markieren“**. Erst der Knopf speichert – ein versehentliches Häkchen richtet also nichts an. Mit „Erledigte auch zeigen“ lassen sich erledigte auswählen und über „Als offen markieren“ zurücknehmen. Sind danach bei Anfragen alle Werbemittel erledigt, fragt das Tool einmal gesammelt, ob sie auf „abgeschlossen“ gesetzt werden sollen.
  - Die Tabelle lässt sich per Klick auf die Spaltenköpfe sortieren (Standard: dringende zuerst). Die Spalte **Hinweise** zeigt nur, was für die Arbeit zählt: „dringend“, „noch nicht gesichtet“, „geändert“ und den Gesamtfortschritt der Anfrage.
  - Bei Werbemitteln, die über Posts geplant werden (Social Media, Social Media bezahlt), gibt es zusätzlich die Spalte **Posts** mit Anzahl und nächstem Termin bzw. dem Knopf „SM planen“. Welche Werbemittel das sind, legst du in den *Stammdaten* über das Häkchen „über Posts geplant“ fest.
- **SM planen:** legt aus einer Anfrage einen Social-Media-Post mit vorausgefülltem Thema, Inhalt und Verknüpfung an. **„Als Serie anlegen“** erzeugt mehrere Posts auf einmal (z. B. 3 Wochen, 1 Woche und 1 Tag vor Kursbeginn); Wochenenden und Ferien werden auf den Werktag davor gelegt. Beim ersten Post schlägt das Tool „eingeplant“ vor.
- **Kalender:** Monats- und Listenansicht. Ferien sind schraffiert, vhs-Termine gelb, Wochenenden grau. Neuer Post per Klick auf einen Tag oder das „+“. Der kleine Knopf **▾** an jedem Post setzt den Status mit einem Klick (z. B. „veröffentlicht“) oder verschiebt den Post auf ein anderes Datum.
- **Ideen:** Ideen erfassen und mit „In Post übernehmen“ in den Kalender bringen.
- **Verwaltung › Stammdaten:** Semester, Einstellungen (Frist „dringend“), Fachbereiche (mit Farbe), Werbemittel (mit Symbol), Kanäle, Prioritäten, Marketing-Personen und Textbausteine. Jeder Bereich ist einklappbar. Verwendete Werte können nur deaktiviert, nicht gelöscht werden. Erst „Stammdaten speichern“ übernimmt die Änderungen.
- **Verwaltung › Export:** CSV-Dateien für Excel (Semikolon, UTF-8) und die **Gesamtsicherung** als JSON-Datei.
- **Verwaltung › Papierkorb:** gelöschte Posts, Termine und Ideen wiederherstellen.
- **Tastaturkürzel:** **N** neuer Post · **/** Suche · **J/K** nächste/vorherige Anfrage · **?** Liste aller Kürzel. Sie wirken nicht, solange du in einem Feld tippst, und lassen sich im Menü ⚙ oben rechts ausschalten.

## 5. Gut zu wissen (beide Tools)

- **Aktualisieren:** Knopf oben rechts; zusätzlich lädt das Tool alle 2 Minuten automatisch neu, solange kein Formular geöffnet ist. „Stand: hh:mm“ zeigt den letzten Ladezeitpunkt.
- **Gleichzeitiges Arbeiten:** Jeder Eintrag ist eine eigene Datei, mehrere Personen kommen sich nicht in die Quere. Bearbeiten zwei Personen **denselben** Eintrag, wird das beim Speichern erkannt: Es wird nichts überschrieben, sondern ein Hinweis mit „Neu laden“ und „Meine Änderungen anzeigen“ gezeigt.
- **Beschädigte Dateien** werden übersprungen; oben rechts erscheint dann „⚠ 1 Datei übersprungen“ – ein Klick zeigt, welche. Alle anderen Einträge funktionieren weiter.
- **Meldungen** („gespeichert“ usw.) erscheinen kurz unten rechts. Warnungen und Fehler bleiben stehen, bis du sie schließt.
- **Bedienung per Tastatur:** Tab/Umschalt+Tab zum Wechseln, Enter/Leertaste zum Auslösen, Esc schließt Dialoge. „Zum Inhalt springen“ erscheint mit der ersten Tab-Taste.
- **Keine Netzwerkzugriffe:** Die Tools laden nichts aus dem Internet (prüfbar in Chrome mit F12 → Netzwerk).

## 6. Technische Hinweise (für die Administration)

- Ablage: eine JSON-Datei je Eintrag (`<id>.json`, UTF-8, eingerückt) in `anfragen/<Semester>/`, `rueckmeldungen/<Semester>/` (Dateiname = id der Anfrage), `posts/<Jahr>/`, `termine/<Jahr>/`, `ideen/`.
- Jeder Datensatz hat `id`, `version`, `erstelltVon`, `erstelltAm`, `geaendertVon`, `geaendertAm`, `geloescht`. Vor jedem Speichern wird die Datei neu gelesen; weicht `version` ab, wird nicht gespeichert.
- Gelöscht wird nie physisch (`geloescht: true`). Ausnahme: Ändert sich Semester bzw. Jahr eines Eintrags, wird die Datei in den passenden Ordner verschoben.
- „Nach Rückmeldung geändert“ wird über die Versionsnummer der Anfrage bestimmt, die die Rückmeldung mitspeichert (`anfrageVersion`). Das ist unabhängig von abweichenden PC-Uhren.
- Beim Start werden nur das aktuelle und das nächste Semester (plus später angelegte) geladen, parallel mit bis zu 16 Dateien gleichzeitig.
- Der Ordnerzugriff wird pro Browser in IndexedDB gemerkt; Name und Fachbereich in `localStorage`. Es gibt bewusst keine Passwörter – die Rollentrennung erfolgt nur über die beiden Oberflächen.
- Das Logo `app/logo.png` ist eine verkleinerte Kopie von `Logo_HQ_pos.png` (unverändert, nur skaliert).
- App-Symbole und Favicons liegen in `app/icons/` (SVG, PNG 192/512, „maskable“ für Android/ChromeOS, ICO für Windows-Verknüpfungen). Werbeanfragen: Megafon auf Hellblau B; Marketing-Planung: Kalender mit Haken auf vhs Blau.
- Web-App: `werbeanfragen.webmanifest` und `marketing-planung.webmanifest` beschreiben die beiden Apps. `sw.js` hält die Programmdateien für den Offline-Start bereit („erst Netz, dann Zwischenspeicher“, Updates kommen also sofort an). Die Daten laufen nie über den Service Worker. Manifest und Service Worker werden nur bei Betrieb über http(s) eingebunden; über `file://` bleiben sie aus, damit keine Fehlermeldungen entstehen. Bei einer neuen Version die Konstante `CACHE` in `sw.js` hochzählen.
- `App-Verknuepfungen-anlegen.cmd` sucht Chrome (ersatzweise Edge) und legt Verknüpfungen mit `--app=<Pfad zur HTML-Datei>` an. Liegt der Ordner später woanders, das Skript einfach erneut ausführen. `App-Verknuepfungen-entfernen.cmd` löscht nur Verknüpfungen, deren Aufruf tatsächlich auf `Werbeanfragen.html` bzw. `Marketing-Planung.html` zeigt; gleichnamige fremde Verknüpfungen bleiben stehen.
- Schrift: Verdana (auf jedem Windows-PC vorhanden). Die Grundgröße ist auf 15 px gesetzt, weil Verdana breiter läuft als Arial.
- Die Symbole in `app/symbole.js` sind eine Auswahl aus **Lucide Icons** (ISC-Lizenz, Lizenztext im Dateikopf). Sie liegen lokal vor; es wird nichts aus dem Internet geladen. Das Symbol eines Werbemittels steht in `stammdaten.json` im Feld `symbol`, das Merkmal „über Posts geplant“ im Feld `posts` (fehlt es, gelten Social Media und Social Media (bezahlt) als Post-Werbemittel).

## 7. Lizenz

Die Software steht unter der **MIT-Lizenz** – © 2026 Tobias Götz. Der vollständige Lizenztext liegt in der Datei `LICENSE` (englisches Original, rechtlich maßgeblich), eine deutsche Übersetzung in `LIZENZ.md`.

Ausgenommen sind eingebundene Fremdbestandteile:
- **Symbole** (`app/symbole.js`): Auswahl aus Lucide Icons, ISC-Lizenz (Lizenztext im Dateikopf).
- **vhs-Logo** (`app/logo.png`): Marke des Deutschen Volkshochschul-Verbands bzw. der Volkshochschule Fürth gGmbH – nicht von der MIT-Lizenz erfasst.
