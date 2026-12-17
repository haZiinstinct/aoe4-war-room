# WAR ROOM — Full-Stack-Audit v3.0.0

Stand: 17. Dezember 2026

## Ergebnis

Die Anwendung ist als statische Einzeldatei releasefähig und auf den aktuellen
DLC- und Patch-Stand (**Patch 17.1.12388 · _Raiders of the North_**) gebracht.
Der Produktions-Build bündelt Oberfläche, eingebettete Webfonts, Daten,
Civ-Briefings, 2v2-Kompositions-Engine und Counter-Logik in
`outputs/index.html` (1.050 KB, ~367 KB gzip); es bestehen keine lokalen
JavaScript-, CSS- oder Bildabhängigkeiten und ohne Build-Variable auch kein
externes Script.

Der Full-Stack-Audit v3 hat fünf Klassen von Befunden aufgedeckt und vollständig
behoben:

1. **DLC- & Datenbasis-Audit**:
   - Upgrade von Patch 16.1.9737 (23 Civs, 205 Einheiten) auf **Patch 17.1.12388**
     (**25 Zivilisationen** inkl. **Wikinger** & **Schotten**, **212 Einheiten**,
     **379 Zeitalter-Varianten**, **44.944** gerichtete Paarungen).
   - **Tech-Upgrade-Waffen-Leaks entfernt**: `Ulfberht Sword` (Hirdman),
     `Snaerisspjot` & `Nets` (Drakkar), `Mounted Guns` (War Cog / Attack Ship in
     Zeitalter II!), `Rhomphaia` (Riddari), `Odachi` (Samurai), `Lochaber Axe`,
     `Basket-hilted Broadsword`, `Hunting Bow` (Hippodrome Scout) wurden zuvor als
     Basiswaffen gewertet.
   - **Periodische Wurfwaffen bereinigt**: `Donso`-Javelin (15 s Cooldown),
     `Earl’s Guard`-Dolch (20 s Cooldown), `Naginata Samurai Levy`-Yumi und
     `Riddari`-Wurfaxt wurden als Dauer-DPS gerechnet (wodurch z. B. `Earl’s
Guard` als #3-Fernkampf-Counter gegen Men-at-Arms erschien und `Donso` fast
     gegen Bogenschützen gewann). Sie zählen jetzt korrekt als einmaliger
     Eröffnungstreffer (`burst: true`).
   - **Kaputte Upstream-Varianten & Zeitalter korrigiert**: Dummy-Variante mit
     0 LP bei `Earl’s Guard` entfernt (`minAge` korrekt III statt I);
     Landmark-Einheiten mit fehlerhaftem `age = 1` (`Skåne-Armbrustschützen` aus
     der Zeitalter-III-Burg _Rikets Nyckel_) automatisch gegen die
     Gebäude-Zeitalter aus `buildings/all-unified.json` abgeglichen; `Silber`-
     Kosten (Makedonische Dynastie) ergänzt.

2. **Kritische Modell-Lücken behoben (Modell v3)**:
   - **Mehrfachsalven (`burstCount`) fehlten komplett**: `Zhuge Nu` (3×),
     `Akinji` (2×), `Galeere`/`Langschiff` (5×), `Karacke`/`Kriegsschiff` (3×),
     `Mangonel` (3×), `Bienennest` (7×), `Ribauldequin` (12×) wurden mit nur
     einem Projektil gerechnet — `Zhuge Nu` verlor gegen Speerträger (0,75 : 1),
     `Mangonel` und `Bienennest` verloren gegen Bogenschützen (0,46 : 1 bzw.
     0,20 : 1). Jetzt wird jedes Projektil einzeln gegen Rüstung gerechnet.
   - **Season-9+-Belagerungs-Fernkampfresistenz fehlte komplett**: 25
     Belagerungseinheiten besitzen 35 %–95 % Fernkampfresistenz
     (`variation.resistance`). Nach Übernahme kontern Mangonels, Bienennester und
     Ribauldequins Fernkämpfer/Infanterie sauber, während Nahkampf und
     Belagerungsschaden die Resistenz umgehen.
   - **Echte Schmiede-Upgrades, Brace, HP-%-Schaden & Sprengschiffe**:
     Schmiede-Vorsprung (−2 bis +2) wirkt direkt als +1 Angriff und +1/+1 Rüstung
     (streng antisymmetrisch); Speerträger, Pikeniere, Bondi und Gallowglass
     fangen Kavallerie-Sturmangriffe ab (`brace`); Kanabo-Samurai rechnen +6 %
     Gegner-Max-LP ein; Sprengschiffe (`kamikaze`) schließen das Marine-Dreieck
     (`Galeere > Sprengschiff > Hulk > Galeere`).

