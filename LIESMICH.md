# vhs Fürth – AdPlanner

| | |
|---|---|
| **Autor** | Tobias Götz |
| **Version** | 1.2.1 |
| **Entstehung** | Entwickelt mit Unterstützung von [Claude Code](https://claude.com/claude-code) (Anthropic) |
| **Lizenz** | MIT (siehe [`LICENSE`](LICENSE), deutsche Übersetzung: [`LIZENZ.md`](LIZENZ.md)) |

Der **AdPlanner** besteht aus zwei Modulen – **Werbeanfragen** (für die Fachbereiche) und **Werbeplanung** (für das Marketing). Sie ersetzen die Excel-Datei „Social-Media_Redaktionsplan.xlsx“:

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
     Werbeanfragen-installieren.cmd        (Desktop-Symbol für die Fachbereiche, siehe Schritt 3)
     Werbeanfragen-deinstallieren.cmd
     Marketing-Planung-installieren.cmd    (Desktop-Symbol für das Marketing)
     Marketing-Planung-deinstallieren.cmd
     Kurzanleitung.html               (eine Seite für Kolleg*innen – zum Ausdrucken oder Verlinken)
     app\            (Programmdateien, Logo und App-Symbole – nicht verändern)
     daten\          (gemeinsamer Datenordner)
       stammdaten.json
       termine\2026\ und termine\2027\   (bayerische Schulferien als Beispiel)
   ```

2. Alle Nutzer*innen brauchen **Lese- und Schreibrechte** auf den Ordner `daten` und alle Unterordner.
3. **Als App auf den Desktop bringen** (empfohlen):
   - Jede App hat ein eigenes Installations-Skript. **Fachbereiche** führen einmal `Werbeanfragen-installieren.cmd` per Doppelklick aus, das **Marketing** `Marketing-Planung-installieren.cmd` (bei Bedarf auch beide). Das legt auf dem Desktop „Werbeanfragen (vhs)“ bzw. „Marketing-Planung (vhs)“ mit eigenem Symbol an. Das Symbol wird dafür nach `%LOCALAPPDATA%\vhs-Werbeplanung` kopiert, weil Windows Symbole direkt vom Netzlaufwerk oft nicht anzeigt. Die Verknüpfung öffnet das Tool in einem eigenen Chrome-Fenster ohne Adressleiste – wie ein installiertes Programm. Per Rechtsklick → „An Taskleiste anheften“ landet sie in der Taskleiste. **Deinstallieren:** Das passende `…-deinstallieren.cmd` entfernt die Verknüpfung vom Desktop, aus dem Startmenü und aus der Taskleiste sowie das lokal abgelegte Symbol. Die andere App, die Daten und die Programmdateien bleiben unberührt.
   - Tipp: Wer die Marketing-Planung gar nicht sehen soll, bekommt nur den Link auf `Werbeanfragen-installieren.cmd` (z. B. per Mail). Das ist bequem, aber kein Zugriffsschutz: `Marketing-Planung.html` liegt weiterhin im selben Ordner.
   - Ohne Verknüpfung gilt: Die HTML-Dateien müssen sich mit **Chrome** öffnen. Ist ein anderer Browser Standard, die Datei per Rechtsklick → „Öffnen mit“ → Google Chrome öffnen.
4. **Bitte prüfen:** Die eingetragenen Schulferien (Bayern, Weihnachten 2026/27 bis Weihnachten 2027/28) sind Beispieldaten. Bitte mit dem offiziellen Ferienkalender abgleichen und im Marketing-Tool unter *Redaktionskalender* anpassen.
5. **Bitte prüfen:** Die Semesterzeiträume (262: 01.09.2026–31.01.2027, 271: 01.02.–31.08.2027, 272: 01.09.2027–31.01.2028, 281: 01.02.–31.08.2028) im Marketing-Tool unter *Stammdaten* kontrollieren.

Sicherung: Der Ordner `daten` sollte in die normale Laufwerkssicherung aufgenommen werden. Zusätzlich kann das Marketing jederzeit eine *Gesamtsicherung* herunterladen (siehe unten).

## 2. Erster Start (jede Person, einmalig)

1. Die passende HTML-Datei per Doppelklick in Chrome öffnen.
2. Auf **„Datenordner verbinden“** klicken und den Ordner **`daten`** auswählen.
   (Wird versehentlich der übergeordnete Ordner `Werbeplanung` gewählt, findet das Tool den Unterordner `daten` selbst.)
3. Chrome fragt, ob die Seite Dateien bearbeiten darf → **„Dateien bearbeiten“** bzw. **„Bei jedem Besuch zulassen“** wählen.
4. Den eigenen **Namen** eingeben (im Fachbereichs-Tool zusätzlich den **eigenen Fachbereich**). Bekannte Namen werden vorgeschlagen – in der Marketing-Planung die Personen aus den Stammdaten, im Fachbereichs-Tool alle, die schon Anfragen gestellt haben. Wer seinen Namen anders schreibt (z. B. „evelyn“), bekommt automatisch die vorhandene Schreibweise. Beides wird nur in diesem Browser gemerkt und ist jederzeit über das Menü **⚙ (dein Name)** oben rechts änderbar. Dort lässt sich auch der Datenordner wechseln.

Beim nächsten Öffnen merkt sich Chrome den Ordner. Manchmal fragt Chrome nach einem Neustart kurz nach – dann genügt ein Klick auf „Weiter mit Ordner „daten““.

## 3. Bedienung für Fachbereiche (Werbeanfragen.html)

- **Werbemittel-Zähler (oben rechts neben „Stand“):** zeigt unauffällig, wie viele Werbemittel das Marketing im laufenden Kalenderjahr schon erstellt hat, z. B. „**128** Werbemittel erzeugt in 2026“. Gezählt wird jedes Werbemittel, das in der Werbeplanung abgehakt wurde, nach dem Datum des Häkchens – auch zu Anfragen älterer Semester. Wird ein Haken zurückgenommen, sinkt die Zahl. Sie aktualisiert sich mit „Aktualisieren“ bzw. automatisch alle 2 Minuten; am 1. Januar beginnt sie bei 0. Bei schmalem Fenster wird sie (wie „Stand“) ausgeblendet.
- **Neue Anfrage:** Knopf „Neue Anfrage“. Das Formular führt in vier Schritten durch die Angaben: *Was – Wann – Welche Werbung – Text und Bild*. Pflicht sind nur Titel und Fachbereich (ist vorausgewählt). Werbemittel sind optional – ohne Auswahl erstellt das Marketing die Standardwerbung. Nach dem Absenden sagt eine Meldung, wie es weitergeht, und die neue Anfrage leuchtet in der Liste kurz hellblau auf.
  - **Kursnummern:** immer **mit Semesterkennung** im Format `XXX-XXXXX`, z. B. `271-41234` (nicht nur `41234`; die Kennung endet auf 1 oder 2) – sonst weist das Formular beim Absenden darauf hin. Geprüft wird nur, wenn das Feld neu ausgefüllt oder geändert wird; ältere Anfragen lassen sich weiter bearbeiten. Mehrere mit Komma oder Schrägstrich trennen; weitere Nummern dürfen ohne Kennung folgen: `271-10019/10025` wird zu `271-10019, 271-10025`.
  - **Semester** wird aus der ersten Kursnummer übernommen und unter der Kursnummer angezeigt. Über „ändern“ lässt es sich anders wählen.
  - **Termin:** „Einzeltermin“, „Zeitraum“ (von–bis, z. B. „zwischen 19.01. und 15.02.“) oder „Ohne festes Datum“ (Freitext wie „ganzes Semester“).
  - **Werbemittel** wählst du per Klick auf die Kacheln (mehrere möglich), die **Priorität** über die drei Knöpfe.
  - Unter **„Wo liegt das Bild?“** trägst du den Ordner auf dem Laufwerk ein – bitte immer angeben, sofern möglich. Eine **Anmerkung** steht unter „Weitere Angaben“.
  - **Hinweise beim Ausfüllen** (nichts wird gesperrt): Liegt der Kursbeginn in der Vergangenheit oder in höchstens 14 Tagen (Frist „dringend“ aus den Stammdaten), erscheint unter dem Datum ein Hinweis. Gibt es im selben Semester schon eine laufende Anfrage mit derselben Kursnummer (gestoppte und abgelehnte zählen nicht), fragt das Tool vor dem Absenden nach („Trotzdem absenden“ oder zurück zum Formular).
  - **Als Vorlage kopieren:** In den Details einer Anfrage öffnet dieser Knopf eine neue Anfrage mit denselben Werten – nur Kursnummer und Termin bleiben leer. Praktisch für Reihen.
- **Semester:** Die Auswahl „Semester“ (262, 271, … oder „Alle“) zeigt ein Semester oder alle – beim Start „Alle“ (alle geladenen Semester, also das aktuelle und das nächste). Bei „Alle“ ist die Liste nach Semester gegliedert. Ältere Semester stehen unten in der Auswahl und werden nachgeladen. Die Auswahlfelder zeigen Anzahlen: „262 (15)“ = Anfragen im Semester, „Kultur (4)“ = Anfragen des Fachbereichs im gewählten Semester.
- **Liste:** Beim ersten Start sieht man den eigenen Fachbereich. Über die Filter (Fachbereich, Status, Werbemittel, Suche) sind alle Anfragen aller Fachbereiche sichtbar und bearbeitbar. Fachbereich, Werbemittel und Status-Auswahl merkt sich das Tool für den nächsten Start (im Browser, je PC); das Semester startet immer mit „Alle“. Die **Suche** findet Titel, Kursnummer, Fachbereich, die Person, die die Anfrage angelegt hat, sowie Textwunsch und Anmerkung.
- **Status-Auswahl:** Das Auswahlfeld **„Status“** in der Filterzeile filtert nach „Alle · neu · eingeplant · abgeschlossen …“ – jeweils mit Anzahl, z. B. „● neu (4)“. Aktive Filter erscheinen als Chips („Fachbereich: Kultur ×“) und lassen sich einzeln entfernen. Darunter erklärt **„Was bedeuten die Status?“** (aufklappbar) beide Status in wenigen Sätzen.
- **Kompakte Liste:** Jede Anfrage ist eine Zeile mit Status, Kursbeginn (in den nächsten sechs Wochen zusätzlich „in 9 Tagen“), Ersteller als Namenskürzel (z. B. „SK“ – der volle Name steht im Tooltip) und Werbemittel-Symbolen (ohne Werbemittel: „–“). Die Anzahl der Posts steht in den Details. Den Fachbereich zeigt der farbige Streifen links (Farbe wie in den Stammdaten). Ein Klick auf den Titel klappt Details, den Kommentar des Marketings und die geplanten Posts auf. Abgeschlossene Anfragen und solche mit „keine Kapazität“ sind grau abgeschwächt. Kurse, deren Beginn schon vorbei ist, stehen eingeklappt am Ende unter **„Bereits begonnen“** – oben steht, was als Nächstes kommt.
- **Bearbeiten:** jederzeit möglich. Ist die Anfrage schon in Arbeit, erscheint vor dem Speichern ein Hinweis – das Marketing sieht deine Änderung markiert.
- **Zwei Status:** „Status Marketing“ (neu, eingeplant, abgeschlossen, keine Kapazität) setzt das Marketing. **„Dein Kursstatus“** setzt der Fachbereich direkt in der Liste – ohne Formular, wird sofort gespeichert: *➤ Bewerben* (Normalfall), *Kurs voll*, *Kurs ausgefallen* oder *zurückgezogen*. Ein gesetzter Kursstatus stoppt die Werbung: Die Zeile wird grau schraffiert, und das Marketing sieht die Anfrage deutlich als „vom Fachbereich gestoppt“ markiert. Zurück auf „Bewerben“ macht das rückgängig. Nach jeder Änderung bietet die Meldung unten rechts einige Sekunden lang den Knopf **„Rückgängig“** an – für Verklicker.
- **Keine Kapazität:** Hat das Marketing eine Anfrage abgelehnt, steht seine Begründung direkt unter der zugeklappten Zeile („Marketing: …“).
- **Umsetzung der Werbemittel:** In den Details jeder Anfrage siehst du, welche Werbemittel das Marketing schon erledigt hat – grün mit Haken ✓ und Datum, offene ohne Haken. Dazu gehört auch die **Standardwerbung**, die das Marketing bei jeder Anfrage erstellt (z. B. VA-Kalender), gekennzeichnet mit „(Standard)“. In der Liste sind erledigte Werbemittel-Symbole ebenfalls grün mit Haken.
- **„★ aktualisiert“ – seit deinem letzten Besuch:** Anfragen mit neuer Rückmeldung oder neuen Posts sind gelb hinterlegt und tragen die Marke „★ aktualisiert“ (ebenso Newsletter-Themen mit neuer Rückmeldung). „Als gesehen markieren“ blendet die Hervorhebung aus. Nicht zu verwechseln mit dem Status „neu“ (grau) – der heißt: vom Marketing noch nicht eingeplant.

- **Newsletter (Reiter oben, neu in 1.0):** Das Marketing legt die Versandtermine fest; du reichst Themen dafür ein – bis zum Versandtag.
  - **Thema einreichen:** Knopf „Thema einreichen“ (im Reiter, an jeder Ausgabe oder im Hinweis über der Anfragenliste). Wähle den Newsletter und dann entweder **„Eine bestehende Anfrage“** (Kurse des eigenen Fachbereichs stehen oben; optional ein Hinweis, was hervorgehoben werden soll) oder **„Neue Themenidee“** mit Überschrift, Fachbereich und kurzem Text. Aus den Details einer Anfrage geht es auch direkt: **„Für Newsletter vorschlagen“**. Eine Anfrage kann in mehreren Newslettern stehen, aber nur einmal je Newsletter.
  - **Sichtung:** Das Marketing sichtet jedes Thema – **angenommen**, **abgelehnt** (meist mit Kommentar) oder in einen anderen Newsletter **verschoben**. Das Ergebnis steht am Thema; neue Rückmeldungen seit deinem letzten Besuch sind gelb markiert und als Zahl am Reiter sichtbar. Solange ein eigenes Thema „noch nicht gesichtet“ ist, kannst du es über **„Ändern“** bearbeiten oder **zurückziehen**.
  - **Hinweis über der Anfragenliste:** zeigt immer den nächsten Newsletter. Ab dem Vorlauf (Standard 14 Tage vor Versand) ist er hervorgehoben: „Newsletter in Vorbereitung – jetzt Themen vorschlagen“.
  - Vergangene und entfallene Newsletter stehen eingeklappt unten. Entfällt ein Termin, stehen seine Themen oben unter „Termin entfallen“, bis das Marketing sie neu zuordnet.
  - Das Werbemittel „Newsletter“ im Anfrageformular gibt es nicht mehr – der Reiter ersetzt es.

- **SM-Planungskalender (zweiter Reiter oben):** Zeigt den Redaktionskalender des Marketings – dieselbe Monats- und Listenansicht mit Ferien und vhs-Terminen, aber **nur zum Ansehen**. Filter: Fachbereich (nur Posts zu Anfragen dieses Fachbereichs), Kanal, Status. Ein Klick auf einen Post zeigt Datum, Status, Kanäle und Text; „Zur Anfrage“ springt zur zugehörigen Anfrage und klappt sie auf. Ändern können Posts nur Marketing-Mitarbeitende in der Marketing-Planung. Wie in der Marketing-Planung zeigt der Kalender den Kursstart (▸) eingeplanter oder beworbener Kurse und die Newsletter-Versandtermine; die Listenansicht ist nach Kalenderwochen gegliedert.

## 4. Bedienung für das Marketing (Marketing-Planung.html)

Die Navigation oben: **Übersicht · Anfragen · Kalender · Werbemittel · Newsletter · Ideen** für die tägliche Arbeit, dazu **⚙ Verwaltung** (Stammdaten, Export, Papierkorb).

- **Übersicht (Startseite) – der Arbeitsablauf in drei Schritten:** Oben zeigt eine **Ablaufleiste** „① Sichten → ② Umsetzen → ③ Abschließen“ den Stand aller drei Schritte (z. B. „12 zu sichten“, „⚠ 2 dringend · 82 Werbemittel offen“); ein Klick springt zum Schritt. Darunter sind die Schritt-Kästen durch eine Linie verbunden: Ein Schritt ohne Aufgaben zeigt ✓ und ist grau eingeklappt, der erste Schritt mit Aufgaben ist kräftiger umrandet („hier weitermachen“). Alle Listen haben links eine Datumsspalte (Kursbeginn bzw. Post-Datum) und den Farbstreifen des Fachbereichs.
  1. **Sichten:** neue und vom Fachbereich geänderte oder gestoppte Anfragen. Verlassen kann eine Anfrage diesen Schritt nur durch das Marketing („Einplanen“ bzw. „Gesehen“) – auch eine neue Anfrage, die der Fachbereich noch vor der Sichtung auf „Kurs voll“, „ausgefallen“ oder „zurückgezogen“ setzt, bleibt hier stehen. **„Sichten starten“** öffnet die erste direkt unter ihrer Tabellenzeile; „Einplanen“ führt zur nächsten, bis „Alles gesichtet“ erscheint.
  2. **Umsetzen:** dringende Anfragen, **fällige Werbemittel** (Vorlauf erreicht, siehe unten) und alle offenen Werbemittel (mit „davon n dringend“ und „davon n fällig“); „Werbemittel abhaken ›“ führt zur Arbeitsliste. Bei mehr als 6 dringenden führt „… und n weitere unter „Anfragen“ anzeigen“ zur ganzen Liste.
  3. **Abschließen:** Anfragen, bei denen alle Werbemittel erledigt sind (Knopf „Abschließen“), und vergangene Posts, die noch nicht auf „veröffentlicht“ stehen (Knopf ▾) sowie Newsletter, deren Versandtag vorbei ist und die noch auf „geplant“ stehen (Knopf „Versendet“). Dieser Schritt ist standardmäßig zugeklappt („Anzeigen (n)“, das Tool merkt sich die Wahl pro PC); geplante Posts zu gestoppten Kursen stehen auch zugeklappt als ⚠-Hinweis im Kopf.

  Darunter über die volle Breite **„Kurse der nächsten 14 Tage“** (Kursbeginn, Kurs, Fachbereich, Status, Stand der Werbemittel mit Fortschrittsbalken, Abgeschlossenes grau – ein Klick auf den Namen öffnet die Anfrage unter „Anfragen“), dann Posts der nächsten 7 Tage (gegliedert nach Heute, Morgen, Wochentag) und **„Zuletzt bearbeitet (Team)“** (gegliedert nach Heute, Gestern, Früher; was Kolleg*innen seit deinem letzten Besuch geändert haben, ist mit „★ Neu“ markiert, deine eigenen Einträge zeigen „du“) – so siehst du, woran Kolleg*innen gerade gearbeitet haben, und vermeidest Doppelarbeit. Alle drei Bereiche lassen sich einklappen; das Tool merkt sich das pro PC. Die Kurzanleitung „So funktioniert die Werbeplanung“ ist beim ersten Besuch aufgeklappt.
- **Newsletter vorbereiten:** Ab dem Newsletter-Vorlauf (Standard 14 Tage, Stammdaten › Einstellungen) steht unter der Ablaufleiste ein kleiner Hinweis je Ausgabe mit Versanddatum, Zahl der Themen und wie viele noch ungesichtet sind; „Zum Newsletter“ öffnet sie.
- **Nächster Schritt:** Oben in den Details jeder Anfrage steht, was als Nächstes ansteht (z. B. „Einplanen“, „Gesehen“, „SM planen“, „Abschließen“) – mit passendem Knopf.
- **Dringend:** Eine Anfrage ist dringend, wenn sie noch „neu“ (nicht eingeplant) ist und der Kurs innerhalb von 14 Tagen beginnt. Die Frist lässt sich unter Verwaltung › Stammdaten › Einstellungen ändern. Die Liste „Anfragen“ sortiert standardmäßig nach Dringlichkeit und zeigt bei jedem Kurs „in 9 Tagen“ o. Ä.
- **Fällig (Vorlauf je Werbemittel, neu in 1.0):** Jedes Werbemittel hat in den Stammdaten einen **Vorlauf** in Tagen – so lange vor Kursbeginn muss es fertig sein (Voreinstellung z. B. Flyer und Plakat 42, VA-Kalender 28, Presse und Bezahlwerbung 21, Kachel und Monitor 14, Social Media 10, InFü 56 Tage). Ab diesem Tag gilt ein noch nicht abgehaktes Werbemittel einer laufenden Anfrage als **fällig**. Bezugsdatum ist der Kursbeginn (bei einem Zeitraum der Anfang); Anfragen ohne Datum und Kurse, die schon begonnen haben, werden nicht fällig. Ein leeres Feld bedeutet: kein Hinweis für dieses Werbemittel. Fälligkeit gilt für gewünschte Werbemittel und die Standardwerbung. „Dringend“ (Sichten) und „fällig“ (Umsetzen) sind zwei getrennte Hinweise.
  - Sichtbar in der Übersicht (Schritt ②), unter „Anfragen“ (Marke „Flyer fällig“, Filter „Nur … fällige“), in der Werbemittel-Arbeitsliste (eigene Gruppe „Fällig“ ganz oben, Hinweis „fällig seit 3 Tagen“ bzw. „fällig am …“) und an jedem Werbemittel in den Details.
- **Anfragen** (bis Version 0.7 „Eingang“): startet mit dem Status **„Offen“** – alles, was noch nicht abgeschlossen ist (Auswahlfeld „Status“ in der Filterzeile). Hat der Fachbereich einen Kursstatus gesetzt (voll, ausgefallen, zurückgezogen), steht in der Statusspalte statt der Auswahl der Kursstatus als Kennzeichen (z. B. „Kurs voll“), die Zeile ist grau schraffiert, und noch geplante Posts werden als „prüfen“ gemeldet. Die Übersicht zeigt neu gestoppte Anfragen unter ① Sichten und ihre noch geplanten Posts unter ③ Abschließen; im Kalender sind solche Posts mit ⚠ markiert. Tabelle mit Anfrage, Status, Kursbeginn, Werbemittel (Symbole + Fortschritt) und Priorität. Unter dem Status „neu“ steht, wie lange die Anfrage schon wartet („wartet seit 12 Tagen“, ab Eingang gerechnet). Häufige Filter stehen oben, weitere (Priorität, Kursbeginn, „Nur …“) unter **„Weitere Filter“**. Die Auswahl **Semester** steht vorne in der Filterzeile (Start: „Alle“); bei „Alle“ trennen Zwischenzeilen die Semester. Status-Auswahl (u. a. „Offen“) und Filter-Chips helfen beim Eingrenzen. Abgeschlossene Anfragen und „keine Kapazität“ sind grau abgeschwächt; Semester- und Fachbereichsauswahl zeigen Anzahlen. Ab etwa 1100 Pixel Fensterbreite bleibt der Tabellenkopf beim Scrollen stehen (auch in der Werbemittel-Arbeitsliste). Fachbereich, Werbemittel, Priorität und Status-Auswahl merkt sich das Tool für den nächsten Start. Ein Sprung aus der Übersicht setzt die Filter nur für diesen Moment zurück. Die Suche findet wie bei den Fachbereichen auch Fachbereich, Person, Textwunsch und Anmerkung.
- **Fenstertitel:** Gibt es etwas zu sichten, steht die Zahl aus Schritt ① der Übersicht vorn im Fenstertitel, z. B. „(3) Werbeplanung – Marketing“ – sichtbar auch in der Windows-Taskleiste.
  - Markierungen: **★ Neu** (noch keine Rückmeldung), **✎ nach Rückmeldung geändert** (Klick zeigt die geänderten Felder; „Gesehen“ entfernt die Markierung), **⚠ dringend**.
- **Details unter der Zeile:** Ein Klick auf den Titel klappt die Details direkt unter der Tabellenzeile auf. Mit **‹ Vorherige / Nächste ›** blätterst du durch die gefilterte Liste. Hast du etwas eingetragen und nicht gespeichert, fragt das Tool vor dem Wechseln nach. Esc schließt die Details.
  - **Textbausteine** über dem Kommentarfeld fügen häufige Antworten ein („…“ wird markiert, damit du es gleich überschreibst). Pflege unter Verwaltung › Stammdaten › Textbausteine.
  - **Werbemittel abhaken:** Unter „Umsetzung der Werbemittel“ steht jedes gewünschte Werbemittel plus die **Standardwerbung**. Ein Haken wird sofort gespeichert; der Fachbereich sieht es grün. Sind alle abgehakt, schlägt das Tool „abgeschlossen“ vor.
- **Werbemittel (Arbeitsliste):** Ein Klick auf den Titel einer Anfrage öffnet ihre Details direkt unter der Zeile – ohne Wechsel in die Liste „Anfragen“. „Vorherige/Nächste“ (oder J/K) blättert durch die Arbeitsliste; ein zweiter Klick auf den Titel schließt die Details wieder. Wähle oben ein Werbemittel, z. B. „Flyer“, markiere die passenden Anfragen (Häkchen links, „alle auswählen“ im Tabellenkopf) und klicke auf **„Als erledigt markieren“**. Erst der Knopf speichert – ein versehentliches Häkchen richtet also nichts an. Mit „Erledigte auch zeigen“ lassen sich erledigte auswählen und über „Als offen markieren“ zurücknehmen. Sind danach bei Anfragen alle Werbemittel erledigt, fragt das Tool einmal gesammelt, ob sie auf „abgeschlossen“ gesetzt werden sollen. Bei der Standardsortierung ist die Liste nach Fälligkeit gegliedert: Kursbeginn in den nächsten 14 Tagen (Frist „dringend“), in den nächsten 6 Wochen, später, ohne Datum, bereits begonnen.
  - Die Tabelle lässt sich per Klick auf die Spaltenköpfe sortieren (Standard: dringende zuerst). Die Spalte **Hinweise** zeigt nur, was für die Arbeit zählt: „fällig“, „dringend“, „noch nicht gesichtet“, „geändert“ und den Gesamtfortschritt der Anfrage.
  - Bei Werbemitteln, die über Posts geplant werden (Social Media, Social Media bezahlt), gibt es zusätzlich die Spalte **Posts** mit Anzahl und nächstem Termin bzw. dem Knopf „SM planen“. Welche Werbemittel das sind, legst du in den *Stammdaten* über das Häkchen „über Posts geplant“ fest.
- **SM planen:** legt aus einer Anfrage einen Social-Media-Post mit vorausgefülltem Thema, Inhalt und Verknüpfung an. **„Als Serie anlegen“** erzeugt mehrere Posts auf einmal (z. B. 3 Wochen, 1 Woche und 1 Tag vor Kursbeginn); Wochenenden und Ferien werden auf den Werktag davor gelegt. Beim ersten Post schlägt das Tool „eingeplant“ vor.
- **Kalender:** Monats- und Listenansicht. Ferien sind schraffiert, vhs-Termine gelb, Wochenenden grau. Neuer Post per Klick auf einen Tag oder das „+“. **▸ Kursstart** markiert den Kursbeginn eingeplanter oder schon beworbener Kurse – so fällt auf, wenn vor einem Start noch kein Post liegt. Die Listenansicht ist nach Kalenderwochen gegliedert, die laufende Woche ist hervorgehoben. Der kleine Knopf **▾** an jedem Post setzt den Status mit einem Klick (z. B. „veröffentlicht“) oder verschiebt den Post auf ein anderes Datum.
- **Newsletter (neu in 1.0):** **„+ Neuer Termin“** legt einen Versandtermin an (Datum, optional Bezeichnung und Notiz; Status geplant · versendet · entfällt). Jede Ausgabe ist eine Karte mit allen eingereichten Themen – Anfragen (mit Kursbeginn und Kursstatus) und Themenideen der Fachbereiche.
  - **Sichten:** „Annehmen“ mit einem Klick, oder **„Sichten …“** für abgelehnt/angenommen mit Kommentar an den Fachbereich und zum **Verschieben** in eine andere Ausgabe. Die Zahl am Reiter zeigt ungesichtete Themen.
  - **„Eigenes Thema“** fügt ein Thema des Marketings hinzu (gleich angenommen). **„Themen als CSV“** exportiert die angezeigten Ausgaben.
  - Nach dem Versand **„Als versendet markieren“** (sonst erinnert Schritt ③ der Übersicht daran). Wird ein Termin gelöscht oder auf „entfällt“ gesetzt, bleiben seine Themen erhalten und stehen oben unter „Themen ohne Ausgabe“, bis du sie einer anderen Ausgabe zuordnest oder ablehnst.
  - Im Kalender stehen die Versandtermine mit Brief-Symbol; ein Klick öffnet die Ausgabe. In den Details einer Anfrage steht, für welche Newsletter sie vorgeschlagen ist.
- **Ideen:** Ideen erfassen und mit „In Post übernehmen“ in den Kalender bringen.
- **Verwaltung › Stammdaten:** Semester, Einstellungen (Frist „dringend“, Vorlauf „Newsletter vorbereiten“), Fachbereiche (mit Farbe), Werbemittel (mit Symbol und Vorlauf in Tagen), Kanäle, Prioritäten, Marketing-Personen, Fachbereichs-Personen (Namensauswahl im Werbeanfragen-Tool; Marketing-Personen sind die Namensauswahl in der Marketing-Planung – wer fehlt, wählt „Mein Name fehlt – selbst eingeben“) und Textbausteine. Jeder Bereich ist einklappbar. Verwendete Werte können nur deaktiviert, nicht gelöscht werden. Erst „Stammdaten speichern“ übernimmt die Änderungen. **Passwortschutz (ab 1.1):** Die Stammdaten öffnen sich erst nach Eingabe des Passworts **vhs** (Groß-/Kleinschreibung egal). Es gilt, bis das Fenster geschlossen wird (auch über F5 hinweg); „Stammdaten sperren“ sperrt sofort wieder.
- **Verwaltung › Export:** CSV-Dateien für Excel (Semikolon, UTF-8) und die **Gesamtsicherung** als JSON-Datei.
- **Verwaltung › Papierkorb:** gelöschte Posts, Termine, Ideen, Newsletter-Termine und Newsletter-Themen wiederherstellen (auch von Fachbereichen zurückgezogene Themen).
- **Dunkler Modus:** Der Knopf **„Dunkler Modus“** oben rechts schaltet zwischen hell und dunkel um (gilt pro PC für beide Tools, offene Fenster ziehen mit). Ohne eigene Wahl richtet sich die Werbeplanung nach der Windows-Einstellung. Auch im dunklen Modus sind alle Texte nach WCAG 2.2 AA lesbar; Ausdrucke sind immer hell.
- **Tastaturkürzel:** **N** neuer Post · **/** Suche · **J/K** nächste/vorherige Anfrage · **?** Liste aller Kürzel. Sie wirken nicht, solange du in einem Feld tippst, und lassen sich im Menü ⚙ oben rechts ausschalten.

## 5. Gut zu wissen (beide Tools)

- **Aktualisieren:** Knopf oben rechts; zusätzlich lädt das Tool alle 2 Minuten und beim Zurückkehren ins Fenster automatisch neu, solange kein Formular geöffnet ist und nichts Ungespeichertes ansteht. „Stand: hh:mm“ zeigt den letzten Ladezeitpunkt.
- **Gleichzeitiges Arbeiten:** Jeder Eintrag ist eine eigene Datei, mehrere Personen kommen sich nicht in die Quere. Bearbeiten zwei Personen **denselben** Eintrag, wird das beim Speichern erkannt: Es wird nichts überschrieben, sondern ein Hinweis mit „Neu laden“ und „Meine Änderungen anzeigen“ gezeigt.
- **Beschädigte Dateien** werden übersprungen; oben rechts erscheint dann „⚠ 1 Datei übersprungen“ – ein Klick zeigt, welche. Alle anderen Einträge funktionieren weiter.
- **Meldungen** („gespeichert“ usw.) erscheinen kurz unten rechts; lange Meldungen und solche mit Knopf bleiben länger, und solange Maus oder Tastaturfokus darauf liegen, bleiben sie stehen. Warnungen und Fehler bleiben stehen, bis du sie schließt.
- **Fenster schließen:** Hast du in einem Formular etwas eingetragen und nicht gespeichert, fragt Chrome beim Schließen des Fensters oder bei F5 nach („Website verlassen?“). Ohne ungespeicherte Eingaben kommt keine Rückfrage.
- **Bedienung per Tastatur:** Tab/Umschalt+Tab zum Wechseln, Enter/Leertaste zum Auslösen, Esc schließt Dialoge. „Zum Inhalt springen“ erscheint mit der ersten Tab-Taste.
- **Fußzeile:** Unten stehen die Versionsnummer, ein Link zur **Kurzanleitung** und **„Problem melden“** (öffnet eine Mail mit Version und Tool im Betreff).
- **Neue Version:** Liegt auf dem Laufwerk eine neuere Version, als dein offenes Fenster nutzt, erscheint der Hinweis „Es gibt eine neue Version … Bitte lade das Fenster neu: Taste F5“.
- **Begriffe:** *Anfrage* = Wunsch eines Fachbereichs nach Werbung für einen Kurs · *Werbemittel* = Flyer, Plakat, Social Media usw. · *Post* = ein geplanter Social-Media-Beitrag im Kalender · *Ausgabe* = ein Newsletter-Versandtermin · *Thema* = Vorschlag für eine Ausgabe (Anfrage oder Themenidee) · *Vorlauf* = Tage vor Kursbeginn, ab denen ein Werbemittel fällig ist · *Status Marketing* = neu, eingeplant, abgeschlossen, keine Kapazität (setzt das Marketing) · *Kursstatus* = Kurs voll, Kurs ausgefallen, zurückgezogen (setzt der Fachbereich) · *gestoppt* = Anfrage mit gesetztem Kursstatus, hier ist nichts mehr zu tun.
- **Keine Netzwerkzugriffe:** Die Tools laden nichts aus dem Internet (prüfbar in Chrome mit F12 → Netzwerk).

## 6. Technische Hinweise (für die Administration)

- Ablage: eine JSON-Datei je Eintrag (`<id>.json`, UTF-8, eingerückt) in `anfragen/<Semester>/`, `rueckmeldungen/<Semester>/` (Dateiname = id der Anfrage), `posts/<Jahr>/`, `termine/<Jahr>/`, `ideen/`, `newsletter/<Jahr des Versands>/` (Ausgaben) und `newsletter-themen/<Jahr des Versands>/` (Themen; Feld `ausgabeId`, bei Anfragen `anfrageId`). Themen liegen bewusst nicht in der Anfrage: Sonst gälte eine Anfrage nach jedem Vorschlag beim Marketing als „nach Rückmeldung geändert“. Wird ein Versanddatum in ein anderes Jahr verlegt, zieht die Marketing-Planung die Themen mit um.
- Jeder Datensatz hat `id`, `version`, `erstelltVon`, `erstelltAm`, `geaendertVon`, `geaendertAm`, `geloescht`. Vor jedem Speichern wird die Datei neu gelesen; weicht `version` ab, wird nicht gespeichert.
- Gelöscht wird nie physisch (`geloescht: true`). Ausnahme: Ändert sich Semester bzw. Jahr eines Eintrags, wird die Datei in den passenden Ordner verschoben.
- „Nach Rückmeldung geändert“ wird über die Versionsnummer der Anfrage bestimmt, die die Rückmeldung mitspeichert (`anfrageVersion`). Das ist unabhängig von abweichenden PC-Uhren.
- Beim Start werden nur das aktuelle und das nächste Semester (plus später angelegte) geladen, parallel mit bis zu 16 Dateien gleichzeitig.
- `programm.json` im Datenordner enthält die neueste Programmversion, die schon einmal gestartet wurde. Die Tools pflegen sie selbst (nur nach oben). **Bei jedem Update auf dem Laufwerk die Versionsnummer in `app/core.js` (`WP.META.version`) erhöhen**, sonst bemerken offene Fenster das Update nicht. Wird eine ältere Version zurückgespielt (oder öffnet eine Testkopie mit höherer Nummer die echten Daten), erscheint der Hinweis höchstens einmal: Ist nach F5 immer noch die ältere Version aktiv, setzt das Tool die Datei zurück.
- „Problem melden“ öffnet das Mailprogramm. Die Empfängeradresse steht in `app/core.js` unter `WP.META.supportMail` (derzeit tobias.goetz@vhs-fuerth.de; leer = ohne Empfänger).
- Antwortet der gemerkte Datenordner beim Start nicht (z. B. Netzlaufwerk getrennt), zeigt das Tool nach wenigen Sekunden die Startseite mit Hinweis, statt leer zu bleiben.
- Der Passwortschutz der Stammdaten ist nur eine Vorsichtsmaßnahme gegen versehentliches Ändern, keine Zugriffssicherung: Das Passwort steht im Quelltext (`SD_PASSWORT` in `Marketing-Planung.html`), und `stammdaten.json` liegt offen im Datenordner. Entsperrt wird pro Fenster über `sessionStorage`.
- Der Ordnerzugriff wird pro Browser in IndexedDB gemerkt; Name und Fachbereich in `localStorage`. Es gibt bewusst keine Anmeldung und keine Zugriffspasswörter – die Rollentrennung erfolgt nur über die beiden Oberflächen (einzige Ausnahme: die Vorsichtssperre der Stammdaten, siehe oben).
- Das Logo `app/logo.png` ist eine verkleinerte Kopie von `Logo_HQ_pos.png` (unverändert, nur skaliert).
- Symbole liegen in `app/icons/` (SVG als Favicon, ICO für Favicon und Windows-Verknüpfungen). Werbeanfragen: Megafon auf Hellblau B; Marketing-Planung: Kalender mit Haken auf vhs Blau.
- Drucken (Strg+P) gibt nur den Inhalt aus – ohne Navigation, Filter und Knöpfe. Gut geeignet für den Kalender (Monat oder Liste), die Liste „Anfragen“ und die „Kurse der nächsten 14 Tage“.
- Die `…-installieren.cmd` suchen Chrome (ersatzweise Edge) und legen eine Verknüpfung mit `--app=<Pfad zur HTML-Datei>` an. Liegt der Ordner später woanders, das Skript einfach erneut ausführen. Die `…-deinstallieren.cmd` löschen nur eine Verknüpfung, deren Aufruf tatsächlich auf die jeweilige HTML-Datei zeigt; gleichnamige fremde Verknüpfungen bleiben stehen. Den Ordner `%LOCALAPPDATA%\vhs-Werbeplanung` entfernen sie erst, wenn kein Symbol mehr darin liegt.
- Schrift: Verdana (auf jedem Windows-PC vorhanden). Die Grundgröße ist auf 15 px gesetzt, weil Verdana breiter läuft als Arial.
- Die Symbole in `app/symbole.js` sind eine Auswahl aus **Lucide Icons** (ISC-Lizenz, Lizenztext im Dateikopf). Sie liegen lokal vor; es wird nichts aus dem Internet geladen. Das Symbol eines Werbemittels steht in `stammdaten.json` im Feld `symbol`, das Merkmal „über Posts geplant“ im Feld `posts` (fehlt es, gelten Social Media und Social Media (bezahlt) als Post-Werbemittel), der Vorlauf im Feld `vorlauf` (Tage; `null` = kein Hinweis; fehlt das Feld, gilt die Voreinstellung aus `WP.VORLAUF_STANDARD`). Der Newsletter-Vorlauf steht in `einstellungen.newsletterVorlauf`.
- **Update auf 1.0:** Steht „Newsletter“ in bestehenden Stammdaten noch unter „Gesondert abgefragte Werbemittel“, blenden beide Tools den Eintrag beim Laden aus; aus `stammdaten.json` verschwindet er beim nächsten „Stammdaten speichern“.

## 7. Lizenz

Die Software steht unter der **MIT-Lizenz** – © 2026 Tobias Götz. Der vollständige Lizenztext liegt in der Datei `LICENSE` (englisches Original, rechtlich maßgeblich), eine deutsche Übersetzung in `LIZENZ.md`.

Ausgenommen sind eingebundene Fremdbestandteile:
- **Symbole** (`app/symbole.js`): Auswahl aus Lucide Icons, ISC-Lizenz (Lizenztext im Dateikopf).
- **vhs-Logo** (`app/logo.png`): Marke des Deutschen Volkshochschul-Verbands bzw. der Volkshochschule Fürth gGmbH – nicht von der MIT-Lizenz erfasst.
