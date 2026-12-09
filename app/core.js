/* =====================================================================
   vhs Fürth – AdPlanner: gemeinsamer Kern für beide Module (Werbeplanung und Werbeanfragen)
   Autor:   Tobias Götz
   Version: 1.2.4
   Lizenz:  MIT (siehe LICENSE)
   Entwickelt mit Unterstützung von Claude Code (Anthropic)
   ---------------------------------------------------------------------
   Klassisches Skript (kein ES-Modul), weil Chrome Module über file://
   nicht lädt. Stellt das globale Objekt WP bereit.
   Inhalt:
     1. Konstanten und Startwerte der Stammdaten
     2. Hilfsfunktionen (HTML, Datum, Text)
     3. Semesterlogik
     4. Nutzer*in (localStorage)
     5. Gemerkter Ordner (IndexedDB)
     6. Dateizugriff (File System Access API)
     7. Datensätze laden/speichern mit Versionsprüfung
     8. Oberflächen-Bausteine (Meldungen, Dialoge, Formularfehler)
     9. Export (CSV, Download)
    10. Anwendungsrahmen (Start, Verbinden, Aktualisieren)
   ===================================================================== */
"use strict";
(function () {
  const WP = (window.WP = {});
  // supportMail: Adresse für „Problem melden“ (leer = Mailprogramm öffnet sich ohne Empfänger)
  WP.META = { name: "AdPlanner", modulTrenner: " – ", version: "1.2.4",autor: "Tobias Götz", lizenz: "MIT", jahr: "2026", supportMail: "tobias.goetz@vhs-fuerth.de" };

  /* ---------- Hell/Dunkel ----------
     Sofort beim Laden setzen (core.js steht im <head>), damit nichts hell aufblitzt.
     Ohne eigene Wahl folgt der AdPlanner der Windows-Einstellung; die Wahl gilt pro PC für beide Tools. */
  const THEMA_KEY = "wp_thema";
  const themaGemerkt = () => { try { const t = localStorage.getItem(THEMA_KEY); return t === "dunkel" || t === "hell" ? t : null; } catch (e) { return null; } };
  const systemDunkel = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  let themaSitzung = null; // Wahl dieser Sitzung – falls der Browser-Speicher gesperrt ist
  WP.thema = () => themaGemerkt() || themaSitzung || (systemDunkel && systemDunkel.matches ? "dunkel" : "hell");
  function themaAnwenden() {
    const dunkel = WP.thema() === "dunkel";
    document.documentElement.dataset.theme = dunkel ? "dark" : "light";
    const b = document.getElementById("btn-thema");
    if (b) {
      b.setAttribute("aria-pressed", String(dunkel));
      b.querySelector(".btn-thema-icon").className = `btn-thema-icon ik ik-${dunkel ? "mond" : "sonne"}`;
    }
  }
  themaAnwenden();
  if (systemDunkel && systemDunkel.addEventListener) systemDunkel.addEventListener("change", () => { if (!themaGemerkt()) themaAnwenden(); });
  // Andere offene Fenster (z. B. das zweite Tool) ziehen beim Umschalten mit
  window.addEventListener("storage", (e) => { if (e.key === THEMA_KEY) themaAnwenden(); });
  document.addEventListener("DOMContentLoaded", () => {
    const kopf = document.querySelector(".band-innen") || document.querySelector(".kopf-innen"); // rechts in der Kopfleiste
    if (!kopf) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn-thema"; b.id = "btn-thema";
    b.innerHTML = '<span class="btn-thema-icon ik ik-sonne" aria-hidden="true"></span><span class="sr">Dunkler Modus</span>';
    b.title = "Dunkler Modus (zwischen hell und dunkel umschalten)";
    b.addEventListener("click", () => {
      const neu = WP.thema() === "dunkel" ? "hell" : "dunkel";
      themaSitzung = neu;
      try { localStorage.setItem(THEMA_KEY, neu); } catch (e) { /* ohne Speicher gilt die Wahl nur bis zum Schließen */ }
      themaAnwenden(); // setzt Darstellung, aria-pressed und Symbol einheitlich
    });
    kopf.appendChild(b);
    themaAnwenden();
  });

  // Fußzeile mit Meta-Angaben, Kurzanleitung und „Problem melden“ in beide Tools einsetzen
  document.addEventListener("DOMContentLoaded", () => {
    const f = document.getElementById("fusszeile");
    if (!f) return;
    // Fenstertitel „Werbeplanung – AdPlanner | vhs Fürth“ → Modul „Werbeplanung“ (ein Zähler wie „(3) “ fällt weg)
    const m = WP.META, modul = document.title.split("|")[0].split(m.modulTrenner)[0].replace(/^\(\d+\)\s*/, "").trim();
    const betreff = encodeURIComponent(`AdPlanner ${m.version}: Problem im Modul „${modul}“`);
    const text = encodeURIComponent("Was hast du gemacht?\n\n\nWas ist passiert?\n\n\nWas hast du erwartet?\n\n");
    f.innerHTML = String(WP.html`<strong>${m.name}</strong> · Modul ${modul} · Version ${m.version} · © ${m.jahr} ${m.autor} · ${m.lizenz}-Lizenz
      · <a href="Kurzanleitung.html" target="_blank" rel="noopener">Kurzanleitung<span class="sr"> (öffnet in neuem Fenster)</span></a>
      · <a href="${`mailto:${m.supportMail}?subject=${betreff}&body=${text}`}">Problem melden</a>`);
  });

  /** Werbemittel, die das Marketing im Kalenderjahr `jahr` abgehakt hat (Datum des Häkchens, lokale Zeit).
      rueckListen: beliebig viele Listen von Rückmeldungen; doppelte (gleiche id) zählen einmal. */
  WP.werbemittelImJahr = (jahr, ...rueckListen) => {
    const gesehen = new Set();
    let n = 0;
    for (const r of rueckListen.flat()) {
      if (!r || r.geloescht || gesehen.has(r.id)) continue;
      gesehen.add(r.id);
      for (const x of Object.values(r.erledigt || {})) {
        const d = x && x.am ? new Date(x.am) : null;
        if (d && !isNaN(d) && String(d.getFullYear()) === String(jahr)) n++;
      }
    }
    return n;
  };

  /** Frist „dringend“ in Tagen (Stammdaten › Einstellungen, Standard 14) – für beide Tools */
  WP.dringendTage = (sd) => +((sd && sd.einstellungen) || {}).dringendTage || 14;
  /** Vorlauf des Newsletters in Tagen (Stammdaten › Einstellungen, Standard 14): ab dann „Newsletter vorbereiten“ */
  WP.newsletterVorlauf = (sd) => +((sd && sd.einstellungen) || {}).newsletterVorlauf || 14;
  /** Tage von heute bis zum ISO-Datum (negativ = vergangen), null ohne Datum */
  WP.tageBis = (iso) => (iso ? Math.round((WP.parseDate(iso) - WP.parseDate(WP.today())) / 86400000) : null);
  /** Tage relativ in Worten: „heute“, „morgen“, „in 9 Tagen“, „vor 3 Tagen“ ("" ohne Wert) */
  WP.tageText = (t) => {
    if (t == null) return "";
    if (t === 0) return "heute";
    if (t === 1) return "morgen";
    if (t === -1) return "gestern";
    return t > 0 ? `in ${t} Tagen` : `vor ${-t} Tagen`;
  };
  /** Text, in dem die Suche beider Tools sucht: Titel, Kursnummern, Fachbereich, Person, Werbetext und Anmerkung */
  WP.anfrageSuchtext = (a) => [a.titel, (a.kursnummern || []).join(" "), a.fachbereich, a.erstelltVon, a.textwunsch, a.anmerkung]
    .filter(Boolean).join(" ").toLowerCase();
  /** Zuletzt gewählte Filter je Ansicht im Browser merken (nur Komfort – fehlt der Speicher, gelten die Standardfilter) */
  WP.filterGemerkt = (key) => { try { const v = JSON.parse(WP.ls.get("wp_filter_" + key) || "null"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } };
  WP.filterMerken = (key, werte) => WP.ls.set("wp_filter_" + key, JSON.stringify(werte));

  /** Versionsnummern vergleichen ("0.10" > "0.9"): -1, 0 oder 1 */
  WP.versionVergleich = (a, b) => {
    const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return Math.sign(d); }
    return 0;
  };

  /* ================================================================
     1. Konstanten
     ================================================================ */
  // Zwei Seiten setzen den Status einer Anfrage:
  //  – das Marketing (Rückmeldung): MK_STATUS
  //  – der Fachbereich (Feld fbStatus an der Anfrage): FB_STATUS – stoppt die Werbung, hat Vorrang
  WP.MK_STATUS = ["neu", "eingeplant", "abgeschlossen", "keine Kapazität"];
  WP.FB_STATUS = ["Kurs bereits voll", "Kurs ausgefallen", "zurückgezogen"];
  WP.ANFRAGE_STATUS = WP.MK_STATUS.concat(WP.FB_STATUS);
  /** Status des Fachbereichs ("" = Bewerben). Ältere Dateien kennen nur zurueckgezogen: true. */
  WP.fbStatus = (a) => (a && (a.fbStatus || (a.zurueckgezogen ? "zurückgezogen" : ""))) || "";
  WP.POST_STATUS = ["Idee", "in Arbeit", "fertig/geplant", "veröffentlicht", "entfällt"];
  WP.IDEE_STATUS = ["offen", "übernommen", "verworfen"];
  WP.TERMIN_ARTEN = ["Ferien", "vhs-Termin", "Sonstiges"];
  // Newsletter: Ausgaben (Versandtermine, legt das Marketing an) und Themen (reichen die Fachbereiche ein, sichtet das Marketing)
  WP.NL_STATUS = ["geplant", "versendet", "entfällt"];
  WP.THEMA_STATUS = ["eingereicht", "angenommen", "abgelehnt"];

  // Symbole ergänzen die Farbe, damit der Status nie nur über Farbe erkennbar ist.
  // Symbol je Status als Name eines Oberflächen-Symbols (.ik-…); STATUS_ICON bleibt für reine Textstellen (Auswahllisten)
  WP.STATUS_IK = {
    "neu": "punkt", "eingeplant": "raute", "abgeschlossen": "haken",
    "keine Kapazität": "kreuz", "Kurs ausgefallen": "verboten", "Kurs bereits voll": "voll", "zurückgezogen": "zurueck", "Bewerben": "pfeil-rechts",
    "Idee": "kreis", "in Arbeit": "halb", "fertig/geplant": "raute", "veröffentlicht": "haken", "entfällt": "verboten",
    "offen": "kreis", "übernommen": "haken", "verworfen": "verboten",
    "geplant": "kreis", "versendet": "haken", "eingereicht": "punkt", "angenommen": "haken", "abgelehnt": "kreuz",
  };
  /** Dekoratives Symbol (der Text steht immer daneben) */
  WP.ik = (name, cls) => WP.raw(`<span class="ik ik-${name}${cls ? " " + cls : ""}" aria-hidden="true"></span>`);
  WP.statusIk = (status, cls) => WP.ik(WP.STATUS_IK[status] || "punkt", cls);
  /** Einheitlicher Leer-Zustand: blasses Symbol (aus symbole.js), kurzer Satz, optional Erklärung und Knopf.
      klein: kompakte Variante für Bereiche der Übersicht */
  WP.leer = ({ symbol = "inbox", titel, text, knopf, klein } = {}) => WP.html`<div class="leer${klein ? " leer-klein" : ""}">
      ${WP.symbol(symbol, "leer-ikon")}<p class="leer-titel">${titel}</p>${text ? WP.html`<p class="leer-text">${text}</p>` : ""}${knopf || ""}</div>`;
  WP.STATUS_ICON = {
    "neu": "●", "eingeplant": "◆", "abgeschlossen": "✓",
    "keine Kapazität": "✕", "Kurs ausgefallen": "⊘", "Kurs bereits voll": "▣", "zurückgezogen": "↩", "Bewerben": "➤",
    "Idee": "○", "in Arbeit": "◐", "fertig/geplant": "◆", "veröffentlicht": "✓", "entfällt": "⊘",
    "offen": "○", "übernommen": "✓", "verworfen": "⊘",
    "geplant": "○", "versendet": "✓", "eingereicht": "●", "angenommen": "✓", "abgelehnt": "✕",
  };

  // Kurze Anzeigenamen. Gespeichert bleibt der bisherige Wert, damit vorhandene Dateien und Filter weiter passen.
  WP.STATUS_TEXT = { "Kurs bereits voll": "Kurs voll" };
  WP.statusText = (s) => WP.STATUS_TEXT[s] || s;

  WP.FARBEN = {
    "blau": "vhs Blau", "gelb": "vhs Gelb", "orange-hell": "vhs Orange hell", "rot": "vhs Rot",
    "gruen": "vhs Grün", "violett": "vhs Violett", "hellblau": "vhs Hellblau", "orange": "vhs Orange",
  };

  WP.KANAL_KURZ = { "Facebook": "FB", "Instagram": "IG", "WhatsApp": "WA", "Newsletter": "NL" };

  // Felder einer Anfrage, die in der Momentaufnahme der Rückmeldung landen.
  WP.ANFRAGE_FELDER = [
    ["semester", "Semester"], ["fachbereich", "Fachbereich"], ["kursnummern", "Kursnummer(n)"],
    ["titel", "Titel"], ["kursbeginnVon", "Kursbeginn"], ["kursbeginnBis", "Kursbeginn bis"],
    ["terminNotiz", "Hinweis zum Termin"], ["werbemittel", "Werbemittel"], ["textwunsch", "Textwunsch"],
    ["bildVorhanden", "Bild vorhanden"], ["bildpfad", "Bildpfad"], ["prioritaet", "Priorität"],
    ["anmerkung", "Anmerkung"], ["fbStatus", "Kursstatus (Fachbereich)"],
  ];

  // Standardsymbole der Werbemittel (Namen aus app/symbole.js)
  WP.WM_LISTEN = ["werbemittel", "werbemittelMarketing", "werbemittelGesondert"];
  WP.SYMBOL_STANDARD = {
    "Social Media": "share-2", "Social Media (bezahlt)": "badge-euro", "Kachel": "layout-grid", "Flyer": "file-text",
    "Plakat": "image", "Presse": "newspaper", "Verteiler": "mails", "VA-Kalender": "calendar-days",
    "Bezahlwerbung": "megaphone", "Monitor Servicebüro": "monitor", "InFü": "book-open", "Newsletter": "send",
  };
  WP.SYMBOL_FALLBACK = "tag";
  // Werbemittel, die über Social-Media-Posts im Kalender geplant werden (Startwert; in den Stammdaten änderbar)
  WP.POSTS_STANDARD = ["Social Media", "Social Media (bezahlt)"];
  // Vorlauf je Werbemittel in Tagen vor Kursbeginn (Startwerte, solange in den Stammdaten nichts eingetragen ist):
  // So früh muss das Werbemittel fertig sein – Druck und Verteilung brauchen mehr Zeit als ein Post.
  WP.VORLAUF_STANDARD = {
    "Flyer": 42, "Plakat": 42, "Verteiler": 21, "Kachel": 14, "Social Media": 10, "Social Media (bezahlt)": 21,
    "VA-Kalender": 28, "Bezahlwerbung": 21, "Monitor Servicebüro": 14, "InFü": 56, "Presse": 21,
  };

  WP.defaultStammdaten = function () {
    const liste = (namen) => namen.map((name) => ({ name, aktiv: true }));
    const wm = (namen) => namen.map((name) => ({ name, symbol: WP.SYMBOL_STANDARD[name] || WP.SYMBOL_FALLBACK, posts: WP.POSTS_STANDARD.includes(name), vorlauf: WP.VORLAUF_STANDARD[name] ?? null, aktiv: true }));
    return {
      id: "stammdaten",
      semester: [
        { code: "262", beginn: "2026-09-01", ende: "2027-01-31", aktiv: true },
        { code: "271", beginn: "2027-02-01", ende: "2027-08-31", aktiv: true },
        { code: "272", beginn: "2027-09-01", ende: "2028-01-31", aktiv: true },
        { code: "281", beginn: "2028-02-01", ende: "2028-08-31", aktiv: true },
      ],
      fachbereiche: [
        { name: "Gesellschaft", farbe: "orange", aktiv: true },
        { name: "Kultur", farbe: "rot", aktiv: true },
        { name: "Beruf", farbe: "hellblau", aktiv: true },
        { name: "Gesundheit", farbe: "gruen", aktiv: true },
        { name: "Sprachen", farbe: "violett", aktiv: true },
        { name: "Grundbildung", farbe: "gelb", aktiv: true },
        { name: "Sonstiges", farbe: "blau", aktiv: true },
      ],
      werbemittel: wm(["Social Media", "Social Media (bezahlt)", "Kachel", "Flyer", "Plakat", "Verteiler"]),
      werbemittelMarketing: wm(["VA-Kalender", "Bezahlwerbung", "Monitor Servicebüro"]),
      // Newsletter-Themen laufen über den Reiter „Newsletter“ – daher nicht mehr „gesondert abgefragt“
      werbemittelGesondert: wm(["InFü", "Presse"]),
      kanaele: liste(["Facebook", "Instagram", "WhatsApp", "Newsletter"]),
      prioritaeten: liste(["Hoch", "Mittel", "Niedrig"]),
      personen: [],
      // Namensvorschläge im Werbeanfragen-Tool (leer = Namen aus bisherigen Anfragen)
      personenFachbereiche: [],
      // Textbausteine für Rückmeldungen an die Fachbereiche („…“ wird nach dem Einfügen markiert)
      textbausteine: liste(["Kachel ist online.", "Post ist geplant für den …", "Flyer ist in Druck.", "Bild bitte bis … nachliefern.", "Kurs ist bereits voll – keine weitere Werbung nötig."]),
      // Einstellungen, die das Marketing in den Stammdaten pflegt
      einstellungen: { dringendTage: 14, newsletterVorlauf: 14 },
    };
  };
  WP.STAMMDATEN_LISTEN = ["fachbereiche", "werbemittel", "werbemittelMarketing", "werbemittelGesondert", "kanaele", "prioritaeten", "personen", "personenFachbereiche", "textbausteine"];

  /* ================================================================
     2. Hilfsfunktionen
     ================================================================ */
  class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
  WP.raw = (s) => new Raw(String(s));
  WP.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function htmlVal(v) {
    if (v == null || v === false) return "";
    if (v instanceof Raw) return v.s;
    if (Array.isArray(v)) return v.map(htmlVal).join("");
    return WP.esc(v);
  }
  /** Tagged Template: alle eingesetzten Werte werden escaped, außer WP.raw/WP.html. */
  WP.html = (strings, ...vals) => {
    let out = strings[0];
    for (let i = 0; i < vals.length; i++) out += htmlVal(vals[i]) + strings[i + 1];
    return new Raw(out);
  };
  WP.$ = (sel, ctx) => (ctx || document).querySelector(sel);
  WP.$$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  WP.slug = (s) => String(s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  WP.uid = () => crypto.randomUUID();
  WP.sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- Datum ----------
  const pad = (n) => String(n).padStart(2, "0");
  WP.WOCHENTAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  WP.WT_KURZ = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  WP.MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  WP.isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  WP.today = () => WP.isoDate(new Date());
  WP.parseDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  WP.addDays = (iso, n) => { const d = WP.parseDate(iso); d.setDate(d.getDate() + n); return WP.isoDate(d); };
  WP.fmtDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? `${m[3]}.${m[2]}.${m[1]}` : ""; };
  WP.fmtDateWd = (iso) => { const d = WP.parseDate(iso); return d ? `${WP.WT_KURZ[d.getDay()]}, ${WP.fmtDate(iso)}` : ""; };
  WP.fmtDateLong = (iso) => { const d = WP.parseDate(iso); return d ? `${WP.WOCHENTAGE[d.getDay()]}, ${WP.fmtDate(iso)}` : ""; };
  WP.fmtTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  WP.fmtTs = (ts) => { if (!ts) return ""; const d = new Date(ts); return isNaN(d) ? "" : `${WP.fmtDate(WP.isoDate(d))}, ${WP.fmtTime(d)} Uhr`; };
  WP.year = (iso) => (iso || "").slice(0, 4);

  // ---------- Text ----------
  WP.kanalKurz = (k) => WP.KANAL_KURZ[k] || String(k).slice(0, 3);
  WP.joinList = (arr) => (Array.isArray(arr) ? arr.filter(Boolean).join(", ") : arr || "");
  /** Kursnummern-Text in Liste zerlegen. "262-10019/10025" → ["262-10019","262-10025"] */
  WP.parseKursnummern = function (text) {
    const out = []; let prefix = "";
    for (let t of String(text || "").split(/[,;\n\/]+/)) {
      t = t.trim().replace(/^(\d{3})\s*-\s*/, "$1-"); if (!t) continue; // „271 - 41234“ → „271-41234“
      const m = /^(\d{3})-/.exec(t);
      if (m) prefix = m[1];
      else if (prefix && /^\d{5}$/.test(t)) t = `${prefix}-${t}`;
      out.push(t);
    }
    return out;
  };
  // ---------- Symbole (Lucide, lokal in app/symbole.js) ----------
  const SYMBOLE = new Map((window.WP_SYMBOLE || []).map(([id, label, svg]) => [id, { id, label, svg }]));
  WP.symbolListe = () => [...SYMBOLE.values()];
  WP.symbolLabel = (id) => (SYMBOLE.get(id) || {}).label || id;
  /** Inline-SVG, dekorativ (aria-hidden) – der Text steht immer daneben. */
  WP.symbol = (id, cls) => {
    const s = SYMBOLE.get(id) || SYMBOLE.get(WP.SYMBOL_FALLBACK);
    if (!s) return WP.raw("");
    return WP.raw(`<svg class="sym ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${s.svg}</svg>`);
  };
  /** Symbol eines Werbemittels aus den Stammdaten */
  WP.wmSymbol = (name) => {
    const sd = WP.app && WP.app.sd;
    for (const k of WP.WM_LISTEN) {
      const x = ((sd && sd[k]) || []).find((e) => e.name === name);
      if (x && x.symbol) return x.symbol;
    }
    return WP.SYMBOL_STANDARD[name] || WP.SYMBOL_FALLBACK;
  };
  /** Posts-Merkmal eines einzelnen Stammdaten-Eintrags */
  WP.wmPostsVon = (x) => (typeof x.posts === "boolean" ? x.posts : WP.POSTS_STANDARD.includes(x.name));
  /** Wird dieses Werbemittel über Posts geplant? (Stammdaten-Feld „posts“, sonst Startwert) */
  WP.wmPosts = (name) => {
    const sd = WP.app && WP.app.sd;
    for (const k of WP.WM_LISTEN) {
      const x = ((sd && sd[k]) || []).find((e) => e.name === name);
      if (x) return WP.wmPostsVon(x);
    }
    return WP.POSTS_STANDARD.includes(name);
  };
  /** Vorlauf eines Stammdaten-Eintrags in Tagen. Fehlt das Feld (ältere Stammdaten), gilt der Startwert;
      bewusst geleert (null) heißt: kein Fälligkeitshinweis für dieses Werbemittel. */
  WP.wmVorlaufVon = (x) => {
    if (!x) return null;
    if (typeof x.vorlauf === "number" && x.vorlauf >= 0) return x.vorlauf;
    if (x.vorlauf === null || x.vorlauf === "") return null;
    return WP.VORLAUF_STANDARD[x.name] ?? null;
  };
  /** Vorlauf eines Werbemittels nach Name (alle drei Stammdaten-Listen), null = kein Hinweis */
  WP.wmVorlauf = (name) => {
    const sd = WP.app && WP.app.sd;
    for (const k of WP.WM_LISTEN) {
      const x = ((sd && sd[k]) || []).find((e) => e.name === name);
      if (x) return WP.wmVorlaufVon(x);
    }
    return WP.VORLAUF_STANDARD[name] ?? null;
  };
  /** Bis wann muss das Werbemittel fertig sein? Kursbeginn (bei Zeitraum: „von“) minus Vorlauf. null ohne Datum oder Vorlauf. */
  WP.wmFaelligAm = (a, name) => {
    const v = WP.wmVorlauf(name);
    return a && a.kursbeginnVon && v != null ? WP.addDays(a.kursbeginnVon, -v) : null;
  };

  /* ---------- Newsletter (gemeinsam für beide Tools) ----------
     Ausgabe: { id, datum, titel, notiz, status }  ·  Thema: { id, ausgabeId, art: "anfrage"|"idee", anfrageId, semester,
     titel, text, fachbereich, status, kommentar, verschoben }  ·  Themen liegen im Jahresordner ihrer Ausgabe. */
  WP.nl = {
    /** Anzeigename einer Ausgabe: „Newsletter Do, 17.12.2026“ (+ Titel) */
    name: (n) => (n ? `Newsletter ${WP.fmtDateWd(n.datum)}${n.titel ? ` – ${n.titel}` : ""}` : "Newsletter (entfallen)"),
    /** Ab diesem Tag erscheint „Newsletter vorbereiten“ */
    hinweisAb: (n, sd) => WP.addDays(n.datum, -WP.newsletterVorlauf(sd)),
    /** Steht die Ausgabe gerade in der Vorbereitungszeit (Vorlauf erreicht, Versand heute oder später, noch geplant)? */
    inVorbereitung: (n, sd) => (n.status || "geplant") === "geplant" && n.datum >= WP.today() && WP.nl.hinweisAb(n, sd) <= WP.today(),
    /** Kommende, noch geplante Ausgaben (Versand heute oder später), nach Datum */
    kommende: (ausgaben) => ausgaben.filter((n) => (n.status || "geplant") === "geplant" && n.datum >= WP.today()).sort((x, y) => x.datum.localeCompare(y.datum)),
    pfadAusgabe: (n) => `newsletter/${WP.year(n.datum)}/${n.id}.json`,
    /** Ablage eines Themas: Jahresordner seiner Ausgabe; ohne (gelöschte) Ausgabe bleibt es, wo es liegt */
    pfadThema: (t, ausgabe) => (ausgabe ? `newsletter-themen/${WP.year(ausgabe.datum)}/${t.id}.json` : t._path || `newsletter-themen/${WP.year(WP.today())}/${t.id}.json`),
  };
  /* ---------- Redaktionskalender (gemeinsam für beide Tools) ----------
     Die Marketing-Planung nutzt ihn mit Schreibrechten (Plus-Knöpfe, Termine bearbeiten),
     die Werbeanfragen nur lesend. Die Apps liefern die Knöpfe für Posts/Termine selbst. */
  WP.kal = {
    termineAm: (termine, iso) => termine.filter((t) => t.datumVon <= iso && iso <= (t.datumBis || t.datumVon)),
    byDatum: (a, b) => (a.datum + (a.uhrzeit || "99")).localeCompare(b.datum + (b.uhrzeit || "99")),
    monatsPosts(posts, y, m) {
      const pre = `${y}-${String(m + 1).padStart(2, "0")}`;
      return posts.filter((p) => p.datum.startsWith(pre)).sort(WP.kal.byDatum);
    },
    monatsTermine(termine, y, m) {
      const pre = `${y}-${String(m + 1).padStart(2, "0")}`, ende = WP.isoDate(new Date(y, m + 1, 0));
      return termine.filter((t) => t.datumVon <= ende && (t.datumBis || t.datumVon) >= `${pre}-01`).sort((a, b) => a.datumVon.localeCompare(b.datumVon));
    },
    /** Termin ohne Bearbeitung (Leseansicht) */
    terminText: (t) => WP.html`<span class="k-termin art-${WP.slug(t.art)}"><span class="sr">${t.art}: </span>${t.titel}</span>`,
    /**
     * Monatsraster. o: { y, m, posts (bereits gefiltert), termine, postKnopf(p), terminKnopf(t, iso), schreiben }
     * schreiben = true: Plus-Knopf je Tag zum Anlegen eines Posts.
     */
    monat(o) {
      const html = WP.html, { y, m } = o;
      const first = new Date(y, m, 1), offset = (first.getDay() + 6) % 7;
      const start = new Date(y, m, 1 - offset);
      const weeks = Math.ceil((offset + new Date(y, m + 1, 0).getDate()) / 7);
      const today = WP.today();
      const proTag = new Map();
      o.posts.forEach((p) => { if (!proTag.has(p.datum)) proTag.set(p.datum, []); proTag.get(p.datum).push(p); });
      proTag.forEach((l) => l.sort(WP.kal.byDatum));
      // Kursstarts (o.kursstarts: Anfragen) als dezente Markierung am Tag des Kursbeginns
      const starts = new Map();
      (o.kursstarts || []).forEach((a) => { if (!starts.has(a.kursbeginnVon)) starts.set(a.kursbeginnVon, []); starts.get(a.kursbeginnVon).push(a); });
      const terminKnopf = o.terminKnopf || WP.kal.terminText;
      // Newsletter-Versandtermine (o.newsletter: Ausgaben, ohne „entfällt“); o.nlKnopf liefert eine bedienbare Variante
      const nlTag = new Map();
      (o.newsletter || []).filter((n) => n.status !== "entfällt").forEach((n) => { if (!nlTag.has(n.datum)) nlTag.set(n.datum, []); nlTag.get(n.datum).push(n); });
      const nlKnopf = o.nlKnopf || WP.kal.nlText;
      const rows = [];
      for (let w = 0; w < weeks; w++) {
        const cells = [];
        for (let d = 0; d < 7; d++) {
          const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
          const iso = WP.isoDate(date), tm = WP.kal.termineAm(o.termine, iso), ps = proTag.get(iso) || [];
          const cls = [date.getMonth() !== m ? "andere" : "", d >= 5 ? "we" : "", tm.some((t) => t.art === "Ferien") ? "ferien" : "", iso === today ? "heute" : ""].join(" ");
          cells.push(html`<td class="${cls}" data-datum="${iso}">
            <div class="tag-kopf">
              <span class="tag-nr">${date.getDate()}<span class="sr">. ${WP.MONATE[date.getMonth()]}, ${WP.WOCHENTAGE[date.getDay()]}</span></span>
              ${iso === today ? html`<span class="heute-text">Heute</span>` : ""}
              ${o.schreiben ? html`<button type="button" class="tag-neu" data-a="neu" data-datum="${iso}" data-fokus="neu-${iso}"><span class="ik ik-plus" aria-hidden="true"></span><span class="sr">Neuer Post am ${WP.fmtDateLong(iso)}</span></button>` : ""}
            </div>
            <div class="tag-eintraege">
              ${tm.map((t) => terminKnopf(t, iso))}
              ${(nlTag.get(iso) || []).map((n) => nlKnopf(n))}
              ${(starts.get(iso) || []).map((a) => html`<span class="k-kursstart"><span class="ik ik-chevron-rechts" aria-hidden="true"></span> <span class="sr">Kursbeginn: </span><span aria-hidden="true">Kursstart: </span>${a.titel}</span>`)}
              ${ps.map(o.postKnopf)}
            </div>
          </td>`);
        }
        rows.push(html`<tr>${cells}</tr>`);
      }
      return html`
        <table class="kalender ${o.schreiben ? "" : "lesend"}">
          <caption class="sr">Monatsansicht ${WP.MONATE[m]} ${y}. ${o.schreiben ? "Klicke auf einen Tag oder das Plus, um einen Post anzulegen." : "Nur Ansicht. Wähle einen Post, um die Details zu sehen."}</caption>
          <thead><tr>${[1, 2, 3, 4, 5, 6, 0].map((i) => html`<th scope="col"><abbr title="${WP.WOCHENTAGE[i]}">${WP.WT_KURZ[i]}</abbr></th>`)}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
        ${WP.kal.legende()}`;
    },
    /** Newsletter-Versand ohne Bedienung (Leseansicht) */
    nlText: (n) => WP.html`<span class="k-newsletter">${WP.symbol("send")} <span class="sr">Newsletter-Versand: </span><span aria-hidden="true">Newsletter</span>${n.titel ? ` – ${n.titel}` : ""}${n.status === "versendet" ? WP.html` <span class="sr">(versendet)</span>` : ""}</span>`,
    /** Newsletter-Ausgaben eines Monats (für die Listenansichten) */
    monatsNewsletter(ausgaben, y, m) {
      const pre = `${y}-${String(m + 1).padStart(2, "0")}`;
      return (ausgaben || []).filter((n) => n.datum.startsWith(pre) && n.status !== "entfällt").sort((a, b) => a.datum.localeCompare(b.datum));
    },
    legende: () => WP.html`<div class="legende" aria-label="Legende">
        <span><span class="legende-feld" style="background-image:repeating-linear-gradient(135deg,transparent 0 5px,rgba(155,170,190,.4) 5px 10px)"></span>Ferien</span>
        <span><span class="legende-feld" style="background:#FAB90F"></span>vhs-Termin</span>
        <span><span class="k-newsletter k-newsletter-legende">${WP.symbol("send")}</span> Newsletter-Versand</span>
        <span><span class="legende-feld" style="background:var(--kal-we)"></span>Wochenende</span>
        <span><span class="k-kursstart-legende ik ik-chevron-rechts" aria-hidden="true"></span> Kursstart (eingeplante oder beworbene Kurse)</span>
        ${WP.POST_STATUS.map((s) => WP.html`<span>${WP.statusIk(s)} ${s}</span>`)}
      </div>`,
  };
  /** Kalenderwoche nach ISO 8601 (Woche beginnt Montag): { kw, montag, sonntag } als ISO-Daten */
  WP.kw = (iso) => {
    const d = WP.parseDate(iso), wt = (d.getDay() + 6) % 7; // 0 = Montag
    const mo = new Date(d.getFullYear(), d.getMonth(), d.getDate() - wt);
    const don = new Date(mo.getFullYear(), mo.getMonth(), mo.getDate() + 3); // Donnerstag bestimmt das Jahr der Woche
    const jan4 = new Date(don.getFullYear(), 0, 4);
    const kw = 1 + Math.round(((don - jan4) / 86400000 - 3 + ((jan4.getDay() + 6) % 7)) / 7);
    return { kw, montag: WP.isoDate(mo), sonntag: WP.addDays(WP.isoDate(mo), 6) };
  };
  /** Tabellenzeilen mit Zwischenzeile je Kalenderwoche. datum(x): ISO-Datum der Zeile, zeile(x): Zeilen-HTML, spalten: colspan */
  WP.kal.mitWochen = (liste, datum, zeile, spalten) => {
    const heute = WP.kw(WP.today()).montag;
    let letzte = null;
    return liste.map((x) => {
      const w = WP.kw(datum(x)), neu = w.montag !== letzte;
      letzte = w.montag;
      return WP.html`${neu ? WP.html`<tr class="kw-kopf ${w.montag === heute ? "aktuell" : ""}"><th colspan="${spalten}" scope="colgroup">KW ${w.kw} · ${WP.fmtDate(w.montag).slice(0, 6)}–${WP.fmtDate(w.sonntag)}${w.montag === heute ? " · diese Woche" : ""}</th></tr>` : ""}${zeile(x)}`;
    });
  };
  /** Anzahl hinter die Optionen eines Auswahlfelds schreiben: „Kultur (4)“. zahl(value) → Zahl oder null (dann ohne Zahl) */
  WP.optionenZahlen = (sel, zahl) => {
    for (const o of sel.options) {
      // Optionen ohne value-Attribut nehmen ihren Text als Wert – den Wert festschreiben, bevor die Zahl dazukommt
      if (o.dataset.label == null) { o.value = o.value; o.dataset.label = o.textContent; }
      const n = zahl(o.value);
      o.textContent = n == null ? o.dataset.label : `${o.dataset.label} (${n})`;
    }
  };
  /** erl: Eintrag aus rueckmeldung.erledigt ({am, von}) – dann grün mit Haken */
  const erlTitel = (name, erl) => (erl ? `${name}: erledigt am ${WP.fmtTs(erl.am)}${erl.von ? ` (${erl.von})` : ""}` : name);
  WP.wmChip = (name, erl) => WP.html`<span class="wm-chip ${erl ? "erledigt" : ""}" title="${erlTitel(name, erl)}">${erl ? WP.html`<span class="wm-ok" aria-hidden="true"><span class="ik ik-haken"></span></span>` : WP.symbol(WP.wmSymbol(name))}${name}${erl ? WP.html`<span class="sr"> (erledigt)</span>` : ""}</span>`;
  /** erledigtMap: rueckmeldung.erledigt (optional) */
  WP.wmChips = (arr, erledigtMap) => (arr && arr.length ? WP.html`<span class="wm-chips">${arr.map((n) => WP.wmChip(n, erledigtMap && erledigtMap[n]))}</span>` : "–");
  /** Nur Symbole (kompakt) – Name als Tooltip und für Screenreader; erledigte grün mit Haken */
  WP.wmIcons = (arr, erledigtMap) => (arr && arr.length ? WP.html`<span class="wm-icons"><span class="sr">Werbemittel: </span>${arr.map((n, i) => {
    const erl = erledigtMap && erledigtMap[n];
    return WP.html`<span class="wm-icon ${erl ? "erledigt" : ""}" title="${erlTitel(n, erl)}">${WP.symbol(WP.wmSymbol(n))}${erl ? WP.html`<span class="wm-icon-ok" aria-hidden="true"><span class="ik ik-haken"></span></span>` : ""}<span class="sr">${n}${erl ? " (erledigt)" : ""}${i < arr.length - 1 ? ", " : ""}</span></span>`;
  })}</span>` : "");

  /**
   * Umsetzungsliste einer Anfrage: gewünschte Werbemittel + Standardwerbung (Stammdaten-Liste werbemittelMarketing)
   * + alles, was bereits abgehakt wurde. r = Rückmeldung (oder null).
   */
  WP.wmUmsetzung = (a, r) => {
    const erl = (r && r.erledigt) || {};
    const gew = a.werbemittel || [];
    const namen = gew.slice();
    const add = (n) => { if (!namen.includes(n)) namen.push(n); };
    WP.app.names("werbemittelMarketing", { aktiv: true }).forEach(add);
    Object.keys(erl).forEach(add);
    // Fällig: noch offen, „Kursbeginn minus Vorlauf“ ist erreicht, und der Kurs hat noch nicht begonnen.
    // Begonnen heißt wie überall im Tool: Ende des Zeitraums (sonst Beginn) liegt in der Vergangenheit – dann ist die Anfrage
    // ein Fall für „Abschließen“. Vom Fachbereich gestoppte Kurse werden nie fällig. Bezugsdatum bleibt der Beginn („von“).
    const heute = WP.today(), ende = a.kursbeginnBis || a.kursbeginnVon, laeuft = !!ende && ende >= heute && !WP.fbStatus(a);
    const liste = namen.map((name) => {
      const erledigt = erl[name] || null, faelligAm = laeuft ? WP.wmFaelligAm(a, name) : null; // nach Kursbeginn kein Hinweis mehr
      return { name, gewuenscht: gew.includes(name), erledigt, faelligAm, faellig: !erledigt && !!laeuft && !!faelligAm && faelligAm <= heute };
    });
    return { liste, fertig: liste.filter((x) => x.erledigt).length, gesamt: liste.length, faellig: liste.filter((x) => x.faellig) };
  };
  /** „fällig seit 3 Tagen“ / „fällig heute“ / „fällig am 12.01.“ für ein Element aus wmUmsetzung().liste ("" ohne Fälligkeit) */
  WP.faelligText = (x) => {
    if (!x || x.erledigt || !x.faelligAm) return "";
    const t = WP.tageBis(x.faelligAm);
    if (t > 0) return `fällig am ${WP.fmtDate(x.faelligAm)}`;
    return t === 0 ? "fällig heute" : `fällig seit ${-t} ${t === -1 ? "Tag" : "Tagen"}`;
  };

  /** Optionen der Semesterauswahl: nur die Nummern, dazu „Alle“ und ältere Semester zum Nachladen */
  WP.semOptionen = (sets) => WP.html`
    ${sets.sems.map((s) => WP.html`<option value="${s}">${s}</option>`)}
    <option value="alle">Alle</option>
    ${sets.aeltere.length ? WP.html`<optgroup label="Ältere (werden nachgeladen)">${sets.aeltere.slice().reverse().map((s) => WP.html`<option value="laden:${s}">${s}</option>`)}</optgroup>` : ""}`;

  /** Status-Filter als Auswahlfeld: „Offen (10)“, „● neu (4)“ … (Textzeichen, weil Auswahllisten keine Grafiken zeigen) */
  WP.statusOptionen = (items, current) => WP.html`${items.map((it) => WP.html`<option value="${it.value}" ${it.value === current ? "selected" : ""}>${it.icon ? `${it.icon} ` : ""}${it.label} (${it.count})</option>`)}`;

  /**
   * Chips für aktive Filter. defs: [{id, label, def, fmt}] – def = Standardwert des Feldes.
   * Ein Klick auf einen Chip setzt das Feld zurück (Ereignis "change" wird ausgelöst).
   */
  WP.filterChips = function (box, defs) {
    const wert = (el) => (el.type === "checkbox" ? el.checked : el.value);
    const aktiv = defs.filter((d) => { const el = document.getElementById(d.id); return el && wert(el) !== (d.def == null ? (el.type === "checkbox" ? false : "") : d.def); });
    box.innerHTML = aktiv.length ? String(WP.html`<span class="chips-label">Aktive Filter:</span>
      ${aktiv.map((d) => {
        const el = document.getElementById(d.id);
        const text = d.fmt ? d.fmt(el) : el.type === "checkbox" ? "ja" : el.tagName === "SELECT" ? (el.selectedOptions[0].dataset.label || el.selectedOptions[0].textContent) : el.value; // ohne Anzahl „(4)“
        return WP.html`<button type="button" class="chip" data-chip="${d.id}" data-fokus="chip-${d.id}">${d.label}: <strong>${text}</strong><span class="chip-x" aria-hidden="true"><span class="ik ik-kreuz"></span></span><span class="sr"> – Filter entfernen</span></button>`;
      })}
      <button type="button" class="btn-link klein" data-chip="__alle">Alle zurücksetzen</button>`) : "";
    if (!box._wpBound) {
      box._wpBound = true;
      box.addEventListener("click", (e) => {
        const b = e.target.closest("[data-chip]"); if (!b) return;
        const ids = b.dataset.chip === "__alle" ? box._defs.map((d) => d.id) : [b.dataset.chip];
        ids.forEach((id) => {
          const d = box._defs.find((x) => x.id === id), el = document.getElementById(id); if (!el) return;
          if (el.type === "checkbox") el.checked = !!d.def; else el.value = d.def == null ? "" : d.def;
          el.dispatchEvent(new Event(el.type === "search" ? "input" : "change", { bubbles: true }));
        });
        // Fokus nicht verlieren: auf nächsten Chip oder das Feld selbst
        const next = box.querySelector(".chip") || document.getElementById(ids[0]);
        if (next) next.focus();
      });
    }
    box._defs = defs;
    return aktiv.length;
  };

  WP.badge = (status, extraClass) =>
    WP.html`<span class="badge st-${WP.slug(status)} ${extraClass || ""}">${WP.statusIk(status, "badge-icon")} ${WP.statusText(status)}</span>`;

  /* ================================================================
     3. Semesterlogik
     ================================================================ */
  WP.sem = {
    /** Semester aus Datum rechnerisch: Feb–Aug = yy1, Sep–Dez = yy2, Jan = (yy-1)2 */
    computeCode(iso) {
      const d = WP.parseDate(iso) || new Date();
      const yy = d.getFullYear() % 100, m = d.getMonth() + 1;
      if (m >= 9) return `${pad(yy)}2`;
      if (m === 1) return `${pad((yy + 99) % 100)}2`;
      return `${pad(yy)}1`;
    },
    list(sd) { return ((sd && sd.semester) || []).slice().sort((a, b) => a.code.localeCompare(b.code)); },
    forDate(sd, iso) {
      const s = WP.sem.list(sd).find((x) => x.beginn <= iso && iso <= x.ende);
      return s ? s.code : WP.sem.computeCode(iso);
    },
    current(sd) { return WP.sem.forDate(sd, WP.today()); },
    next(code) {
      const yy = +code.slice(0, 2), n = code.slice(2);
      return n === "1" ? `${pad(yy)}2` : `${pad((yy + 1) % 100)}1`;
    },
    prev(code) {
      const yy = +code.slice(0, 2), n = code.slice(2);
      return n === "2" ? `${pad(yy)}1` : `${pad((yy + 99) % 100)}2`;
    },
    fromKursnummer(text) { const m = /^\s*(\d{2}[12])-/.exec(String(text || "")); return m ? m[1] : null; },
    range(sd, code) {
      const s = WP.sem.list(sd).find((x) => x.code === code);
      if (s) return { beginn: s.beginn, ende: s.ende };
      const yyyy = 2000 + +code.slice(0, 2);
      return code.endsWith("1") ? { beginn: `${yyyy}-02-01`, ende: `${yyyy}-08-31` } : { beginn: `${yyyy}-09-01`, ende: `${yyyy + 1}-01-31` };
    },
    label(sd, code) {
      const r = WP.sem.range(sd, code);
      return `${code} (${WP.fmtDate(r.beginn)} – ${WP.fmtDate(r.ende)})`;
    },
    valid: (code) => /^\d{2}[12]$/.test(code),
  };

  /* ================================================================
     4. Nutzer*in
     ================================================================ */
  WP.ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* Speicher gesperrt: ohne Merken weiterarbeiten */ } },
  };
  WP.user = {
    name: () => (WP.ls.get("wp_name") || "").trim(),
    setName: (n) => WP.ls.set("wp_name", String(n || "").trim()),
    fach: () => WP.ls.get("wp_fachbereich") || "",
    setFach: (f) => WP.ls.set("wp_fachbereich", f || ""),
  };

  /* ================================================================
     5. IndexedDB (gemerkter Ordner) – Muster aus dem Machbarkeitstest
     ================================================================ */
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open("vhs-werbeplanung", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.onblocked = () => rej(new Error("Browser-Speicher ist blockiert"));
    });
  }
  /** Wartet höchstens ms Millisekunden – danach Fehler statt endlosem Hängen
      (z. B. gemerkter Ordner auf einem nicht erreichbaren Netzlaufwerk). */
  WP.mitFrist = (p, ms) => {
    let t;
    const frist = new Promise((_, rej) => { t = setTimeout(() => { const e = new Error("Zeitüberschreitung – der Ordner antwortet nicht."); e.name = "TimeoutError"; rej(e); }, ms); });
    return Promise.race([p, frist]).finally(() => clearTimeout(t));
  };
  WP.idbSet = async (key, val) => {
    const db = await idb();
    return new Promise((res, rej) => { const tx = db.transaction("kv", "readwrite"); tx.objectStore("kv").put(val, key); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
  };
  WP.idbGet = async (key) => {
    const db = await idb();
    return new Promise((res, rej) => { const r = db.transaction("kv").objectStore("kv").get(key); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  };

  /* ================================================================
     6. Dateizugriff
     ================================================================ */
  let root = null;       // Datenordner (enthält stammdaten.json)
  let picked = null;     // vom Menschen gewählter Ordner (kann der übergeordnete sein)
  const CONCURRENCY = 16;

  const splitPath = (p) => String(p).split("/").filter(Boolean);
  const isNotFound = (e) => e && (e.name === "NotFoundError" || e.name === "TypeMismatchError");

  WP.fs = {
    supported: typeof window.showDirectoryPicker === "function",
    get root() { return root; },
    get picked() { return picked; },
    get name() { return picked ? (root && root !== picked ? `${picked.name}\\${root.name}` : picked.name) : ""; },

    async permission(h, request) {
      const opts = { mode: "readwrite" };
      let p = await h.queryPermission(opts);
      if (p !== "granted" && request) p = await h.requestPermission(opts);
      return p;
    },
    pick() { return window.showDirectoryPicker({ id: "vhs-werbeplanung", mode: "readwrite" }); },

    /** Prüft, ob im gewählten Ordner (oder dessen Unterordner „daten“) bereits Daten liegen. */
    async resolve(h) {
      const has = async (dir, name, kind) => {
        try { kind === "dir" ? await dir.getDirectoryHandle(name) : await dir.getFileHandle(name); return true; }
        catch (e) { if (isNotFound(e)) return false; throw e; }
      };
      if (await has(h, "stammdaten.json")) return { root: h, neu: false };
      if (await has(h, "daten", "dir")) {
        const sub = await h.getDirectoryHandle("daten");
        if (await has(sub, "stammdaten.json")) return { root: sub, neu: false };
      }
      if (await has(h, "anfragen", "dir")) return { root: h, neu: false, ohneStammdaten: true };
      return { root: h, neu: true };
    },
    use(pickedHandle, rootHandle) { picked = pickedHandle; root = rootHandle; },

    async dir(path, create) {
      let d = root;
      for (const p of splitPath(path)) {
        try { d = await d.getDirectoryHandle(p, { create: !!create }); }
        catch (e) { if (!create && isNotFound(e)) return null; throw e; }
      }
      return d;
    },
    async readJSON(path) {
      const parts = splitPath(path), name = parts.pop();
      const d = await WP.fs.dir(parts.join("/"), false);
      if (!d) { const e = new Error("Ordner nicht gefunden"); e.name = "NotFoundError"; throw e; }
      const f = await (await d.getFileHandle(name)).getFile();
      return { data: JSON.parse((await f.text()).replace(/^﻿/, "")), lastModified: f.lastModified };
    },
    async tryReadJSON(path) {
      try { return await WP.fs.readJSON(path); } catch (e) { if (isNotFound(e)) return null; throw e; }
    },
    async writeJSON(path, obj) {
      const parts = splitPath(path), name = parts.pop();
      const d = await WP.fs.dir(parts.join("/"), true);
      const fh = await d.getFileHandle(name, { create: true });
      const w = await fh.createWritable();
      await w.write(JSON.stringify(obj, null, 2));
      await w.close();
    },
    async remove(path) {
      const parts = splitPath(path), name = parts.pop();
      const d = await WP.fs.dir(parts.join("/"), false);
      if (d) { try { await d.removeEntry(name); } catch (e) { if (!isNotFound(e)) throw e; } }
    },
    async listFiles(dirPath) {
      const d = await WP.fs.dir(dirPath, false);
      if (!d) return [];
      const out = [];
      for await (const [name, h] of d.entries()) {
        if (h.kind === "file" && name.toLowerCase().endsWith(".json")) out.push({ name, handle: h, path: `${dirPath}/${name}` });
      }
      return out;
    },
    async listDirs(dirPath) {
      const d = await WP.fs.dir(dirPath, false);
      if (!d) return [];
      const out = [];
      for await (const [name, h] of d.entries()) if (h.kind === "directory") out.push(name);
      return out.sort();
    },
  };

  /* ================================================================
     7. Datensätze
     ================================================================ */
  /** Hängt Ablagepfad und geladene Version unsichtbar an (werden nicht mitgespeichert). */
  function attach(rec, path, version) {
    altwerte(rec, path);
    Object.defineProperty(rec, "_path", { value: path, writable: true, enumerable: false, configurable: true });
    Object.defineProperty(rec, "_v", { value: version, writable: true, enumerable: false, configurable: true });
    return rec;
  }
  WP.attach = attach;
  /** Alte Werte auf den aktuellen Stand bringen (nur im Speicher; beim nächsten Speichern landen sie in der Datei) */
  const STATUS_ALT = { "in Bearbeitung": "eingeplant", "umgesetzt": "abgeschlossen" };
  function altwerte(rec, path) {
    const p = String(path || "");
    if (p.startsWith("rueckmeldungen/") && STATUS_ALT[rec.status]) rec.status = STATUS_ALT[rec.status];
    if (p.startsWith("anfragen/")) rec.fbStatus = WP.fbStatus(rec); // früher nur zurueckgezogen: true
  }

  class ConflictError extends Error {
    constructor(current, path) { super("Konflikt"); this.name = "ConflictError"; this.current = current; this.path = path; }
  }
  WP.ConflictError = ConflictError;

  /** Liest viele Dateien parallel (max. 16 gleichzeitig). Defekte Dateien landen in errors. */
  async function readMany(files, onProgress) {
    const ok = [], errors = []; let next = 0, done = 0;
    async function worker() {
      while (next < files.length) {
        const f = files[next++];
        try {
          const text = await (await f.handle.getFile()).text();
          let data;
          try { data = JSON.parse(text.replace(/^﻿/, "")); }
          catch (e) { const er = new Error("Die Datei enthält kein gültiges JSON."); er.userText = er.message; er.detail = e.message; throw er; }
          if (!data || typeof data !== "object" || typeof data.id !== "string") {
            const er = new Error("Die Datei hat nicht das erwartete Format (Feld „id“ fehlt)."); er.userText = er.message; throw er;
          }
          attach(data, f.path, data.version);
          ok.push({ kind: f.kind, rec: data });
        } catch (e) {
          errors.push({ path: f.path, text: e.userText || "Die Datei konnte nicht gelesen werden.", detail: e.detail || WP.errText(e) });
        }
        done++;
        if (onProgress) onProgress(done, files.length);
      }
    }
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, files.length) }, worker));
    return { ok, errors };
  }

  // Mindestfelder je Sammlung – fehlen sie, wird die Datei übersprungen und gemeldet.
  const PFLICHT = {
    anfragen: ["titel", "semester", "fachbereich"],
    posts: ["datum", "thema"],
    termine: ["datumVon", "titel"],
    ideen: ["titel"],
    newsletter: ["datum"],
    nlthemen: ["ausgabeId"],
  };
  const LISTENFELDER = ["kursnummern", "werbemittel", "kanaele"];

  WP.data = {
    /**
     * Lädt mehrere Sammlungen auf einmal.
     * opts: { semesters:[], years:[], termineYears:[], newsletterYears:[], ideen:bool, onProgress }
     * newsletterYears: Jahresordner für Newsletter-Ausgaben und ihre Themen
     */
    async loadBundle(opts) {
      const dirs = [];
      (opts.semesters || []).forEach((s) => dirs.push(["anfragen", `anfragen/${s}`], ["rueckmeldungen", `rueckmeldungen/${s}`]));
      (opts.years || []).forEach((y) => dirs.push(["posts", `posts/${y}`]));
      (opts.termineYears || []).forEach((y) => dirs.push(["termine", `termine/${y}`]));
      (opts.newsletterYears || []).forEach((y) => dirs.push(["newsletter", `newsletter/${y}`], ["nlthemen", `newsletter-themen/${y}`]));
      if (opts.ideen) dirs.push(["ideen", "ideen"]);
      // Nur Rückmeldungen (ohne Anfragen) weiterer Semester – z. B. für den Werbemittel-Zähler des Jahres
      (opts.rueckSemesters || []).forEach((s) => dirs.push(["rueckZaehler", `rueckmeldungen/${s}`]));
      const errors = [];
      const lists = await Promise.all(dirs.map(async ([kind, p]) => {
        try { return (await WP.fs.listFiles(p)).map((f) => Object.assign(f, { kind })); }
        catch (e) { errors.push({ path: p, text: "Der Ordner konnte nicht gelesen werden.", detail: WP.errText(e) }); return []; }
      }));
      const files = lists.flat();
      const res = await readMany(files, opts.onProgress);
      errors.push(...res.errors);
      const out = { anfragen: [], rueckmeldungen: [], posts: [], termine: [], ideen: [], newsletter: [], nlthemen: [], rueckZaehler: [], errors, dateien: files.length };
      const seen = {};
      for (const { kind, rec } of res.ok) {
        const fehlt = (PFLICHT[kind] || []).filter((k) => typeof rec[k] !== "string" || !rec[k]);
        if (fehlt.length) {
          errors.push({ path: rec._path, text: `Der Eintrag ist unvollständig (fehlt: ${fehlt.join(", ")}).`, detail: "" });
          continue;
        }
        for (const k of LISTENFELDER) if (k in rec && !Array.isArray(rec[k])) rec[k] = rec[k] ? [String(rec[k])] : [];
        // Doppelte id (z. B. nach abgebrochenem Verschieben): höhere Version gewinnt
        const key = kind + ":" + rec.id;
        if (seen[key]) {
          if ((rec.version || 0) <= (seen[key].version || 0)) continue;
          out[kind].splice(out[kind].indexOf(seen[key]), 1);
        }
        seen[key] = rec;
        out[kind].push(rec);
      }
      return out;
    },

    /**
     * Speichert einen Datensatz mit Konflikterkennung.
     * { path: Zielpfad, data: Felder, base: geladener Datensatz oder null (neu) }
     * Liegt base unter einem anderen Pfad (Semester/Jahr geändert), wird die Datei verschoben.
     */
    /** stempel: false = reiner Umzug der Datei – „geändert von/am“ bleiben (die Version steigt trotzdem) */
    async save({ path, data, base, stempel = true }) {
      const oldPath = base ? base._path : null;
      const checkPath = oldPath || path;
      const cur = await WP.fs.tryReadJSON(checkPath); // unmittelbar vor dem Speichern neu lesen
      if (base) {
        if (!cur) throw new ConflictError(null, checkPath);
        if ((cur.data.version || 0) !== (base._v || 0)) throw new ConflictError(cur.data, checkPath);
      } else if (cur) {
        throw new ConflictError(cur.data, checkPath); // jemand hat diesen Eintrag gerade angelegt
      }
      const now = new Date().toISOString(), who = WP.user.name() || "unbekannt";
      const out = Object.assign({}, base ? JSON.parse(JSON.stringify(base)) : {}, data);
      if (!out.id) out.id = WP.uid();
      if (!base) { out.erstelltVon = who; out.erstelltAm = now; }
      out.version = (base ? base._v || 0 : 0) + 1;
      if (stempel || !base) { out.geaendertVon = who; out.geaendertAm = now; }
      if (typeof out.geloescht !== "boolean") out.geloescht = false;
      await WP.fs.writeJSON(path, out);
      if (oldPath && oldPath !== path) {
        try { await WP.fs.remove(oldPath); } catch (e) { /* alte Datei bleibt; beim Laden gewinnt die höhere Version */ }
      }
      return attach(out, path, out.version);
    },

    softDelete(base, geloescht = true) { return WP.data.save({ path: base._path, data: { geloescht }, base }); },
  };

  /* ================================================================
     8. Oberflächen-Bausteine
     ================================================================ */
  WP.errText = (e) => (e ? `${e.name || "Fehler"}: ${e.message || e}` : "");
  WP.friendly = function (e) {
    switch (e && e.name) {
      case "NotAllowedError":
      case "SecurityError": return "Chrome hat den Zugriff auf den Datenordner nicht erlaubt. Bitte verbinde den Ordner erneut und wähle „Dateien bearbeiten“.";
      case "NotFoundError": return "Eine Datei oder ein Ordner wurde nicht gefunden. Vielleicht ist das Netzlaufwerk gerade nicht erreichbar.";
      case "NoModificationAllowedError":
      case "InvalidStateError": return "Die Datei ist gerade gesperrt. Bitte versuche es in einem Moment noch einmal.";
      case "QuotaExceededError": return "Auf dem Laufwerk ist nicht genügend Speicherplatz frei.";
      case "NetworkError": return "Das Netzlaufwerk ist gerade nicht erreichbar. Bitte prüfe die Verbindung und versuche es noch einmal.";
      default: return "Es ist ein unerwarteter Fehler aufgetreten.";
    }
  };

  const html = WP.html;
  const MELDUNG_ICON = { info: "i", success: "✓", warn: "!", error: "!" };
  const MELDUNG_IK = { success: "haken", warn: "warnung", error: "kreuz" }; // „i“ bleibt als Buchstabe
  WP.ui = {};

  /** Meldung im Hinweisbereich. type: info | success | warn | error */
  /** aktion: { text, fn } – ein Knopf in der Meldung (z. B. „Rückgängig“); ein Klick schließt die Meldung */
  WP.ui.message = function ({ type = "info", text, details, keep, aktion }) {
    const box = document.getElementById("meldungen");
    if (!box) return;
    const el = document.createElement("div");
    el.className = `meldung meldung-${type}`;
    el.innerHTML = String(html`
      <span class="meldung-icon" aria-hidden="true">${MELDUNG_IK[type] ? WP.ik(MELDUNG_IK[type]) : MELDUNG_ICON[type]}</span>
      <div class="meldung-text">
        <p>${text}</p>
        ${aktion ? html`<button type="button" class="btn-sek btn-klein meldung-aktion">${aktion.text}</button>` : ""}
        ${details ? html`<details><summary>Technische Details</summary><pre>${details}</pre></details>` : ""}
      </div>
      <button type="button" class="btn-icon meldung-zu"><span class="ik ik-kreuz" aria-hidden="true"></span><span class="sr">Meldung schließen</span></button>`);
    el.querySelector(".meldung-zu").addEventListener("click", () => el.remove());
    if (aktion) el.querySelector(".meldung-aktion").addEventListener("click", () => { el.remove(); aktion.fn(); });
    box.prepend(el);
    while (box.children.length > 5) box.lastElementChild.remove();
    // Erfolg und Info verschwinden von selbst, Warnungen und Fehler bleiben bis zum Schließen.
    // Lesezeit: lange Texte und Meldungen mit Knopf bleiben länger; solange Maus oder Fokus darauf liegt, bleibt sie stehen.
    if ((type === "success" || type === "info") && !keep) {
      const ms = Math.max(type === "success" ? 6000 : 10000, text.length * 70, aktion ? 15000 : 0);
      const weg = () => { if (el.matches(":hover") || el.contains(document.activeElement)) setTimeout(weg, 2000); else el.remove(); };
      setTimeout(weg, ms);
    }
    return el;
  };
  WP.ui.error = (text, e) => WP.ui.message({ type: "error", text: text + " " + (e ? WP.friendly(e) : ""), details: e ? `${WP.errText(e)}\n${e.stack || ""}` : null });
  WP.ui.success = (text) => WP.ui.message({ type: "success", text });

  /** Übersprungene Dateien: kleiner Hinweis in der Kopfzeile, Einzelheiten per Klick. */
  WP.ui.fileErrors = function (errors) {
    WP.ui._fileErrors = errors || [];
    const btn = document.getElementById("btn-dateifehler");
    if (!btn) return;
    const n = WP.ui._fileErrors.length;
    btn.hidden = !n;
    btn.innerHTML = String(html`<span class="ik ik-warnung" aria-hidden="true"></span> ${n === 1 ? "1 Datei" : `${n} Dateien`} übersprungen<span class="sr"> – Einzelheiten anzeigen</span>`);
  };
  WP.ui.showFileErrors = function () {
    const errors = WP.ui._fileErrors || [];
    const dlg = tempDialog(html`
      <div class="dlg-kopf"><h2 id="dlg-df-h">Übersprungene Dateien</h2></div>
      <div class="dlg-inhalt">
        <p>${errors.length === 1 ? "Eine Datei wurde" : `${errors.length} Dateien wurden`} beim Laden übersprungen, weil sie beschädigt oder nicht lesbar ${errors.length === 1 ? "ist" : "sind"}. Alle anderen Einträge sind vollständig geladen.</p>
        <p class="klein gedimmt">Bitte gib diese Liste an die Administration weiter. Die Dateien liegen im Datenordner unter dem angegebenen Pfad.</p>
        <ul>${errors.map((e) => html`<li><code>${e.path}</code>: ${e.text}${e.detail ? html`<br><small class="gedimmt">${e.detail}</small>` : ""}</li>`)}</ul>
      </div>
      <div class="dlg-fuss"><button type="button" class="btn-prim" autofocus>Schließen</button></div>`, "dlg-mittel");
    dlg.setAttribute("aria-labelledby", "dlg-df-h");
    dlg.querySelector(".dlg-fuss button").onclick = () => dlg.close();
    WP.ui.open(dlg);
  };

  /** Ladehinweis ein-/ausblenden */
  WP.ui.loading = function (on, text) {
    const el = document.getElementById("ladehinweis");
    if (!el) return;
    if (on) { el.hidden = false; el.querySelector(".lade-text").textContent = text || "Daten werden geladen …"; el.querySelector(".lade-fortschritt").textContent = ""; }
    else el.hidden = true;
  };
  WP.ui.progress = function (done, total) {
    const el = document.querySelector("#ladehinweis .lade-fortschritt");
    if (el) el.textContent = total ? `${done} von ${total} Dateien` : "";
  };

  // ---------- Dialoge ----------
  // Fokus nach dem Schließen zurück auf den auslösenden Knopf setzen.
  document.addEventListener("close", (ev) => {
    const dlg = ev.target;
    if (!(dlg instanceof HTMLDialogElement)) return;
    let target = dlg._opener;
    if (target && !target.isConnected && target.id) target = document.getElementById(target.id);
    if ((!target || !target.isConnected) && dlg._openerKey) target = document.querySelector(`[data-fokus="${CSS.escape(dlg._openerKey)}"]`);
    if (target && target.isConnected) target.focus();
    if (dlg.dataset.temp) dlg.remove();
  }, true);

  WP.ui.open = function (dlg, focusEl) {
    const a = document.activeElement;
    dlg._opener = a && a !== document.body ? a : null;
    dlg._openerKey = a && a.dataset ? a.dataset.fokus : null;
    if (!dlg.open) dlg.showModal();
    // Ausgangsstand merken: Was danach anders ist, gilt als ungespeichert. Hilfsdialoge des Kerns
    // (Rückfragen, Name, Symbolsuche) enthalten keine Daten, die verloren gehen könnten.
    dlg._stand = dlg.dataset.temp ? null : formStand(dlg);
    const f = focusEl || dlg.querySelector("[autofocus]") || dlg.querySelector("input:not([type=hidden]):not([disabled]), select, textarea, button");
    if (f) f.focus();
  };
  WP.ui.anyDialogOpen = () => !!document.querySelector("dialog[open]");
  /** Formular-Dialog seit dem Öffnen verändert? */
  WP.ui.geaendert = (dlg) => dlg._stand != null && dlg.open && formStand(dlg) !== dlg._stand;
  /** Nach dem Neubefüllen eines offenen Dialogs (z. B. „neu laden“ nach einem Konflikt): jetzigen Stand als unverändert merken */
  WP.ui.standMerken = (dlg) => { if (dlg && !dlg.dataset.temp) dlg._stand = formStand(dlg); };
  /** Dialog schließen – sind Eingaben noch nicht gespeichert, vorher nachfragen. Liefert true, wenn geschlossen. */
  WP.ui.schliessen = async function (dlg) {
    if (WP.ui.geaendert(dlg)) {
      const frage = WP.ui.confirm({ title: "Änderungen verwerfen?", text: "Deine Eingaben in diesem Fenster sind noch nicht gespeichert.", ok: "Verwerfen", cancel: "Weiter bearbeiten", danger: true });
      const fd = [...document.querySelectorAll("dialog[data-temp][open]")].pop();
      if (fd) fd.dataset.verwerfen = "1"; // Esc auf dieser Rückfrage = „Weiter bearbeiten“ (siehe keydown unten)
      if (!(await frage) || !dlg.open) return false;
    }
    dlg.close();
    return true;
  };
  // Esc, „Abbrechen“ und das Kreuz ([data-schliessen]) laufen in beiden Tools über die Rückfrage.
  // Nach dem Speichern schließen die Tools ihre Dialoge direkt mit close() – dort wird nicht gefragt.
  // Esc wird schon beim Tastendruck abgefangen: Chrome lässt das Schließen per Esc nur nach echter Bedienung
  // aufhalten und bündelt die Rückfrage sonst mit dem Formular – ein Esc schlösse dann beide.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    const offen = [...document.querySelectorAll("dialog[open]")];
    const oben = (document.activeElement && document.activeElement.closest && document.activeElement.closest("dialog[open]")) || offen.pop();
    if (!oben) return;
    if (oben.dataset.verwerfen) { e.preventDefault(); oben.close(); return; } // Rückfrage: weiter bearbeiten
    if (WP.ui.geaendert(oben)) { e.preventDefault(); WP.ui.schliessen(oben); }
  }, true);
  // Rückfall, falls ein Schließen-Wunsch ohne Tastendruck kommt: nur aufhalten, wenn Chrome es zulässt
  document.addEventListener("cancel", (e) => {
    const dlg = e.target;
    if (!(dlg instanceof HTMLDialogElement) || !e.cancelable || !WP.ui.geaendert(dlg)) return;
    e.preventDefault();
    WP.ui.schliessen(dlg);
  }, true);
  document.addEventListener("click", (e) => {
    const x = e.target.closest && e.target.closest("[data-schliessen]");
    const dlg = x && x.closest("dialog");
    if (!dlg || !WP.ui.geaendert(dlg)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    WP.ui.schliessen(dlg);
  }, true);

  /** Text in die Zwischenablage kopieren; true bei Erfolg */
  WP.zwischenablage = async function (text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      // Rückfall (z. B. wenn Chrome die Zwischenablage für die Datei sperrt)
      const vorher = document.activeElement; // Fokus danach zurück (z. B. auf „Pfad kopieren“)
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      (document.querySelector("dialog[open]") || document.body).appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove();
      if (vorher && vorher.isConnected && vorher.focus) vorher.focus();
      return ok;
    }
  };
  /** Alle Eingaben eines Bereichs als Text – zum Vergleich „hat sich etwas geändert?“ */
  function formStand(el) {
    return [...el.querySelectorAll("input, select, textarea")].map((f) => (f.type === "checkbox" || f.type === "radio" ? f.checked : f.value)).join("\u0001");
  }
  /** Gibt es ungespeicherte Eingaben? Geöffnete Formular-Dialoge (seit dem Öffnen verändert) und was das Tool selbst meldet.
      cfg.entwurf: Eingaben in einem Formular direkt auf der Seite – nur für diese Rückfrage, hält (anders als isEditing)
      das automatische Aktualisieren nicht an. */
  WP.ui.ungespeichert = () => [...document.querySelectorAll("dialog[open]")].some((d) => d._stand != null && formStand(d) !== d._stand)
    || !!(WP.app.cfg && WP.app.cfg.isEditing && WP.app.cfg.isEditing())
    || !!(WP.app.cfg && WP.app.cfg.entwurf && WP.app.cfg.entwurf());
  // Fenster schließen oder F5 mit ungespeicherten Eingaben: Chrome fragt mit seiner eigenen Rückfrage nach
  window.addEventListener("beforeunload", (e) => {
    if (!WP.ui.ungespeichert()) return;
    e.preventDefault();
    e.returnValue = "";
  });

  function tempDialog(inner, cls) {
    const dlg = document.createElement("dialog");
    dlg.dataset.temp = "1";
    dlg.className = "dlg " + (cls || "dlg-klein");
    dlg.innerHTML = String(inner);
    document.body.appendChild(dlg);
    return dlg;
  }

  /** Rückfrage. Liefert true/false. */
  WP.ui.confirm = function ({ title, text, ok = "OK", cancel = "Abbrechen", danger = false }) {
    return new Promise((resolve) => {
      const id = "c" + Math.random().toString(36).slice(2);
      const dlg = tempDialog(html`
        <div class="dlg-kopf"><h2 id="${id}">${title}</h2></div>
        <div class="dlg-inhalt">${Array.isArray(text) ? text.map((t) => html`<p>${t}</p>`) : html`<p>${text}</p>`}</div>
        <div class="dlg-fuss">
          <button type="button" class="${danger ? "btn-gefahr" : "btn-prim"}" data-a="ok">${ok}</button>
          <button type="button" class="btn-sek" data-a="cancel" autofocus>${cancel}</button>
        </div>`);
      dlg.setAttribute("aria-labelledby", id);
      let result = false;
      dlg.addEventListener("click", (e) => { const a = e.target.closest("[data-a]"); if (!a) return; result = a.dataset.a === "ok"; dlg.close(); });
      dlg.addEventListener("close", () => resolve(result));
      WP.ui.open(dlg);
    });
  };

  /** Hinweis ohne Auswahl */
  WP.ui.alert = function ({ title, text }) {
    return new Promise((resolve) => {
      const id = "a" + Math.random().toString(36).slice(2);
      const dlg = tempDialog(html`
        <div class="dlg-kopf"><h2 id="${id}">${title}</h2></div>
        <div class="dlg-inhalt">${Array.isArray(text) ? text.map((t) => html`<p>${t}</p>`) : html`<p>${text}</p>`}</div>
        <div class="dlg-fuss"><button type="button" class="btn-prim" autofocus>OK</button></div>`);
      dlg.setAttribute("aria-labelledby", id);
      dlg.querySelector("button").onclick = () => dlg.close();
      dlg.addEventListener("close", () => resolve());
      WP.ui.open(dlg);
    });
  };

  WP.fmtValue = function (v) {
    if (v === true) return "ja";
    if (v === false) return "nein";
    if (Array.isArray(v)) return v.join(", ");
    if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) return WP.fmtDate(v);
    return v == null || v === "" ? "–" : String(v);
  };
  const same = (a, b) => JSON.stringify(a == null ? "" : a) === JSON.stringify(b == null ? "" : b);
  WP.diffFields = function (alt, neu, fields) {
    return fields.filter(([k]) => !same(alt ? alt[k] : undefined, neu ? neu[k] : undefined))
      .map(([k, label]) => ({ key: k, label, alt: WP.fmtValue(alt ? alt[k] : ""), neu: WP.fmtValue(neu ? neu[k] : "") }));
  };
  WP.diffTable = (rows, hAlt, hNeu) => html`
    <table class="tabelle diff">
      <thead><tr><th scope="col">Feld</th><th scope="col">${hAlt}</th><th scope="col">${hNeu}</th></tr></thead>
      <tbody>${rows.map((r) => html`<tr><th scope="row">${r.label}</th><td>${r.alt}</td><td>${r.neu}</td></tr>`)}</tbody>
    </table>`;

  /**
   * Konflikt-Dialog. Liefert "reload" oder "cancel".
   * err: ConflictError, mine: Felder, die gespeichert werden sollten, fields: [[key,label]]
   */
  WP.ui.conflict = function ({ err, mine, fields }) {
    return new Promise((resolve) => {
      const cur = err.current;
      const id = "k" + Math.random().toString(36).slice(2);
      const diffs = cur ? WP.diffFields(cur, mine, fields) : [];
      const text = cur
        ? `Dieser Eintrag wurde zwischenzeitlich von ${cur.geaendertVon || "einer anderen Person"} geändert (${WP.fmtTs(cur.geaendertAm)}). Deine Änderungen wurden nicht gespeichert, damit nichts überschrieben wird.`
        : "Dieser Eintrag wurde zwischenzeitlich verschoben oder ist nicht mehr vorhanden. Deine Änderungen wurden nicht gespeichert.";
      const dlg = tempDialog(html`
        <div class="dlg-kopf"><h2 id="${id}"><span class="ik ik-warnung" aria-hidden="true"></span> Eintrag wurde zwischenzeitlich geändert</h2></div>
        <div class="dlg-inhalt">
          <p>${text}</p>
          <p>Mit „Neu laden“ siehst du den aktuellen Stand. Deine Eingaben kannst du danach erneut eintragen.</p>
          <div class="konflikt-diff" hidden tabindex="-1">
            <h3>Deine nicht gespeicherten Änderungen</h3>
            ${diffs.length ? WP.diffTable(diffs, "Aktuell gespeichert", "Deine Eingabe") : html`<p>Es gibt keine inhaltlichen Unterschiede.</p>`}
          </div>
        </div>
        <div class="dlg-fuss">
          <button type="button" class="btn-prim" data-a="reload">Neu laden</button>
          ${cur ? html`<button type="button" class="btn-sek" data-a="show">Meine Änderungen anzeigen</button>` : ""}
          <button type="button" class="btn-sek" data-a="cancel">Schließen</button>
        </div>`, "dlg-mittel");
      dlg.setAttribute("aria-labelledby", id);
      dlg.setAttribute("role", "alertdialog");
      let result = "cancel";
      dlg.addEventListener("click", (e) => {
        const a = e.target.closest("[data-a]"); if (!a) return;
        if (a.dataset.a === "show") { const d = dlg.querySelector(".konflikt-diff"); d.hidden = false; d.focus(); a.remove(); return; }
        result = a.dataset.a; dlg.close();
      });
      dlg.addEventListener("close", () => resolve(result));
      WP.ui.open(dlg, dlg.querySelector('[data-a="reload"]'));
    });
  };

  /** Name (und ggf. Standard-Fachbereich) abfragen.
      auswahl: feste Namensliste aus den Stammdaten → Auswahlfeld (plus „selbst eingeben“);
      vorschlaege: sonst Vorschläge beim Tippen (datalist). */
  WP.ui.askName = function ({ withFach, fachbereiche, allowCancel, vorschlaege, auswahl }) {
    const sortiert = (l) => [...new Set((l || []).filter(Boolean))].sort((a, b) => a.localeCompare(b, "de"));
    const liste = sortiert(auswahl);
    const namen = liste.length ? liste : sortiert(vorschlaege);
    const jetzt = WP.user.name();
    const FREI = "__frei__";
    // gespeicherten Namen in der Liste finden – Groß-/Kleinschreibung egal („evelyn“ → „Evelyn“)
    const treffer = jetzt ? liste.find((x) => x.toLowerCase() === jetzt.toLowerCase()) : null;
    const freiStart = liste.length && jetzt && !treffer;
    return new Promise((resolve) => {
      const dlg = tempDialog(html`
        <form method="dialog" novalidate>
          <div class="dlg-kopf"><h2 id="dlg-name-h">Wer arbeitet hier?</h2></div>
          <div class="dlg-inhalt">
            <p>Dein Name wird bei jedem Eintrag gespeichert, den du anlegst oder änderst. So sehen alle, wer was bearbeitet hat. Er wird nur in diesem Browser gemerkt und ist jederzeit änderbar.</p>
            <div class="fehlerliste" hidden tabindex="-1"></div>
            ${liste.length ? html`
            <div class="feld">
              <label for="dlg-name-sel">Dein Name <span class="pflicht">(Pflichtfeld)</span></label>
              <select id="dlg-name-sel" name="namewahl" required>
                <option value="">Bitte wählen</option>
                ${liste.map((x) => html`<option ${x === treffer ? "selected" : ""}>${x}</option>`)}
                <option value="${FREI}" ${freiStart ? "selected" : ""}>Mein Name fehlt – selbst eingeben</option>
              </select>
            </div>
            <div class="feld" id="dlg-name-frei" ${freiStart ? "" : "hidden"}>
              <label for="dlg-name-in">Name eingeben</label>
              <input id="dlg-name-in" name="name" type="text" autocomplete="off" value="${freiStart ? jetzt : ""}">
            </div>` : html`
            <div class="feld">
              <label for="dlg-name-in">Dein Name <span class="pflicht">(Pflichtfeld)</span></label>
              ${namen.length ? html`<span class="hilfe" id="dlg-name-hilfe">Beim Tippen erscheinen bereits verwendete Namen – bitte übernehmen, wenn deiner dabei ist.</span>` : ""}
              <input id="dlg-name-in" name="name" type="text" autocomplete="off" required value="${jetzt}" ${namen.length ? html`list="dlg-name-liste" aria-describedby="dlg-name-hilfe"` : ""}>
              ${namen.length ? html`<datalist id="dlg-name-liste">${namen.map((x) => html`<option value="${x}"></option>`)}</datalist>` : ""}
            </div>`}
            ${withFach ? html`
            <div class="feld">
              <label for="dlg-fach-in">Dein Fachbereich <span class="pflicht">(Pflichtfeld)</span></label>
              <span class="hilfe" id="dlg-fach-hilfe">Wird bei neuen Anfragen vorausgewählt und als Filter genutzt.</span>
              <select id="dlg-fach-in" name="fach" required aria-describedby="dlg-fach-hilfe">
                <option value="">Bitte wählen</option>
                ${fachbereiche.map((f) => html`<option ${f === WP.user.fach() ? "selected" : ""}>${f}</option>`)}
              </select>
            </div>` : ""}
          </div>
          <div class="dlg-fuss">
            <button type="submit" class="btn-prim" value="ok">Übernehmen</button>
            ${allowCancel ? html`<button type="button" class="btn-sek" data-a="cancel">Abbrechen</button>` : ""}
          </div>
        </form>`);
      dlg.setAttribute("aria-labelledby", "dlg-name-h");
      const form = dlg.querySelector("form");
      let ok = false;
      if (!allowCancel) dlg.addEventListener("cancel", (e) => e.preventDefault());
      const cancelBtn = dlg.querySelector('[data-a="cancel"]');
      if (cancelBtn) cancelBtn.onclick = () => dlg.close();
      const sel = form.elements.namewahl;
      if (sel) sel.addEventListener("change", () => {
        const frei = sel.value === FREI;
        dlg.querySelector("#dlg-name-frei").hidden = !frei;
        if (frei) form.elements.name.focus();
      });
      form.addEventListener("submit", (e) => {
        WP.form.clear(form);
        const errs = [];
        const n = form.elements.name;
        const ausListe = sel && sel.value && sel.value !== FREI ? sel.value : "";
        if (sel && !sel.value) errs.push({ el: sel, msg: "Bitte wähle deinen Namen aus der Liste." });
        else if (!ausListe && !n.value.trim()) errs.push({ el: n, msg: "Bitte gib deinen Namen ein." });
        if (withFach && !form.elements.fach.value) errs.push({ el: form.elements.fach, msg: "Bitte wähle deinen Fachbereich." });
        if (errs.length) { e.preventDefault(); WP.form.show(form, errs); return; }
        // Gleiche Person, gleiche Schreibweise: „evelyn“ wird zu „Evelyn“, wenn es den Namen schon gibt
        const gleich = ausListe || namen.find((x) => x.toLowerCase() === n.value.trim().toLowerCase());
        WP.user.setName(gleich || n.value);
        if (withFach) WP.user.setFach(form.elements.fach.value);
        ok = true;
      });
      dlg.addEventListener("close", () => resolve(ok));
      WP.ui.open(dlg);
    });
  };

  /**
   * Symbol auswählen (Radiogruppe: Pfeiltasten wechseln, Suche filtert).
   * Liefert die id des Symbols oder null bei Abbruch.
   */
  WP.ui.pickSymbol = function ({ titel, aktuell }) {
    return new Promise((resolve) => {
      const dlg = tempDialog(html`
        <form method="dialog" novalidate>
          <div class="dlg-kopf"><h2 id="dlg-sym-h">${titel}</h2>
            <button type="button" class="btn-icon" data-a="cancel"><span class="ik ik-kreuz" aria-hidden="true"></span><span class="sr">Abbrechen</span></button></div>
          <div class="dlg-inhalt">
            <div class="feld">
              <label for="dlg-sym-suche">Symbol suchen</label>
              <span class="hilfe" id="dlg-sym-hilfe">z. B. „Plakat“, „Video“, „Mail“. Mit den Pfeiltasten wählst du in der Liste.</span>
              <input type="search" id="dlg-sym-suche" aria-describedby="dlg-sym-hilfe" autocomplete="off">
            </div>
            <p class="treffer" id="dlg-sym-treffer" role="status"></p>
            <fieldset class="symbol-feld">
              <legend class="sr">Verfügbare Symbole</legend>
              <div class="symbol-raster">
                ${WP.symbolListe().map((s) => html`
                <label class="symbol-opt" data-such="${(s.label + " " + s.id).toLowerCase()}">
                  <input type="radio" name="sym" value="${s.id}" ${s.id === aktuell ? "checked" : ""}>
                  ${WP.symbol(s.id, "sym-gross")}<span>${s.label}</span>
                </label>`)}
              </div>
            </fieldset>
          </div>
          <div class="dlg-fuss">
            <button type="submit" class="btn-prim">Übernehmen</button>
            <button type="button" class="btn-sek" data-a="cancel">Abbrechen</button>
          </div>
        </form>`, "dlg-mittel");
      dlg.setAttribute("aria-labelledby", "dlg-sym-h");
      const form = dlg.querySelector("form"), suche = dlg.querySelector("#dlg-sym-suche");
      let result = null;
      const filtern = () => {
        const q = suche.value.trim().toLowerCase();
        let n = 0;
        WP.$$(".symbol-opt", dlg).forEach((l) => { const sicht = !q || l.dataset.such.includes(q); l.hidden = !sicht; if (sicht) n++; });
        dlg.querySelector("#dlg-sym-treffer").textContent = `${n} ${n === 1 ? "Symbol" : "Symbole"} gefunden.`;
      };
      suche.addEventListener("input", filtern);
      filtern();
      // Ergebnis sofort liefern – das „close“-Ereignis eines Dialogs kommt erst als spätere Aufgabe
      dlg.addEventListener("click", (e) => { if (e.target.closest('[data-a="cancel"]')) { resolve(null); dlg.close(); } });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const c = form.querySelector('input[name="sym"]:checked');
        result = c ? c.value : null;
        resolve(result);
        dlg.close();
      });
      dlg.addEventListener("close", () => resolve(result)); // Esc-Taste
      WP.ui.open(dlg, suche);
      const sel = form.querySelector('input[name="sym"]:checked');
      if (sel) sel.closest("label").scrollIntoView({ block: "nearest" });
    });
  };

  // ---------- Formularfehler (WCAG 3.3.1 / 3.3.3) ----------
  WP.form = {
    clear(form) {
      WP.$$(".fehlertext", form).forEach((p) => p.remove());
      WP.$$("[aria-invalid]", form).forEach((el) => {
        el.removeAttribute("aria-invalid");
        if (el.dataset.descOrig != null) { el.setAttribute("aria-describedby", el.dataset.descOrig); if (!el.dataset.descOrig) el.removeAttribute("aria-describedby"); delete el.dataset.descOrig; }
      });
      const box = WP.$(".fehlerliste", form);
      if (box) { box.hidden = true; box.innerHTML = ""; }
    },
    /** errs: [{el, msg}] – el kann Eingabefeld oder fieldset sein */
    show(form, errs) {
      for (const { el, msg } of errs) {
        const id = (el.id || el.name || "f") + "-fehler";
        const p = document.createElement("p");
        p.className = "fehlertext"; p.id = id;
        p.innerHTML = String(html`<span class="ik ik-kreuz" aria-hidden="true"></span> ${msg}`);
        if (el.tagName === "FIELDSET") el.querySelector("legend").after(p);
        else el.before(p);
        el.dataset.descOrig = el.getAttribute("aria-describedby") || "";
        el.setAttribute("aria-describedby", (el.dataset.descOrig + " " + id).trim());
        el.setAttribute("aria-invalid", "true");
      }
      const box = WP.$(".fehlerliste", form);
      if (box) {
        box.hidden = false;
        box.innerHTML = String(html`<h3>Bitte prüfe deine Eingaben (${errs.length})</h3>
          <ul>${errs.map((e) => html`<li><a href="#${e.el.id || ""}" data-ziel="${e.el.id || ""}">${e.msg}</a></li>`)}</ul>`);
        WP.$$("a", box).forEach((a) => a.addEventListener("click", (ev) => {
          ev.preventDefault();
          const t = document.getElementById(a.dataset.ziel);
          if (t) (t.tagName === "FIELDSET" ? t.querySelector("input,select,textarea") : t).focus();
        }));
        box.focus();
      } else if (errs[0]) errs[0].el.focus();
    },
  };

  /* ================================================================
     9. Export
     ================================================================ */
  WP.csv = function (header, rows) {
    const q = (v) => {
      v = v == null ? "" : String(v);
      if (/^[=+@\t]/.test(v) || /^-[^\d]/.test(v)) v = "'" + v; // Excel-Formeln verhindern
      return /[;"\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    };
    return "﻿" + [header, ...rows].map((r) => r.map(q).join(";")).join("\r\n");
  };
  WP.download = function (filename, content, type) {
    const blob = new Blob([content], { type: type || "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  WP.stamp = () => { const d = new Date(); return `${WP.isoDate(d)}_${pad(d.getHours())}${pad(d.getMinutes())}`; };

  /* ================================================================
    10. Anwendungsrahmen
     ================================================================ */
  WP.app = {
    sd: null,           // Stammdaten (mit _path/_v)
    cfg: null,
    stand: null,
    busy: false,

    /** Stammdaten-Listen: nur Namen, optional nur aktive (plus bereits gewählter Wert). */
    names(listKey, opts) {
      const list = (WP.app.sd && WP.app.sd[listKey]) || [];
      const keep = opts && opts.keep ? [].concat(opts.keep) : [];
      return list.filter((x) => !opts || !opts.aktiv || x.aktiv !== false || keep.includes(x.name)).map((x) => x.name);
    },
    /** Werbemittel für Filter: Stammdaten-Liste plus alles, was in Anfragen tatsächlich vorkommt
        (z. B. „Presse“ aus der Zeit, als es noch wählbar war). */
    wmFilterNamen(anfragen) {
      const namen = WP.app.names("werbemittel");
      for (const a of anfragen || []) for (const w of a.werbemittel || []) if (!namen.includes(w)) namen.push(w);
      return namen;
    },
    farbe(fachbereich) {
      const f = ((WP.app.sd && WP.app.sd.fachbereiche) || []).find((x) => x.name === fachbereich);
      return f ? f.farbe || "blau" : "blau";
    },

    async start(cfg) {
      WP.app.cfg = cfg;
      window.addEventListener("unhandledrejection", (e) => WP.ui.error("Es ist ein unerwarteter Fehler aufgetreten.", e.reason));
      WP.$("#btn-verbinden").addEventListener("click", () => WP.app.pickFolder());
      WP.$("#btn-refresh").addEventListener("click", () => WP.app.refresh());
      WP.$("#btn-dateifehler").addEventListener("click", () => WP.ui.showFileErrors());

      // Einstellungsmenü (Disclosure): Name und Datenordner
      const menuBtn = WP.$("#btn-einstellungen"), menu = WP.$("#einstellungen");
      const setMenu = (offen, fokusZurueck) => {
        menu.hidden = !offen; menuBtn.setAttribute("aria-expanded", offen);
        if (!offen && fokusZurueck) menuBtn.focus();
      };
      menuBtn.addEventListener("click", () => setMenu(menu.hidden));
      menu.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); setMenu(false, true); } });
      document.addEventListener("click", (e) => { if (!menu.hidden && !e.target.closest(".menue")) setMenu(false); });
      document.addEventListener("focusin", (e) => { if (!menu.hidden && !e.target.closest(".menue")) setMenu(false); });
      WP.$("#btn-name").addEventListener("click", () => { setMenu(false, true); WP.app.changeName(); });
      WP.$("#btn-ordner").addEventListener("click", () => { setMenu(false, true); WP.app.pickFolder(); });

      if (!WP.fs.supported) { WP.app.showStart("unsupported"); return; }
      let h = null;
      try { h = await WP.mitFrist(WP.idbGet("datenordner"), 5000); } catch (e) { /* kein oder hängender Browser-Speicher */ }
      if (!h) { WP.app.showStart("neu"); return; }
      try {
        if ((await WP.mitFrist(WP.fs.permission(h, false), 3000)) === "granted") { await WP.app.connect(h, { frist: 10000 }); return; }
      } catch (e) {
        // Laufwerk nicht erreichbar oder Zeitüberschreitung – Startseite zeigen
        if (e && e.name === "TimeoutError") WP.ui.message({ type: "warn", text: `Der zuletzt verwendete Ordner „${h.name}“ antwortet nicht (Netzlaufwerk getrennt?). Bitte prüfe die Verbindung zum Laufwerk und klicke dann auf „Weiter mit Ordner …“ – oder wähle über „Anderen Ordner wählen“ einen anderen Ordner.` });
      }
      WP.app.showStart("resume", h);
    },

    showStart(mode, handle) {
      WP.$("#startseite").hidden = false;
      WP.$("#app").hidden = true;
      WP.$("#kopf-info").hidden = true;
      const nav = WP.$("#hauptnav"); if (nav) nav.hidden = true;
      WP.$("#start-unsupported").hidden = mode !== "unsupported";
      WP.$("#start-aktionen").hidden = mode === "unsupported";
      const resume = WP.$("#btn-resume");
      if (mode === "resume" && handle) {
        resume.hidden = false;
        resume.textContent = `Weiter mit Ordner „${handle.name}“`;
        resume.onclick = async () => {
          try {
            if ((await WP.fs.permission(handle, true)) !== "granted") {
              WP.ui.message({ type: "warn", text: "Ohne die Erlaubnis „Dateien bearbeiten“ kann das Tool nicht arbeiten. Bitte versuche es erneut oder wähle den Ordner neu aus." });
              return;
            }
            await WP.app.connect(handle);
          } catch (e) { WP.ui.error("Der gemerkte Ordner konnte nicht geöffnet werden.", e); }
        };
        resume.focus();
      } else resume.hidden = true;
    },

    async pickFolder() {
      let h;
      try { h = await WP.fs.pick(); }
      catch (e) { if (e.name === "AbortError") return; WP.ui.error("Der Ordner konnte nicht ausgewählt werden.", e); return; }
      try {
        if ((await WP.fs.permission(h, true)) !== "granted") {
          WP.ui.message({ type: "warn", text: "Ohne die Erlaubnis „Dateien bearbeiten“ kann das Tool nicht arbeiten. Bitte wähle den Ordner erneut und bestätige die Rückfrage von Chrome." });
          return;
        }
        await WP.app.connect(h);
      } catch (e) { WP.ui.error("Der Ordner konnte nicht verbunden werden.", e); }
    },

    /** opts.frist: nur beim automatischen Start – selbst gewählte Ordner dürfen beliebig lange brauchen */
    async connect(h, opts) {
      const frist = opts && opts.frist;
      const r = await (frist ? WP.mitFrist(WP.fs.resolve(h), frist) : WP.fs.resolve(h));
      if (r.neu) {
        const ok = await WP.ui.confirm({
          title: "Neuen Datenordner einrichten?",
          text: [`Im Ordner „${h.name}“ wurden noch keine Daten des AdPlanners gefunden.`,
            "Soll er als neuer Datenordner eingerichtet werden? Dabei wird die Datei „stammdaten.json“ mit den Startwerten angelegt.",
            "Wenn eure Daten schon an anderer Stelle liegen, wähle „Abbrechen“ und dann den richtigen Ordner (meist „daten“)."],
          ok: "Einrichten", cancel: "Abbrechen",
        });
        if (!ok) return;
      }
      WP.fs.use(h, r.root);
      if (r.neu || r.ohneStammdaten) {
        await WP.fs.writeJSON("stammdaten.json", Object.assign(WP.defaultStammdaten(), {
          version: 1, erstelltVon: WP.user.name() || "unbekannt", erstelltAm: new Date().toISOString(),
          geaendertVon: WP.user.name() || "unbekannt", geaendertAm: new Date().toISOString(), geloescht: false,
        }));
      }
      // Merken ist Komfort: läuft im Hintergrund und blockiert den Start nie
      WP.idbSet("datenordner", h).catch(() => { /* Ordner muss dann jedes Mal neu gewählt werden */ });

      WP.$("#startseite").hidden = true;
      WP.$("#app").hidden = false;
      WP.$("#kopf-info").hidden = false;
      const nav = WP.$("#hauptnav"); if (nav) nav.hidden = false;
      WP.$("#info-ordner").textContent = WP.fs.name;

      await WP.app.loadStammdaten();
      if (!WP.user.name() || (WP.app.cfg.withFach && !WP.user.fach())) {
        await WP.ui.askName({ withFach: WP.app.cfg.withFach, fachbereiche: WP.app.names("fachbereiche", { aktiv: true }), allowCancel: false, vorschlaege: WP.app.namensVorschlaege(), auswahl: WP.app.namensAuswahl() });
      }
      WP.app.showUser();
      if (WP.app.cfg.onConnected) WP.app.cfg.onConnected();
      await WP.app.refresh();
      // Still neu laden: alle 2 Minuten und sofort beim Zurückkehren ins Fenster –
      // aber nie, solange ein Dialog offen ist oder etwas Ungespeichertes ansteht.
      const stillLaden = () => {
        if (WP.ui.anyDialogOpen() || (WP.app.cfg.isEditing && WP.app.cfg.isEditing())) return;
        WP.app.refresh(true);
      };
      clearInterval(WP.app._timer);
      WP.app._timer = setInterval(stillLaden, 120000);
      if (!WP.app._sichtbarGebunden) {
        WP.app._sichtbarGebunden = true;
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && WP.app.stand && Date.now() - WP.app.stand > 60000) stillLaden();
        });
      }
    },

    /** opts.behalten: bei einem Lesefehler still die zuletzt geladenen Stammdaten behalten (nur Auffrischen nebenbei) */
    async loadStammdaten(opts) {
      try {
        const r = await WP.fs.readJSON("stammdaten.json");
        const sd = r.data, def = WP.defaultStammdaten();
        for (const k of ["semester", ...WP.STAMMDATEN_LISTEN]) if (!Array.isArray(sd[k])) sd[k] = def[k];
        sd.einstellungen = Object.assign({}, def.einstellungen, sd.einstellungen && typeof sd.einstellungen === "object" ? sd.einstellungen : {});
        // Zeichenketten-Listen tolerieren
        for (const k of WP.STAMMDATEN_LISTEN) sd[k] = sd[k].map((x) => (typeof x === "string" ? { name: x, aktiv: true } : x));
        // Werbemittel ohne Symbol (z. B. ältere Stammdaten) erhalten das Standardsymbol
        for (const k of WP.WM_LISTEN) sd[k].forEach((x) => { if (!x.symbol) x.symbol = WP.SYMBOL_STANDARD[x.name] || WP.SYMBOL_FALLBACK; });
        // Seit 1.0 hat der Newsletter einen eigenen Reiter: aus „gesondert abgefragt“ ausblenden, solange die Stammdaten
        // noch aus der Zeit davor stammen (gespeichert wird das erst mit „Stammdaten speichern“, das die Marke setzt)
        if (!sd.einstellungen.newsletterReiter) sd.werbemittelGesondert = sd.werbemittelGesondert.filter((x) => x.name !== "Newsletter");
        WP.app.sd = attach(sd, "stammdaten.json", sd.version);
      } catch (e) {
        if (opts && opts.behalten && WP.app.sd) return;
        WP.app.sd = attach(WP.defaultStammdaten(), null, 0);
        WP.ui.error("Die Stammdaten (stammdaten.json) konnten nicht gelesen werden. Es werden vorerst die Startwerte verwendet.", e);
      }
    },

    /** Feste Namensliste aus den Stammdaten (Werbeanfragen: „Fachbereichs-Personen“, Marketing: „Personen“) */
    namensAuswahl() {
      return WP.app.names(WP.app.cfg.namenListe || "personen", { aktiv: true });
    },
    /** Namensvorschläge: eigene Liste des Tools (cfg.namen), sonst die Stammdaten-Liste „Personen“ */
    namensVorschlaege() {
      return WP.app.cfg.namen ? WP.app.cfg.namen() : WP.app.names("personen", { aktiv: true });
    },

    showUser() {
      WP.$("#info-name").textContent = WP.user.name() + (WP.app.cfg.withFach && WP.user.fach() ? ` (${WP.user.fach()})` : "");
      WP.$("#info-name-kurz").textContent = WP.user.name();
    },

    async changeName() {
      // Namenslisten frisch lesen – sie können sich inzwischen geändert haben. Nicht während eines laufenden
      // Auffrischens, und bei einem Lesefehler (Laufwerk kurz weg) mit den bisherigen Stammdaten weiterarbeiten.
      if (!WP.app.busy && WP.fs.root) await WP.app.loadStammdaten({ behalten: true });
      const ok = await WP.ui.askName({ withFach: WP.app.cfg.withFach, fachbereiche: WP.app.names("fachbereiche", { aktiv: true }), allowCancel: true, vorschlaege: WP.app.namensVorschlaege(), auswahl: WP.app.namensAuswahl() });
      if (ok) { WP.app.showUser(); if (WP.app.cfg.onNameChange) WP.app.cfg.onNameChange(); }
    },

    /** Alle Daten neu laden. auto=true: still im Hintergrund (alle 2 Minuten) */
    async refresh(auto) {
      if (WP.app.busy || !WP.fs.root) return;
      WP.app.busy = true;
      const t0 = performance.now();
      if (!auto) WP.ui.loading(true, "Daten werden geladen …");
      const btn = WP.$("#btn-refresh"); btn.disabled = true;
      try {
        await WP.app.loadStammdaten();
        await WP.app.cfg.load(auto);
        WP.app.pruefeVersion(); // läuft nebenbei, blockiert nie
        WP.app.stand = new Date();
        WP.$("#info-stand").textContent = `Stand: ${WP.fmtTime(WP.app.stand)} Uhr`;
        WP.app.ladezeit = Math.round(performance.now() - t0);
      } catch (e) {
        WP.ui.error("Die Daten konnten nicht vollständig geladen werden.", e);
      } finally {
        WP.app.busy = false;
        btn.disabled = false;
        WP.ui.loading(false);
      }
    },

    /** Neue Programmversion auf dem Laufwerk? Die neueste Version trägt sich in daten/programm.json ein;
        ältere, noch offene Fenster sehen die höhere Nummer und bitten um Neuladen. */
    async pruefeVersion() {
      const schreiben = () => WP.fs.writeJSON("programm.json", { version: WP.META.version, hinweis: "Wird vom AdPlanner automatisch gepflegt – bitte nicht ändern.", geaendertAm: new Date().toISOString() });
      try {
        let r = null;
        try { r = await WP.fs.tryReadJSON("programm.json"); } catch (e) { r = null; } // beschädigt → neu schreiben
        const v = r && r.data && typeof r.data.version === "string" ? r.data.version : null;
        const cmp = v ? WP.versionVergleich(v, WP.META.version) : -1;
        if (cmp < 0) { await schreiben(); return; }
        if (cmp === 0) return;
        // Datei nennt eine neuere Version. Hat dieses Fenster deswegen schon einmal gewarnt und läuft nach dem
        // Neuladen (F5 lädt bei file:// immer frisch vom Laufwerk) immer noch die ältere, liegt auf dem Laufwerk
        // wirklich die ältere Version (Rücksprung oder Testkopie) – dann die Datei zurücksetzen statt endlos zu warnen.
        const KEY = "wp_versionswarnung";
        let schonGewarnt = null;
        try { schonGewarnt = sessionStorage.getItem(KEY); } catch (e) { /* ohne Sitzungsspeicher */ }
        if (schonGewarnt === v) { await schreiben(); return; }
        if (!WP.app._versionGemeldet) {
          WP.app._versionGemeldet = true;
          try { sessionStorage.setItem(KEY, v); } catch (e) { /* ohne Sitzungsspeicher */ }
          WP.ui.message({ type: "warn", text: `Es gibt eine neue Version des AdPlanners (${v}, du nutzt ${WP.META.version}). Bitte lade das Fenster neu: Taste F5.` });
        }
      } catch (e) { /* nur Komfort – Fehler hier stören die Arbeit nicht */ }
    },

    /** Ermittelt, welche Semester/Jahre beim Start geladen werden. */
    async startSets(extraSems, extraYears) {
      const sd = WP.app.sd;
      const cur = WP.sem.current(sd), nxt = WP.sem.next(cur);
      let vorhanden = [];
      try { vorhanden = (await WP.fs.listDirs("anfragen")).filter(WP.sem.valid); } catch (e) { /* noch keine Anfragen */ }
      const sems = new Set([cur, nxt, ...vorhanden.filter((s) => s > nxt), ...(extraSems || [])]);
      let y0 = +WP.year(WP.sem.range(sd, cur).beginn);
      let y1 = +WP.year(WP.sem.range(sd, nxt).ende);
      for (const s of sems) y1 = Math.max(y1, +WP.year(WP.sem.range(sd, s).ende));
      try {
        for (const y of await WP.fs.listDirs("posts")) if (/^\d{4}$/.test(y) && +y > y1) y1 = +y;
      } catch (e) { /* noch keine Posts */ }
      const years = new Set();
      for (let y = y0; y <= y1; y++) years.add(String(y));
      (extraYears || []).forEach((y) => years.add(String(y)));
      const termineYears = new Set(years);
      termineYears.add(String(Math.min(...[...years].map(Number)) - 1)); // Termine über den Jahreswechsel
      // Newsletter: dieselben Jahre wie die Posts, dazu weiter in der Zukunft schon angelegte Ausgaben
      const newsletterYears = new Set(years);
      try {
        for (const y of await WP.fs.listDirs("newsletter")) if (/^\d{4}$/.test(y) && +y > y1) newsletterYears.add(y);
      } catch (e) { /* noch keine Newsletter */ }
      return { cur, nxt, sems: [...sems].sort(), years: [...years].sort(), termineYears: [...termineYears].sort(), newsletterYears: [...newsletterYears].sort(), aeltere: vorhanden.filter((s) => s < cur && !sems.has(s)) };
    },
  };
})();