3. **Sicherheit (`npm audit`)**:
   - **4 Schwachstellen (2 Critical: Vite RCE & cross-spawn Command Injection; 1
     High: zod; 1 Moderate: semver)** per Update auf gepatchte Versionen behoben
     → **`0 vulnerabilities`**.

4. **React-Performance, State & A11y**:
   - `UnitAvatar`: Fehlerzustand-Bug behoben (`failedSrc === unit.icon` statt
     sticky boolean), sodass Bilder nach einem Einheitenwechsel sauber neu laden.
   - `App.jsx`: `CounterLab` wird beim Wechsel aus Explorer/Drills nicht mehr
     per `key` neu gemountet (Kampfvariablen bleiben erhalten); `answerCiv` wird
     gegen echte Civ-Codes validiert; teilbare URL-Hash-Parameter (`#lab?…`)
     ergänzt.
   - `matchup.js`: `WeakMap`-Cache für Klassen-Sets spart tausende Allokationen;
     toter Code in `matchupReasons` entfernt; `profileCache` schließt
     Upgrade-Stufen ein.
   - `UnitExplorer`: vollständiges WAI-ARIA-Tabpanel-Muster (`role="tabpanel"`,
     `aria-controls`, `aria-labelledby`).
   - `FightIQ`: Regel #5 auf das aktuelle Season-9+-Belagerungsmeta korrigiert.

5. **Mobile-Overflow-Befund im Live-Browser gefunden & behoben**:
   - Der erste Chromium-Test bei `390 × 844` fand einen horizontalen Overflow
     auf `#units` (668 px statt 390 px), weil native `<select>`-Elemente in
     `.filter-row` eine vererbte `min-width: 155px`-Regel hatten. Auf ein
     2-Spalten-`minmax(0, 1fr)`-Grid mit `min-width: 0` und `width: 100%`
     umgestellt und im erneuten Browser-Audit mit **0 px Overflow** verifiziert.

## Modell v3 – Kalibrierung

| Paarung (Ressourcen, Standard) | Zeitalter | Kampfkraft | Verdikt          |
| ------------------------------ | --------- | ---------- | ---------------- |
| Speerträger → Reiter           | IV        | 3,5 : 1    | Klarer Counter   |
| Speerträger → Ritter           | IV        | 3,3 : 1    | Klarer Counter   |
| Reiter → Bogenschütze          | IV        | 4,5 : 1    | Klarer Counter   |
| Bogenschütze → Speerträger     | IV        | 2,4 : 1    | Klarer Counter   |
| Zhuge Nu → Speerträger         | II        | 1,5 : 1    | Leichter Vorteil |
| Man-at-Arms → Zhuge Nu         | III       | 2,0 : 1    | Klarer Counter   |
| Mangonel → Bogenschütze        | III       | 2,0 : 1    | Klarer Counter   |
| Bienennest → Bogenschütze      | III       | 1,3 : 1    | Leichter Vorteil |
| Ribauldequin → Man-at-Arms     | IV        | 1,7 : 1    | Leichter Vorteil |
| Reiter → Mangonel              | III       | 19 : 1     | Klarer Counter   |
| Feldschlange → Mangonel        | IV        | 1,9 : 1    | Klarer Counter   |
| Springald → Man-at-Arms        | III       | 1,5 : 1    | Leichter Vorteil |
| Bogenschütze → Donso           | II        | 2,4 : 1    | Klarer Counter   |
| Kanabo Samurai → Kriegselefant | III       | 2,3 : 1    | Klarer Counter   |
| Galeere → Sprengschiff         | II        | 4,5 : 1    | Klarer Counter   |
| Sprengschiff → Hulk            | II        | 8,7 : 1    | Klarer Counter   |
| Hulk → Galeere                 | II        | 2,0 : 1    | Klarer Counter   |
| Bondi → Reiter _(Vikings)_     | II        | 3,1 : 1    | Klarer Counter   |
| Pikenier → Ritter _(Scots)_    | III       | 2,9 : 1    | Klarer Counter   |
| Armbrustschütze → Gallowglass  | III       | 1,5 : 1    | Leichter Vorteil |
| Skåne-Armbrust → Gallowglass   | III       | 1,6 : 1    | Leichter Vorteil |
| Grenzräuber → Ber. Bogensch.   | IV        | 1,9 : 1    | Klarer Counter   |

