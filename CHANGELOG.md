# Changelog

Alle nennenswerten Änderungen an WAR ROOM. Format angelehnt an
[Keep a Changelog](https://keepachangelog.com/de/1.1.0/); Versionierung nach
[SemVer](https://semver.org/lang/de/).

## [3.1.1] – 2026-12-26

### Geändert

- Verweise auf die neue Adresse **hazii.de** in Oberfläche und Standalone-Datei.

## [3.1.0] – 2026-12-17

Kompletter Design-, Layout- und UX-Relaunch (**Obsidian × Forged Brass**) für
maximale Übersicht, Lesbarkeit und Trainingsmotivation auf Desktop & Mobile.

### Hinzugefügt

- **Direktvergleich im Kampf (`HeadToHeadBars`)**: 5 zweiseitige Vergleichsbalken
  direkt unter der Vorteilsskala im Counter-Lab (**Effektive DPS**,
  **Trefferpunkte**, **Einheiten im Budget**, **Reichweite**, **Lauftempo**) mit
  hervorgehobener Führung je Kennzahl.
- **Commander-Rang-Badge im Header**: Dynamischer Fortschrittsrang (_Späher →
  Waffenknecht → Ritter → Feldherr → Großmeister → Eroberer_) mit
  Fortschrittsbalken und Direktklick zu den Drills.
- **Mobiles Picker-Bottom-Sheet**: Auf Mobilgeräten (`≤ 760 px`) startet das
  Counter-Lab direkt _above the fold_ in der Matchup-Arena; ein Tipp auf eine
  Einheitenkarte öffnet die Einheitenauswahl als Slide-up-Sheet (inkl. Escape-
  und Backdrop-Close).

### Geändert

- **Neues Designsystem „Obsidian × Forged Brass“ (`src/styles.css`)**:
  Gerundete frosted-obsidian Panels (`18 px`/`14 px`), goldene Specular-Kanten,
  dynamische Arena-Stimmung je Verdikt (Smaragd/Gold/Karminrot), Sieger-Krone
  auf der stärkeren Fighter-Karte und entschlacktes Stylesheet (~1.750 statt
  > 5.300 Zeilen, Standalone-Bundle **1061 KB**).
- **Navigation & Header**: Schwebende Pill-Navigation, `AOE IV · PATCH 17.1`-
  Subzeile und schwebendes mobiles Glass-Bottom-Dock.
- **Counter-Lab & UnitPicker**: Kompakte 2-spaltige Filter (`Alle`), kompakte
  Kategorie-Pills mit deutlich mehr Platz für die Einheitenliste, einzeilige
  `Schnellstart`-Leiste mit weichem Rand-Fade, direkte Dossier-Buttons auf
  beiden Fighter-Karten (ohne doppelte 1/2-Auswahlleiste) und sauberes
  2-zeiliges `Nächster Drill`-Banner.
- **Einheiten-Explorer**: Farbcodierte KPI-Kacheln, kompaktes
  Zivilisations-Briefing, automatische Auswahl der passenden Ziv-Einheit beim
  Filterwechsel und sauber ausgerichtete Matchup-Pfeile.
- **Drills**: 4-Kachel-Scoreboard, Bedrohungs-Spotlight mit Puls-Timer (≤ 3 s)
  und **2×2-Antwortkarten-Grid** komplett _above the fold_.
- **Fight IQ**: Alle 6 Kampfregeln als offenes **2-Spalten-Mastery-Karten-Grid**
  statt zugeklappter Akkordeon-Zeilen, inkl. grünem Abschluss-Glow je Regel.

### Behoben

- **Deutsche Sortierung & Typografie**: `UnitPicker` sortiert jetzt sauber nach
  lokalisiertem Anzeigenamen (`Bogenschütze` unter `B`); Nahkampfwaffen melden
  „je Treffer“ statt „je Projektil“; deutsche Dezimalkommas in allen
  Begründungstexten; non-breaking Spaces für 2v2-Fokusfeuer-Verhältnisse.
- **Berserker-Trait (`%1 %`)**: Ungefüllter Upstream-Platzhalter im deutschen
  Spieltext wird im Generator (`scripts/generate-units.mjs`) automatisch anhand
  des englischen Referenzwerts (`25 %`) repariert.

## [3.0.0] – 2026-12-17

Großes **Raiders of the North**-Update (Patch 17.1.12388), Matchup-Modell v3,
**2v2 Armee-Mix** und vollständiger Full-Stack-Audit.

### Hinzugefügt

- **DLC _Raiders of the North_ & Patch 17.1.12388**: **Wikinger** (`vik`) und
  **Schotten** (`sco`) mit allen neuen Einheiten (Gallowglass, Pikenier,
  Highland-Bogenschütze, Cateran, Grenzräuber, Tacksman, Kirkman, Berserker,
  Bondi, Hirdman, Jütischer Ritter, Schildmaid, Skåne-Armbrustschützen,
  Langschiff, Drakkar) sowie `Elite Demilancer` (Haus Lancaster) — jetzt **212
  Einheiten**, **379 Zeitalter-Varianten** und **25 Zivilisationen** (**44.944**
  gerichtete Paarungen).
- **2v2 Armee-Mix im Counter-Lab**: 2-gegen-2-Kompositionen mit wählbarem
  Budget-Split (`70/30 · 50/50 · 30/70`), klickbarer 2×2-Kreuz-Matchup-Matrix,
  Fokusfeuer-Plan, Schwachstellen-Warnung und Civ-gefiltertem **Partner-Finder**.
- **Schnellstart-Presets**, **Budget-Auswahl** (`480 / 720 / 1440 / 2400`) und
  **teilbare Matchup-URLs** (`Link kopieren`) im Counter-Lab.
- **Explorer-Upgrades**: Erweiterungs-Filter (inkl. _Raiders of the North_),
  Sortierung (Name, Kosten, LP, DPS, Tempo, Zeitalter), **Zivilisations-Briefing**
  (Spielstil-Tags & Kernboni), offizielle zweisprachige Einheiten-Stärken/
  Schwächen (`traits`), Kampf-Flags-Badges und **Zeitalter-Verlaufstabelle**
  (`I–IV`) im Werte-Tab.
- **Drill-Upgrades**: Zeitalter-Filter (`Mix II–IV / II / III / IV`),
  **Civ-Roster-Training** (Antworten aus deiner Zivilisation), **Zen-Modus**
  ohne Timer, Bestserie & Trefferquote, erweitertes DLC-Zielset und Direktbutton
  „Im Lab prüfen“.
- `Silber`-Ressourcenkosten (Makedonische Dynastie) und dynamischer Patch-Stand
  (`Patch 17.1.12388`) im Methodik-Dialog sowie dynamische Kennzahlen in
  `scripts/make-og.mjs`.

### Geändert

- **Modell v3 (`src/lib/matchup.js`)**:
  - **Mehrfachsalven (`burstCount`)**: Jedes Projektil wird einzeln gegen Rüstung
    gerechnet (`Zhuge Nu 3×`, `Akinji 2×`, `Galeere/Langschiff 5×`, `Mangonel
3×`, `Bienennest 7×`, `Ribauldequin 12×`).
  - **Season-9+-Belagerungs-Fernkampfresistenz**: 35 %–95 % Fernkampfresistenz
    aus `aoe4world/data` übernommen (Nahkampf und Belagerungsschaden umgehen sie).
  - **Echte Schmiede-Upgrades**: Regler (−2 bis +2) addiert echte +1 Angriff und
    +1/+1 Rüstung je Stufe (streng antisymmetrisch).
  - **Kavallerie-Brace** (`Speerträger`, `Pikeniere`, `Bondi`, `Gallowglass`
    neutralisieren Kavallerie-Sturmangriffe), **HP-%-Schaden** (`Kanabo Samurai`
    +6 % Gegner-Max-LP) und realistische **Sprengschiff**-Kalibrierung
    (komplettes Marine-Dreieck).
- **Fight IQ**: Regel #5 auf das aktuelle Season-9+-Belagerungsmeta aktualisiert
  (Springalds gegen Nahkampf-Infanterie, Kavallerie/Kanonen gegen Belagerung).
- **Performance & A11y**: `WeakMap`-Klassen-Cache im Matchup-Modell,
  WAI-ARIA-Tabpanels im Explorer, plattformabhängige Kurzbefehl-Anzeige (`Ctrl K`
  / `⌘ K`), kein `CounterLab`-Remount mehr beim Öffnen aus Explorer/Drills.

### Behoben

- **Tech-Upgrade-Waffen-Leaks** entfernt (`Ulfberht Sword`, `Snaerisspjot`,
  `Mounted Guns` auf Zeitalter-II-Schiffen, `Rhomphaia`, `Odachi`, `Lochaber
Axe`, `Basket-hilted Broadsword`, Jagdbogen).
- **Periodische Wurfwaffen** (`Donso`-Javelin, `Earl’s Guard`-Dolch,
  `Naginata Samurai Levy`-Yumi, `Riddari`-Wurfaxt) zählen als Burst statt als
  Dauer-DPS.
- Fehlerhafte `age = 1`-Landmark-/Dummy-Varianten (`Skåne-Armbrustschützen`,
  `Earl’s Guard`) korrigiert.
- `UnitAvatar`: Bild-Fehlerzustand wird beim Einheitenwechsel sauber zurückgesetzt.
- Mobiler horizontaler Overflow in `.filter-row` auf `#units` (`390 × 844`) behoben.

### Sicherheit

- Alle 4 npm-Schwachstellen (Vite RCE, cross-spawn Command Injection, zod,
  semver) behoben — `npm audit`: **0 Schwachstellen**.

## [2.0.0] – 2026-10-12

Vollständiger Full-Stack-Audit mit neu durchgerechnetem Modell, Zeitalter-
genauen Daten und komplett überarbeiteter Oberfläche.

### Hinzugefügt

- **Zeitalter-Werte je Einheit**: Der Generator übernimmt jetzt alle
  Varianten aus aoe4world (355 Zeitalter-Varianten für 205 Einheiten). Das
  Lab vergleicht beide Seiten im gewählten Zeitalter (II/III/IV), das Dossier
  zeigt Werte für I–IV umschaltbar. Vorher wurde z. B. ein Feudal-Bogenschütze
  gegen einen Castle-Man-at-Arms gerechnet.
- **Vorteilsskala** (logarithmisch, ±3 Verdopplungen) und das Verhältnis
  „Kampfkraft x : 1" direkt im Verdikt, in den Counter-Vorschlägen, im
  Dossier und in den Drills.
- **„Die Rechnung"**: aufklappbares Panel im Lab mit der kompletten,
  nachrechenbaren Herleitung je Seite (Schaden je Treffer, DPS, LP,
  Einheiten im Budget, Stärke je Einheit, Eröffnung, Taktikfaktoren,
  Kampfkraft).
- **Civ-Filter für Antworten**: „Antworten aus: …" beschränkt die Counter-
  Vorschläge auf Einheiten, die die eigene Zivilisation bauen kann (wird
  gespeichert).
- **Tastatursteuerung in den Drills** (1–4 / A–D wählen, Enter startet,
  bestätigt, weiter) und Kampfkraft-Vergleich im Feedback.
- **Lesbare Bonusgruppen** im Dossier („+10 gegen Schwere Einheiten") und
  Waffen-Kennzeichnung (Sturmangriff, Belagerungsschaden).
- Angewendete Fight-IQ-Regeln werden gespeichert und fließen in den
  Lernfortschritt ein.
- Patch-Datum des Datenstands im Methodik-Dialog.
- Prettier-Check in der CI.

### Geändert

- **Modell v2 (`src/lib/matchup.js`)** – Lanchester-Quadratgesetz in
  Wurzelform, bewusst mit physikalisch begründeten Faktoren:
  - Belagerungsschaden ignoriert Rüstung (wie im Spiel).
  - Sturmangriffe (Lanze/Charge, Abklingzeit < 0,6 s) zählen als einmaliger
    Eröffnungsschaden statt als Dauer-DPS – vorher verdoppelte ein Charge die
    DPS von Feuerlanzen/Elefanten.
  - Reichweitenvorsprung wird als **freier Schaden beim Anlaufen** gerechnet
    (Reichweite ÷ Tempo des Gegners × DPS, skaliert mit Micro) statt als
    Pauschalfaktor je Feld.
  - Tech-Upgrade-, Platzhalter- und Stellungs-Waffen (improved, incendiary,
    dummy, Spearwall, Rammbock gegen Einheiten) werden nicht mehr als
    Basiswaffen gewertet.
  - Klassen-Tokens, die Bonusgruppen referenzieren (scout, crossbowman,
    archer ship, …), bleiben erhalten – vorher griffen diese Boni nie.
  - Verdikt-Schwellen neu auf log₂-Skala kalibriert (±0,3 leichter Vorteil,
    ±0,78 klarer Counter); vorher waren 57 % aller Paarungen „klarer Counter".
  - Helden/Anführer (Khan, König, Jeanne) erscheinen nicht mehr als
    Counter-Vorschlag.
- **Oberfläche komplett überarbeitet**: ein Token-System statt gestapelter
  Override-Pässe, Mindestschriftgröße 11 px, kompaktere Hero-Platten,
  Kategorie-Glyph als Bild-Fallback (offline sauber), Mobil-Menü mit
  Fortschritt, Methodik-Dialog auf Mobil erreichbar (war zuvor unerreichbar).
- Lernfortschritt ist jetzt transparent: +4 % je richtiger Drill-Antwort,
  +6 % je angewendeter Regel (die Oberfläche erklärt die Formel).
- GoatCounter wird nur noch eingebettet, wenn `VITE_GOATCOUNTER_CODE` beim
  Build gesetzt ist – ohne Code lädt die Datei kein externes Script.
- Tooling: Vite 8, Vitest 5, @vitejs/plugin-react 6, lucide-react 1.x,
  React 19.3; CI auf Node 22.

### Behoben

- Methodik-Dialog war auf Mobilgeräten nicht erreichbar.
- Bonusschaden gegen Späher, Armbrustschützen und Bogenschiffe griff nie.
- „Adjustable Crossbars"/„Kilij"-Upgradewaffen und „(translation not found)"-
  Platzhalter flossen als Basiswerte ein.
- Rammböcke tauchten als Counter gegen Infanterie auf.

## [1.3.0] – 2026-07-02

### Hinzugefügt

- **Selbst gehostete Webfonts** (`@fontsource`, nur genutzte Gewichte,
  Latin-Subset): beim Build in die Single-File eingebettet – kein
  Google-Fonts-Request mehr, DSGVO-konform. Die CSP ist entsprechend verschärft
  (`font-src 'self' data:`, keine googleapis/gstatic), gzip/brotli für Text in
  `.htaccess`/nginx.
- **Social-Sharing**: gerendertes `og-image.png` (1200×630) und
  `apple-touch-icon.png` (180×180) im Brand-Look, plus OpenGraph-/Twitter-Meta
  (`summary_large_image`) und `canonical`.
- **Cookielose Statistik** via GoatCounter (optional, Platzhalter-Code) mit
  Transparenz-Hinweis im Methodik-Dialog.
- **Sprach-Autoerkennung** beim ersten Besuch (`navigator.language`); die
  gespeicherte Wahl behält Vorrang.
- **⌘/Strg + K** fokussiert das Einheiten-Suchfeld.
- **Datenstand-Anzeige** (aoe4world-Commit) im Methodik-Dialog.
- Test für i18n-Schlüssel (DE/EN-Parität + jeder statische `t()`-Schlüssel
  existiert) im CI-Gate.

### Geändert

- **Barrierefreiheit**: bessere Kontraste (WCAG), deutlich sichtbarer
  Fokus-Ring, größere Antipp-Flächen auf Touch (≥ 44 px), `aria-controls` an den
  Fight-IQ-Toggles, redundante Einheiten-Icons als dekorativ ausgezeichnet.

## [1.2.0] – 2026-07-01

### Hinzugefügt

- **Drill-Countdown**: Jede Situation hat jetzt einen echten 12-Sekunden-Timer,
  den man startet, der sichtbar herunterläuft (Ziffer + Balken) und bei Ablauf
  automatisch auflöst – die aktuelle Auswahl zählt.
- **MIT-Lizenz** (`LICENSE`) für den Projekt-Quellcode.
- Live-Demo unter <https://aoe4.hazii.org> (Standalone auf eigenem Webspace, mit
  CSP- und Security-Header-Härtung) sowie eine gebrandete, englischsprachige
  README mit Banner und Badges.

### Geändert

- `UnitAvatar` folgt jetzt der gewählten Sprache (Alt-Text und Fallback-Initialen).
- Die Einheitensuche normalisiert in der aktiven Sprache statt fest auf Deutsch.
- Effizienz: Waffenprofil-Cache spart Wiederholungen beim Aufbau der
  Counter-Kandidatenlisten.

### Sicherheit

- Vollständiges Code-Audit (Sicherheit, Bugs, Effizienz): keine
  Sicherheitslücken, 0 Dependency-Vulnerabilities.
- Die Demo ist auf `noindex` gesetzt (Meta-Tag + `X-Robots-Tag`-Header).

## [1.1.0] – 2026-07-01

### Hinzugefügt

- Vollständiger **Deutsch/Englisch-Modus** mit Umschalter; die Sprachwahl wird
  lokal gespeichert und `<html lang>` folgt ihr.
- Verständliche **Erklärungen**: Hilfetext zu den Kampfvariablen, Tooltips
  (Vergleich/Upgrade/Micro), Hinweis zur Bedeutung der Modell-Sicherheit.
- **Daten-getriebene Kampf-Flags** (`splash`, `antiInfantryMelee`, `formation`)
  aus der Generierungspipeline statt Runtime-Regexen, inklusive Drift-Warnungen
  bei Balance-Patches.
- **Tests & CI**: Vitest-Suite (31 Tests) und GitHub-Actions-Pipeline
  (Lint · Typecheck · Test · Build · Standalone-Check · Artefakt-Frische).
- **Tooling**: ESLint, Prettier, JSDoc-Typprüfung (`tsc --checkJs`).
- Release-Basis: Inline-Favicon, Open-Graph/Twitter-Meta, `<noscript>`-Fallback,
  ErrorBoundary (freundliche zweisprachige Fehlermeldung).

### Geändert

- Alle Modell-Konstanten benannt und dokumentiert (`src/lib/matchup.config.js`).
- Webfonts laden nicht-render-blockierend (`<link rel="preload">`).
- Der Datenstand wird über den Upstream-Commit im generierten File belegt statt
  über ein festes Datum.

### Behoben

- **Font-Overflow**: lange Verdikt-Labels liefen aus ihrem Rahmen
  (Desktop und Mobile, Deutsch und Englisch).
- localStorage-Daten werden gegen ihr Schema validiert; veraltete/kaputte Stände
  werden verworfen statt falsch geladen.

## [1.0.0] – 2026-07-01

- Erste Standalone-Version: 205 militärische Einheiten, 42.025 gerichtete
  Paarungen, Counter-Lab, Einheiten-Explorer, Entscheidungs-Drills und Fight IQ
  als einzelne, offline nutzbare HTML-Datei.
