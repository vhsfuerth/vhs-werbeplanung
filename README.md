<p align="center">
  <img src="app/icons/anfragen.svg" alt="" width="88">
  &nbsp;&nbsp;
  <img src="app/icons/planung.svg" alt="" width="88">
</p>

<h1 align="center">AdPlanner</h1>

<p align="center">
  Werbeanfragen und Werbeplanung für Volkshochschulen – ohne Server, ohne Installation, ohne Cloud.
</p>

---

Der **AdPlanner** organisiert die Werbung für Kurse und Veranstaltungen: Fachbereiche melden an, was beworben werden soll, das Marketing sichtet, plant und setzt um. Entwickelt für die Volkshochschule Fürth, wo er eine gemeinsam genutzte Excel-Datei ersetzt.

Die Anwendung besteht aus HTML-Dateien, die direkt im Browser laufen. Alle Daten liegen als JSON-Dateien in einem gemeinsamen Ordner, zum Beispiel auf einem Netzlaufwerk.

## Die beiden Module

| Modul | Datei | Für wen |
|---|---|---|
| **Werbeanfragen** | `Werbeanfragen.html` | Fachbereiche |
| **Werbeplanung** | `Marketing-Planung.html` | Marketing |

### Werbeanfragen

- Werbung für Kurse und Veranstaltungen anfragen, mit Termin, gewünschten Werbemitteln, Text und Bildpfad
- Bearbeitungsstand, Kommentare und erledigte Werbemittel sehen
- Werbung stoppen, wenn ein Kurs voll ist oder ausfällt
- Themen für den Newsletter und eigene Werbeideen einreichen
- Social-Media-Kalender des Marketings ansehen

### Werbeplanung

- Übersicht mit drei Schritten: **Sichten → Umsetzen → Abschließen**
- Werbemittel abhaken, mit Hinweis auf dringende Anfragen und fällige Werbemittel
- Social-Media-Posts im Redaktionskalender planen
- Newsletter-Termine und eingereichte Themen verwalten
- Ideenspeicher, Stammdaten, CSV-Export, Gesamtsicherung und Papierkorb

## Voraussetzungen

- **Google Chrome** oder **Microsoft Edge** am Desktop. Firefox und Safari unterstützen den nötigen Ordnerzugriff nicht.
- Ein gemeinsamer Ordner, auf den alle Beteiligten **Lese- und Schreibrechte** haben.
- Für die Desktop-Verknüpfungen: Windows.

## Schnellstart

1. Repository herunterladen (**Code → Download ZIP**) und auf das gemeinsame Laufwerk entpacken.
2. Im entpackten Ordner einen leeren Unterordner `daten` anlegen. Das Repository enthält bewusst keine Daten.
3. `Marketing-Planung.html` in Chrome öffnen, auf **„Datenordner verbinden“** klicken und den Ordner `daten` wählen. Der AdPlanner bietet an, ihn mit Startwerten einzurichten.
4. Unter **Verwaltung → Stammdaten** Fachbereiche, Personen, Semester und Werbemittel an das eigene Haus anpassen.
5. Optional: Mit `Werbeanfragen-installieren.cmd` bzw. `Marketing-Planung-installieren.cmd` eine Desktop-Verknüpfung anlegen.

Nach jedem Neustart des Browsers muss der Ordnerzugriff einmal bestätigt werden. Das ist eine Sicherheitsvorgabe des Browsers.

## Technik

- **Reines HTML, CSS und JavaScript**, ohne Framework, Build-Schritt oder externe Abhängigkeiten
- **Keine Internetverbindung nötig:** Die Anwendung lädt nichts aus dem Netz nach.
- **File System Access API** für den Zugriff auf den Datenordner
- **Eine JSON-Datei je Eintrag:** Mehrere Personen können gleichzeitig arbeiten. Ändern zwei denselben Eintrag, wird das beim Speichern erkannt und nichts überschrieben.
- **Barrierefreiheit** mit dem Ziel WCAG 2.2 AA: Tastaturbedienung, Screenreader-Texte, geprüfte Kontraste, helle und dunkle Darstellung

```
Werbeanfragen.html        Modul für die Fachbereiche
Marketing-Planung.html    Modul für das Marketing
Kurzanleitung.html        eine Seite zum Ausdrucken oder Verlinken
LIESMICH.md               ausführliche Anleitung und technische Hinweise
*-installieren.cmd        Desktop-Verknüpfung anlegen (Windows)
*-deinstallieren.cmd      Desktop-Verknüpfung entfernen
app/                      gemeinsamer Programmcode, Gestaltung und Symbole
```

## Datenschutz und Zugriff

Der AdPlanner hat **keine Anmeldung und keine Rechteverwaltung**. Wer den Datenordner lesen darf, kann alle Einträge lesen, und wer dort schreiben darf, kann sie ändern. Der Zugriff wird allein über die Rechte am Ordner geregelt. Auch das Passwort der Stammdaten schützt nur vor versehentlichen Änderungen.

Die Einträge enthalten Namen von Mitarbeitenden. Der Ordner `daten` gehört deshalb nicht in ein öffentliches Repository und ist in der `.gitignore` ausgeschlossen.

## Dokumentation

- [LIESMICH.md](LIESMICH.md): Einrichtung, Bedienung und technische Hinweise
- [Kurzanleitung.html](Kurzanleitung.html): das Wichtigste auf einer Seite (nach dem Herunterladen im Browser öffnen)

## Lizenz

[MIT](LICENSE) © 2026 Tobias Götz ([deutsche Übersetzung](LIZENZ.md)). Entwickelt mit Unterstützung von [Claude Code](https://claude.com/claude-code).

Nicht von der MIT-Lizenz erfasst:

- **vhs-Logo** (`app/logo.png`): geschützte Marke. Wer den AdPlanner für ein anderes Haus nutzt, ersetzt es durch das eigene Logo.
- **Symbole** (`app/symbole.js`): Auswahl aus [Lucide](https://lucide.dev), ISC-Lizenz.