Symmetrische Verteilung über alle 34.118 vergleichbaren Land/Land- bzw.
See/See-Paarungen: 30,2 % klarer Counter, 11,2 % leichter Vorteil, 17,3 %
Skill-Matchup, 11,2 % leichter Nachteil, 30,2 % harter Nachteil.
Antisymmetrie (`edge(a,b) = −edge(b,a)` für Einzel-Matchups inkl. Upgrades und
für 2v2-Kompositionen) ist durch Tests abgesichert.

## Automatisierte Prüfungen

`npm run audit` + Prettier-Check + `npm audit`:

1. `npm audit`: **0 Schwachstellen**
2. `prettier --check .`: alle Dateien konform
3. `eslint .`: 0 Fehler, 0 Warnungen
4. `tsc -p jsconfig.json --noEmit`: 0 Typfehler
5. `vitest run`: **79 Tests bestanden** (4 Test-Dateien: Matchup v3 & 2v2 Comp,
   Datensatz-Integrität Patch 17.1, i18n-Parität DE/EN, persistierter State)
6. `vite build` (Vite 8.4) → `outputs/index.html` (1.050 KB, ~367 KB gzip)
7. `check:standalone`: bestanden, keine lokalen Abhängigkeiten

## Browser- und Interaktionsaudit

Geprüft wurde die gebaute Einzeldatei `outputs/index.html` über einen lokalen
HTTP-Server (`http://127.0.0.1:4199`, `Cache-Control: no-store`) in Chromium:

- **Desktop 1440 × 900**: `#lab` (1v1 + Gallowglass-Preset + „Die Rechnung“ +
  `Armee-Mix 2v2`), `#units` (Erweiterung _Raiders of the North_ + Schotten
  Civ-Briefing + Gallowglass Traits/Flags + Werte/Zeitalter-Verlaufstabelle),
  `#drills` (Toolbar, Zen-Modus, Lösung + „Im Lab prüfen“), Methodik-Dialog
  (212 / 25 / 44.944 / Patch 17.1.12388, Escape-Schließen), DE ↔ EN-Umschalter:
  **0 Konsolenfehler, 0 fehlgeschlagene Bildanfragen, 0 px horizontaler Overflow**.
- **Mobile 390 × 844**: `#lab`, `#units` (nach CSS-Fix) und `#drills` mit
  **0 px horizontalem Overflow** (`375 px <= 390 px`, Horizontal-Wheel-Test
  `0 -> 0`), Methodik-Dialog in der Topbar erreichbar, einheitliche 38-px-Filter.

Screenshots:

- `outputs/audit-desktop.png`
- `outputs/audit-mobile.png`

## Datenstand & Grenzen

- Datenstand: `aoe4world/data @ 4152ba7` (**Patch 17.1.12388**, Stand 2026-12-07,
  inkl. _Raiders of the North_ mit Wikingern & Schotten).
- Bei künftigen Balance-Patches `npm run generate:data`, `node scripts/make-og.mjs`
  und `npm run audit` ausführen.
- Bewusste Grenze: Lernmodell (kein frame-genauer Simulator); aktive
  Fähigkeiten, Landmark-Effekte, Zivilisations-Ökonomie und Pfadfindung bleiben
  außerhalb der Grundformel.
